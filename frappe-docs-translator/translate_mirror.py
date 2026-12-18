#!/usr/bin/env python3
"""Offline English-to-Arabic translator and static-link fixer for mirrored docs.

The source mirror is never modified. By default it uses the original Frappe
paths, and --source-root/--dest-root make it usable for another HTTrack mirror.
"""

from __future__ import annotations

import argparse
import copy
import json
import os
import re
import shutil
import sys
import time
from pathlib import Path
from typing import Dict, List, Optional, Set, Tuple
from urllib.parse import unquote

import ctranslate2
from bs4 import BeautifulSoup, Comment, NavigableString, Tag
from transformers import AutoTokenizer

SRC_ROOT = Path("/home/haggag/docs_import/frappe-docs/docs.frappe.io")
DST_ROOT = Path("/home/haggag/docs_import/frappe-docs-translated")
TRANSLATOR_DIR = Path(__file__).resolve().parent
CACHE_PATH = TRANSLATOR_DIR / "translation_cache.json"
PROGRESS_PATH = TRANSLATOR_DIR / "translation_progress.json"
CT2_MODEL_DIR = TRANSLATOR_DIR / "ct2_opus_en_ar_int8"
HF_MODEL_ID = "Helsinki-NLP/opus-mt-tc-big-en-ar"

# Priority order: framework and erpnext first, then the remaining sections.
DOC_SECTIONS = [
    "framework",
    "erpnext",
    "hr",
    "cloud",
    "lending",
    "raven",
    "crm",
    "helpdesk",
    "wiki",
    "books",
    "education",
    "learning",
    "insights",
    "partner-guide",
    "drive",
    "school",
    "enterprise",
    "builder",
    "gantt",
    "customer-guide",
]

# Multi-word phrases are matched before single tokens (longest-first).
CASE_INSENSITIVE_TERMS = [
    "Frappe Framework",
    "Frappe Drive",
    "Frappe Cloud",
    "Frappe HR",
    "Frappe Books",
    "Frappe Lending",
    "Frappe School",
    "Frappe UI",
    "Frappe CRM",
    "Frappe Helpdesk",
    "Frappe Wiki",
    "ERPNext",
    "Frappe",
    "DocTypes",
    "DocType",
    "APIs",
    "API",
    "CRM",
    "HR",
]

CASE_SENSITIVE_TERMS = [
    "W3Schools",
    "W3.CSS",
    "JavaScript",
    "TypeScript",
    "Python",
    "Bootstrap",
    "jQuery",
    "NodeJS",
    "React",
    "Angular",
    "MongoDB",
    "PostgreSQL",
    "SQLite",
    "MySQL",
    "PHP",
    "Python",
    "Ruby",
    "Django",
    "C++",
    "C#",
    "XML",
    "XPath",
    "SQL",
    "XSLT",
    "AJAX",
    "SVG",
    "DOM",
    "HTTP",
    "HTTPS",
    "TCP",
    "IP",
    "AI",
    "Git",
    "Kotlin",
    "Swift",
    "Raven",
    "Print Designer",
    "Customer Guide",
    "Partner Guide",
    "Docker Compose",
    "ProseMirror",
    "NextCloud",
    "OwnCloud",
    "TipTap",
    "Framework",
    "Helpdesk",
    "Insights",
    "Education",
    "Learning",
    "Lending",
    "Builder",
    "ChatGPT",
    "GitHub",
    "Ubuntu",
    "Debian",
    "Docker",
    "Claude",
    "macOS",
    "Raven",
    "Drive",
    "Books",
    "Cloud",
    "Wiki",
    "Gantt",
    "Bench",
    "Desk",
    "Hooks",
    "Hook",
    "CRDT",
    "REST",
    "MIME",
    "H264",
    "H265",
    "AV1",
    "URLs",
    "URL",
    "HTML",
    "CSS",
    "JSON",
    "PDF",
    "YJS",
    "LLMs",
    "Ctrl",
]

SKIP_TAGS = {"pre", "code", "kbd", "samp", "script", "style", "svg", "noscript"}
INLINE_OPAQUE_TAGS = {"code", "kbd", "samp", "img", "br", "svg"}
INLINE_WRAP_TAGS = {"a", "strong", "b", "em", "i", "u", "span", "small", "mark"}
BLOCK_TAGS = {
    "p",
    "li",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "summary",
    "td",
    "th",
    "blockquote",
    "figcaption",
    "dt",
    "dd",
}

RTL_WIKI_CSS = """
<style id="rtl-translation-overrides">
  html[dir="rtl"] body {
    font-family: "Segoe UI", Tahoma, "Noto Sans Arabic", Arial, sans-serif;
  }
  html[dir="rtl"] pre,
  html[dir="rtl"] pre code,
  html[dir="rtl"] code,
  html[dir="rtl"] kbd,
  html[dir="rtl"] samp {
    direction: ltr !important;
    unicode-bidi: isolate;
    text-align: left !important;
  }
  html[dir="rtl"] pre {
    overflow-x: auto;
    position: relative;
  }
  .local-copy-code-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    padding: 0.15rem 0.5rem;
    font-size: 12px;
    border-radius: 4px;
    border: 1px solid var(--outline-gray-2, #d4d4d8);
    background: var(--surface-base, #ffffff);
    color: var(--ink-gray-7, #3f3f46);
    cursor: pointer;
    opacity: 0.85;
  }
  .local-copy-code-btn:hover {
    opacity: 1;
  }
</style>
"""

