"""
Processes the newly generated Indonesian Player Teacher portraits (Pak Guru & Bu Guru)
with clean outer-edge flood-fill white background removal (preserving dark outlines,
ivory hijab, and eye sclera) + circular head avatars + general conversation backdrop.
"""
from collections import deque
from pathlib import Path
from PIL import Image

ARTIFACT_DIR = Path(r"C:\Users\muhar\.gemini\antigravity\brain\323b6ab7-7309-42d6-b51d-e107db098418")
OUT_ROOT = Path(r"d:\Antigravity\New folder\loxley-wood-sim\public\assets")

PLAYER_SOURCES = {
    "player_male": "indo_player_male_1797563329619.jpg",
    "player_female": "indo_player_female_1797563328840.jpg",
}

CONVO_GENERAL_SRC = "indo_convo_general_1797563330940.jpg"


def is_near_white(r: int, g: int, b: int, thresh: int = 236) -> bool:
    return r >= thresh and g >= thresh and b >= thresh and (max(r, g, b) - min(r, g, b)) <= 18


def cutout_white_portrait(src_path: Path) -> Image.Image:
    img = Image.open(src_path).convert("RGBA")
    # Preserve natural 3:4 portrait ratio at crisp 720x960 resolution
    img = img.resize((720, 960), Image.Resampling.LANCZOS)
    w, h = img.size
    px = img.load()

    bg = [[False] * w for _ in range(h)]
    q = deque()

    # Seed ONLY from outer border pixels (so internal whites like eyes/hijab are untouched!)
    for x in range(w):
        for y in (0, h - 1):
            r, g, b, _ = px[x, y]
            if is_near_white(r, g, b, 240):
                bg[y][x] = True
                q.append((x, y))
    for y in range(h):
        for x in (0, w - 1):
            if not bg[y][x]:
                r, g, b, _ = px[x, y]
                if is_near_white(r, g, b, 240):
                    bg[y][x] = True
                    q.append((x, y))

    # Flood-fill external pure white background stopping at outlines
    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if 0 <= nx < w and 0 <= ny < h and not bg[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_near_white(r, g, b, 232):
                    bg[ny][nx] = True
                    q.append((nx, ny))

    # Also clear enclosed pure-white gaps between arm and torso below chest (y > 46%)
    for y in range(int(h * 0.46), h):
        for x in range(w):
            if not bg[y][x]:
                r, g, b, _ = px[x, y]
                if r >= 242 and g >= 242 and b >= 242 and (max(r, g, b) - min(r, g, b)) <= 10:
                    bg[y][x] = True
                    q.append((x, y))
    while q:
        cx, cy = q.popleft()
        for nx, ny in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1), (cx, cy + 1)):
            if int(h * 0.45) <= ny < h and 0 <= nx < w and not bg[ny][nx]:
                r, g, b, _ = px[nx, ny]
                if is_near_white(r, g, b, 230):
                    bg[ny][nx] = True
                    q.append((nx, ny))

    # Clear background and soften 1-2px bright fringe right adjacent to background
    fringe = []
    for y in range(h):
        for x in range(w):
            if bg[y][x]:
                px[x, y] = (0, 0, 0, 0)
            else:
                near = False
                for dy in (-1, 0, 1):
                    ny = y + dy
                    if 0 <= ny < h:
                        for dx in (-1, 0, 1):
                            nx = x + dx
                            if 0 <= nx < w and bg[ny][nx]:
                                near = True
                                break
                    if near:
                        break
                if near:
                    fringe.append((x, y))

    for x, y in fringe:
        r, g, b, a = px[x, y]
        lum = (r + g + b) / 3.0
        if lum > 205 and (max(r, g, b) - min(r, g, b)) < 22:
            new_a = max(0, min(255, int(255 * (1.0 - (lum - 205) / 48.0))))
            px[x, y] = (int(r * 0.7), int(g * 0.7), int(b * 0.7), new_a)

    # Trim top/left/right whitespace while keeping feet/waist anchored to bottom edge
    bbox = img.getbbox()
    if bbox:
        left, top, right, bottom = bbox
        pad_x = 12
        pad_top = 12
        cropped = img.crop((
            max(0, left - pad_x),
            max(0, top - pad_top),
            min(w, right + pad_x),
            h,
        ))
        return cropped
    return img


def make_avatar(src_path: Path, out_path: Path) -> None:
    img = Image.open(src_path).convert("RGB")
    w, h = img.size
    # Head-and-shoulders crop centered near upper portion
    size = int(min(w, h) * 0.62)
    cx = w // 2
    cy = int(h * 0.30)
    left = max(0, min(w - size, cx - size // 2))
    top = max(0, min(h - size, cy - size // 2))
    crop = img.crop((left, top, left + size, top + size)).resize((256, 256), Image.Resampling.LANCZOS)
    crop.save(out_path, "WEBP", quality=88)


def main():
    char_dir = OUT_ROOT / "characters"
    avatar_dir = char_dir / "avatars"
    bg_dir = OUT_ROOT / "bg"
    char_dir.mkdir(parents=True, exist_ok=True)
    avatar_dir.mkdir(parents=True, exist_ok=True)
    bg_dir.mkdir(parents=True, exist_ok=True)

    for key, fname in PLAYER_SOURCES.items():
        src = ARTIFACT_DIR / fname
        cutout = cutout_white_portrait(src)
        cutout.save(char_dir / f"{key}.webp", "WEBP", quality=90, method=6)
        make_avatar(src, avatar_dir / f"{key}.webp")
        print(f"Saved {key}.webp ({cutout.size}) + avatar")

    convo_src = ARTIFACT_DIR / CONVO_GENERAL_SRC
    bg = Image.open(convo_src).convert("RGB").resize((1600, 900), Image.Resampling.LANCZOS)
    bg.save(bg_dir / "convo_general.webp", "WEBP", quality=88, method=6)
    print("Saved bg/convo_general.webp (1600x900)")


if __name__ == "__main__":
    main()
