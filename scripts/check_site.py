"""Checks the static site before it goes live. Standard library only.

    python scripts/check_site.py

- every local link and asset exists, and every in-page #anchor has a target
- no duplicate ids
- the English and French pages stay structurally identical (same ids, same sections, same outside links)
- hreflang alternates, and the og:image size matches the declared size
- shared pages have a meta description of at most 160 characters and a link preview (og tags)
- every sitemap URL maps to a file
"""

from __future__ import annotations

import re
import struct
import sys
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://mateusschoffen.github.io/"
PAGES = ["index.html", "fr/index.html", "resume.html", "certificates.html", "404.html"]
TWINS = ("index.html", "fr/index.html")
SHARED = ("index.html", "fr/index.html", "resume.html", "certificates.html")  # pages people share: need a description and a preview
STRUCTURE_TAGS = ("section", "article", "li", "a", "img", "tr", "figure", "h2", "h3")


class Page(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.refs: list[str] = []
        self.tags: Counter[str] = Counter()
        self.meta: dict[str, str] = {}
        self.hreflang: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        a = {k: v or "" for k, v in attrs}
        self.tags[tag] += 1
        if "id" in a:
            self.ids.append(a["id"])
        for key in ("href", "src"):
            if key in a:
                self.refs.append(a[key])
        if tag == "meta" and ("property" in a or "name" in a):
            self.meta[a.get("property") or a["name"]] = a.get("content", "")
        if tag == "link" and a.get("rel") == "alternate" and "hreflang" in a:
            self.hreflang[a["hreflang"]] = a["href"]


def parse(rel: str) -> Page:
    page = Page()
    page.feed((ROOT / rel).read_text(encoding="utf-8"))
    return page


def resolve(page_rel: str, ref: str) -> Path | None:
    """The file a local reference points to, or None for outside links."""
    url = urlparse(ref)
    if url.scheme in ("http", "https"):
        if not ref.startswith(SITE):
            return None
        path = url.path
    elif url.scheme or ref.startswith("#") or not url.path:
        return None  # mailto:, tel:, data:, in-page anchors
    elif url.path.startswith("/"):
        path = url.path
    else:
        base = "/" + str(Path(page_rel).parent).replace("\\", "/").strip(".")
        path = str(Path(base.rstrip("/") + "/" + url.path)).replace("\\", "/")
        if url.path.endswith("/"):
            path += "/"
    target = ROOT / path.lstrip("/")
    if path.endswith("/") or target.is_dir():
        target = target / "index.html"
    return target


def image_size(path: Path) -> tuple[int, int]:
    data = path.read_bytes()
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return struct.unpack(">II", data[16:24])
    i = 2  # JPEG: walk the segments to the start-of-frame marker
    while i < len(data):
        marker, length = data[i + 1], struct.unpack(">H", data[i + 2 : i + 4])[0]
        if marker in (0xC0, 0xC1, 0xC2):
            h, w = struct.unpack(">HH", data[i + 5 : i + 9])
            return w, h
        i += 2 + length
    raise ValueError(f"cannot read the size of {path.name}")


def main() -> int:
    errors: list[str] = []
    pages = {rel: parse(rel) for rel in PAGES}

    for rel, page in pages.items():
        for dup, n in Counter(page.ids).items():
            if n > 1:
                errors.append(f"{rel}: id '{dup}' appears {n} times")
        ids = set(page.ids)
        for ref in page.refs:
            if ref.startswith("#") and len(ref) > 1 and ref[1:] not in ids:
                errors.append(f"{rel}: anchor {ref} has no target")
            target = resolve(rel, ref)
            if target is not None and not target.is_file():
                errors.append(f"{rel}: {ref} -> missing {target.relative_to(ROOT)}")

    en, fr = (pages[t] for t in TWINS)
    if en.ids != fr.ids:
        errors.append(f"EN/FR ids differ: {sorted(set(en.ids) ^ set(fr.ids)) or 'same ids, different order'}")
    for tag in STRUCTURE_TAGS:
        if en.tags[tag] != fr.tags[tag]:
            errors.append(f"EN/FR <{tag}> count differs: {en.tags[tag]} vs {fr.tags[tag]}")
    outside = [{r for r in p.refs if r.startswith("http") and not r.startswith(SITE)} for p in (en, fr)]
    if outside[0] != outside[1]:
        errors.append(f"EN/FR outside links differ: {sorted(outside[0] ^ outside[1])}")

    for rel in SHARED:
        page = pages[rel]
        description = page.meta.get("description", "")
        if not 50 <= len(description) <= 160:
            errors.append(f"{rel}: meta description is {len(description)} characters; search results cut it after ~160")
        for prop in ("og:title", "og:description", "og:image", "og:image:alt"):
            if not page.meta.get(prop):
                errors.append(f"{rel}: missing {prop}, so shared links show no preview")
        og = page.meta.get("og:image", "")
        target = resolve(rel, og)
        if target is None or not target.is_file():
            errors.append(f"{rel}: og:image {og} not found")
        else:
            declared = (int(page.meta.get("og:image:width", 0)), int(page.meta.get("og:image:height", 0)))
            actual = image_size(target)
            if declared != actual:
                errors.append(f"{rel}: og:image is {actual}, declared {declared}")
            if target.stat().st_size > 300_000:
                errors.append(f"{rel}: og:image is {target.stat().st_size // 1000} KB; WhatsApp skips previews over ~300 KB")

    for rel in TWINS:
        page = pages[rel]
        for lang in ("en", "fr", "x-default"):
            if lang not in page.hreflang:
                errors.append(f"{rel}: missing hreflang={lang}")

    for loc in re.findall(r"<loc>([^<]+)</loc>", (ROOT / "sitemap.xml").read_text(encoding="utf-8")):
        target = resolve("index.html", loc)
        if target is None or not target.is_file():
            errors.append(f"sitemap.xml: {loc} has no file")

    for e in errors:
        print("FAIL", e)
    print(f"{len(PAGES)} pages checked, {len(errors)} problem(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
