#!/usr/bin/env python3
"""Hearth v2 corpus builder.

Walks the flat content tree, splits per-language where appropriate (OF Mass
propers and OF library files), canonicalizes JSON, hashes blobs, emits
per-item manifests + a top-level catalog.json into the output directory.

Usage:
    python3 scripts/build-corpus.py [output_dir]

Default output: _site/hearth/v2/

The output is suitable for serving over static hosting (Cloudflare R2):

    {output}/catalog.json
    {output}/blobs/{ab}/{cd}/{full-sha256}

Every catalog item references its manifest blob by hash. Manifests reference
content blobs by hash. Updates are blob-grained: a typo fix in one prayer
emits one new prayer-content blob + one new prayer-manifest blob and updates
catalog.json — clients fetch only the changed bytes.
"""
from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
import unicodedata
from datetime import datetime, timezone
from importlib import metadata
from multiprocessing import Pool
from pathlib import Path
from typing import Any, Iterable

import snowballstemmer

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

# Languages used in OF Mass propers and OF library files (per-language splittable).
OF_LANGS: set[str] = {"la", "es", "en", "pt-BR", "it", "fr", "de"}

# Languages used elsewhere in the corpus (kept multilingual, treated as one blob).
APP_LANGS: set[str] = {"en-US", "pt-BR", "la"}

# Combined language detection set — any dict whose keys are a non-empty subset
# of this is treated as a localized leaf during per-language splitting.
ALL_LANGS: set[str] = OF_LANGS | APP_LANGS


def canonical_json(obj: Any) -> bytes:
    """Stable bytes for hashing: sorted keys, no whitespace, ensure_ascii=False."""
    return json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def index_cache_version() -> str:
    """An index is a function of its chapters, this script and the stemmer."""
    stemmer = metadata.version("snowballstemmer")
    return sha256_hex(Path(__file__).read_bytes() + stemmer.encode())


class Builder:
    def __init__(self, output: Path, index_cache_path: Path | None = None):
        self.output = output
        self.blobs_dir = output / "blobs"
        self.blobs_dir.mkdir(parents=True, exist_ok=True)

        self.index_cache_path = index_cache_path
        self.index_cache: dict = {}
        if index_cache_path and index_cache_path.is_file():
            self.index_cache = json.loads(index_cache_path.read_text(encoding="utf-8"))
        self.index_cache_version_ok = self.index_cache.get("version") == index_cache_version()
        self.next_index_cache: dict[str, dict] = {}

        # Hashes already written to disk (skip duplicate writes).
        self.written_hashes: set[str] = set()

        # Catalog items: id -> entry
        self.catalog: dict[str, dict] = {}

        self.blobs_written = 0
        self.bytes_written = 0
        self.items_emitted = 0

    def write_blob(self, data: bytes) -> tuple[str, int]:
        """Write a blob if not already on disk; return (hash, size)."""
        h = sha256_hex(data)
        if h not in self.written_hashes:
            path = self.blobs_dir / h[:2] / h[2:4] / h
            if not path.exists():
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(data)
                self.blobs_written += 1
                self.bytes_written += len(data)
            self.written_hashes.add(h)
        return h, len(data)

    def write_json_blob(self, obj: Any) -> tuple[str, int]:
        return self.write_blob(canonical_json(obj))

    def add_catalog(self, item_id: str, entry: dict) -> None:
        if item_id in self.catalog:
            raise ValueError(f"duplicate catalog id: {item_id}")
        self.catalog[item_id] = entry
        self.items_emitted += 1

    def finalize(self) -> None:
        """Write catalog.json."""
        catalog = {
            "version": 2,
            "generated": datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
            "items": dict(sorted(self.catalog.items())),
        }
        catalog_path = self.output / "catalog.json"
        catalog_path.write_bytes(canonical_json(catalog))
        if self.index_cache_path:
            self.index_cache_path.write_text(
                json.dumps(
                    {"version": index_cache_version(), "books": self.next_index_cache},
                    ensure_ascii=False,
                ),
                encoding="utf-8",
            )


def is_localized_leaf(obj: Any) -> bool:
    """A dict with keys that are all language codes (and at least one)."""
    if not isinstance(obj, dict) or not obj:
        return False
    return all(k in ALL_LANGS for k in obj.keys())


def split_languages(obj: Any) -> tuple[Any, dict[str, Any]]:
    """Return (shape, {lang: per-lang-tree}).

    The shape is `obj` with every localized leaf replaced by `None`.
    Each per-lang tree is `obj` with every localized leaf collapsed to that
    language's value (string), if present.
    """
    found_langs: set[str] = set()
    def discover(o: Any) -> None:
        if is_localized_leaf(o):
            found_langs.update(o.keys())
        elif isinstance(o, dict):
            for v in o.values():
                discover(v)
        elif isinstance(o, list):
            for v in o:
                discover(v)
    discover(obj)

    def shape_walk(o: Any) -> Any:
        if is_localized_leaf(o):
            return None
        if isinstance(o, dict):
            return {k: shape_walk(v) for k, v in o.items()}
        if isinstance(o, list):
            return [shape_walk(v) for v in o]
        return o

    def lang_walk(o: Any, lang: str) -> Any:
        if is_localized_leaf(o):
            return o.get(lang)  # may be None
        if isinstance(o, dict):
            return {k: lang_walk(v, lang) for k, v in o.items()}
        if isinstance(o, list):
            return [lang_walk(v, lang) for v in o]
        return o

    shape = shape_walk(obj)
    per_lang = {lang: lang_walk(obj, lang) for lang in sorted(found_langs)}
    return shape, per_lang


# Practice data kept as one file per item (`"holy-cards": "data/holy-cards/"`),
# so each item edits and diffs on its own, but shipped as one blob, because the
# app fetches the whole collection at once. Only the fields the app reads ship:
# the rest (a card's `meta` provenance trail) stays in the repo.
DATA_COLLECTIONS = {
    "holy-cards": {"key": "cards", "fields": ("id", "feast", "kind", "order", "shelf", "several", "name", "patronOf", "prayerExcerpt", "lifeChapter", "encyclopedia", "proper", "intro", "related")},
}

LIVES = CONTENT / "books" / "pictorial-lives-of-saints"
ENCYCLOPEDIA = CONTENT / "books" / "catholic-encyclopedia"
REFLECTION_RE = re.compile(r"^\*\*(?:Reflection|Reflexão)\*\*—(.+)$", re.M)


def _life_reflection(pid: str, card_id: str, chapter: str) -> dict:
    """A card's reflection is the last paragraph of its own chapter of the Pictorial
    Lives, linked by `lifeChapter` rather than by date: the book keeps the pre-1969
    calendar, so the saint of a card's feast day is often someone else in the book."""
    out = {}
    for lang in ("en-US", "pt-BR"):
        md = LIVES / lang / f"{chapter}.md"
        if not md.is_file():
            raise SystemExit(f"practice {pid}: card {card_id} lifeChapter {chapter!r} has no {lang} chapter")
        m = REFLECTION_RE.search(md.read_text(encoding="utf-8"))
        if m:
            out[lang] = m.group(1).strip()
    return out


_book_ids: set[str] = set()


def _ref_exists(ref: str) -> bool:
    kind, _, rid = ref.partition("/")
    if kind == "practice":
        return (CONTENT / "practices" / rid / "manifest.json").is_file()
    if kind == "collection":
        return (CONTENT / "collections" / f"{rid}.json").is_file()
    if kind == "chapter":
        return (CONTENT / "chapters" / rid / "chapter.json").is_file()
    if kind == "book":
        if not _book_ids:
            for meta in (CONTENT / "books").rglob("book.json"):
                _book_ids.add(json.loads(meta.read_text(encoding="utf-8")).get("id") or meta.parent.name)
        return rid in _book_ids
    return False


def _check_related(pid: str, card_id: str, related: dict, card_ids: set[str]) -> None:
    """A card lists what its page shows: prayers and writings in titled groups,
    collections, and other cards. A ref to something renamed or removed fails the
    build here rather than leaving a dead tile on the page."""
    where = f"practice {pid}: card {card_id} related"
    unknown = set(related) - {"pray", "read", "collections", "cards"}
    if unknown:
        raise SystemExit(f"{where} has unknown keys {sorted(unknown)}")
    refs = [r for g in related.get("pray", []) + related.get("read", []) for r in g["refs"]]
    for ref in refs + related.get("collections", []):
        if not _ref_exists(ref):
            raise SystemExit(f"{where} names {ref!r}, which is not in the corpus")
    for other in related.get("cards", []):
        if other not in card_ids or other == card_id:
            raise SystemExit(f"{where} names card {other!r}, which is not another card")


def _build_collection(pid: str, logical: str, coll_dir: Path) -> dict:
    spec = DATA_COLLECTIONS.get(logical)
    if spec is None:
        raise SystemExit(f"practice {pid}: data `{logical}` is a directory but not a known collection")
    if not coll_dir.is_dir():
        raise SystemExit(f"practice {pid}: data `{logical}` points at missing {coll_dir}")
    items = []
    undated = []
    files = sorted(coll_dir.glob("*.json"))
    ids = {ff.stem for ff in files}
    for ff in files:
        with ff.open(encoding="utf-8") as fh:
            item = json.load(fh)
        if item.get("id") != ff.stem:
            raise SystemExit(f"practice {pid}: {ff.name} has id {item.get('id')!r}, expected {ff.stem!r}")
        kept = {k: item[k] for k in spec["fields"] if k in item}
        # A card's About can be its Catholic Encyclopedia article: a renamed or
        # missing chapter fails here rather than leaving the About empty.
        if "encyclopedia" in kept and not (ENCYCLOPEDIA / "en-US" / f"{kept['encyclopedia']}.md").is_file():
            raise SystemExit(f"practice {pid}: card {item['id']} names encyclopedia article {kept['encyclopedia']!r}, which is not in the book")
        if "related" in kept:
            _check_related(pid, item["id"], kept["related"], ids)
        # `"reflection": false` keeps the chapter but not its reflection, for a card whose
        # chapter reflects on someone the card leaves out (St. Vitus's, on Crescentia).
        if "lifeChapter" in kept and item.get("reflection") is not False:
            reflection = _life_reflection(pid, item["id"], kept["lifeChapter"])
            if reflection:
                kept["reflection"] = reflection
        # Cards of moveable feasts, seasons and Mass parts have no fixed date. They ship
        # under their own key because apps released before them read `feast.month`
        # unguarded on every card of `cards`. Each names the gallery section it belongs to.
        if logical == "holy-cards" and "feast" not in item:
            if "kind" not in item or "order" not in item:
                raise SystemExit(f"practice {pid}: card {item['id']} has no feast, so it needs `kind` and `order`")
            undated.append(kept)
            continue
        items.append(kept)
    out = {"version": 1, spec["key"]: items}
    if undated:
        out["undated"] = undated
    return out


# Words a minute of prayer said at a recollected pace: the Rosary's three
# thousand English words fill its twenty minutes. Latin says the same prayer in
# about three quarters of the words.
PRAYER_WPM = {"la": 115}
DEFAULT_WPM = 150