RTL_INDEX_CSS = """
<style id="rtl-index-overrides">
  html[dir="rtl"] body {
    font-family: "Segoe UI", Tahoma, "Noto Sans Arabic", Arial, sans-serif;
  }
  html[dir="rtl"] .fb-66a6daa1,
  html[dir="rtl"] .fb-a411787b,
  html[dir="rtl"] .fb-4d83b2a0 {
    text-align: right !important;
  }
  html[dir="rtl"] .fb-d5084ef4 {
    align-items: flex-start;
  }
</style>
"""


def build_term_pattern() -> Tuple[re.Pattern, Dict[str, str]]:
    """Build combined regex for protected terms and canonical casing map."""
    ci_map = {t.lower(): t for t in CASE_INSENSITIVE_TERMS}
    cs_set = set(CASE_SENSITIVE_TERMS)

    all_terms = sorted(
        set(CASE_INSENSITIVE_TERMS + CASE_SENSITIVE_TERMS),
        key=len,
        reverse=True,
    )
    parts = []
    for term in all_terms:
        esc = re.escape(term)
        if term in cs_set and term.lower() not in ci_map:
            parts.append(rf"\b{esc}\b")
        else:
            parts.append(rf"(?i:\b{esc}\b)")
    return re.compile("|".join(parts)), ci_map


TERM_PATTERN, CI_TERM_MAP = build_term_pattern()


def is_stub_or_404(path: Path) -> bool:
    """Return True if an HTML file is an HTTrack redirect stub or a Builder 404 page."""
    try:
        sz = path.stat().st_size
        head = path.read_text(encoding="utf-8", errors="replace")[:500]
    except OSError:
        return True
    if sz < 1200 and ("HTTrack" in head or "HTTP-EQUIV=\"Refresh\"" in head or "refresh" in head.lower()):
        return True
    if "Made with Frappe Builder" in head and sz == 6885:
        return True
    return False


def rel_to_root(html_path: Path, root: Path) -> str:
    """Compute relative path prefix from html_path's directory back to root."""
    rel = os.path.relpath(root, html_path.parent)
    return "" if rel == "." else rel.replace("\\", "/") + "/"


def fix_url_value(url: str, html_path: Path, dst_root: Path) -> str:
    """Rewrite root-relative URLs and known broken section entry links to relative paths."""
    if not url:
        return url
    low = url.lower()
    if low.startswith(("http://", "https://", "mailto:", "tel:", "javascript:", "data:", "#")):
        if url == "https://frappe.io/files/cloud.png":
            return rel_to_root(html_path, dst_root) + "files/cloud.png"
        return url
    if url.startswith(("getAIUrl", "${")):
        return url

    prefix = rel_to_root(html_path, dst_root)

    # Convert any root-relative URL (/...) into a true relative path.
    if url.startswith("/"):
        stripped = url.lstrip("/")
        if stripped == "":
            return prefix + "index.html"
        return prefix + stripped

    # Split query/fragment if present.
    frag = ""
    base_url = url
    for sep in ("#", "?"):
        if sep in base_url:
            idx = base_url.index(sep)
            frag = base_url[idx:] + frag
            base_url = base_url[:idx]

    # Fix known HTTrack/Frappe broken paths.
    if base_url == "github.com/frappe/drive/issues/new.html":
        return "https://github.com/frappe/drive/issues/new"
    if base_url == "frappecloud.com/index.html":
        return "https://frappecloud.com"

    # Resolve relative target against dst_root to normalize entry links.
    resolved = os.path.normpath(os.path.join(html_path.parent, base_url))
    rel_from_root = os.path.relpath(resolved, dst_root).replace("\\", "/")

    entry_rewrites = {
        "builder": "builder/introduction.html",
        "builder/index.html": "builder/introduction.html",
        "enterprise.html": "enterprise/competitive-comparisons/erpnext-vs-odoo.html",
        "enterprise": "enterprise/competitive-comparisons/erpnext-vs-odoo.html",
        "customer-guide/index.html": "enterprise/competitive-comparisons/erpnext-vs-odoo.html",
        "customer-guide": "enterprise/competitive-comparisons/erpnext-vs-odoo.html",
        "partner-guide/index.html": "partner-guide/about-frappe.html",
        "partner-guide": "partner-guide/about-frappe.html",
        "hr/leaves/index.html": "hr/leaves.html",
        "hr/leaves": "hr/leaves.html",
    }
    if rel_from_root in entry_rewrites:
        return prefix + entry_rewrites[rel_from_root] + frag

    return url


