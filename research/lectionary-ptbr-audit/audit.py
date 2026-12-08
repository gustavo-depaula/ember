"""Compare the Portuguese lectionary in content/missal/lectionary with the daily liturgy
(Liturgia Diária, the CNBB's text), as three sites publish it: Edições CNBB, Canção Nova and
Paulus, the booklet's publisher. Each edits punctuation its own way, and each has slips of its
own, so only a difference every site shows is taken as ours.

    python3 research/lectionary-ptbr-audit/audit.py fetch cancaonova 2024-01-01
    python3 research/lectionary-ptbr-audit/audit.py fetch paulus 2024-01-01
    python3 research/lectionary-ptbr-audit/audit.py compare > report.txt
    python3 research/lectionary-ptbr-audit/audit.py apply
    python3 research/lectionary-ptbr-audit/audit.py lint

Edições CNBB's API (api-liturgia.edicoescnbb.com.br/contents/in/date/YYYY-MM-DD) answers only
its own site, so its days were read in a browser on liturgiadiaria.edicoescnbb.com.br and saved
one file per date as cnbb/<date>.json. apply writes only small corrections and leaves the rest
of the report for a reading by eye; lint lists slips that need no source to see.

The pages are cached outside the repository (~/.cache/ember/liturgia-diaria): the CNBB's text
is theirs, and only the corrections it settles enter content/.

Each reading of a page is matched to the lectionary passages that share its wording, whatever
day the corpus files them under, and each passage is diffed against the stretch of the reading
it covers. Verse numbers, the kind of quotation mark and dash, and the reading's incipit
("Naquele tempo,") are not counted as differences.
"""

import difflib
import html
from collections import Counter
import json
import re
import sys
import time
import urllib.request
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path

root = Path(__file__).resolve().parents[2]
cache = Path.home() / ".cache/ember/liturgia-diaria"
lectionary = root / "content/missal/lectionary"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (lectionary check)"})
    return urllib.request.urlopen(req, timeout=30).read()


def fetch(source: str, since: str) -> None:
    """Every day's page a source lists in its sitemaps, last changed on `since` or later.
    Neither site answers a date asked of its front page, so the pages are found through the
    sitemaps; a reading is matched by its words, not its date."""
    site = sources[source]
    folder = cache / source
    folder.mkdir(parents=True, exist_ok=True)
    index = get(site["sitemaps"]).decode()
    pages = []
    for sitemap in sorted(set(re.findall(site["sitemap"], index))):
        xml = get(sitemap).decode().replace("<![CDATA[", "").replace("]]>", "")
        pages += re.findall(r"<loc>([^<]+)</loc>\s*<lastmod>(\d{4}-\d\d-\d\d)", xml)
        time.sleep(1)
    pages = sorted({(url, day) for url, day in pages if day >= since}, key=lambda p: p[1])
    for n, (url, day) in enumerate(pages):
        path = folder / f"{day}_{url.rstrip('/').rsplit('/', 1)[-1]}.html"
        if path.exists():
            continue
        path.write_bytes(get(url))
        time.sleep(1)
        if n % 100 == 0:
            print(f"{source} {n}/{len(pages)}", file=sys.stderr)
    print(f"{source}: {len(list(folder.glob('*.html')))} pages", file=sys.stderr)