# Words a minute of a book read silently: "uma tarde", "26 dias a 15 minutos".
# Latin, read by people who learned it, goes slower.
READING_WPM = {"la": 150}
DEFAULT_READING_WPM = 200

# Sections that are read at a glance, not prayed.
UNPRAYED_SECTIONS = {
    "heading", "subheading", "section-marker", "divider", "rubric", "image", "gallery",
}


class _Uncounted(Exception):
    """The flow draws on text this count can't see (an engine, a reading, a cycle)."""


def _text_minutes(value: Any) -> float:
    if not value:
        return 0.0
    lang = None
    if isinstance(value, dict):
        lang = next((l for l in ("en-US", "pt-BR") if value.get(l)), None) or next(iter(value))
        value = value[lang]
    if not isinstance(value, str) or "{{" in value:
        raise _Uncounted
    return len(value.split()) / PRAYER_WPM.get(lang, DEFAULT_WPM)


def _sections_minutes(sections: list, flows: dict[str, dict], seen: tuple[str, ...] = ()) -> float:
    total = 0.0
    for s in sections:
        kind = s.get("type")
        if kind in UNPRAYED_SECTIONS:
            continue
        inner = s.get("sections")
        if kind in ("select", "options"):
            options = s.get("options")
            if "from" in s or not options:
                raise _Uncounted
            # The option a flow opens on stands for the others.
            chosen = next((o for o in options if o.get("id") == s.get("default")), options[0])
            total += _sections_minutes(chosen.get("sections") or [], flows, seen)
        elif kind == "repeat":
            total += s.get("count", 1) * _sections_minutes(inner or [], flows, seen)
        elif kind == "collapsible":
            if s.get("defaultOpen") is not False:
                total += _sections_minutes(inner or [], flows, seen)
        elif kind in ("prayer", "canticle") and "ref" in s:
            ref = s["ref"].split("/")[-1]
            if ref in seen or ref not in flows:
                raise _Uncounted
            total += _sections_minutes(flows[ref].get("sections") or [], flows, (*seen, ref))
        elif kind == "response":
            for verse in s.get("verses") or []:
                total += _text_minutes(verse.get("v")) + _text_minutes(verse.get("r"))
        elif kind == "psalm" and "verses" in s:
            total += sum(_text_minutes(v.get("text")) for v in s["verses"])
        elif isinstance(inner, list):
            total += _sections_minutes(inner, flows, seen)
        elif "inline" in s or "text" in s:
            total += _text_minutes(s.get("inline")) + _text_minutes(s.get("text"))
        else:
            raise _Uncounted
    return total


def _counted_minutes(sections: list, flows: dict[str, dict]) -> int | None:
    """Minutes to pray these sections, or None where their text isn't all here."""
    try:
        minutes = _sections_minutes(sections, flows)
    except _Uncounted:
        return None
    return max(1, round(minutes)) if minutes > 0 else None


def _counted_hour_minutes(flow: dict, flows: dict[str, dict]) -> dict[str, int] | None:
    """An office's minutes by hour (the options of its pinned hour select), with
    whatever the flow prays around the select counted into each."""
    sections = flow.get("sections") or []
    select = next(
        (
            s for s in sections
            if s.get("type") == "select" and s.get("pin") is True and s.get("on") == "hour"
        ),
        None,
    )
    if not select:
        return None
    around = [s for s in sections if s is not select]
    hours = {}
    for option in select.get("options") or []:
        if option.get("pin") is False:
            continue
        minutes = _counted_minutes([*around, *(option.get("sections") or [])], flows)
        if minutes is None:
            return None
        hours[option["id"]] = minutes
    return hours or None


def _practice_flow(d: Path, manifest_data: dict) -> dict | None:
    flow = manifest_data.get("flow")
    if isinstance(flow, dict):
        return flow
    path = d / (flow if isinstance(flow, str) else "flow.json")
    return json.loads(path.read_text(encoding="utf-8")) if path.is_file() else None


def _embedded_refs(node: Any, into: set[str]) -> None:
    if isinstance(node, list):
        for item in node:
            _embedded_refs(item, into)
    elif isinstance(node, dict):
        if node.get("type") in ("prayer", "canticle") and isinstance(node.get("ref"), str):
            into.add(node["ref"].split("/")[-1])
        for value in node.values():
            _embedded_refs(value, into)


# What search reads beyond a practice's names: the headings it is filed under
# and the opening words of its own prayers. People ask for a prayer by its
# occasion ("thanksgiving after Mass") or its first line ("Soul of Christ,
# sanctify me") more often than by its catalogue title.
_SEARCH_LINE_BLOCKS = ("prayer", "hymn")
_SEARCH_LINES_PER_LANG = 8
_SEARCH_LINE_WORDS = 12


def _collection_section_titles() -> dict[str, list[dict]]:
    """Practice id → the titles of every collection section that lists it."""
    titles: dict[str, list[dict]] = {}

    def walk(blocks: Any, above: list[dict]) -> None:
        for block in blocks or []:
            if block.get("kind") == "section":
                title = block.get("title")
                walk(block.get("blocks"), [*above, title] if isinstance(title, dict) else above)
            elif block.get("kind") == "item" and str(block.get("ref", "")).startswith("practice/"):
                held = titles.setdefault(block["ref"].split("/", 1)[1], [])
                held.extend(t for t in above if t not in held)

    for f in sorted((CONTENT / "collections").glob("*.json")):
        data = json.loads(f.read_text(encoding="utf-8"))
        for section in data.get("sections") or []:
            title = section.get("title")
            walk(section.get("blocks"), [title] if isinstance(title, dict) else [])
    return titles


def _opening_lines(node: Any, into: dict[str, list[str]]) -> None:
    """First line of each prayer a flow words itself. A prayer prayed by `ref`
    is left to its own practice, or "Our Father" would find every rosary."""
    if isinstance(node, list):
        for item in node:
            _opening_lines(item, into)
        return
    if not isinstance(node, dict):
        return
    inline = node.get("inline")
    if node.get("type") in _SEARCH_LINE_BLOCKS and isinstance(inline, dict):
        for lang, text in inline.items():
            if not isinstance(text, str):
                continue
            first = next((ln for ln in text.splitlines() if ln.strip()), "")
            words = re.sub(r"[*_#>\[\]]", "", first).split()
            line = " ".join(words[:_SEARCH_LINE_WORDS])
            lines = into.setdefault(lang, [])
            # One or two words ("Amen.", "Kyrie, eleison.") open too many prayers.
            if len(words) >= 3 and line not in lines and len(lines) < _SEARCH_LINES_PER_LANG:
                lines.append(line)
    for value in node.values():
        _opening_lines(value, into)


def _practice_search(manifest_data: dict, flow: dict | None, filed_under: list[dict]) -> dict:
    keywords: dict[str, list[str]] = {}
    for lang, words in (manifest_data.get("keywords") or {}).items():
        keywords.setdefault(lang, []).extend(words)
    for title in filed_under:
        for lang, text in title.items():
            if text not in keywords.setdefault(lang, []):
                keywords[lang].append(text)
    lines: dict[str, list[str]] = {}
    _opening_lines(flow, lines)
    return {k: v for k, v in (("keywords", keywords), ("lines", lines)) if v}