def fix_html_links_and_assets(soup: BeautifulSoup, html_path: Path, dst_root: Path) -> None:
    """Fix all relative links, script imports, and telemetry in any copied HTML page."""
    prefix = rel_to_root(html_path, dst_root)

    for tag in soup.find_all(["a", "link", "area"]):
        href = tag.get("href")
        if href:
            tag["href"] = fix_url_value(href, html_path, dst_root)
        if tag.name == "a":
            for attr in ["@click.prevent", "@mouseenter", "@mouseleave", "x-on:click.prevent"]:
                if attr in tag.attrs:
                    del tag.attrs[attr]
            if "wiki-edit-link" in (tag.get("class") or []):
                tag.decompose()

    for tag in soup.find_all(["img", "script", "source", "video", "audio", "iframe"]):
        src = tag.get("src")
        if src:
            tag["src"] = fix_url_value(src, html_path, dst_root)

    # Neutralize external analytics and fix missing module script.
    for script in list(soup.find_all("script")):
        src = script.get("src", "")
        if "plausible.js" in src or "log_404" in src:
            script.decompose()
            continue

        body = script.string or ""
        if "window.wikiLogView" in body or "makeViewLog" in body or "makeClickLog" in body:
            script.decompose()
            continue

        if script.get("type") == "module" and "code-blocks.js" in body:
            new_script = soup.new_tag("script")
            new_script.string = """
document.addEventListener('DOMContentLoaded', function() {
  if (window.hljs) {
    document.querySelectorAll('#wiki-content pre code').forEach(function(block) {
      window.hljs.highlightElement(block);
    });
  }
  document.querySelectorAll('#wiki-content pre').forEach(function(pre) {
    pre.setAttribute('dir', 'ltr');
    pre.setAttribute('lang', 'en');
    if (pre.querySelector('.local-copy-code-btn')) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'local-copy-code-btn';
    btn.textContent = 'Copy';
    btn.addEventListener('click', function() {
      var codeEl = pre.querySelector('code');
      var txt = codeEl ? codeEl.innerText : pre.innerText;
      navigator.clipboard.writeText(txt).then(function() {
        btn.textContent = 'Copied';
        setTimeout(function() { btn.textContent = 'Copy'; }, 1500);
      });
    });
    pre.appendChild(btn);
  });
});
"""
            script.replace_with(new_script)

        # Fix root-relative asset paths inside inline scripts (e.g., fingerprintjs / builder logo).
        elif "/assets/" in body:
            script.string = body.replace('"/assets/', f'"{prefix}assets/').replace("'/assets/", f"'{prefix}assets/")