def cancaonova_readings(page: str) -> list[tuple[str, str]]:
    """Canção Nova: one tab per reading, verse numbers in <strong>, the psalm's refrain first."""
    out = []
    for m in re.finditer(r'<div id="liturgia-(\d+)" class="tab-pane[^"]*">(.*?)(?=<div id="liturgia-\d+"|<div class="(?:sharedaddy|cn-[^"]*)|Conferência Nacional dos Bispos)', page, re.S):
        body = m.group(2)
        body = re.sub(r"<div class=\"embeds-audio\">.*?</div>", "", body, flags=re.S)
        # Verse numbers mark where the reading's text starts, after its heading and announcement.
        body = re.sub(r"<strong>\s*\d+[a-z]?\s*</strong>", " \u00a7 ", body)
        body = re.sub(r"<br\s*/?>|</p>", "\n", body)
        body = html.unescape(re.sub(r"<[^>]+>", "", body))
        lines = [l.strip() for l in body.split("\n") if l.strip()]
        heading = lines[0] if lines else ""
        text = "\n".join(lines)
        if "\u00a7" in text:
            text = text[text.index("\u00a7") :]
        elif heading.startswith(("Responsório", "Salmo")):
            # A psalm: its stanzas, without the heading and the refrain that opens and repeats.
            dashed = [l for l in lines if re.match(r"[-—–]", l)]
            refrain = dashed[0] if dashed else None
            text = "\n".join(re.sub(r"^[-—–]\s*", "", l) for l in dashed if l != refrain)
        # The people's reply and the closing dialogue are not the reading.
        text = re.sub(r"^\s*[—–-]\s*(Palavra d|Graças a Deus|Glória a vós).*$", "", text, flags=re.M)
        out.append((heading, text.replace("\u00a7", " ")))
    return out


def paulus_readings(page: str) -> list[tuple[str, str]]:
    """Paulus: a subtitle per reading, verse numbers in <sup>, a psalm's stanzas numbered with
    its lines parted by " / " and its refrain in bold."""
    out = []
    parts = re.split(r'<div class="subtitulo-liturgia">', page)[1:]
    for part in parts:
        part = re.split(r"Reflexão:|<div class=\"(?:redes-sociais|navegacao)", part)[0]
        heading = html.unescape(re.sub(r"<[^>]+>", "", part.split("</div>", 1)[0])).strip()
        body = part.split("</div>", 1)[1] if "</div>" in part else ""
        psalm = heading.lower().startswith("salmo")
        if psalm:
            body = re.sub(r"<strong>.*?</strong>", "", body, flags=re.S)  # the refrain
        body = re.sub(r"<sup>\s*\d+[a-z]?\s*</sup>", " \u00a7 ", body)
        body = re.sub(r"<br\s*/?>|</p>", "\n", body)
        text = html.unescape(re.sub(r"<[^>]+>", "", body))
        if "\u00a7" in text:
            text = text[text.index("\u00a7") :]
        if psalm:
            text = re.sub(r"(?m)^\s*\d+\.\s*", "", text)
            text = re.sub(r"\s*/\s*", " ", text)
            text = re.sub(r"\s*[–—-]\s*R\.?\s*$", "", text, flags=re.M)
        # "– Palavra do Senhor." and "– Palavra da salvação." close the reading.
        text = re.sub(r"\s*[–—-]\s*Palavra d[oa] (Senhor|[Ss]alvação)\.?.*", "", text, flags=re.S)
        out.append((heading, text.replace("\u00a7", " ")))
    return out


def cnbb_readings(page: str) -> list[tuple[str, str]]:
    """Edições CNBB: the day as JSON, its body HTML with a heading per reading, verse numbers
    in narrow red cells and the sense lines broken with <br>."""
    body = json.loads(page)["content"]["body"]
    out = []
    head = r'<font color="red">(?:<center>)?(?=PRIMEIRA|SEGUNDA|EVANGELHO|Salmo|Aclama)|<h3 class="title-leitura">'
    for part in re.split(head, body)[1:]:
        heading = html.unescape(re.sub(r"<[^>]+>", "", re.split(r"</(?:center|font|h3)>", part, maxsplit=1)[0])).strip()
        if heading.startswith("Aclama"):
            continue
        # The psalm's refrain, its V./R. cues and the closing acclamation are not the reading.
        text = re.sub(r'<div class="refrao_salmo">.*?</div>', " ", part, flags=re.S)
        text = re.sub(r'<font color="[^"]*">(?:\s|&nbsp;)*[RV]\.(?:\s|&nbsp;)*</font>', " ", text)
        text = re.sub(r'<span class="tabulacao negrito">.*?</span>', " ", text, flags=re.S)
        # Each verse sits in a row whose narrow red cell holds its number, or nothing for an incipit.
        cell = r'<div style="text-align: left; min-width: 30px[^"]*">(?:\s|<br>|\d+[a-z]?)*</div>'
        text = re.sub(cell, " \u00a7 ", text)
        text = html.unescape(re.sub(r"<[^>]+>", " ", text))
        if "\u00a7" not in text:
            continue
        text = text[text.index("\u00a7") :].replace("\u00a7", " ")
        # Where the closing acclamation is not marked up, it is the last words of the text.
        text = re.sub(r"\s*Palavra (?:do Senhor|da Salvação)\.?\s*$", "", text)
        out.append((heading, text))
    return out