def build_practices(b: Builder) -> None:
    """Each practice's catalog blob is the original `manifest.json` body merged
    with resource hashes (flow / fragments / data / tracks / per-day / images).
    One fetch gives clients everything they need to render the practice card and
    know what blobs to load on demand."""
    src = CONTENT / "practices"
    if not src.is_dir():
        return
    # A form group's primary declares whether praying it is Mass or the Office,
    # or one of the three prayers of a prayed day; every form inherits it, so
    # the app reads it off any form's catalog entry.
    group_acts = {"liturgicalAct": {}, "dayPrayer": {}}
    # Its languages too (prayed in Latin by tradition, which languages, which
    # pairings): forms share their primary's text, so a form without its own
    # takes them into its manifest, where the app reads them.
    group_languages: dict[str, dict] = {}
    # Every flow by practice, for the minutes of a prayer that refers to others.
    flows: dict[str, dict] = {}
    for m in src.glob("*/manifest.json"):
        data = json.loads(m.read_text(encoding="utf-8"))
        for key, acts in group_acts.items():
            if key in data:
                acts[data["id"]] = data[key]
        traits = {k: data[k] for k in ("prayedIn", "languages", "parallel") if k in data}
        if traits:
            group_languages[data["id"]] = traits
        flow = _practice_flow(m.parent, data)
        if flow:
            flows[m.parent.name] = flow
    # The practices other flows pray by `ref`. The engine embeds one
    # synchronously from its resident manifest, so its flow has to ship inline
    # there: left behind a flowHash it renders as "[Unknown prayer ref]".
    embedded: set[str] = set()
    _embedded_refs(list(flows.values()), embedded)
    for extra in (*src.glob("*/fragments/*.json"), *src.glob("*/programs/days/*.json")):
        _embedded_refs(json.loads(extra.read_text(encoding="utf-8")), embedded)
    section_titles = _collection_section_titles()
    for d in sorted(p for p in src.iterdir() if p.is_dir()):
        pid = d.name
        manifest_path = d / "manifest.json"
        if not manifest_path.is_file():
            print(f"  warn: practice {pid} has no manifest.json")
            continue
        with manifest_path.open(encoding="utf-8") as fh:
            manifest_data = json.load(fh)

        # Flow may be inline in manifest (`flow: { sections: [...] }`) or
        # in a sibling `flow.json` that gets hashed out. Inline is preferred
        # for short prayers; flow.json is preferred for longer practices.
        # Forms of one practice share a flow by pointing at it
        # (`"flow": "../breviary/flow.json"`); the blob dedupes by hash.
        inline_flow = manifest_data.get("flow")
        flow_entry = None
        flow_path = d / "flow.json"
        if isinstance(inline_flow, str) and inline_flow != "flow.json":
            if flow_path.is_file():
                raise SystemExit(
                    f"practice {pid}: `flow` points at {inline_flow} but a flow.json exists too"
                )
            flow_path = (d / inline_flow).resolve()
            if not flow_path.is_file():
                raise SystemExit(f"practice {pid}: `flow` points at missing {inline_flow}")
        if isinstance(inline_flow, dict):
            if flow_path.is_file():
                raise SystemExit(
                    f"practice {pid}: has both inline `flow` in manifest and a flow.json file"
                )
        elif flow_path.is_file():
            with flow_path.open(encoding="utf-8") as fh:
                flow_data = json.load(fh)
            # A flow's `data` may name a file beside it, so two practices can
            # read one list (`"data": "../rosary/mysteries.json"`).
            if isinstance(flow_data.get("data"), str):
                data_path = (flow_path.parent / flow_data["data"]).resolve()
                if not data_path.is_file():
                    raise SystemExit(f"practice {pid}: flow `data` points at missing {flow_data['data']}")
                with data_path.open(encoding="utf-8") as fh:
                    flow_data = {**flow_data, "data": json.load(fh)}
            if pid in embedded:
                # Fragments and image paths are only resolved when a practice is
                # opened on its own, never when it is embedded.
                if (d / "fragments").is_dir() or (d / "images").is_dir():
                    raise SystemExit(
                        f"practice {pid}: prayed by `ref` from another flow, "
                        "so it cannot have fragments or images"
                    )
                inline_flow = flow_data
            # Kept beside an inlined flow too: the app reads a flowHash as
            # "this practice has a flow of its own to open and pray".
            fh_hash, fh_size = b.write_json_blob(flow_data)
            flow_entry = {"hash": fh_hash, "size": fh_size}

        fragments = []
        frag_dir = d / "fragments"
        if frag_dir.is_dir():
            for ff in sorted(frag_dir.glob("*.json")):
                with ff.open(encoding="utf-8") as fh:
                    fdata = json.load(fh)
                fhh, fhs = b.write_json_blob(fdata)
                fragments.append({"id": ff.stem, "hash": fhh, "size": fhs})

        data_files = []
        data_dir = d / "data"
        if data_dir.is_dir():
            # Practices declare logical names for cycle/tracks data in the
            # manifest's `data` block: { "<logical-name>": "data/<file>.json" }.
            # The runtime resolver keys cycleData by this logical name, so map
            # rel → logical and emit the logical as `name` when present. Fall
            # back to the rel path stem for practices that don't declare it.
            file_to_logical = {}
            collection_dirs = []
            for logical, path in (manifest_data.get("data") or {}).items():
                if not isinstance(path, str) or not path.startswith("data/"):
                    continue
                if path.endswith("/"):
                    coll_dir = d / path
                    dh, ds = b.write_json_blob(_build_collection(pid, logical, coll_dir))
                    data_files.append({"name": logical, "hash": dh, "size": ds})
                    collection_dirs.append(coll_dir.resolve())
                else:
                    file_to_logical[path[len("data/"):]] = logical
            for ff in sorted(data_dir.rglob("*.json")):
                if any(ff.resolve().is_relative_to(cd) for cd in collection_dirs):
                    continue
                rel = ff.relative_to(data_dir).as_posix()
                with ff.open(encoding="utf-8") as fh:
                    dd = json.load(fh)
                dh, ds = b.write_json_blob(dd)
                name = file_to_logical.get(rel, rel)
                data_files.append({"name": name, "hash": dh, "size": ds})
        # Data shared with another practice is pointed at, like a shared flow
        # (`"hymns": "../other-practice/data/hymns.json"`).
        for logical, path in (manifest_data.get("data") or {}).items():
            if not isinstance(path, str) or path.startswith("data/"):
                continue
            shared_path = (d / path).resolve()
            if not shared_path.is_file():
                raise SystemExit(f"practice {pid}: data `{logical}` points at missing {path}")
            with shared_path.open(encoding="utf-8") as fh:
                dd = json.load(fh)
            dh, ds = b.write_json_blob(dd)
            data_files.append({"name": logical, "hash": dh, "size": ds})

        tracks_files = []
        tracks_dir = d / "tracks"
        if tracks_dir.is_dir():
            for ff in sorted(tracks_dir.rglob("*.json")):
                rel = ff.relative_to(tracks_dir).as_posix()
                with ff.open(encoding="utf-8") as fh:
                    td = json.load(fh)
                th, ts = b.write_json_blob(td)
                tracks_files.append({"name": rel, "hash": th, "size": ts})

        per_day = {}
        programs_dir = d / "programs"
        if programs_dir.is_dir():
            days_dir = programs_dir / "days"
            if days_dir.is_dir():
                for ff in sorted(days_dir.glob("*.json")):
                    day_key = ff.stem
                    with ff.open(encoding="utf-8") as fh:
                        dd = json.load(fh)
                    dh, ds = b.write_json_blob(dd)
                    per_day[day_key] = {"hash": dh, "size": ds}

        images = []
        img_dir = d / "images"
        if img_dir.is_dir():
            for ff in sorted(img_dir.rglob("*")):
                if ff.is_file() and ff.suffix.lower() in {".webp", ".jpg", ".jpeg", ".png"}:
                    rel = ff.relative_to(img_dir).as_posix()
                    ih, isize = b.write_blob(ff.read_bytes())
                    images.append({"rel": rel, "hash": ih, "size": isize, "mime": _mime_for(ff)})

        # Merge: original manifest body + resource hashes. Path-based `data`/
        # `tracks` fields give way to hash-based lookups; `flow` survives only as
        # inline `{ sections: [...] }`, never as a string pointer like
        # `"flow": "flow.json"`.
        item_manifest = {**manifest_data, "id": f"practice/{pid}"}
        if isinstance(inline_flow, dict):
            item_manifest["flow"] = inline_flow
        else:
            item_manifest.pop("flow", None)
        for legacy in ("data", "tracks"):
            item_manifest.pop(legacy, None)
        if flow_entry is not None:
            item_manifest["flowHash"] = flow_entry
        # Minutes the manifest doesn't give are counted from the flow's text.
        flow = flows.get(pid)
        if flow and "duration" not in item_manifest:
            if "hourMinutes" not in item_manifest:
                hour_minutes = _counted_hour_minutes(flow, flows)
                if hour_minutes:
                    item_manifest["hourMinutes"] = hour_minutes
            if "estimatedMinutes" not in item_manifest:
                minutes = _counted_minutes(flow.get("sections") or [], flows)
                if minutes:
                    item_manifest["estimatedMinutes"] = minutes
        item_manifest.pop("keywords", None)
        search = _practice_search(manifest_data, flow, section_titles.get(pid, []))
        if search:
            item_manifest["search"] = search
        if fragments:
            item_manifest["fragments"] = fragments
        if data_files:
            item_manifest["dataHashes"] = data_files
        if tracks_files:
            item_manifest["trackHashes"] = tracks_files
        if per_day:
            item_manifest["perDay"] = per_day
        if images:
            item_manifest["images"] = images
        primary = (manifest_data.get("alternativeTo") or {}).get("id")
        for key, value in group_languages.get(primary, {}).items():
            item_manifest.setdefault(key, value)

        ih, isize = b.write_json_blob(item_manifest)

        catalog_entry = {"kind": "practice", "hash": ih, "size": isize}
        if isinstance(manifest_data.get("name"), dict):
            catalog_entry["name"] = manifest_data["name"]
        if "icon" in manifest_data:
            catalog_entry["icon"] = manifest_data["icon"]
        if "tags" in manifest_data:
            catalog_entry["tags"] = manifest_data["tags"]
        if "categories" in manifest_data and isinstance(manifest_data["categories"], list):
            catalog_entry["tags"] = list(dict.fromkeys((catalog_entry.get("tags") or []) + manifest_data["categories"]))
        # Tile hints: which card a tile draws (prayer vs practice, liturgical
        # prayers as a breviary page) and the minutes line, without a manifest fetch.
        for key in ("form", "liturgical", "estimatedMinutes", "duration"):
            if key in item_manifest:
                catalog_entry[key] = item_manifest[key]
        hour_minutes = item_manifest.get("hourMinutes")
        if hour_minutes:
            catalog_entry["minutesRange"] = [min(hour_minutes.values()), max(hour_minutes.values())]
        group = (manifest_data.get("alternativeTo") or {}).get("id")
        for key, acts in group_acts.items():
            act = manifest_data.get(key) or acts.get(group)
            if act:
                catalog_entry[key] = act
        b.add_catalog(f"practice/{pid}", catalog_entry)

        # A practice merged into this one keeps its id as an alias: the same
        # practice published under the old id, so plans and refs that name it
        # open this one in every app, even one from before aliases. A current
        # app follows `aliasOf`, leaves the alias out of search and folds the
        # plan's practice into the new id.
        for former in manifest_data.get("formerIds") or []:
            alias_manifest = {**item_manifest, "id": f"practice/{former}", "aliasOf": f"practice/{pid}"}
            ah, asize = b.write_json_blob(alias_manifest)
            alias_entry = {**catalog_entry, "hash": ah, "size": asize, "aliasOf": f"practice/{pid}"}
            # Tags would list it twice in an older app's search; the name alone finds it.
            alias_entry.pop("tags", None)
            b.add_catalog(f"practice/{former}", alias_entry)


def build_chapters(b: Builder) -> None:
    src = CONTENT / "chapters"
    if not src.is_dir():
        return
    for d in sorted(p for p in src.iterdir() if p.is_dir()):
        cid = d.name

        chap_meta = d / "chapter.json"
        if not chap_meta.is_file():
            print(f"  warn: chapter {cid} has no chapter.json")
            continue
        with chap_meta.open(encoding="utf-8") as fh:
            meta = json.load(fh)

        content_entry = None
        content_path = d / "content.json"
        if content_path.is_file():
            with content_path.open(encoding="utf-8") as fh:
                content_data = json.load(fh)
            ch, cs = b.write_json_blob(content_data)
            content_entry = {"hash": ch, "size": cs}

        prose: list[dict] = []
        sections_dir = d / "sections"
        if sections_dir.is_dir():
            for ff in sorted(sections_dir.glob("*.md")):
                stem = ff.stem
                if "." in stem:
                    base, lang = stem.rsplit(".", 1)
                else:
                    base, lang = stem, ""
                bh, bs = b.write_blob(ff.read_bytes())
                prose.append({"file": f"sections/{base}", "lang": lang, "hash": bh, "size": bs})

        # content.json names its pictures by `images/<rel>`, as a practice's flow does.
        images = []
        img_dir = d / "images"
        if img_dir.is_dir():
            for ff in sorted(img_dir.rglob("*")):
                if ff.is_file() and ff.suffix.lower() in {".webp", ".jpg", ".jpeg", ".png"}:
                    rel = ff.relative_to(img_dir).as_posix()
                    ih, isize = b.write_blob(ff.read_bytes())
                    images.append({"rel": rel, "hash": ih, "size": isize, "mime": _mime_for(ff)})

        item_manifest = {**meta, "id": f"chapter/{cid}"}
        if content_entry:
            item_manifest["contentHash"] = content_entry
        if prose:
            item_manifest["prose"] = prose
        if images:
            item_manifest["images"] = images

        ih, isize = b.write_json_blob(item_manifest)
        catalog_entry = {"kind": "chapter", "hash": ih, "size": isize}
        if isinstance(meta.get("title"), dict):
            catalog_entry["title"] = meta["title"]
        if "tags" in meta:
            catalog_entry["tags"] = meta["tags"]
        for key in ("subtitle", "estimatedMinutes"):
            if key in meta:
                catalog_entry[key] = meta[key]
        b.add_catalog(f"chapter/{cid}", catalog_entry)


# Per-book full-text search index: a stemmed inverted index, one blob per language.

# Snowball ships no Latin algorithm. For 'la' we tokenize-only (no stemming);
# Latin liturgical text is short and users typically search the surface form.
SEARCH_STEMMERS: dict[str, str | None] = {
    "en-US": "english",
    "pt-BR": "portuguese",
    "la": None,
}