class OfflineTranslator:
    """Fast batched CTranslate2 int8 translator with persistent disk cache."""

    def __init__(
        self,
        cache_path: Path,
        intra_threads: int = 1,
        translation_batch_size: int = 8,
        cache_batch_size: int = 32,
    ) -> None:
        self.cache_path = cache_path
        self.intra_threads = intra_threads
        self.translation_batch_size = translation_batch_size
        self.cache_batch_size = cache_batch_size
        self.cache: Dict[str, str] = {}
        self.cache_hits = 0
        self.cache_misses = 0
        self._tokenizer = None
        self._ct2 = None

        if cache_path.exists():
            try:
                self.cache = json.loads(cache_path.read_text(encoding="utf-8"))
                print(f"[cache] Loaded {len(self.cache)} cached entries")
            except Exception as exc:
                print(f"[cache] Warning: failed to read cache ({exc}); starting fresh.")
                self.cache = {}

    def _ensure_model(self) -> None:
        """Lazy-load CTranslate2 int8 model and SentencePiece tokenizer."""
        if self._ct2 is not None:
            return
        t0 = time.time()
        print(f"[model] Loading CTranslate2 int8 model from {CT2_MODEL_DIR}...")
        self._tokenizer = AutoTokenizer.from_pretrained(HF_MODEL_ID, local_files_only=True)
        self._ct2 = ctranslate2.Translator(
            str(CT2_MODEL_DIR),
            device="cpu",
            intra_threads=self.intra_threads,
            inter_threads=1,
        )
        print(f"[model] Ready in {time.time() - t0:.1f}s")

    def translate_batch_raw(
        self,
        texts: List[str],
        batch_size: Optional[int] = None,
    ) -> List[str]:
        """Translate a list of English strings cleanly in batches."""
        if not texts:
            return []
        self._ensure_model()
        if batch_size is None:
            batch_size = self.translation_batch_size

        # Split any long paragraph (>320 chars) into sentences and reconstruct after batching.
        flat_sentences: List[str] = []
        counts: List[int] = []
        for t in texts:
            sents = [s for s in re.split(r"(?<=[.!?])\s+", t) if s.strip()] if len(t) > 320 else [t]
            if not sents:
                sents = [t]
            counts.append(len(sents))
            flat_sentences.extend(sents)

        flat_out: List[str] = []
        for i in range(0, len(flat_sentences), batch_size):
            chunk = flat_sentences[i : i + batch_size]
            tokenized = [
                self._tokenizer.convert_ids_to_tokens(
                    self._tokenizer.encode(s, truncation=True, max_length=420)
                )
                for s in chunk
            ]
            results = self._ct2.translate_batch(
                tokenized,
                beam_size=2,
                max_decoding_length=256,
            )
            for r in results:
                ids = self._tokenizer.convert_tokens_to_ids(r.hypotheses[0])
                flat_out.append(self._tokenizer.decode(ids, skip_special_tokens=True))

        merged: List[str] = []
        pos = 0
        for c in counts:
            merged.append(" ".join(flat_out[pos : pos + c]))
            pos += c
        return merged

    def warm_cache_for_strings(self, protected_strings: Set[str]) -> None:
        """Batch-translate all uncached protected strings at once."""
        missing = sorted(
            s for s in protected_strings
            if f"opus_big_en_ar_v1::{s}" not in self.cache
        )
        if not missing:
            return
        print(f"[translate-batch] Translating {len(missing)} new unique strings in batches...")
        t0 = time.time()
        chunk_size = self.cache_batch_size
        for i in range(0, len(missing), chunk_size):
            batch = missing[i : i + chunk_size]
            outs = self.translate_batch_raw(batch)
            for src_s, dst_s in zip(batch, outs):
                self.cache[f"opus_big_en_ar_v1::{src_s}"] = dst_s
            self.cache_misses += len(batch)
            if (i + chunk_size) % 1024 == 0 or i + chunk_size >= len(missing):
                done = min(i + chunk_size, len(missing))
                rate = done / max(time.time() - t0, 0.01)
                print(f"[translate-batch] {done}/{len(missing)} ({rate:.1f} str/s)")
                self.save_cache(quiet=True)

    def save_cache(self, quiet: bool = False) -> None:
        """Persist translation cache to disk atomically."""
        self.cache_path.parent.mkdir(parents=True, exist_ok=True)
        tmp = self.cache_path.with_suffix(".tmp")
        tmp.write_text(json.dumps(self.cache, ensure_ascii=False, indent=2), encoding="utf-8")
        tmp.replace(self.cache_path)
        if not quiet:
            print(f"[cache] Saved {len(self.cache)} entries (hits={self.cache_hits}, misses={self.cache_misses})")

    @staticmethod
    def pick_3digit_base(text: str, start: int = 910, avoid: Optional[set] = None) -> int:
        """Pick a 3-digit base unused in text."""
        avoid = avoid or set()
        for base in range(start, 990, 10):
            candidates = [str(base + i) for i in range(10)]
            if all(c not in text and c not in avoid for c in candidates):
                return base
        for base in range(7410, 9900, 10):
            candidates = [str(base + i) for i in range(10)]
            if all(c not in text and c not in avoid for c in candidates):
                return base
        return 91000

    def protect_terms(
        self, text: str, avoid_tokens: Optional[set] = None
    ) -> Tuple[str, Dict[str, str]]:
        """Replace protected terms with 3-digit numeric placeholders."""
        mapping: Dict[str, str] = {}
        avoid = set(avoid_tokens or set())
        base = self.pick_3digit_base(text, start=910, avoid=avoid)
        idx = 0

        def _repl(match: re.Match) -> str:
            nonlocal idx
            raw = match.group(0)
            canonical = raw
            if raw.lower() in CI_TERM_MAP and raw.islower():
                canonical = CI_TERM_MAP[raw.lower()]
            token = str(base + idx)
            while token in text or token in mapping or token in avoid:
                idx += 1
                token = str(base + idx)
            mapping[token] = canonical
            idx += 1
            return token

        return TERM_PATTERN.sub(_repl, text), mapping

    @staticmethod
    def restore_terms(text: str, mapping: Dict[str, str]) -> str:
        """Restore placeholders back to original protected values."""
        for token in sorted(mapping.keys(), key=len, reverse=True):
            text = text.replace(token, mapping[token])
        return text

    def translate_text(self, text: str, collect_only: Optional[Set[str]] = None) -> str:
        """Translate English text to Arabic (or collect string for batch warming)."""
        if not text or not text.strip():
            return text
        leading_ws = text[: len(text) - len(text.lstrip())]
        trailing_ws = text[len(text.rstrip()) :]
        core = text.strip()
        if not re.search(r"[A-Za-z]", core):
            return text

        norm_core = re.sub(r"\s+&\s+", " and ", core)
        protected, mapping = self.protect_terms(norm_core)
        if protected.strip() in mapping and len(mapping) == 1:
            return leading_ws + mapping[protected.strip()] + trailing_ws

        cache_key = f"opus_big_en_ar_v1::{protected}"
        if cache_key in self.cache:
            if collect_only is None:
                self.cache_hits += 1
            translated = self.cache[cache_key]
        else:
            if collect_only is not None:
                collect_only.add(protected)
                return text
            self.cache_misses += 1
            translated = self.translate_batch_raw([protected])[0]
            self.cache[cache_key] = translated

        return leading_ws + self.restore_terms(translated, mapping) + trailing_ws