sources = {
    "cancaonova": {
        "sitemaps": "https://liturgia.cancaonova.com/pb/sitemap_index.xml",
        "sitemap": r"<loc>([^<]*liturgia-sitemap\d*\.xml)</loc>",
        "readings": cancaonova_readings,
    },
    "paulus": {
        "sitemaps": "https://www.paulus.com.br/portal/sitemap_index.xml",
        "sitemap": r"(https://www\.paulus\.com\.br/portal/liturgiadiaria-sitemap\d*\.xml)",
        "readings": paulus_readings,
    },
    # Its API answers only the site's own pages, so the days come from a browser on the site,
    # saved as cnbb/<date>.json; there is no fetch for it here.
    "cnbb": {"readings": cnbb_readings, "glob": "*.json"},
}


def norm(text: str) -> str:
    # A soft hyphen, a psalm's chanting marks (†, *) and a verse number left in the text are
    # the page's typesetting, not the reading.
    text = re.sub(r"\u00ad|[†*]", "", text)
    text = re.sub(r"(?<![\w,])\d{1,3}[a-z]?(?=\s+[A-ZÀ-Ú“\"'])", " ", text)
    text = re.sub(r"[“”«»„\"]", '"', text)
    text = re.sub(r"[‘’`´]", "'", text)
    text = re.sub(r"\s*[–—]\s*|\s+-\s+", " — ", text)
    text = text.replace(" ", " ")
    return re.sub(r"\s+", " ", text).strip()


def tokens(text: str) -> list[str]:
    return re.findall(r"[\wÀ-ÿ]+(?:-[\wÀ-ÿ]+)*|[^\s\w]", norm(text))


def words(toks: list[str]) -> list[str]:
    return [t.lower() for t in toks if re.match(r"[\wÀ-ÿ]", t)]


token_rx = re.compile(r"[\wÀ-ÿ]+(?:-[\wÀ-ÿ]+)*|(?<=\s)-(?=\s)|[^\s\w]")


def spanned(text: str) -> list[tuple[str, int, int]]:
    """Tokens as tokens() makes them, each with where it stands in `text`."""
    out = []
    for m in token_rx.finditer(text):
        t = m.group()
        t = '"' if t in "“”«»„\"" else "'" if t in "‘’`´" else "—" if t in "–—-" else t
        out.append((t, m.start(), m.end()))
    return out