# Per-language stopword list. Generous on purpose — high-document-frequency
# words are useless for ranking and dominate the index size (a 150-stopword
# list drops ~70% of postings on a 12k-chapter book). Stems are computed
# from these surface forms below, so listing "be" also drops "is/was/were".
SEARCH_STOPWORDS: dict[str, set[str]] = {
    "en-US": {
        # articles, prepositions, conjunctions
        "the", "a", "an", "of", "in", "on", "at", "by", "to", "for", "with",
        "from", "as", "and", "or", "but", "nor", "so", "yet", "if", "than",
        "then", "because", "since", "while", "though", "although", "unless",
        "until", "before", "after", "during", "about", "into", "onto", "upon",
        "over", "under", "between", "among", "through", "above", "below",
        "across", "behind", "beyond", "without", "within", "near",
        # verbs (Snowball folds tense / number, but list surfaces for clarity)
        "be", "is", "am", "are", "was", "were", "been", "being",
        "have", "has", "had", "having",
        "do", "does", "did", "done", "doing",
        "will", "would", "shall", "should", "may", "might", "can", "could",
        "must", "ought", "need",
        # pronouns
        "i", "me", "my", "mine", "myself",
        "you", "your", "yours", "yourself", "yourselves",
        "he", "him", "his", "himself",
        "she", "her", "hers", "herself",
        "it", "its", "itself",
        "we", "us", "our", "ours", "ourselves",
        "they", "them", "their", "theirs", "themselves",
        # demonstratives / determiners / quantifiers
        "this", "that", "these", "those", "such",
        "all", "any", "each", "every", "some", "many", "much", "few", "more",
        "most", "other", "another", "both", "either", "neither", "no", "not",
        "none", "one", "two", "three", "first", "second", "last", "own",
        # interrogatives / relatives
        "who", "whom", "whose", "which", "what", "where", "when", "why", "how",
        # common adverbs / fillers
        "very", "just", "only", "also", "even", "still", "ever", "never",
        "always", "often", "sometimes", "usually", "now", "here", "there",
        "yes", "well", "thus", "hence", "therefore", "however", "indeed",
        "rather", "really", "perhaps", "almost",
        # very common verbs / nouns that crush the index
        "say", "said", "see", "seen", "saw", "make", "made", "take", "took",
        "give", "gave", "go", "went", "gone", "come", "came", "get", "got",
        "find", "found", "know", "knew", "known", "think", "thought",
        "called", "use", "used", "place", "places", "way", "ways", "time",
        "times", "year", "years", "day", "days", "thing", "things",
    },
    "pt-BR": {
        # artigos, preposições, conjunções
        "o", "a", "os", "as", "um", "uma", "uns", "umas",
        "de", "do", "da", "dos", "das", "em", "no", "na", "nos", "nas",
        "ao", "à", "aos", "às", "por", "para", "com", "sem", "sob", "sobre",
        "entre", "até", "desde", "contra", "perante",
        "e", "ou", "mas", "porém", "todavia", "contudo", "que", "se", "como",
        "quando", "porque", "pois", "então", "logo", "assim", "também", "ainda",
        # verbos auxiliares e comuns
        "ser", "é", "são", "era", "eram", "foi", "foram", "sido", "sendo",
        "estar", "está", "estão", "estava", "estavam", "esteve", "estiveram",
        "ter", "tem", "têm", "tinha", "tinham", "teve", "tiveram", "tido",
        "haver", "há", "havia", "houve", "houveram",
        "ir", "vai", "vão", "ia", "iam", "foi", "foram",
        "fazer", "faz", "fazem", "fez", "fizeram", "feito",
        "dizer", "diz", "dizem", "disse", "disseram", "dito",
        "poder", "pode", "podem", "podia", "podiam", "pôde", "puderam",
        "querer", "quer", "querem", "queria", "queriam",
        # pronomes
        "eu", "tu", "ele", "ela", "nós", "vós", "eles", "elas",
        "me", "te", "lhe", "lhes", "nos", "vos", "se", "si",
        "meu", "minha", "meus", "minhas",
        "teu", "tua", "teus", "tuas",
        "seu", "sua", "seus", "suas",
        "nosso", "nossa", "nossos", "nossas",
        "vosso", "vossa", "vossos", "vossas",
        # demonstrativos / quantificadores
        "este", "esta", "estes", "estas", "isto",
        "esse", "essa", "esses", "essas", "isso",
        "aquele", "aquela", "aqueles", "aquelas", "aquilo",
        "todo", "toda", "todos", "todas", "muito", "muita", "muitos", "muitas",
        "pouco", "pouca", "poucos", "poucas", "mais", "menos", "outro", "outra",
        "outros", "outras", "mesmo", "mesma", "mesmos", "mesmas", "tal", "tais",
        # interrogativos / negação
        "qual", "quais", "quem", "onde", "quando", "como", "porque", "porquê",
        "não", "nem", "nunca", "jamais", "sim",
    },
    "la": {
        # conjunções e preposições
        "et", "ac", "atque", "aut", "vel", "sed", "nec", "neque", "que",
        "in", "ad", "ex", "de", "ab", "cum", "per", "pro", "sine", "sub",
        "super", "inter", "ante", "post", "apud", "circa", "contra",
        # auxiliares
        "est", "sunt", "esse", "erat", "erant", "fuit", "fuerunt", "fuisse",
        "sit", "sint", "esset", "essent",
        # pronomes
        "ego", "tu", "is", "ea", "id", "nos", "vos", "ipse", "ipsa", "ipsum",
        "se", "sui", "sibi", "me", "te", "mihi", "tibi", "nobis", "vobis",
        "meus", "mea", "meum", "tuus", "tua", "tuum",
        "suus", "sua", "suum", "noster", "vester",
        "hic", "haec", "hoc", "ille", "illa", "illud", "iste", "ista", "istud",
        "qui", "quae", "quod", "quis", "quae", "quid",
        # negação / advérbios comuns
        "non", "ne", "nihil", "nullus", "nec", "neque", "etiam", "iam", "nunc",
        "tunc", "ubi", "ibi", "hic", "inde", "tam", "ita", "sic", "ut", "uti",
        "si", "nisi", "quia", "quoniam", "quod", "cum", "dum", "donec",
        # verbos comuns
        "facere", "facit", "fecit", "factus", "dicere", "dicit", "dixit",
        "habere", "habet", "habuit", "potest", "posse", "potuit",
    },
}

# Word boundary tokenizer — Unicode letters, ≥2 chars, lowercased. Mirrors
# what the JS-side stemmer will see at query time.
_TOKEN_RE = re.compile(r"[\w]{2,}", re.UNICODE)

# Markdown and HTML stripping for search-index text extraction. The output
# does not need to be presentation-perfect — only good enough to yield clean
# tokens. Snippet text shown at query time comes from a runtime chapter
# fetch + stripHtml, not from these strings.
_MD_STRIPPERS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"^---\n.*?\n---\n", re.DOTALL), ""),     # frontmatter
    (re.compile(r"```.*?```", re.DOTALL), " "),            # fenced code
    (re.compile(r"`([^`]+)`"), r"\1"),                     # inline code
    (re.compile(r"!\[[^\]]*\]\([^)]*\)"), " "),            # images
    (re.compile(r"\[([^\]]+)\]\([^)]*\)"), r"\1"),         # links → text
    (re.compile(r"\[\^[^\]]+\]"), " "),                    # footnote refs
    (re.compile(r"^>\s?", re.MULTILINE), ""),              # blockquote
    (re.compile(r"^#{1,6}\s+", re.MULTILINE), ""),         # headers
    (re.compile(r"[*_]{1,3}([^*_]+)[*_]{1,3}"), r"\1"),    # emphasis
    (re.compile(r"<[^>]+>"), " "),                         # html tags
]


def extract_plain_text(raw: str, is_html: bool) -> str:
    """Strip markdown / HTML markup down to tokenizable plain text."""
    text = raw
    if is_html:
        text = re.sub(r"<[^>]+>", " ", text)
    else:
        for pat, repl in _MD_STRIPPERS:
            text = pat.sub(repl, text)
    return text


# Posting list cap per stem — top N chapters by frequency are kept; rarer
# matches are dropped. Users almost never scroll past 100 results.
POSTINGS_CAP_PER_STEM = 100

# Document-frequency cap. A stem present in more than this fraction of the
# book's chapters is dropped entirely — too common to be useful for ranking
# and a major source of bloat.
DF_FRACTION_CAP = 0.5


def build_search_index_for_book(
    chapters_by_lang: dict[str, dict[str, dict]],
    chapter_sources: dict[str, dict[str, tuple[bytes, bool]]],
) -> dict[str, dict]:
    """Build {lang -> index dict} given the chapter raw bytes by id+lang.

    Index shape (compact; the reader rebuilds the human form at query time):
        { "v": 1, "l": "en-US", "s": "snowball-english",
          "c": ["chapId0", "chapId1", ...],
          "t": { "<stem>": [chapIdx, count, chapIdx, count, ...] } }

    Posting lists are flat `[ci, n, ci, n, ...]` arrays sorted by count desc.
    Surface forms are NOT stored — the reader re-stems chapter text at snippet
    time to find an anchor (cheap, since only the top ~20 visible results need
    snippets and the body is fetched lazily anyway).
    """
    langs: set[str] = set()
    for per_lang in chapters_by_lang.values():
        langs.update(per_lang.keys())

    indexes: dict[str, dict] = {}
    for lang in sorted(langs):
        algo = SEARCH_STEMMERS.get(lang)
        stemmer = snowballstemmer.stemmer(algo) if algo else None
        stopwords = SEARCH_STOPWORDS.get(lang, set())
        if stemmer is not None and stopwords:
            stopwords = set(stemmer.stemWords(sorted(stopwords)))

        chapter_ids = sorted(cid for cid, per in chapters_by_lang.items() if lang in per)
        chapter_idx_of = {cid: i for i, cid in enumerate(chapter_ids)}
        df_drop_threshold = max(1, int(len(chapter_ids) * DF_FRACTION_CAP))

        # stem -> { chapter_idx: count }
        postings: dict[str, dict[int, int]] = {}

        # Surface form -> kept stem, or "" when the token is filtered out
        # (min-length or stopword). The pure-Python Snowball stemmer runs at
        # ~78K calls/sec, and the corpus has tens of millions of token
        # occurrences but only a small unique vocabulary — memoizing collapses
        # the per-occurrence cost to a dict lookup. "" is a safe skip marker
        # because every kept stem is >= 2 chars.
        stem_cache: dict[str, str] = {}

        for cid in chapter_ids:
            raw_bytes, is_html = chapter_sources[cid][lang]
            try:
                raw = raw_bytes.decode("utf-8", errors="replace")
            except Exception:
                continue
            text = extract_plain_text(raw, is_html)
            ci = chapter_idx_of[cid]
            for match in _TOKEN_RE.finditer(text):
                surface = match.group(0).lower()
                stem = stem_cache.get(surface)
                if stem is None:
                    s = stemmer.stemWord(surface) if stemmer else surface
                    stem = "" if (len(s) < 2 or s in stopwords) else s
                    stem_cache[surface] = stem
                if not stem:
                    continue
                bucket = postings.setdefault(stem, {})
                bucket[ci] = bucket.get(ci, 0) + 1

        compact_tokens: dict[str, list[int]] = {}
        for stem, by_chap in postings.items():
            if len(by_chap) > df_drop_threshold:
                continue  # too common to be useful
            ranked = sorted(by_chap.items(), key=lambda kv: (-kv[1], kv[0]))
            ranked = ranked[:POSTINGS_CAP_PER_STEM]
            flat: list[int] = []
            for ci, n in ranked:
                flat.append(ci)
                flat.append(n)
            compact_tokens[stem] = flat

        indexes[lang] = {
            "v": 1,
            "l": lang,
            "s": f"snowball-{algo}" if algo else "none",
            "c": chapter_ids,
            "t": compact_tokens,
        }

    return indexes