def ensure_code_ltr(tag: Tag) -> None:
    """Mark code/pre blocks as LTR English."""
    if tag.name in {"pre", "code", "kbd", "samp"}:
        tag["dir"] = "ltr"
        tag["lang"] = "en"


def combine_placeholders_to_nodes(text: str, ph_to_tag: Dict[str, Tag]) -> List[object]:
    """Split text on tag placeholders and rebuild BS4 nodes."""
    if not ph_to_tag:
        return [NavigableString(text)]
    pat = re.compile(
        "(" + "|".join(re.escape(k) for k in sorted(ph_to_tag, key=len, reverse=True)) + ")"
    )
    nodes: List[object] = []
    for part in pat.split(text):
        if not part:
            continue
        nodes.append(ph_to_tag[part] if part in ph_to_tag else NavigableString(part))
    return nodes


def translate_inline_container(
    container: Tag,
    translator: OfflineTranslator,
    collect_only: Optional[Set[str]] = None,
) -> None:
    """Translate a block element while preserving inline code, links, and formatting."""
    has_block_child = any(
        isinstance(child, Tag) and child.name in BLOCK_TAGS
        for child in container.children
    )
    if has_block_child:
        for child in list(container.children):
            if isinstance(child, Tag):
                if child.name in SKIP_TAGS:
                    if collect_only is None:
                        ensure_code_ltr(child)
                elif child.name in BLOCK_TAGS or child.name in {"div", "ul", "ol"}:
                    translate_element_tree(child, translator, collect_only)
        return

    raw_html_text = container.get_text()
    tag_base = translator.pick_3digit_base(raw_html_text, start=710)

    ph_to_tag: Dict[str, Tag] = {}
    parts: List[str] = []
    idx = 0

    def next_token() -> str:
        nonlocal idx
        tok = str(tag_base + idx)
        while tok in raw_html_text or tok in ph_to_tag:
            idx += 1
            tok = str(tag_base + idx)
        idx += 1
        return tok

    for child in list(container.children):
        if isinstance(child, Comment):
            continue
        if isinstance(child, NavigableString):
            parts.append(str(child))
        elif isinstance(child, Tag):
            if child.name in INLINE_OPAQUE_TAGS or child.name in SKIP_TAGS:
                cloned = copy.copy(child) if collect_only is None else child
                if collect_only is None:
                    ensure_code_ltr(cloned)
                    for sub in cloned.find_all(["code", "pre", "kbd", "samp"]):
                        ensure_code_ltr(sub)
                tok = next_token()
                ph_to_tag[tok] = cloned
                parts.append(tok)
            elif child.name in INLINE_WRAP_TAGS:
                cloned = copy.copy(child) if collect_only is None else child
                translate_inline_container(cloned, translator, collect_only)
                tok = next_token()
                ph_to_tag[tok] = cloned
                parts.append(tok)
            else:
                cloned = copy.copy(child) if collect_only is None else child
                translate_element_tree(cloned, translator, collect_only)
                tok = next_token()
                ph_to_tag[tok] = cloned
                parts.append(tok)

    combined = "".join(parts)
    if not combined.strip() or not re.search(r"[A-Za-z]", combined):
        if collect_only is None and ph_to_tag:
            rebuilt = combine_placeholders_to_nodes(combined, ph_to_tag)
            container.clear()
            for node in rebuilt:
                container.append(node)
        return

    if ph_to_tag:
        split_pat = re.compile("(" + "|".join(re.escape(k) for k in ph_to_tag) + ")")
        segs = split_pat.split(combined)
    else:
        segs = [combined]

    term_map: Dict[str, str] = {}
    term_base = translator.pick_3digit_base(combined, start=910, avoid=set(ph_to_tag.keys()))
    term_idx = 0
    protected_segs: List[str] = []

    for seg in segs:
        if seg in ph_to_tag:
            protected_segs.append(seg)
        else:
            norm_seg = re.sub(r"\s+&\s+", " and ", seg)

            def _term_repl(m: re.Match) -> str:
                nonlocal term_idx
                raw = m.group(0)
                canonical = raw
                if raw.lower() in CI_TERM_MAP and raw.islower():
                    canonical = CI_TERM_MAP[raw.lower()]
                tok = str(term_base + term_idx)
                while tok in combined or tok in ph_to_tag or tok in term_map:
                    term_idx += 1
                    tok = str(term_base + term_idx)
                term_map[tok] = canonical
                term_idx += 1
                return tok

            protected_segs.append(TERM_PATTERN.sub(_term_repl, norm_seg))

    protected_sentence = "".join(protected_segs)
    leading_ws = protected_sentence[: len(protected_sentence) - len(protected_sentence.lstrip())]
    trailing_ws = protected_sentence[len(protected_sentence.rstrip()) :]
    core = protected_sentence.strip()

    core_no_ph = core
    for k in list(ph_to_tag.keys()) + list(term_map.keys()):
        core_no_ph = core_no_ph.replace(k, "")

    if not re.search(r"[A-Za-z]", core_no_ph):
        translated_core = core
    else:
        cache_key = f"opus_big_en_ar_v1::{core}"
        if cache_key in translator.cache:
            if collect_only is None:
                translator.cache_hits += 1
            translated_core = translator.cache[cache_key]
        else:
            if collect_only is not None:
                collect_only.add(core)
                return
            translator.cache_misses += 1
            translated_core = translator.translate_batch_raw([core])[0]
            translator.cache[cache_key] = translated_core

    if collect_only is not None:
        return

    translated_full = leading_ws + translated_core + trailing_ws
    translated_full = translator.restore_terms(translated_full, term_map)

    if any(k not in translated_full for k in ph_to_tag):
        out_segs = [
            seg if seg in ph_to_tag else translator.translate_text(seg)
            for seg in segs
        ]
        translated_full = "".join(out_segs)

    nodes = combine_placeholders_to_nodes(translated_full, ph_to_tag)
    container.clear()
    for node in nodes:
        container.append(node)