def passages():
    """The Portuguese lectionary as the passages read: a reading's paragraphs, or a psalm's
    stanzas without its refrain, under one part, cycle and alternative. Each token keeps the
    string it came from, so a correction can be written back."""
    for file in sorted(lectionary.glob("*.json")):
        data = json.loads(file.read_text(encoding="utf-8"))
        groups: dict[tuple, list] = {}
        for n, item in enumerate(data.get("items", [])):
            blocks = item.get("text", {}).get("pt-BR")
            if not item.get("part") or item.get("role") not in (None, "verse") or not isinstance(blocks, list):
                continue
            key = (item["part"], str(item.get("cycle", "")), str(item.get("alt", "")), str(item.get("from", "")))
            group = groups.setdefault(key, [])
            for b, block in enumerate(blocks):
                # The text read, not its title, summary, announcement or closing.
                if not isinstance(block, dict) or block.get("k") != "p" or block.get("role"):
                    continue
                for l, line in enumerate(block.get("lines", [])):
                    for k, part in enumerate(line if isinstance(line, list) else [line]):
                        if isinstance(part, str):
                            where = (file, n, b, l, k if isinstance(line, list) else None)
                            group += [(t, where, a, z) for t, a, z in spanned(part)]
        for (part, cycle, alt, frm), toks in groups.items():
            if len(words([t for t, *_ in toks])) >= 12:
                label = ":".join(x for x in (part, cycle, alt and f"alt-{alt}", frm and f"from-{frm}") if x)
                yield f"{file.stem} {label}", [t for t, *_ in toks], [r for _, *r in toks]


def shingles(ws: list[str], k: int = 5) -> set[tuple[str, ...]]:
    return {tuple(ws[i : i + k]) for i in range(len(ws) - k + 1)}


def analyse():
    """Each passage against every source's reading of it. A difference every source shows is
    most likely ours; one only a source shows is likely that source's own editing."""
    corpus = list(passages())
    index = defaultdict(set)
    for i, (_, toks, _refs) in enumerate(corpus):
        for s in shingles(words(toks)):
            index[s].add(i)
    # passage -> difference -> {source: a page that shows it}
    found: dict[str, dict[tuple, dict[str, str]]] = defaultdict(lambda: defaultdict(dict))
    met: dict[str, set[str]] = defaultdict(set)
    seen = set()
    for source, site in sources.items():
        for path in sorted((cache / source).glob(site.get("glob", "*.html"))):
            page = path.read_text(encoding="utf-8", errors="replace")
            for heading, text in site["readings"](page):
                otoks = tokens(text)
                ows = words(otoks)
                if len(ows) < 12 or (source, " ".join(ows)) in seen:
                    continue
                seen.add((source, " ".join(ows)))
                hits = defaultdict(int)
                for sh in shingles(ows):
                    for i in index.get(sh, ()):
                        hits[i] += 1
                for i, count in hits.items():
                    cid, ctoks, _refs = corpus[i]
                    cws = words(ctoks)
                    # The same passage: most of each is in the other. An overlapping pericope
                    # of another day is left out; it is checked where it is read whole.
                    if count < 0.8 * max(1, len(cws) - 4) or count < 0.8 * max(1, len(ows) - 4):
                        continue
                    met[cid].add(source)
                    for diff in differences(ctoks, otoks):
                        found[cid][diff].setdefault(source, f"{path.stem[:10]} {heading[:50]}")
    return corpus, found, met


def compare() -> None:
    corpus, found, met = analyse()
    order = {"words": 0, "incipit": 1, "punct": 2, "case": 3}
    for cid in sorted(found):
        diffs = sorted(found[cid].items(), key=lambda d: (order[d[0][0]], d[0][1]))
        print(f"{cid}  (read on {', '.join(sorted(met[cid]))})")
        for (kind, at, _end, ctx, ours, theirs, _toks), where in diffs:
            agree = "all" if len(where) == len(met[cid]) > 1 else "+".join(where)
            print(f"    [{kind}] [{agree}] …{ctx} ⟨{ours}⟩ → ⟨{theirs}⟩   ({next(iter(where.values()))})")
        print()
    print(
        f"{len(met)} of {len(corpus)} passages found in a source "
        f"({', '.join(f'{n} in {k}' for k, n in sorted(Counter(len(v) for v in met.values()).items()))} sources); "
        f"{len(found)} with differences",
        file=sys.stderr,
    )