# Editorial scratch that is never a chapter. Whole non-content *dirs* use a
# leading `_` (e.g. `_review`); these are loose files sitting in language dirs.
NON_CHAPTER_STEMS = {"translation-journal", "translator-notes-log", "findings", "needs-human-eyes"}


def _first_h1(text: str) -> str | None:
    """Return the text of a markdown body's leading H1, or None if the first
    non-blank line isn't an H1. The first H1 is the canonical displayed title."""
    for line in text.splitlines():
        s = line.strip()
        if not s:
            continue
        if s.startswith("# "):
            return s[2:].strip().rstrip("#").strip()
        return None
    return None


def _title_tokens(s: str) -> set[str]:
    """Word tokens of a title, ignoring markdown, punctuation, case, and order —
    so a TOC label that merely reorders or shortens the H1 isn't flagged as drift
    (e.g. 'A Purificação (2 fev)' vs '2 fev — A Purificação')."""
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", s)
    s = re.sub(r"[^\w\s]", " ", s.lower())
    return {w for w in s.split() if w}


def _toc_index(meta: dict) -> tuple[set[str], dict[str, dict]]:
    ids: set[str] = set()
    titles: dict[str, dict] = {}
    def walk(nodes: Iterable[dict]) -> None:
        for n in nodes:
            ids.add(n["id"])
            if isinstance(n.get("title"), dict):
                titles[n["id"]] = n["title"]
            walk(n.get("children") or [])
    walk(meta.get("toc") or [])
    return ids, titles


def _validate_book_titles(bid: str, meta: dict, chapter_paths: dict) -> None:
    """Soft (non-fatal) checks: every chapter .md should lead with an H1 that
    matches its TOC label, and every body file should map to a TOC node. Reads
    each .md from disk (chapter_paths carries paths, not bytes — see build_books)."""
    if not meta.get("toc"):
        return
    toc_ids, toc_titles = _toc_index(meta)
    for chap_id in sorted(chapter_paths):
        if chap_id not in toc_ids:
            langs = ",".join(sorted(chapter_paths[chap_id]))
            print(f"  warn: book/{bid}: orphan file '{chap_id}' ({langs}) — no matching TOC node id")
            continue
        for lang, (path_str, is_html) in sorted(chapter_paths[chap_id].items()):
            if is_html:
                continue
            h1 = _first_h1(Path(path_str).read_text(encoding="utf-8", errors="replace"))
            if h1 is None:
                print(f"  warn: book/{bid}: {chap_id} [{lang}] has no leading H1 — title won't render")
                continue
            toc_title = (toc_titles.get(chap_id) or {}).get(lang)
            if toc_title:
                # Drop pure-number tokens so numeric reformats ("41 — Epiphany" vs
                # "Epiphany (January 6)") and short nav labels ("Chapter 1" vs
                # "1 Chronicles 1") don't register. Warn only when both titles are
                # multi-word and share NO words — i.e. genuinely different titles.
                a = {t for t in _title_tokens(h1) if not t.isdigit()}
                b = {t for t in _title_tokens(toc_title) if not t.isdigit()}
                if len(a) >= 2 and len(b) >= 2 and not (a & b):
                    print(f"  warn: book/{bid}: {chap_id} [{lang}] H1 drifts from TOC title")
                    print(f"        H1:  {h1}")
                    print(f"        TOC: {toc_title}")


def _validate_book_editions(bid: str, meta: dict) -> None:
    """`work` is `<author>/<work>`; `editions` describes languages the book has."""
    work = meta.get("work")
    if work is not None and not re.fullmatch(r"[a-z0-9-]+/[a-z0-9-]+", work):
        raise ValueError(f"book {bid}: work {work!r} is not '<author>/<work>'")
    langs = set(meta.get("languages", []))
    for lang, edition in (meta.get("editions") or {}).items():
        if lang not in langs:
            raise ValueError(f"book {bid}: edition for {lang}, which is not in languages")
        source = edition.get("from")
        if source is not None and source not in langs:
            raise ValueError(f"book {bid}: {lang} translated from {source}, which is not in languages")


def _build_book_index_worker(
    job: tuple[str, dict[str, dict[str, dict]], dict[str, dict[str, tuple[str, bool]]]],
) -> tuple[str, dict[str, dict], dict[str, int]]:
    """Pool worker: re-read a book's chapter files and build its search index.

    Only file paths cross the process boundary (not the ~600MB of chapter
    bytes), so each worker reads its own chapters from disk. The search index
    is a pure function of the chapter text, so workers never touch the shared
    Builder — index blobs are written back on the main process. The same pass
    counts each language's words for the book's reading time.
    """
    bid, chapters_by_lang, chapter_paths = job
    chapter_sources: dict[str, dict[str, tuple[bytes, bool]]] = {}
    words: dict[str, int] = {}
    for cid, per in chapter_paths.items():
        for lang, (path_str, is_html) in per.items():
            raw = Path(path_str).read_bytes()
            chapter_sources.setdefault(cid, {})[lang] = (raw, is_html)
            text = extract_plain_text(raw.decode("utf-8", errors="replace"), is_html)
            words[lang] = words.get(lang, 0) + len(text.split())
    minutes = {
        lang: max(1, round(n / READING_WPM.get(lang, DEFAULT_READING_WPM)))
        for lang, n in words.items()
        if n
    }
    return bid, build_search_index_for_book(chapters_by_lang, chapter_sources), minutes


def build_books(b: Builder, authors: dict[str, str]) -> None:
    src = CONTENT / "books"
    if not src.is_dir():
        return
    book_css = CONTENT / "book.css"
    style_entry = None
    if book_css.is_file():
        sh, ss = b.write_blob(book_css.read_bytes())
        style_entry = {"hash": sh, "size": ss}

    # First pass (sequential): read + hash every chapter/image blob into the
    # shared Builder and collect per-book data. Search indexing is deferred so
    # it can run across a process pool (it dominates build time).
    #
    # book.json may live at any depth under content/books/ — a parent like
    # content/books/aquinas-opera-omnia/ has no book.json of its own, only its
    # leaf children do. Corpus id comes from meta["id"], so physical nesting
    # never changes catalog ids.
    pending: list[dict] = []
    for book_meta_path in sorted(src.rglob("book.json")):
        d = book_meta_path.parent
        with book_meta_path.open(encoding="utf-8") as fh:
            meta = json.load(fh)
        bid = meta.get("id") or d.name

        chapters_by_lang: dict[str, dict[str, dict]] = {}
        chapter_paths: dict[str, dict[str, tuple[str, bool]]] = {}
        # A language translated for Ember (the translate-book skill and the pt-BR
        # pipeline, both by language model) keeps its translation journal beside its
        # chapters; a published edition has none. The website keeps these out of search.
        machine_translated: list[str] = []
        for sub in sorted(d.iterdir()):
            # Skip non-language dirs: assets, editorial scratch (`_review`, etc.),
            # and nested book roots. A leading `_` marks a non-content directory.
            if (
                sub.is_dir()
                and sub.name not in {"images", "fonts", "sources"}
                and not sub.name.startswith("_")
                and not (sub / "book.json").is_file()
            ):
                lang = sub.name
                if (sub / "translation-journal.md").is_file():
                    machine_translated.append(lang)
                for ff in sorted(sub.glob("*.md")):
                    chap_id = ff.stem
                    if chap_id in NON_CHAPTER_STEMS:
                        continue
                    bh, bs = b.write_blob(ff.read_bytes())
                    chapters_by_lang.setdefault(chap_id, {})[lang] = {"hash": bh, "size": bs}
                    chapter_paths.setdefault(chap_id, {})[lang] = (str(ff), False)
                for ff in sorted(sub.glob("*.html")):
                    chap_id = ff.stem
                    bh, bs = b.write_blob(ff.read_bytes())
                    chapters_by_lang.setdefault(chap_id, {})[lang] = {"hash": bh, "size": bs, "format": "html"}
                    chapter_paths.setdefault(chap_id, {})[lang] = (str(ff), True)

        _validate_book_titles(bid, meta, chapter_paths)
        _validate_book_editions(bid, meta)

        images = []
        img_dir = d / "images"
        if img_dir.is_dir():
            for ff in sorted(img_dir.rglob("*")):
                if ff.is_file() and ff.suffix.lower() in {".webp", ".jpg", ".jpeg", ".png"}:
                    rel = ff.relative_to(img_dir).as_posix()
                    ih, isize = b.write_blob(ff.read_bytes())
                    images.append({"rel": rel, "hash": ih, "size": isize, "mime": _mime_for(ff)})

        pending.append({
            "bid": bid,
            "meta": meta,
            "chapters_by_lang": chapters_by_lang,
            "chapter_paths": chapter_paths,
            "images": images,
            "machine_translated": machine_translated,
        })

    # Build search indexes in parallel — each book is independent. Results are
    # collected into a dict and consumed below in deterministic book order, so
    # blob/catalog output is identical regardless of worker completion order.
    #
    # With --index-cache a book whose chapters are unchanged keeps the index
    # refs of the last published build instead of being indexed again. Its index
    # blob is then not written here: it is already in the bucket, which
    # `r2-sync.py --must-exist` confirms before anything points at it.
    cached_indexes = b.index_cache.get("books", {}) if b.index_cache_version_ok else {}
    index_keys = {
        p["bid"]: sha256_hex(canonical_json(p["chapters_by_lang"]))
        for p in pending
        if p["chapters_by_lang"]
    }
    reused = {
        bid: cached_indexes[bid]
        for bid, key in index_keys.items()
        if cached_indexes.get(bid, {}).get("key") == key
    }
    jobs = [
        (p["bid"], p["chapters_by_lang"], p["chapter_paths"])
        for p in pending
        if p["chapters_by_lang"] and p["bid"] not in reused
    ]
    if b.index_cache_path:
        print(f"  search indexes: {len(reused)} reused, {len(jobs)} to build")
    indexes_by_bid: dict[str, dict[str, dict]] = {}
    minutes_by_bid: dict[str, dict[str, int]] = {bid: e["minutes"] for bid, e in reused.items()}
    if jobs:
        workers = min(len(jobs), os.cpu_count() or 1)
        if workers > 1:
            with Pool(processes=workers) as pool:
                for bid, indexes, minutes in pool.imap_unordered(_build_book_index_worker, jobs):
                    indexes_by_bid[bid] = indexes
                    minutes_by_bid[bid] = minutes
        else:
            for job in jobs:
                bid, indexes, minutes = _build_book_index_worker(job)
                indexes_by_bid[bid] = indexes
                minutes_by_bid[bid] = minutes

    # Second pass (sequential): write index blobs + manifests + catalog entries.
    for p in pending:
        bid = p["bid"]
        meta = p["meta"]

        search_index_refs: dict[str, dict] = {}
        for lang, index in indexes_by_bid.get(bid, {}).items():
            sih, sis = b.write_json_blob(index)
            search_index_refs[lang] = {"hash": sih, "size": sis}
        if bid in reused:
            search_index_refs = reused[bid]["indexes"]
        if bid in index_keys:
            b.next_index_cache[bid] = {
                "key": index_keys[bid],
                "indexes": search_index_refs,
                "minutes": minutes_by_bid.get(bid, {}),
            }

        item_manifest = {**meta, "id": f"book/{bid}", "chapters": p["chapters_by_lang"]}
        if style_entry:
            item_manifest["style"] = style_entry
        if p["images"]:
            item_manifest["images"] = p["images"]
        if search_index_refs:
            item_manifest["searchIndex"] = search_index_refs
        if p["machine_translated"]:
            item_manifest["machineTranslated"] = p["machine_translated"]

        ih, isize = b.write_json_blob(item_manifest)
        catalog_entry = {"kind": "book", "hash": ih, "size": isize}
        if isinstance(meta.get("name"), dict):
            catalog_entry["name"] = meta["name"]
        if "author" in meta:
            catalog_entry["author"] = meta["author"]
        if "languages" in meta:
            catalog_entry["langs"] = meta["languages"]
        if "tags" in meta:
            catalog_entry["tags"] = meta["tags"]
        if "cover" in meta:
            catalog_entry["cover"] = meta["cover"]
        # Every edition of a work names it, so the app can offer the others.
        if "work" in meta:
            catalog_entry["work"] = meta["work"]
        # What the Books screen lists books by, without a manifest fetch.
        if minutes_by_bid.get(bid):
            catalog_entry["minutes"] = minutes_by_bid[bid]
        for key in ("arrived", "commentsOn"):
            if key in meta:
                catalog_entry[key] = meta[key]
        author_text = meta.get("author") or {}
        author_key = author_text.get("en-US") or next(iter(author_text.values()), None)
        if author_key in authors:
            catalog_entry["authorRef"] = authors[author_key]
        elif author_key:
            print(f"  warning: book/{bid}: no content/authors entry matches {author_key!r}")
        b.add_catalog(f"book/{bid}", catalog_entry)