def translate_element_tree(
    root: Tag,
    translator: OfflineTranslator,
    collect_only: Optional[Set[str]] = None,
) -> None:
    """Recursively translate an HTML element tree safely."""
    if root.name in SKIP_TAGS:
        if collect_only is None:
            ensure_code_ltr(root)
        return

    if root.name in BLOCK_TAGS:
        translate_inline_container(root, translator, collect_only)
        return

    for child in list(root.children):
        if isinstance(child, Comment):
            continue
        if isinstance(child, NavigableString):
            txt = str(child)
            if txt.strip() and re.search(r"[A-Za-z]", txt):
                res = translator.translate_text(txt, collect_only=collect_only)
                if collect_only is None:
                    child.replace_with(NavigableString(res))
        elif isinstance(child, Tag):
            translate_element_tree(child, translator, collect_only)


def process_wiki_page(
    html_path: Path,
    dst_root: Path,
    translator: OfflineTranslator,
    collect_only: Optional[Set[str]] = None,
) -> Optional[Dict[str, str]]:
    """Collect strings from or translate a Frappe Wiki HTML page in-place inside DST_ROOT."""
    raw = html_path.read_text(encoding="utf-8", errors="replace")
    soup = BeautifulSoup(raw, "lxml")

    if collect_only is None:
        html_tag = soup.find("html")
        if html_tag:
            html_tag["lang"] = "ar"
            html_tag["dir"] = "rtl"

        head = soup.find("head")
        if head and not head.find(id="rtl-translation-overrides"):
            style_soup = BeautifulSoup(RTL_WIKI_CSS, "lxml")
            style_el = style_soup.find("style")
            if style_el:
                head.append(style_el)

    title_tag = soup.find("title")
    if title_tag and title_tag.string:
        res = translator.translate_text(title_tag.string, collect_only=collect_only)
        if collect_only is None:
            title_tag.string = res

    for meta in soup.find_all("meta"):
        if meta.get("name") in {"title", "description", "twitter:title", "twitter:description"} or meta.get("property") in {"og:title", "og:description"}:
            if meta.get("content"):
                res = translator.translate_text(meta["content"], collect_only=collect_only)
                if collect_only is None:
                    meta["content"] = res
        if collect_only is None and meta.get("name") == "language":
            meta["content"] = "ar"

    for el in soup.select("body > header a, body > header button span, [data-testid='mobile-nav'] span, [data-testid='mobile-nav'] h3"):
        if not el.find(True) and el.string and el.string.strip():
            txt = el.string.strip()
            if txt not in {"K", "Ctrl"} and re.search(r"[A-Za-z]", txt):
                res = translator.translate_text(el.string, collect_only=collect_only)
                if collect_only is None:
                    el.string = res

    for inp in soup.find_all(["input", "textarea"]):
        if inp.get("placeholder"):
            res = translator.translate_text(inp["placeholder"], collect_only=collect_only)
            if collect_only is None:
                inp["placeholder"] = res

    sidebar = soup.select_one(".wiki-sidebar")
    if sidebar:
        translate_element_tree(sidebar, translator, collect_only)
        if collect_only is None:
            for item in sidebar.select("[title]"):
                if item.get("title"):
                    item["title"] = translator.translate_text(item["title"])

    article = soup.find("article")
    if article:
        header = article.find("header")
        if header:
            translate_element_tree(header, translator, collect_only)

    wiki_content = soup.find(id="wiki-content")
    if wiki_content:
        translate_element_tree(wiki_content, translator, collect_only)

    # Also handle non-wiki regular HTML pages (e.g. legacy v13/portal pages).
    if not wiki_content:
        body = soup.find("body")
        if body:
            translate_element_tree(body, translator, collect_only)

    nav_btns = soup.find(id="wiki-nav-buttons")
    if nav_btns:
        translate_element_tree(nav_btns, translator, collect_only)

    last_updated = soup.find(id="wiki-last-updated")
    if last_updated and last_updated.string:
        res = translator.translate_text(last_updated.string, collect_only=collect_only)
        if collect_only is None:
            last_updated.string = res

    feedback_div = soup.select_one("[x-data^='feedbackWidget']")
    if feedback_div:
        translate_element_tree(feedback_div, translator, collect_only)

    toc = soup.find(id="wiki-toc")
    if toc:
        translate_element_tree(toc, translator, collect_only)

    search_modal = soup.select_one("[x-data='wikiSearch()']")
    if search_modal:
        translate_element_tree(search_modal, translator, collect_only)

    if collect_only is not None:
        return None

    for code_el in soup.find_all(["pre", "code", "kbd", "samp"]):
        ensure_code_ltr(code_el)

    fix_html_links_and_assets(soup, html_path, dst_root)
    html_path.write_text(str(soup), encoding="utf-8")

    h1 = soup.find(id="wiki-page-title")
    page_title = h1.get_text(strip=True) if h1 else html_path.stem
    body_text = wiki_content.get_text(" ", strip=True) if wiki_content else ""
    return {
        "route": os.path.relpath(html_path, dst_root).replace("\\", "/"),
        "title": page_title,
        "snippet": body_text[:140] + ("..." if len(body_text) > 140 else ""),
    }


