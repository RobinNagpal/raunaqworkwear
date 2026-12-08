"""Import the product catalogue from the company's IndiaMART storefront.

Usage (from the repository root):
    pip install beautifulsoup4 pillow
    python3 scripts/import_indiamart.py

It downloads every category page, extracts each product's name, price, minimum
order quantity, specification table, feature list and photos, saves the photos
under public/images/products/ and writes src/data/catalog.json. Run it again
whenever the IndiaMART listing changes, then review and commit the result.
"""
from __future__ import annotations

import json
import pathlib
import re
import subprocess
import sys
import time

from bs4 import BeautifulSoup
from PIL import Image

BASE = "https://www.indiamart.com/raunaq-traders-punjab/"
UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/120 Safari/537.36"
ROOT = pathlib.Path(__file__).resolve().parent.parent
IMG_DIR = ROOT / "public" / "images" / "products"
OUT = ROOT / "src" / "data" / "catalog.json"
MAX_IMAGES = 4

# IndiaMART category slug -> (display name, short description written for this site)
CATEGORIES: dict[str, tuple[str, str]] = {
    "industrial-uniform": ("Industrial Uniforms", "Boiler suits, coveralls and pant-shirt sets for refineries, plants, oil & gas and housekeeping teams."),
    "safety-dangri-suit": ("Safety Dangri Suits", "One-piece dangri (dungaree) boiler suits with reflective tape in cotton and poly-cotton."),
    "safety-suit": ("Safety Suits", "Two-piece and one-piece safety suits with reflective tape for welding and site work."),
    "safety-uniform": ("Safety Uniforms", "Corporate safety uniforms, utility shirt-trouser sets, fireman suits and jackets."),
    "worker-uniform": ("Worker Uniforms", "Durable coveralls and PPE suits for everyday industrial work."),
    "mechanic-uniform": ("Mechanic Uniforms", "Workshop uniforms built for garages, service centres and maintenance crews."),
    "protective-coverall": ("Protective Coveralls", "High-visibility protective coveralls for fuel stations and refineries."),
    "industrial-clothing": ("Industrial Clothing", "Two-piece boiler suits and industrial clothing made to order."),
    "boiler-suit": ("Boiler Suits", "Multicolour boiler suits and pant-shirt sets."),
    "poly-cotton-boiler-suit": ("Poly Cotton Boiler Suits", "Hard-wearing poly-cotton dangri suits."),
    "security-uniform": ("Security Uniforms", "Uniforms for security guards and staff."),
    "industrial-worker-uniform": ("Construction Worker Uniforms", "Uniforms for construction and site workers."),
}

# IndiaMART appends the same search-keyword list to most descriptions; it is not a feature.
SEO = re.compile(r"^(boiler suit|coverall|dangri|size chart)\b", re.I)


def get(url: str) -> bytes:
    # curl rather than urllib: IndiaMART answers with brotli whatever the client asks for.
    for attempt in range(4):
        r = subprocess.run(["curl", "-sSfL", "--compressed", "-A", UA, url], capture_output=True)
        if r.returncode == 0:
            return r.stdout
        print(f"retry {url}: {r.stderr.decode().strip()}", file=sys.stderr)
        time.sleep(2 * (attempt + 1))
    raise RuntimeError(f"failed to fetch {url}")


def slugify(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def best_image(url: str) -> str:
    # Prefer the 500x500 rendition: big enough for a product page, small enough to serve.
    return re.sub(r"-(\d+x\d+)(\.\w+)$", r"-500x500\2", url)


def parse_category(html: str) -> list[dict]:
    soup = BeautifulSoup(html, "html.parser")
    products = []
    for title in soup.select(".udg-category-item__title"):
        root = title
        while root is not None and not (root.select_one(".udg-category-item__priceRow") and root.select_one(".udg-category-item__stage")):
            root = root.parent
        if root is None:
            continue

        def one(cls: str):
            return root.select_one(".udg-category-item__" + cls)

        amount, unit, moq = one("priceAmount"), one("priceUnit"), one("moq")
        specs = [
            [r.select_one(".udg-category-item__specKey").get_text(" ", strip=True),
             r.select_one(".udg-category-item__specVal").get_text(" ", strip=True)]
            for r in root.select(".udg-category-item__specRow")
        ]
        specs = [s for s in specs if s[0] != "Do You Fulfill Sample Orders"]
        features: list[str] = []
        desc = one("sdescRich")
        if desc:
            for el in desc.find_all(["li", "p", "tr"]):
                text = re.sub(r"\s+", " ", el.get_text(" ", strip=True))
                if text and len(text) < 200 and text not in features and not (SEO.match(text) and len(text) < 45):
                    features.append(text)
        images: list[str] = []
        for img in root.select(".udg-category-item__stage img, .udg-category-item__thumbBtn img"):
            src = img.get("src") or ""
            if "imimg.com/data5" in src:
                src = best_image(src)
                if src not in images:
                    images.append(src)
        moq_text = moq.get_text(" ", strip=True).replace("Minimum Order Quantity:", "").strip() if moq else None
        products.append({
            "name": re.sub(r"\s+", " ", title.get_text(" ", strip=True)),
            "price": int(re.sub(r"[^\d]", "", amount.get_text())) if amount and re.search(r"\d", amount.get_text()) else None,
            "unit": unit.get_text(strip=True).lstrip("/").strip() if unit else None,
            "moq": moq_text,
            "specs": specs,
            "features": features,
            "images": images[:MAX_IMAGES],
        })
    return products


def save_webp(data: bytes, dest: pathlib.Path) -> None:
    # WebP is a third the size of IndiaMART's PNG/JPEG and every current browser shows it.
    import io

    img = Image.open(io.BytesIO(data))
    img = img.convert("RGBA" if img.mode in ("RGBA", "LA", "P") else "RGB")
    img.thumbnail((800, 800))
    img.save(dest, "WEBP", quality=80, method=6)


def main() -> None:
    IMG_DIR.mkdir(parents=True, exist_ok=True)
    used: set[str] = set()
    catalog = []
    for cat_slug, (name, blurb) in CATEGORIES.items():
        html = get(BASE + cat_slug + ".html").decode("utf-8", "replace")
        products = parse_category(html)
        print(f"{cat_slug}: {len(products)} products")
        for p in products:
            slug = base = slugify(p["name"])
            n = 2
            while slug in used:
                slug, n = f"{base}-{n}", n + 1
            used.add(slug)
            p["slug"] = slug
            local = []
            for i, url in enumerate(p.pop("images")):
                dest = IMG_DIR / f"{slug}-{i + 1}.webp"
                if not dest.exists():
                    try:
                        save_webp(get(url), dest)
                    except Exception as e:  # noqa: BLE001
                        print(f"  skip image {url}: {e}", file=sys.stderr)
                        continue
                local.append(f"/images/products/{dest.name}")
            p["images"] = local
        catalog.append({"slug": cat_slug, "name": name, "description": blurb, "products": products})
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}: {sum(len(c['products']) for c in catalog)} products")


if __name__ == "__main__":
    main()