def build_missal(b: Builder) -> None:
    """The Ordinary Form missal (content/missal/).

    Every item is one multilingual blob; the app picks its languages
    client-side.

    Catalog kinds:
      mass-formulary/<id>          the proper prayers of one celebration
      mass-lectionary/<id>         its readings
      mass-eucharistic-prayer/<id>
      mass-order/<id>              the Order of Mass, blessings, universal prayer
      mass-extra/<id>              the General Instruction, the priest's prayers, the devotionary
      mass-prefaces                every preface
      mass-calendar                the sanctoral table and the formulary index
    """
    src = CONTENT / "missal"
    if not src.is_dir():
        return

    folders = {
        "formularies": "mass-formulary",
        "lectionary": "mass-lectionary",
        "eucharistic-prayers": "mass-eucharistic-prayer",
        "order": "mass-order",
        "extras": "mass-extra",
    }
    for folder, kind in folders.items():
        for f in sorted((src / folder).glob("*.json")):
            with f.open(encoding="utf-8") as fh:
                data = json.load(fh)
            h, size = b.write_json_blob(data)
            b.add_catalog(f"{kind}/{data['id']}", {"kind": kind, "hash": h, "size": size})

    for name, item_id in (("prefaces", "mass-prefaces"), ("calendar", "mass-calendar")):
        with (src / f"{name}.json").open(encoding="utf-8") as fh:
            data = json.load(fh)
        h, size = b.write_json_blob(data)
        b.add_catalog(item_id, {"kind": item_id, "hash": h, "size": size})


def build_loth(b: Builder) -> None:
    """The Liturgy of the Hours, Brazilian edition (content/loth/).

    Catalog kinds:
      loth-calendar        the celebrations of the breviary's calendar
      loth-index/<hour>    where each part of an hour is found, by day
      loth-parts/<bundle>  the parts themselves, some dozens to a bundle
      loth-latin/<bundle>  the Latin of a bundle's parts, part for part
      loth-extras          the complementary texts the hours link to
      loth-chant           the chant a text is sung to, by the text's opening words
      loth-library/<id>    the psalter by psalm, and the offices, prayers and
                           rites opened by name rather than by date
    """
    src = CONTENT / "loth"
    if not src.is_dir():
        return

    folders = (
        ("index", "loth-index"),
        ("parts", "loth-parts"),
        ("latin", "loth-latin"),
        ("library", "loth-library"),
    )
    for folder, kind in folders:
        for f in sorted((src / folder).glob("*.json")):
            with f.open(encoding="utf-8") as fh:
                data = json.load(fh)
            h, size = b.write_json_blob(data)
            b.add_catalog(f"{kind}/{data['id']}", {"kind": kind, "hash": h, "size": size})

    # chant: the Gregorian chant a text of the hours is sung to, by its opening words.
    for name, item_id in (("calendar", "loth-calendar"), ("extras", "loth-extras"), ("chant", "loth-chant")):
        with (src / f"{name}.json").open(encoding="utf-8") as fh:
            data = json.load(fh)
        h, size = b.write_json_blob(data)
        b.add_catalog(item_id, {"kind": item_id, "hash": h, "size": size})


def gabc_headers(text: str) -> dict[str, str]:
    """The `key: value;` headers a GABC file opens with, up to its `%%` line."""
    head, sep, _ = text.partition("\n%%")
    if not sep:
        raise ValueError("no %% line closing the headers")
    out: dict[str, str] = {}
    for line in head.splitlines():
        key, colon, value = line.partition(":")
        if colon:
            out[key.strip()] = value.strip().removesuffix(";").strip()
    return out