def process_index_page(dst_root: Path, translator: OfflineTranslator) -> None:
    """Translate index.html and ensure all links are valid relative paths."""
    src_index = SRC_ROOT / "index.html"
    dst_index = dst_root / "index.html"
    soup = BeautifulSoup(src_index.read_text(encoding="utf-8", errors="replace"), "lxml")

    html_tag = soup.find("html")
    if html_tag:
        html_tag["lang"] = "ar"
        html_tag["dir"] = "rtl"

    head = soup.find("head")
    if head and not head.find(id="rtl-index-overrides"):
        style_soup = BeautifulSoup(RTL_INDEX_CSS, "lxml")
        style_el = style_soup.find("style")
        if style_el:
            head.append(style_el)

    title_tag = soup.find("title")
    if title_tag and title_tag.string:
        title_tag.string = translator.translate_text(title_tag.string)

    for meta in soup.find_all("meta"):
        if meta.get("name") in {"title", "description", "twitter:title", "twitter:description"} or meta.get("property") in {"og:title", "og:description"}:
            if meta.get("content"):
                meta["content"] = translator.translate_text(meta["content"])
        if meta.get("name") == "language":
            meta["content"] = "ar"

    body = soup.find("body")
    if body:
        for block in body.select(".__text_block__"):
            if block.select_one(".__text_block__"):
                continue
            translate_element_tree(block, translator)

    fix_html_links_and_assets(soup, dst_index, dst_root)
    dst_index.write_text(str(soup), encoding="utf-8")


def prepare_full_site() -> List[Path]:
    """Copy a mirror without modifying it, then normalize local HTML links."""
    t0 = time.time()
    DST_ROOT.mkdir(parents=True, exist_ok=True)

    print(f"[copy] Copying mirror: {SRC_ROOT} -> {DST_ROOT}")
    for entry in SRC_ROOT.iterdir():
        dst_entry = DST_ROOT / entry.name
        if entry.is_dir():
            shutil.copytree(entry, dst_entry, dirs_exist_ok=True)
        elif entry.is_file():
            shutil.copy2(entry, dst_entry)

    # Fix all links across copied HTML pages and collect real translatable pages.
    real_pages: List[Path] = []
    fixed_count = 0
    for html_file in sorted(DST_ROOT.rglob("*.html")):
        if is_stub_or_404(html_file):
            txt = html_file.read_text(encoding="utf-8", errors="replace")
            soup = BeautifulSoup(txt, "lxml")
            fix_html_links_and_assets(soup, html_file, DST_ROOT)
            html_file.write_text(str(soup), encoding="utf-8")
            continue
        real_pages.append(html_file)
        txt = html_file.read_text(encoding="utf-8", errors="replace")
        soup = BeautifulSoup(txt, "lxml")
        fix_html_links_and_assets(soup, html_file, DST_ROOT)
        html_file.write_text(str(soup), encoding="utf-8")
        fixed_count += 1

    print(f"[prepare] Copied & fixed links across {fixed_count} real pages in {time.time() - t0:.1f}s")
    return real_pages


def load_progress() -> Dict[str, str]:
    """Load per-file translation progress manifest."""
    if PROGRESS_PATH.exists():
        try:
            return json.loads(PROGRESS_PATH.read_text(encoding="utf-8"))
        except Exception:
            return {}
    return {}


def save_progress(progress: Dict[str, str]) -> None:
    """Persist per-file translation progress manifest atomically."""
    tmp = PROGRESS_PATH.with_suffix(".tmp")
    tmp.write_text(json.dumps(progress, ensure_ascii=False, indent=2), encoding="utf-8")
    tmp.replace(PROGRESS_PATH)