def differences(ctoks: list[str], otoks: list[str]):
    """Where our passage differs from the stretch of the official reading it covers."""
    sm = difflib.SequenceMatcher(None, words(otoks), words(ctoks), autojunk=False)
    blocks = [b for b in sm.get_matching_blocks() if b.size]
    widx = [j for j, t in enumerate(otoks) if re.match(r"[\wÀ-ÿ]", t)]
    lo, hi = widx[blocks[0].a], widx[blocks[-1].a + blocks[-1].size - 1]
    window = otoks[lo : hi + 2]
    ops = difflib.SequenceMatcher(None, ctoks, window, autojunk=False).get_opcodes()
    for n, (op, a1, a2, b1, b2) in enumerate(ops):
        if op == "equal":
            continue
        # The incipit and a trailing mark are the reading's frame, not its text.
        if n == 0 and op == "delete" or n == len(ops) - 1 and op == "insert":
            continue
        ours, theirs = " ".join(ctoks[a1:a2]), " ".join(window[b1:b2])
        kind = (
            "incipit" if a1 < 20
            else "punct" if not words([*ctoks[a1:a2], *window[b1:b2]])
            else "case" if ours.lower() == theirs.lower()
            else "words"
        )
        yield (kind, a1, a2, " ".join(ctoks[max(0, a1 - 6) : a1]), ours, theirs, tuple(window[b1:b2]))


def render(toks: tuple[str, ...]) -> str:
    out = ""
    for t in toks:
        out += t if not out or re.fullmatch(r"[,.;:!?)]", t) or out.endswith("(") else " " + t
    return out


def apply() -> None:
    """Write back the differences every source agrees on, where the correction is small and
    plain: a few words or marks, no quotation mark or dash (each site sets those its own way),
    and no stretch of verses (a day may read fewer). The rest stay in the report."""
    corpus, found, met = analyse()
    edits: dict[tuple, list[tuple[int, int, str]]] = defaultdict(list)
    applied = skipped = 0
    for i, (cid, ctoks, refs) in enumerate(corpus):
        agreed = [
            d for d, where in found.get(cid, {}).items()
            if len(where) == len(met[cid]) >= 2 and d[0] in ("words", "punct", "case")
        ]
        # Two readings of a day that disagree on the same words leave them as they are.
        starts = defaultdict(int)
        for d in agreed:
            starts[d[1]] += 1
        # Two differences a few words apart are one change the diff split in two: "O Senhor
        # jurou" for "Jurou o Senhor" is an insert and a delete, and half of it is a new slip.
        spans = sorted((d[1], d[2]) for d in agreed)
        crowded = {
            a for (a, b), (c, _) in zip(spans, spans[1:]) if c - b <= 3
        } | {c for (_, b), (c, _) in zip(spans, spans[1:]) if c - b <= 3}
        for kind, a1, a2, _ctx, _ours, _theirs, theirs in agreed:
            ours = ctoks[a1:a2]
            near = {*ctoks[max(0, a1 - 1) : a1], *ctoks[a2 : a2 + 1]}
            similar = difflib.SequenceMatcher(None, " ".join(ours).lower(), " ".join(theirs).lower()).ratio()
            if (
                starts[a1] > 1
                or kind == "words" and a1 in crowded
                # A verse number the page left in the text.
                or any(re.search(r"\d", t) for t in theirs)
                # Words that end a sentence are the edge of a day's cut, not a slip.
                or kind == "words" and {".", "!", "?"} & {*ours} - {*theirs}
                or a1 == 0
                or {'"', "'", "—", "(", ")"} & {*ours, *theirs}
                # Where a stop goes beside a closing quotation mark is each site's own style.
                or kind == "punct" and {'"', "'"} & near
                # A few words, and like ours: a different line is a different verse, not a slip.
                or len(ours) > 4
                or len(theirs) > 4
                or kind == "words" and ours and theirs and similar < 0.5
                or kind == "words" and len(words([*ours, *theirs])) > 3 and not (ours and theirs)
            ):
                skipped += 1
                continue
            if a2 > a1:
                where = {refs[j][0] for j in range(a1, a2)}
                if len(where) > 1:
                    skipped += 1
                    continue
                (place,) = where
                start, end = refs[a1][1], refs[a2 - 1][2]
            else:
                place, start = refs[a1 - 1][0], refs[a1 - 1][2]
                end = start
            text = render(theirs)
            edits[place].append((start, end, text, a2 > a1, bool(theirs) and not re.match(r"[\wÀ-ÿ]", theirs[0])))
            applied += 1
    files: dict[Path, dict] = {}
    for (file, n, b, l, k), changes in edits.items():
        data = files.setdefault(file, json.loads(file.read_text(encoding="utf-8")))
        line = data["items"][n]["text"]["pt-BR"][b]["lines"][l]
        s = line[k] if k is not None else line
        for start, end, text, replacing, attached in sorted(changes, reverse=True):
            if not text:  # a deletion takes the space before it
                while start > 0 and s[start - 1] == " ":
                    start -= 1
            elif attached:  # a mark sits on the word before it
                while start > 0 and s[start - 1] == " ":
                    start -= 1
            elif start > 0 and s[start - 1] not in " \"“‘'(":
                text = " " + text
            s = s[:start] + text + s[end:]
        if k is not None:
            line[k] = s
        else:
            data["items"][n]["text"]["pt-BR"][b]["lines"][l] = s
    for file, data in files.items():
        file.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{applied} corrections in {len(files)} files; {skipped} left for review", file=sys.stderr)


