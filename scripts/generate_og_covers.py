"""Lit les jaquettes HD du catalogue et crée les images Open Graph 1200×630."""

import json
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps


ROOT = Path(__file__).resolve().parents[1]
HD_DIR = ROOT / "assets" / "covers" / "hd"
OUTPUT_DIR = ROOT / "assets" / "covers" / "og"
OUTPUT_SIZE = (1200, 630)


def load_games() -> list[dict]:
    script = (
        "const games=require('./data/jeux.js'); "
        "console.log(JSON.stringify(games))"
    )
    result = subprocess.check_output(["node", "-e", script], cwd=ROOT, text=True)
    return [game for game in json.loads(result) if isinstance(game, dict)]


def render_open_graph(source_path: Path, destination: Path) -> None:
    with Image.open(source_path) as opened:
        source = opened.convert("RGB")

    background = ImageOps.fit(source, OUTPUT_SIZE, method=Image.Resampling.LANCZOS)
    background = ImageEnhance.Brightness(
        background.filter(ImageFilter.GaussianBlur(32))
    ).enhance(0.38)
    canvas = background.convert("RGBA")
    foreground = ImageOps.contain(
        source,
        (1080, 570),
        method=Image.Resampling.LANCZOS,
    ).convert("RGBA")
    x = (OUTPUT_SIZE[0] - foreground.width) // 2
    y = (OUTPUT_SIZE[1] - foreground.height) // 2

    shadow = Image.new("RGBA", OUTPUT_SIZE, (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        (x - 12, y - 10, x + foreground.width + 12, y + foreground.height + 10),
        radius=12,
        fill=(0, 0, 0, 185),
    )
    canvas = Image.alpha_composite(canvas, shadow.filter(ImageFilter.GaussianBlur(18)))
    canvas.alpha_composite(foreground, (x, y))
    destination.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(
        destination,
        "JPEG",
        quality=90,
        optimize=True,
        progressive=True,
    )


def main() -> None:
    games = load_games()
    for game in games:
        slug = game["slug"]
        source = HD_DIR / f"{slug}.webp"
        if not source.is_file():
            raise FileNotFoundError(
                f"Jaquette HD absente pour {slug}; lance d'abord generate_hd_covers.py"
            )

        image_url = game.get("ogImageUrl") or f"assets/covers/og/{slug}.jpg"
        relative_path = Path(image_url)
        if relative_path.is_absolute() or ".." in relative_path.parts:
            raise ValueError(f"Chemin ogImageUrl invalide pour {slug}: {image_url}")
        destination = ROOT / relative_path
        if destination.parent != OUTPUT_DIR:
            raise ValueError(f"ogImageUrl doit pointer dans assets/covers/og: {image_url}")

        render_open_graph(source, destination)
        print(f"{slug}: HD -> {destination.relative_to(ROOT)} (1200×630 JPEG)")

    print(f"Terminé : {len(games)} images Open Graph générées depuis les HD.")


if __name__ == "__main__":
    main()