def main() -> int:
    global SRC_ROOT, DST_ROOT, CACHE_PATH, PROGRESS_PATH

    parser = argparse.ArgumentParser(description="Translate an HTTrack/static HTML mirror to Arabic RTL.")
    parser.add_argument("--source-root", type=Path, help="Mirror directory to copy from.")
    parser.add_argument("--dest-root", type=Path, help="Translated output directory.")
    parser.add_argument("--cache-path", type=Path, help="Translation cache JSON path.")
    parser.add_argument("--progress-path", type=Path, help="Translation progress JSON path.")
    parser.add_argument("--prepare-only", action="store_true", help="Copy files, fix links, and estimate time without translating.")
    parser.add_argument("--sections", nargs="*", help="Optional Frappe section names or top-level directories.")
    parser.add_argument("--limit", type=int, help="Translate only this many pages (for testing).")
    parser.add_argument("--batch-size", type=int, default=50, help="Number of pages processed per memory-safe batch.")
    parser.add_argument("--intra-threads", type=int, default=1, help="CPU threads used for model inference.")
    parser.add_argument("--translation-batch-size", type=int, default=8, help="Strings translated per model batch.")
    parser.add_argument("--cache-batch-size", type=int, default=32, help="New strings collected before warming the cache.")
    parser.add_argument("--refresh", action="store_true", help="Re-copy the complete source mirror before translation.")
    args = parser.parse_args()

    for option in ("batch_size", "intra_threads", "translation_batch_size", "cache_batch_size"):
        if getattr(args, option) <= 0:
            parser.error(f"--{option.replace('_', '-')} must be greater than zero")

    if args.source_root:
        SRC_ROOT = args.source_root.resolve()
    if args.dest_root:
        DST_ROOT = args.dest_root.resolve()
    if args.cache_path:
        CACHE_PATH = args.cache_path.resolve()
    if args.progress_path:
        PROGRESS_PATH = args.progress_path.resolve()

    if not SRC_ROOT.exists():
        print(f"[error] Source root not found: {SRC_ROOT}")
        return 1

    translator = OfflineTranslator(
        CACHE_PATH,
        intra_threads=args.intra_threads,
        translation_batch_size=args.translation_batch_size,
        cache_batch_size=args.cache_batch_size,
    )

    if args.prepare_only:
        if args.refresh or not DST_ROOT.exists():
            real_pages = prepare_full_site()
        else:
            real_pages = [
                p for p in sorted(DST_ROOT.rglob("*.html"))
                if not is_stub_or_404(p)
            ]
        print("[prepare] Fixing and translating index.html...")
        process_index_page(DST_ROOT, translator)
        translator.save_cache()

        # Estimate remaining uncached unique strings across all 20 sections.
        t0 = time.time()
        uncached: Set[str] = set()
        for idx, page in enumerate(real_pages, 1):
            process_wiki_page(page, DST_ROOT, translator, collect_only=uncached)
            if idx % 300 == 0:
                print(f"[estimate] Scanned {idx}/{len(real_pages)} pages...")
        print(f"[estimate] Total real pages: {len(real_pages)}")
        print(f"[estimate] New uncached unique strings: {len(uncached)} (scanned in {time.time()-t0:.1f}s)")
        return 0

    # Prepare a generic mirror before translation unless it is already present.
    if args.refresh or not DST_ROOT.exists():
        prepare_full_site()

    # Full or section-by-section translation with resume support.
    progress = load_progress()

    # Ensure index.html is translated and links fixed.
    if not (DST_ROOT / "index.html").exists() or progress.get("index.html") != "done_v2":
        process_index_page(DST_ROOT, translator)
        progress["index.html"] = "done_v2"
        save_progress(progress)

    if args.sections:
        roots = [DST_ROOT / sec for sec in args.sections]
        pages = [
            p for root in roots if root.exists()
            for p in sorted(root.rglob("*.html"))
            if not is_stub_or_404(p)
        ]
    else:
        pages = [
            p for p in sorted(DST_ROOT.rglob("*.html"))
            if not is_stub_or_404(p)
        ]

    pending = [
        p for p in pages
        if progress.get(os.path.relpath(p, DST_ROOT).replace("\\", "/")) != "done_v2"
    ]
    if args.limit:
        pending = pending[:args.limit]

    if not pending:
        print("[done] All requested pages already completed.")
        return 0

    print(f"[pages] Translating {len(pending)} page(s)...")
    batch_size = max(1, args.batch_size)
    completed = 0
    for batch_start in range(0, len(pending), batch_size):
        batch = pending[batch_start:batch_start + batch_size]

        uncached: Set[str] = set()
        for p in batch:
            process_wiki_page(p, DST_ROOT, translator, collect_only=uncached)
        if uncached:
            translator.warm_cache_for_strings(uncached)
            translator.save_cache()

        for p in batch:
            rel = os.path.relpath(p, DST_ROOT).replace("\\", "/")
            process_wiki_page(p, DST_ROOT, translator, collect_only=None)
            progress[rel] = "done_v2"
            completed += 1

        save_progress(progress)
        print(f"[pages] Wrote {completed}/{len(pending)} pages")

    translator.save_cache()
    print("[done] All requested sections completed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
