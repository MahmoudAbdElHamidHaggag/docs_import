# W3Schools Arabic translation

The translator uses the existing local CTranslate2 model, virtual environment,
translation cache, and progress file. It does not need network access or a
second copy of the model.

Run from any directory:

```bash
bash /home/haggag/docs_import/frappe-docs-translator/run_w3schools_translation.sh
```

Check the current progress:

```bash
bash /home/haggag/docs_import/frappe-docs-translator/show_w3schools_translation_progress.sh
```

The launcher resumes from the saved progress and refuses to start if another
`translate_mirror.py` process is already running. It uses batches of 50 pages,
32 strings per model batch, and four CPU inference threads. Optional arguments
are passed through to `translate_mirror.py`, for example `--limit 100` for a
small test run or `--refresh` to recopy the source mirror.