def search_fold(text: str) -> str:
    """Text as the app's search matches it (`normalizeForSearch`): unaccented, lower case,
    with the Latin ligatures spelled out, so "caeli" finds "cæli"."""
    text = text.replace("æ", "ae").replace("Æ", "Ae").replace("œ", "oe").replace("Œ", "Oe")
    plain = "".join(c for c in unicodedata.normalize("NFD", text) if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", plain.lower()).strip()


def build_chants(b: Builder) -> None:
    """Gregorian chant (content/chants/, content/chant-propers/, content/chant-books/).

    Catalog kinds:
      chant/<id>       one score, the GABC file as it stands; the catalog entry
                       carries what a list needs to name it without fetching it:
                       its name, mode and genre (`in`, `an`, … as chant_link names
                       them), and `proper` for a Mass or Office proper (content/chant-propers/)
      chant-book/<id>  a book's chants in order, by section
      chant-text/all   {chant id: its sung words, folded for search}, read only
                       when a search reaches past the chants' names
    """
    src = CONTENT / "chants"
    if not src.is_dir():
        return
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import chant_link

    genre_of = {name: genre for genre, name in {**chant_link.GENRES, **chant_link.OFFICE_GENRES}.items()}
    genre_of["Hymnus"] = "hy"
    known: set[str] = set()
    words: dict[str, str] = {}
    propers = [*sorted((CONTENT / "chant-propers").glob("*.gabc")), *sorted((CONTENT / "chant-hours").glob("*.gabc"))]
    for f in [*sorted(src.glob("*.gabc")), *propers]:
        text = f.read_text(encoding="utf-8")
        try:
            headers = gabc_headers(text)
            name = headers["name"]
        except (ValueError, KeyError) as e:
            raise ValueError(f"chant/{f.stem}: {e!r}") from e
        h, size = b.write_blob(text.encode("utf-8"))
        entry: dict[str, Any] = {"kind": "chant", "hash": h, "size": size, "name": {"la": name}}
        if headers.get("subtitle"):
            entry["subtitle"] = {"la": headers["subtitle"]}
        if headers.get("mode"):
            entry["mode"] = headers["mode"]
        if genre_of.get(headers.get("office-part", "")):
            entry["genre"] = genre_of[headers["office-part"]]
        if f.parent.name in ("chant-propers", "chant-hours"):
            entry["proper"] = True
        b.add_catalog(f"chant/{f.stem}", entry)
        known.add(f"chant/{f.stem}")
        words[f"chant/{f.stem}"] = search_fold(chant_link.lyrics(text.partition("\n%%\n")[2]))
    h, size = b.write_json_blob(words)
    b.add_catalog("chant-text/all", {"kind": "chant-text", "hash": h, "size": size})

    for f in sorted((CONTENT / "chant-books").glob("*.json")):
        with f.open(encoding="utf-8") as fh:
            book = json.load(fh)
        refs = [ref for section in book["sections"] for ref in section["chants"]]
        missing = sorted(set(refs) - known)
        if missing:
            raise ValueError(f"{book['id']}: no such chant {missing}")
        h, size = b.write_json_blob(book)
        b.add_catalog(
            book["id"],
            {
                "kind": "chant-book",
                "hash": h,
                "size": size,
                "name": book["name"],
                "description": book["description"],
                "itemCount": len(set(refs)),
            },
        )


# How many scores share a bundle. A Mass sings five or six, of as many genres,
# so the app opens that many bundles: small enough that each is a quick fetch.
CHANT_BUNDLE_SIZE = 48


def build_chant_propers(b: Builder) -> None:
    """The chant of the Mass propers and of the Office (content/chant-propers/),
    found by text.

    A proper has no id the app could ask for it by: the app holds the Latin of
    an Introit or an antiphon, as Divinum Officium assembled it for the day. So these scores
    are filed under the words they set (scripts/chant_link.py):

      chant-index/<genre>  {keyLength, keys: {opening: [[length, ref]]}} — the
                           folded opening of every text of the Missal and the
                           Breviary that has a score of that genre, and of
                           every such score's own text; `ref` is `<bundle>/<chant>`
      chant-bundle/<id>    {id, chants: {<chant>: {name, mode, …, score}}}
    """
    src = CONTENT / "chant-propers"
    if not src.is_dir():
        return
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import chant_link

    genre_of = {name: genre for genre, name in {**chant_link.GENRES, **chant_link.OFFICE_GENRES}.items()}
    chants: dict[str, dict[str, Any]] = {}
    for f in sorted(src.glob("*.gabc")):
        text = f.read_text(encoding="utf-8")
        headers = gabc_headers(text)
        genre = genre_of.get(headers.get("office-part", ""))
        if not genre:
            raise ValueError(f"chant-propers/{f.name}: office-part is neither a Mass proper nor an Office chant")
        score = text.partition("\n%%\n")[2]
        chants[f.stem] = {
            "genre": genre,
            "key": chant_link.chant_key(genre, score),
            "body": {
                k: v
                for k, v in (
                    ("name", headers.get("name")),
                    ("mode", headers.get("mode")),
                    ("commentary", headers.get("commentary")),
                    ("book", headers.get("book")),
                    ("transcriber", headers.get("transcriber")),
                    ("score", score),
                )
                if v
            },
        }

    by_genre: dict[str, list[str]] = {}
    for stem, chant in chants.items():
        by_genre.setdefault(chant["genre"], []).append(stem)
    ref_of: dict[str, str] = {}
    for genre, stems in sorted(by_genre.items()):
        for n in range(0, len(stems), CHANT_BUNDLE_SIZE):
            bundle_id = f"{genre}-{n // CHANT_BUNDLE_SIZE + 1}"
            members = stems[n : n + CHANT_BUNDLE_SIZE]
            h, size = b.write_json_blob({"id": bundle_id, "chants": {s: chants[s]["body"] for s in members}})
            b.add_catalog(f"chant-bundle/{bundle_id}", {"kind": "chant-bundle", "hash": h, "size": size})
            for s in members:
                ref_of[s] = f"{bundle_id}/{s}"

    finder = chant_link.Finder((stem, c["genre"], c["key"], 0) for stem, c in chants.items())
    keys: dict[str, dict[str, list[list[Any]]]] = {}

    def file(genre: str, key: str, stem: str) -> None:
        entry = [len(key), ref_of[stem]]
        listed = keys.setdefault(genre, {}).setdefault(key[: chant_link.KEY_LENGTH], [])
        if entry not in listed:
            listed.append(entry)

    # A score answers to its own words, whatever prints them…
    for stem, chant in chants.items():
        file(chant["genre"], chant["key"], stem)
    # …and to the Missal's and the Breviary's, where they word the text their own way.
    www = CONTENT / "do" / "web" / "www"
    report = []
    for book, pieces in (
        ("Missal", chant_link.missal_pieces(www)),
        ("Breviary", chant_link.breviary_pieces(www)),
    ):
        linked = 0
        for (genre, key), _ in pieces.items():
            score, stem = finder.find(chant_link.KIN.get(genre, (genre,)), key)
            if score >= chant_link.THRESHOLD:
                file(genre, key, stem)
                linked += 1
        report.append(f"{linked} of {len(pieces)} {book} texts")
    # One index a genre: a Mass asks for six of them and never for the antiphons'.
    size = 0
    for genre, filed in sorted(keys.items()):
        for listed in filed.values():
            listed.sort()
        h, blob_size = b.write_json_blob({"keyLength": chant_link.KEY_LENGTH, "keys": filed})
        b.add_catalog(f"chant-index/{genre}", {"kind": "chant-index", "hash": h, "size": blob_size})
        size += blob_size
    print(f"  chant propers: {len(chants)} scores, {', '.join(report)} linked, index {size:,} bytes")


# Divinum Officium datasets.
DO_LANG_DIRS = {"Latin": "la", "English": "en-US", "Portugues": "pt-BR"}
DO_HORAS_DATASETS = {
    "Tempora": "horas-tempora",
    "Sancti": "horas-sancti",
    "Commune": "horas-commune",
    "TemporaM": "horas-tempora-m",
    "SanctiM": "horas-sancti-m",
    "CommuneM": "horas-commune-m",
    "Psalterium": "horas-psalterium",
    "Appendix": "horas-appendix",
    "Regula": "horas-regula",
    "Martyrologium": "horas-martyrologium",
}
DO_MISSA_DATASETS = {
    "Tempora": "missa-tempora",
    "Sancti": "missa-sancti",
    "Commune": "missa-commune",
    "Ordo": "missa-ordo",
}


def build_do(b: Builder) -> None:
    """Divinum Officium datasets: one catalog item per dataset.

    content/do is the upstream repo as a pinned git submodule; the files ship
    verbatim from its web/www. The import scope here mirrors
    scripts/validate-do.ts — change both together.
    Each dataset manifest is a path index mapping a DO file id to per-language
    blob refs (localized datasets) or directly to a blob ref (the
    language-independent Ordinarium scripts and Tabulae calendar tables).
    The engine fetches files lazily through these indexes.
    """
    repo = CONTENT / "do"
    www = repo / "web" / "www"
    if not (www / "Tabulae").is_dir():
        # Shipping a corpus without DO would silently break the EF Mass and
        # the Office, so an uninitialized submodule is fatal, not skipped.
        raise SystemExit("content/do is empty: run `git submodule update --init content/do`")

    def git_head(fmt: str) -> str:
        return subprocess.run(
            ["git", "log", "-1", f"--format={fmt}"], cwd=repo, check=True, capture_output=True, text=True
        ).stdout.strip()

    meta = {"repo": "DivinumOfficium/divinum-officium", "commit": git_head("%H"), "commitDate": git_head("%cI")}

    # file id -> upstream path. The id is the path without `.txt`; the four
    # extensionless dialog/setup files keep their bare name.
    sources: dict[str, Path] = {}

    def add_tree(d: Path) -> None:
        for f in d.rglob("*.txt"):
            sources[f.relative_to(www).as_posix()[: -len(".txt")]] = f

    for lang in DO_LANG_DIRS:
        for d in DO_HORAS_DATASETS:
            add_tree(www / "horas" / lang / d)
        for d in DO_MISSA_DATASETS:
            add_tree(www / "missa" / lang / d)
    add_tree(www / "horas" / "Ordinarium")
    for name in ("horas/horas.dialog", "horas/horas.setup", "missa/missa.dialog", "missa/missa.setup"):
        sources[name] = www / name
    sources["Tabulae/data"] = www / "Tabulae" / "data.txt"
    for d in ("Kalendaria", "Transfer", "Stransfer", "Tempora"):
        add_tree(www / "Tabulae" / d)

    localized: dict[str, dict[str, dict[str, dict]]] = {}  # dataset -> file id -> lang -> ref
    plain: dict[str, dict[str, dict]] = {}  # dataset -> file id -> ref

    for id_path, f in sorted(sources.items()):
        data = f.read_bytes()
        try:
            data.decode("utf-8")
        except UnicodeDecodeError as e:
            raise ValueError(f"content/do: {id_path} is not valid UTF-8") from e
        parts = id_path.split("/")
        # The blob is the raw upstream text; the engine parses it on read
        # (parseDoFile).
        ref = dict(zip(("hash", "size"), b.write_blob(data)))
        if parts[0] == "Tabulae":
            plain.setdefault("tabulae", {})["/".join(parts[1:])] = ref
        elif parts[0] == "horas" and parts[1] == "Ordinarium":
            plain.setdefault("ordinarium", {})["/".join(parts[2:])] = ref
        elif len(parts) == 2 and parts[1] in ("horas.dialog", "horas.setup", "missa.dialog", "missa.setup"):
            plain.setdefault("dialog", {})[parts[1]] = ref
        elif parts[0] in ("horas", "missa") and len(parts) >= 4:
            lang = DO_LANG_DIRS.get(parts[1])
            datasets = DO_HORAS_DATASETS if parts[0] == "horas" else DO_MISSA_DATASETS
            dataset = datasets.get(parts[2])
            if lang is None or dataset is None:
                raise ValueError(f"unexpected content/do path: {id_path}")
            file_id = "/".join(parts[3:])
            localized.setdefault(dataset, {}).setdefault(file_id, {})[lang] = ref
        else:
            raise ValueError(f"unexpected content/do path: {id_path}")

    def emit(dataset: str, manifest: dict) -> None:
        item_id = f"do-data/{dataset}"
        ih, isize = b.write_json_blob(manifest)
        b.add_catalog(item_id, {"kind": "do-data", "hash": ih, "size": isize})

    for dataset, files in sorted(localized.items()):
        emit(dataset, {"id": f"do-data/{dataset}", "doCommit": meta["commit"], "localized": True, "files": files})
    for dataset, files in sorted(plain.items()):
        emit(dataset, {"id": f"do-data/{dataset}", "doCommit": meta["commit"], "localized": False, "files": files})
    emit("meta", {"id": "do-data/meta", **meta})


def _count_collection_items(
    blocks: list[dict] | None, depth: int = 0, cid: str = "", by_kind: dict | None = None
) -> int:
    """Recursively count item-blocks in a section's blocks tree (and, into
    `by_kind`, per ref kind — the generated cover says "48 volumes").

    Enforces the depth-2 nesting cap so the corpus can never publish a tree
    the renderer doesn't know how to display.
    """
    if blocks is None:
        return 0
    n = 0
    for b in blocks:
        kind = b.get("kind")
        if kind == "item":
            n += 1
            if by_kind is not None:
                ref = str(b.get("ref", ""))
                # `book/<id>#<chapter>` is one chapter of a book, not a volume.
                ref_kind = "chapter" if "#" in ref else ref.split("/", 1)[0]
                by_kind[ref_kind] = by_kind.get(ref_kind, 0) + 1
        elif kind == "section":
            if depth >= 1:
                raise ValueError(
                    f"collection {cid}: sections may nest at most one level deep"
                )
            n += _count_collection_items(b.get("blocks"), depth + 1, cid, by_kind)
        # 'prose' has no ref — not counted
    return n


def build_collections(b: Builder) -> None:
    src = CONTENT / "collections"
    if not src.is_dir():
        return
    for f in sorted(src.glob("*.json")):
        cid = f.stem
        with f.open(encoding="utf-8") as fh:
            data = json.load(fh)

        # Validate the manifest shape — Hearth v2 accepts only the sectioned form.
        if "items" in data:
            raise ValueError(
                f"collection {cid}: legacy `items[]` is no longer accepted; migrate to `sections[]`"
            )
        if not isinstance(data.get("sections"), list):
            raise ValueError(f"collection {cid}: `sections[]` is required")

        data["id"] = f"collection/{cid}"

        # Count items by walking sections (validates depth as a side effect).
        item_count = 0
        item_counts: dict[str, int] = {}
        for section in data["sections"]:
            blocks = section.get("blocks") if isinstance(section, dict) else None
            item_count += _count_collection_items(blocks, 0, f"collection/{cid}", item_counts)

        h, size = b.write_json_blob(data)
        catalog_entry = {"kind": "collection", "hash": h, "size": size}
        if isinstance(data.get("name"), dict):
            catalog_entry["name"] = data["name"]
        if isinstance(data.get("description"), dict):
            catalog_entry["description"] = data["description"]
        if "tags" in data:
            catalog_entry["tags"] = data["tags"]
        if "icon" in data:
            catalog_entry["icon"] = data["icon"]
        if "cover" in data:
            catalog_entry["cover"] = data["cover"]
        catalog_entry["itemCount"] = item_count
        catalog_entry["itemCounts"] = item_counts
        b.add_catalog(f"collection/{cid}", catalog_entry)


def build_templates(b: Builder) -> None:
    """Plan-of-life templates — starter packs for a rule of life.

    Each lives in `content/plan-of-life-templates/<id>.json`:
      - name / description / manifesto (localized)
      - practices[] with ref + tier + schedule (+ optional time / enabled)
      - optional customs[], shaped as practices: offered to pick one by one
      - optional collections[] to pre-pin

    Published as `plan-of-life-template/<id>` corpus items; warmed like
    collections after boot.
    """
    src = CONTENT / "plan-of-life-templates"
    if not src.is_dir():
        return
    for f in sorted(src.glob("*.json")):
        tid = f.stem
        with f.open(encoding="utf-8") as fh:
            data = json.load(fh)

        if not isinstance(data.get("practices"), list) or not data["practices"]:
            raise ValueError(
                f"plan-of-life-template {tid}: `practices[]` is required and non-empty"
            )
        # Customs are offered one by one beside the rule, never adopted with it,
        # so each must be a real practice (no placeholders).
        for p in data.get("customs", []):
            if not isinstance(p, dict) or not p.get("ref") or p.get("placeholder"):
                raise ValueError(f"plan-of-life-template {tid}: each custom needs a `ref`")
        for p in data["practices"] + data.get("customs", []):
            if not isinstance(p, dict):
                raise ValueError(f"plan-of-life-template {tid}: each practice must be an object")
            # A placeholder names a prescribed practice the corpus doesn't host
            # yet (e.g. Lectio Divina) — it carries a name, not a ref/schedule,
            # and is never approximated by a different real practice.
            if p.get("placeholder") is True:
                if not isinstance(p.get("name"), dict):
                    raise ValueError(
                        f"plan-of-life-template {tid}: a placeholder practice needs a localized `name`"
                    )
                continue
            if not p.get("ref"):
                raise ValueError(
                    f"plan-of-life-template {tid}: each practice needs a `ref` (or `placeholder: true`)"
                )
            if p.get("tier") not in ("essential", "ideal", "extra"):
                raise ValueError(
                    f"plan-of-life-template {tid}: practice {p.get('ref')} has invalid tier"
                )
            if not isinstance(p.get("schedule"), dict) or not p["schedule"].get("type"):
                raise ValueError(
                    f"plan-of-life-template {tid}: practice {p.get('ref')} needs a schedule"
                )

        data["id"] = f"plan-of-life-template/{tid}"

        h, size = b.write_json_blob(data)
        catalog_entry = {"kind": "plan-of-life-template", "hash": h, "size": size}
        if isinstance(data.get("name"), dict):
            catalog_entry["name"] = data["name"]
        if isinstance(data.get("description"), dict):
            catalog_entry["description"] = data["description"]
        if "tags" in data:
            catalog_entry["tags"] = data["tags"]
        if "icon" in data:
            catalog_entry["icon"] = data["icon"]
        b.add_catalog(f"plan-of-life-template/{tid}", catalog_entry)


def build_checkup(b: Builder) -> None:
    """Spiritual-checkup data — published as `checkup/<name>` corpus items."""
    src = CONTENT / "checkup"
    if not src.is_dir():
        return
    for f in sorted(src.glob("*.json")):
        name = f.stem
        with f.open(encoding="utf-8") as fh:
            data = json.load(fh)
        h, size = b.write_json_blob(data)
        item_manifest = {"id": f"checkup/{name}", "data": {"hash": h, "size": size}}
        ih, isize = b.write_json_blob(item_manifest)
        b.add_catalog(f"checkup/{name}", {"kind": "checkup", "hash": ih, "size": isize})


def build_authors(b: Builder) -> dict[str, str]:
    """The people (and the anonymous or collective sources) books are by.

    Each lives in `content/authors/<id>.json`: a localized `name`, the
    `century` most of their work was written in (absent for collections like
    the Apocrypha), the holy card that gives them a face (`saint`), and the
    `matches` — every `author["en-US"]` string a book.json spells them with.
    Returns that string → author id, for the books to point at.
    """
    src = CONTENT / "authors"
    by_book_author: dict[str, str] = {}
    if not src.is_dir():
        return by_book_author
    for f in sorted(src.glob("*.json")):
        aid = f.stem
        with f.open(encoding="utf-8") as fh:
            data = json.load(fh)
        for spelling in data.get("matches") or []:
            if spelling in by_book_author:
                raise ValueError(
                    f"author {aid}: {spelling!r} already matches author {by_book_author[spelling]}"
                )
            by_book_author[spelling] = aid
        data["id"] = f"author/{aid}"
        h, size = b.write_json_blob(data)
        catalog_entry: dict[str, Any] = {"kind": "author", "hash": h, "size": size}
        for key in ("name", "century", "saint"):
            if key in data:
                catalog_entry[key] = data[key]
        b.add_catalog(f"author/{aid}", catalog_entry)
    return by_book_author


def check_author_guides(b: Builder) -> None:
    """An author's `guide` is the reading order the app shows on their page and
    holy card: titled sections of works, each work once. A book naming no
    `work` is its own work, under its book id. A guide must name every work of
    its author, so a newly imported book can't go missing from the page."""
    works_of: dict[str, set[str]] = {}
    for item_id, entry in b.catalog.items():
        if entry.get("kind") == "book" and entry.get("authorRef"):
            works_of.setdefault(entry["authorRef"], set()).add(entry.get("work") or item_id.split("/", 1)[1])
    for f in sorted((CONTENT / "authors").glob("*.json")):
        guide = json.loads(f.read_text(encoding="utf-8")).get("guide")
        if guide is None:
            continue
        where = f"author {f.stem}: guide"
        listed: list[str] = []
        for i, section in enumerate(guide):
            title = section.get("title") or {}
            if not (title.get("en-US") and title.get("pt-BR")):
                raise SystemExit(f"{where} section {i + 1} needs an en-US and a pt-BR title")
            listed += [w["work"] for w in section.get("works") or []]
        twice = sorted({w for w in listed if listed.count(w) > 1})
        unknown = sorted(set(listed) - works_of.get(f.stem, set()))
        missing = sorted(works_of.get(f.stem, set()) - set(listed))
        for label, ws in (("lists twice", twice), ("names works not by this author", unknown), ("leaves out", missing)):
            if ws:
                raise SystemExit(f"{where} {label}: {', '.join(ws)}")


def build_creators(b: Builder) -> None:
    """Catholic creators — directory + per-creator manifest.

    Each creator lives in `content/creators/<id>/`:
      - manifest.json   → CreatorManifest shape (without avatar/banner hashes)
      - avatar.webp     → optional 512x512 avatar (hashed via the image pipeline)
      - banner.webp     → optional 1600x900 hero (same pipeline)

    Live items (episodes, videos, articles) are NOT in the corpus — they live
    in SQLite, fetched at runtime from external feeds.
    """
    src = CONTENT / "creators"
    if not src.is_dir():
        return
    for cdir in sorted(src.iterdir()):
        if not cdir.is_dir():
            continue
        cid = cdir.name
        manifest_path = cdir / "manifest.json"
        if not manifest_path.exists():
            continue
        with manifest_path.open(encoding="utf-8") as fh:
            data = json.load(fh)

        avatar = cdir / "avatar.webp"
        if avatar.exists():
            ah, asize = b.write_blob(avatar.read_bytes())
            data["avatarHash"] = {"hash": ah, "size": asize}
        banner = cdir / "banner.webp"
        if banner.exists():
            bh, bsize = b.write_blob(banner.read_bytes())
            data["bannerHash"] = {"hash": bh, "size": bsize}

        data["id"] = f"creator/{cid}"

        h, size = b.write_json_blob(data)
        catalog_entry: dict[str, Any] = {"kind": "creator", "hash": h, "size": size}
        if isinstance(data.get("name"), dict):
            catalog_entry["name"] = data["name"]
        if "tags" in data:
            catalog_entry["tags"] = data["tags"]
        if isinstance(data.get("role"), str):
            catalog_entry["creatorRole"] = data["role"]
        if isinstance(data.get("languages"), list):
            catalog_entry["creatorLanguages"] = data["languages"]
        channels = data.get("channels") or []
        has_qa = any(
            isinstance(c, dict) and c.get("format") == "qa" for c in channels
        )
        if has_qa:
            catalog_entry["hasQa"] = True
        b.add_catalog(f"creator/{cid}", catalog_entry)


def _discover_langs(obj: Any) -> set[str]:
    """Find all language codes used as dict keys anywhere in obj."""
    found: set[str] = set()
    def walk(o: Any) -> None:
        if isinstance(o, dict):
            for k, v in o.items():
                if k in ALL_LANGS:
                    found.add(k)
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    walk(obj)
    return found


def _mime_for(p: Path) -> str:
    s = p.suffix.lower()
    return {
        ".webp": "image/webp",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".png": "image/png",
        ".md": "text/markdown",
        ".html": "text/html",
        ".css": "text/css",
        ".json": "application/json",
    }.get(s, "application/octet-stream")


def main(argv: list[str]) -> int:
    index_cache = None
    if "--index-cache" in argv:
        at = argv.index("--index-cache")
        index_cache = Path(argv[at + 1]).resolve()
        argv = argv[:at] + argv[at + 2 :]
    output = Path(argv[1]) if len(argv) > 1 else (ROOT / "_site" / "hearth" / "v2")
    output = output.resolve()
    print(f"[corpus] output: {output}")

    if not CONTENT.is_dir():
        print(f"error: {CONTENT} not found", file=sys.stderr)
        return 1

    output.mkdir(parents=True, exist_ok=True)
    b = Builder(output, index_cache)

    t0 = time.time()
    print("[corpus] practices...")
    build_practices(b)
    print("[corpus] chapters...")
    build_chapters(b)
    print("[corpus] authors...")
    authors = build_authors(b)
    print("[corpus] books...")
    build_books(b, authors)
    check_author_guides(b)
    print("[corpus] of (rebuilt missal corpus)...")
    build_missal(b)
    print("[corpus] liturgy of the hours...")
    build_loth(b)
    print("[corpus] divinum-officium...")
    build_do(b)
    print("[corpus] chants...")
    build_chants(b)
    build_chant_propers(b)
    print("[corpus] collections...")
    build_collections(b)
    print("[corpus] plan-of-life templates...")
    build_templates(b)
    print("[corpus] checkup...")
    build_checkup(b)
    print("[corpus] creators...")
    build_creators(b)
    b.finalize()
    elapsed = time.time() - t0

    catalog_size = (output / "catalog.json").stat().st_size
    blob_count = sum(1 for _ in b.blobs_dir.rglob("*") if _.is_file())
    print()
    print(f"[corpus] done in {elapsed:.1f}s")
    print(f"  items in catalog: {b.items_emitted}")
    print(f"  blobs written:    {b.blobs_written}")
    print(f"  blobs total:      {blob_count}")
    print(f"  bytes written:    {b.bytes_written:,}")
    print(f"  catalog.json:     {catalog_size:,} bytes")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
