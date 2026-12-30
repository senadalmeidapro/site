"""Lit les jaquettes du catalogue et crée leurs WebP 2× dans assets/covers/hd."""

import argparse
import io
import json
import re
import subprocess
import urllib.request
from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
COVERS_DIR = ROOT / "assets" / "covers"
OUTPUT_DIR = COVERS_DIR / "hd"
TRILOGY_SLUG = "grand-theft-auto-the-trilogy-definitive-edition"
SCALE = 2


def load_games() -> list[dict]:
    script = (
        "const games=require('./data/jeux.js'); "
        "console.log(JSON.stringify(games))"
    )
    result = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    return [game for game in json.loads(result) if isinstance(game, dict)]


def local_path(value: str | None) -> Path | None:
    if not value or value.startswith(("https://", "http://")):
        return None
    if "covers/hd/" in value.replace("\\", "/"):
        return None
    path = ROOT / value
    return path if path.is_file() else None


def read_source(game: dict) -> Image.Image:
    slug = game["slug"]
    if slug == TRILOGY_SLUG:
        with Image.open(COVERS_DIR / "download.webp") as image:
            return image.convert("RGB")

    candidates = [
        COVERS_DIR / "source" / f"{slug}.jpg",
        COVERS_DIR / "source" / f"{slug}.webp",
        local_path(game.get("coverFallbackUrl")),
        local_path(game.get("coverUrl")),
        COVERS_DIR / f"{slug}.webp",
    ]
    source_path = next((path for path in candidates if path and path.is_file()), None)
    if source_path:
        with Image.open(source_path) as image:
            return image.convert("RGB")

    url = game.get("coverUrl") or game.get("coverFallbackUrl") or ""
    app_id = re.search(r"/apps/(\d+)/", url)
    if app_id:
        url = f"https://cdn.akamai.steamstatic.com/steam/apps/{app_id.group(1)}/capsule_616x353.jpg"
    if not url.startswith(("https://", "http://")):
        raise FileNotFoundError(f"Aucune jaquette source trouvée pour {slug}")

    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(request, timeout=30) as response:
        return Image.open(io.BytesIO(response.read())).convert("RGB")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--force",
        action="store_true",
        help="Recrée aussi les jaquettes HD qui existent déjà.",
    )
    args = parser.parse_args()
    games = load_games()
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    generated = 0

    for game in games:
        slug = game["slug"]
        destination = OUTPUT_DIR / f"{slug}.webp"
        if destination.exists() and not args.force:
            print(f"Conservée : {destination.relative_to(ROOT)}")
            continue

        source = read_source(game)
        size = (source.width * SCALE, source.height * SCALE)
        source.resize(size, Image.Resampling.LANCZOS).save(
            destination,
            "WEBP",
            quality=90,
            method=6,
        )
        print(f"{slug}: {destination.relative_to(ROOT)} ({size[0]}×{size[1]})")
        generated += 1

    print(f"Terminé : {generated} jaquettes HD générées sur {len(games)} fiches.")


if __name__ == "__main__":
    main()
