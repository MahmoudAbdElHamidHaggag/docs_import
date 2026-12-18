#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PYTHON="$SCRIPT_DIR/.venv/bin/python"
TRANSLATOR="$SCRIPT_DIR/translate_mirror.py"
DEST_ROOT="/home/haggag/docs_import/w3shools-arabic"
PROGRESS_PATH="$SCRIPT_DIR/w3schools_translation_progress.json"

if [[ ! -x "$PYTHON" ]]; then
    printf '[error] Python environment not found: %s\n' "$PYTHON" >&2
    exit 1
fi

"$PYTHON" - "$TRANSLATOR" "$DEST_ROOT" "$PROGRESS_PATH" <<'PY'
import json
import os
import sys
import time
from pathlib import Path

translator = os.path.realpath(sys.argv[1])
dest_root = Path(sys.argv[2])
progress_path = Path(sys.argv[3])

if not dest_root.is_dir():
    print(f"[error] Output directory not found: {dest_root}", file=sys.stderr)
    sys.exit(1)
if not progress_path.is_file():
    print(f"[error] Progress file not found: {progress_path}", file=sys.stderr)
    sys.exit(1)

try:
    progress = json.loads(progress_path.read_text(encoding="utf-8"))
except (OSError, json.JSONDecodeError) as exc:
    print(f"[error] Could not read progress file: {exc}", file=sys.stderr)
    sys.exit(1)

running_pids = []
for entry in Path("/proc").iterdir():
    if not entry.name.isdigit():
        continue
    try:
        args = [os.fsdecode(arg) for arg in (entry / "cmdline").read_bytes().split(b"\0") if arg]
    except OSError:
        continue
    if (
        len(args) > 1
        and os.path.realpath(args[1]) == translator
        and str(progress_path) in args
    ):
        running_pids.append(entry.name)

done = 0
total = 0
for page in dest_root.rglob("*.html"):
    try:
        size = page.stat().st_size
        head = (
            page.read_text(encoding="utf-8", errors="replace")[:500]
            if size < 1200 or size == 6885
            else ""
        )
    except OSError:
        continue

    if size < 1200 and (
        "HTTrack" in head
        or 'HTTP-EQUIV="Refresh"' in head
        or "refresh" in head.lower()
    ):
        continue
    if "Made with Frappe Builder" in head and size == 6885:
        continue

    total += 1
    relative_path = page.relative_to(dest_root).as_posix()
    if progress.get(relative_path) == "done_v2":
        done += 1

pending = max(total - done, 0)
percent = done * 100 / total if total else 100
state = f"RUNNING (PID {', '.join(running_pids)})" if running_pids else "NOT RUNNING"
print(f"Translation: {state}")
print(f"Completed pages: {done:,} / {total:,} ({percent:.1f}%)")
print(f"Pages remaining: {pending:,}")
print(f"Last saved checkpoint: {int(time.time() - progress_path.stat().st_mtime)} seconds ago")
PY
