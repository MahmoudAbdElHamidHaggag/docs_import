#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
PYTHON="$SCRIPT_DIR/.venv/bin/python"
TRANSLATOR="$SCRIPT_DIR/translate_mirror.py"
SOURCE_ROOT="/home/haggag/docs_import/w3shools/www.w3schools.com"
DEST_ROOT="/home/haggag/docs_import/w3shools-arabic"
CACHE_PATH="$SCRIPT_DIR/w3schools_translation_cache.json"
PROGRESS_PATH="$SCRIPT_DIR/w3schools_translation_progress.json"

for required_path in "$PYTHON" "$TRANSLATOR" "$SOURCE_ROOT"; do
    if [[ ! -e "$required_path" ]]; then
        printf '[error] Required path not found: %s\n' "$required_path" >&2
        exit 1
    fi
done

if ! "$PYTHON" - "$TRANSLATOR" <<'PY'
import os
import sys
from pathlib import Path

target = os.path.realpath(sys.argv[1])
for entry in Path("/proc").iterdir():
    if not entry.name.isdigit():
        continue
    try:
        argv = (entry / "cmdline").read_bytes().split(b"\0")
    except OSError:
        continue
    if len(argv) > 1 and os.fsdecode(argv[1]) and os.path.realpath(os.fsdecode(argv[1])) == target:
        print(f"[error] Translation is already running (PID {entry.name}); refusing to start a second copy.", file=sys.stderr)
        print("[info] Check progress with: bash /home/haggag/docs_import/frappe-docs-translator/show_w3schools_translation_progress.sh", file=sys.stderr)
        sys.exit(1)
PY
then
    exit 1
fi

exec "$PYTHON" "$TRANSLATOR" \
    --source-root "$SOURCE_ROOT" \
    --dest-root "$DEST_ROOT" \
    --cache-path "$CACHE_PATH" \
    --progress-path "$PROGRESS_PATH" \
    --batch-size 50 \
    --intra-threads 4 \
    --translation-batch-size 32 \
    --cache-batch-size 256 \
    "$@"
