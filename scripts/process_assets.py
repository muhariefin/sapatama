"""
Processes all 28 Indonesian Semi-Urban SMP Cendana Harapan illustrations into
optimized WebP assets (campus hub, 10 backgrounds, 17 transparent portraits + avatars).
"""
from collections import deque
from pathlib import Path
from PIL import Image

ARTIFACT_DIR = Path(r"C:\Users\muhar\.gemini\antigravity\brain\9221e690-24b6-4d31-bdce-651ed97d71c9")
OUT_ROOT = Path(r"d:\Antigravity\New folder\loxley-wood-sim\public\assets")

HUB_SRC = "campus_indonesia_v2_1797558000726.jpg"

BG_MAP = {
    "classroom_empty": "indo_classroom_empty_1797559047322.jpg",
    "classroom_students": "indo_classroom_students_1797559105438.jpg",
    "science_lab": "indo_science_lab_1797559062853.jpg",
    "staffroom": "indo_staffroom_1797559075859.jpg",
    "hallway_crowded": "indo_hallway_crowded_1797559086722.jpg",
    "hallway_empty": "indo_hallway_empty_1797559033698.jpg",
    "sports_field": "indo_sports_field_1797559045920.jpg",
    "school_exterior": "school_exterior_indonesia_v2_1797558032164.jpg",
    "debate_hall": "indo_debate_hall_1797559059582.jpg",
    "home_living": "indo_home_living_1797559081127.jpg",
}

CHAR_MAP = {
    "abby": "indo_abby_1797559035291.jpg",
    "anandita": "indo_anandita_1797559045916.jpg",
    "connor": "indo_connor_1797559054776.jpg",
    "ethan": "indo_ethan_1797559065580.jpg",
    "zoe": "indo_zoe_1797559074774.jpg",
    "grace": "indo_grace_1797559084857.jpg",
    "natalie": "indo_natalie_1797559061025.jpg",
    "jamie": "indo_jamie_1797559068828.jpg",
    "julia": "indo_julia_1797559079869.jpg",
    "maria": "indo_maria_1797559088536.jpg",
    "steven": "indo_steven_1797559038710.jpg",
    "rahul": "indo_rahul_1797559050495.jpg",
    "oscar": "indo_oscar_1797559032919.jpg",
    "kyle": "indo_kyle_1797559043508.jpg",
    "mark": "indo_mark_1797559052950.jpg",
    "gregory": "indo_gregory_v2_1797559096262.jpg",
    "anais": "indo_anais_1797559076134.jpg",
}


def magenta_score(r: int, g: int, b: int) -> float:
    return min(r, b) - g


def cutout_magenta_portrait(src_path: Path) -> Image.Image:
    img = Image.open(src_path).convert("RGBA")
    img = img.resize((800, 800), Image.Resampling.LANCZOS)
    w, h = img.size
    px = img.load()

    bg_mask = [[False] * w for _ in range(h)]
    q = deque()

    def is_strong_magenta(r, g, b):
        return (min(r, b) - g) > 70 and r > 130 and b > 130

    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_strong_magenta(r, g, b):
                bg_mask[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not bg_mask[y][x]:
                r, g, b, _ = px[x, y]
                if is_strong_magenta(r, g, b):
                    bg_mask[y][x] = True
                    q.append((x, y))

    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg_mask[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if (min(r, b) - g) > 38 and r > 90 and b > 90:
                    bg_mask[ny][nx] = True
                    q.append((nx, ny))

    for y in range(h):
        for x in range(w):
            if not bg_mask[y][x]:
                r, g, b, _ = px[x, y]
                if r > 205 and b > 205 and g < 55:
                    bg_mask[y][x] = True

    fringe = set()
    for y in range(h):
        for x in range(w):
            if bg_mask[y][x]:
                px[x, y] = (0, 0, 0, 0)
            else:
                near_bg = False
                for dy in (-2, -1, 0, 1, 2):
                    ny = y + dy
                    if 0 <= ny < h:
                        for dx in (-2, -1, 0, 1, 2):
                            nx = x + dx
                            if 0 <= nx < w and bg_mask[ny][nx]:
                                near_bg = True
                                break
                    if near_bg:
                        break
                if near_bg:
                    fringe.add((x, y))

    for x, y in fringe:
        r, g, b, a = px[x, y]
        ms = magenta_score(r, g, b)
        if ms > 15:
            new_a = max(0, min(255, int(255 * (1.0 - (ms - 15) / 65.0))))
            avg_lum = int((r + g + b) / 3)
            nr = min(r, max(g + 8, int(avg_lum * 0.75)))
            nb = min(b, max(g + 8, int(avg_lum * 0.75)))
            px[x, y] = (nr, g, nb, new_a)

    return img


def make_avatar(cutout: Image.Image) -> Image.Image:
    crop = cutout.crop((80, 20, 720, 660)).resize((220, 220), Image.Resampling.LANCZOS)
    bg = Image.new("RGBA", (220, 220), (242, 244, 248, 255))
    bg.alpha_composite(crop)
    return bg.convert("RGB")


def main():
    (OUT_ROOT / "hub").mkdir(parents=True, exist_ok=True)
    (OUT_ROOT / "bg").mkdir(parents=True, exist_ok=True)
    (OUT_ROOT / "characters" / "avatars").mkdir(parents=True, exist_ok=True)

    hub_img = Image.open(ARTIFACT_DIR / HUB_SRC).convert("RGB")
    hub_img = hub_img.resize((1600, 900), Image.Resampling.LANCZOS)
    hub_out = OUT_ROOT / "hub" / "campus_base.webp"
    hub_img.save(hub_out, "WEBP", quality=86)
    print(f"[hub] Saved {hub_out.name} ({hub_out.stat().st_size // 1024} KB)")

    for bg_id, filename in BG_MAP.items():
        img = Image.open(ARTIFACT_DIR / filename).convert("RGB")
        img = img.resize((1600, 900), Image.Resampling.LANCZOS)
        out_path = OUT_ROOT / "bg" / f"{bg_id}.webp"
        img.save(out_path, "WEBP", quality=84)
        print(f"[bg]  Saved {out_path.name} ({out_path.stat().st_size // 1024} KB)")

    for char_id, filename in CHAR_MAP.items():
        cutout = cutout_magenta_portrait(ARTIFACT_DIR / filename)
        char_out = OUT_ROOT / "characters" / f"{char_id}.webp"
        cutout.save(char_out, "WEBP", quality=88, method=4)

        avatar = make_avatar(cutout)
        av_out = OUT_ROOT / "characters" / "avatars" / f"{char_id}.webp"
        avatar.save(av_out, "WEBP", quality=86)
        print(f"[chr] Saved {char_out.name} ({char_out.stat().st_size // 1024} KB) + avatar ({av_out.stat().st_size // 1024} KB)")

    print("ALL 28 INDONESIAN SEMI-URBAN ASSETS PROCESSED SUCCESSFULLY!")


if __name__ == "__main__":
    main()