# Slips of typing and import that need no source to see.
slips = {
    # "ensinando E. À sua volta" for "ensinando. E à sua volta": the stop slid past the next word.
    "full stop after a capital conjunction": r"[a-zà-ú,] (?:E|O|A|Os|As|Mas|Que|Pois|Então|Porque|Quando|Não|Eu|Ele|Ela|Eles|Se|Por|Nós|Vós|Tu|Isto|Este|Esta|Já|Assim|Depois)\. [A-ZÀ-Ú]",
    "double then single quote": r"\"'|'\"(?=\w)",
    "space before punctuation": r"\w [,.;:!?](?!\.)",
    "doubled word": r"\b(\w{2,}) \1\b",
    "punctuation doubled": r"[,;:]{2}|\.\.(?!\.)|,\.|\.,",
    "lower case after a full stop": r"[a-zà-ú]{2}\. [a-zà-ú]",
    "letter glued to a punctuation mark": r"[a-zà-ú][,;:][A-Za-zÀ-ú]",
}


def lint() -> None:
    counts = defaultdict(int)
    for file in sorted(lectionary.glob("*.json")):
        data = json.loads(file.read_text(encoding="utf-8"))
        for n, item in enumerate(data.get("items", [])):
            blocks = item.get("text", {}).get("pt-BR")
            if not isinstance(blocks, list):
                continue
            text = " ".join(
                part
                for block in blocks
                if isinstance(block, dict)
                for line in block.get("lines", [])
                for part in (line if isinstance(line, list) else [line])
                if isinstance(part, str)
            )
            # A quotation's marks should pair up.
            found = [(name, m) for name, rx in slips.items() for m in re.finditer(rx, text)]
            if text.count('"') % 2:
                found.append(("unpaired double quote", None))
            if text.count("“") != text.count("”"):
                found.append(("unpaired curly quote", None))
            for name, m in found:
                counts[name] += 1
                at = f"…{text[max(0, m.start() - 40) : m.end() + 40]}…" if m else ""
                print(f"{file.stem}#{n} [{name}] {at}")
    print(dict(counts), file=sys.stderr)


if __name__ == "__main__":
    cmd, *args = sys.argv[1:]
    {"fetch": fetch, "compare": compare, "apply": apply, "lint": lint}[cmd](*args)
