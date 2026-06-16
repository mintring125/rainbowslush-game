# -*- coding: utf-8 -*-
"""
레인보우 슬러시 가게 - 에셋 처리 파이프라인
- 배경 8장 정리/리사이즈
- 캐릭터 시트(2x2)를 표정별로 잘라 크림색 배경을 투명 처리
- 타이틀 아트 정리
"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "img")
ASSETS = os.path.join(ROOT, "assets")

def src(name):
    return os.path.join(IMG, "ChatGPT Image 2026년 6월 16일 오전 " + name + ".png")

def ensure(*parts):
    p = os.path.join(ASSETS, *parts)
    os.makedirs(p, exist_ok=True)
    return p

# ---------- 폴더 구조 ----------
for d in ["backgrounds", "characters", "props", "ui", "audio"]:
    ensure(d)

# ---------- 1. 배경 (16:9, 1280x720) ----------
BG_MAP = {
    "07_11_23 (1)": "bg_01_room_night",
    "07_11_23 (2)": "bg_02_dream_sky",
    "07_11_23 (3)": "bg_03_alley",
    "07_11_23 (4)": "bg_04_shop_inside",
    "07_11_23 (5)": "bg_05_counter",
    "07_11_23 (6)": "bg_06_dark_shop",
    "07_11_23 (7)": "bg_07_glowing_counter",
    "07_11_23 (8)": "bg_08_sunset_sea",
}
for s, out in BG_MAP.items():
    im = Image.open(src(s)).convert("RGB").resize((1280, 720), Image.LANCZOS)
    im.save(os.path.join(ASSETS, "backgrounds", out + ".png"))
    print("bg  ->", out)

# ---------- 2. 타이틀 ----------
Image.open(src("07_11_38 (8)")).convert("RGB").resize((1280, 720), Image.LANCZOS) \
    .save(os.path.join(ASSETS, "ui", "title.png"))
print("ui  -> title")

# ---------- 캐릭터 시트 처리 ----------
CREAM = np.array([253, 248, 236], dtype=np.float32)
TOL = 34.0          # 크림 배경 색 허용 거리
WARM = 7.0          # R-B 차이: 크림(따뜻함, ~17) vs 흰 털(중립, ~0) 구분
MIN_AREA = 1500     # 이보다 작은 조각은 무시 (먼지/반점)

def remove_cream_bg(rgb):
    """크림색이면서 테두리와 연결된 영역만 투명 처리.
    핵심: 흰 고양이 털(중립색 R≈G≈B)은 크림(따뜻한 노란빛)과 R-B 차이로 구분해
    배경으로 오인하지 않는다 → 머리가 투명해지는 문제 해결."""
    arr = rgb.astype(np.float32)
    R, G, B = arr[..., 0], arr[..., 1], arr[..., 2]
    dist = np.sqrt(((arr - CREAM) ** 2).sum(axis=2))
    cream = (dist < TOL) & ((R - B) > WARM)     # 따뜻한 크림만 (흰 털 제외)
    # 테두리에 닿은 크림 영역만 배경으로 인정
    lbl, n = ndimage.label(cream)
    border = set(np.unique(np.concatenate([
        lbl[0, :], lbl[-1, :], lbl[:, 0], lbl[:, -1]])))
    border.discard(0)
    bg = np.isin(lbl, list(border))
    # 캐릭터 내부에 생긴 작은 크림 구멍은 다시 채움(불투명 유지)
    fg = ~bg
    fg = ndimage.binary_fill_holes(fg)
    alpha = (fg * 255).astype(np.uint8)
    return alpha

def split_and_save(sheet_name, name_grid, prefix):
    im = Image.open(src(sheet_name)).convert("RGB")
    W, H = im.size
    rgb = np.array(im)
    alpha = remove_cream_bg(rgb)

    rgba = np.dstack([rgb, alpha])
    full = Image.fromarray(rgba, "RGBA")

    # 전경 연결 요소 라벨링
    fg = alpha > 16
    lbl, n = ndimage.label(fg)
    comps = []
    for i in range(1, n + 1):
        ys, xs = np.where(lbl == i)
        if len(xs) < MIN_AREA:
            continue
        cy, cx = ys.mean(), xs.mean()
        comps.append((i, cx, cy, xs.min(), xs.max(), ys.min(), ys.max()))

    # 사분면별로 컴포넌트 묶기
    quad = {(0, 0): [], (0, 1): [], (1, 0): [], (1, 1): []}
    for c in comps:
        _, cx, cy, *_ = c
        qc = 0 if cx < W / 2 else 1
        qr = 0 if cy < H / 2 else 1
        quad[(qr, qc)].append(c)

    for (qr, qc), name in name_grid.items():
        cs = quad[(qr, qc)]
        if not cs:
            print("   !! 비어있는 사분면", (qr, qc), "->", name)
            continue
        x0 = min(c[3] for c in cs); x1 = max(c[4] for c in cs)
        y0 = min(c[5] for c in cs); y1 = max(c[6] for c in cs)
        m = 12
        x0 = max(0, x0 - m); y0 = max(0, y0 - m)
        x1 = min(W, x1 + m); y1 = min(H, y1 + m)
        crop = full.crop((x0, y0, x1, y1))
        # 알파 경계 살짝 부드럽게
        a = crop.split()[3].filter(ImageFilter.GaussianBlur(0.6))
        crop.putalpha(a)
        # 높이 표준화 (세로 900px 기준)
        tw, th = crop.size
        scale = 900 / th
        crop = crop.resize((max(1, int(tw * scale)), 900), Image.LANCZOS)
        out = os.path.join(ASSETS, "characters", prefix + "_" + name + ".png")
        crop.save(out)
        print("   char ->", prefix + "_" + name, crop.size)

# 나은이 (07_11_38 (2))
split_and_save("07_11_38 (2)", {
    (0, 0): "happy", (0, 1): "surprised",
    (1, 0): "worried", (1, 1): "determined",
}, "naeun")

# 퐁냥이 (07_11_38 (3))
split_and_save("07_11_38 (3)", {
    (0, 0): "happy", (0, 1): "cheer",
    (1, 0): "thinking", (1, 1): "magic",
}, "pong")

# 코코 (07_11_38 (4))
split_and_save("07_11_38 (4)", {
    (0, 0): "normal", (0, 1): "thinking",
    (1, 0): "surprised", (1, 1): "magic",
}, "coco")

print("DONE")
