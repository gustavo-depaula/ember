#!/bin/sh
# Redraw one part of an accepted card (an object drawn wrong, not a face) with Codex image generation,
# keeping the rest of the card, and log the run. Faces go through edit-face.sh instead.
# Usage (repo root): research/holy-card-faces/edit-region.sh <card-id> "<what to redraw, and how>"
# Edits the card as it is in content/saints/ and writes drafts/<card-id>.png.
id=$1; change=$2
dir=research/holy-card-faces
mkdir -p "$dir/drafts" "$dir/.base"
cp "content/saints/$id.png" "$dir/.base/$id.png"
before=$(git hash-object "$dir/drafts/$id.png" 2>/dev/null)
cat <<PROMPT | codex exec -s workspace-write -C "$PWD" --skip-git-repo-check -i "$dir/.base/$id.png" -- - 2>&1 | tail -3
The attached image is a holy card. Edit it with your image generation tool, changing ONLY what is described below. Keep everything else the same: the frame, illuminated initial, borders, every figure and face, clothing, the rest of the room, the composition, 1024x1536, and the same late-19th-century chromolithograph rendering, so the redrawn part looks painted by the same hand.
Redraw: $change
No text anywhere except the initial. Save the result to $dir/drafts/$id.png. Do not modify any other file.
PROMPT
python3 -c 'import json,sys,datetime; print(json.dumps({"at": datetime.datetime.now().isoformat(timespec="seconds"), "card": sys.argv[1], "kind": "edit", "change": sys.argv[2], "draft": sys.argv[3]}, ensure_ascii=False))' \
  "$id" "$change" "$(git hash-object "$dir/drafts/$id.png" 2>/dev/null)" >> "$dir/log.jsonl"
# Codex exits 0 even when its image tool is out of quota, so a draft that didn't change is the only sign of failure.
[ "$(git hash-object "$dir/drafts/$id.png" 2>/dev/null)" = "$before" ] && { echo "FAILED: $id (no new draft; Codex image quota?)" >&2; exit 1; }
exit 0
