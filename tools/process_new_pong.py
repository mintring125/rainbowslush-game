# -*- coding: utf-8 -*-
"""
새로 추가된 퐁냥이(흰 고양이) 이미지 4종을 게임용 스프라이트로 변환.
- 흰 배경 위 흰 고양이 → 밝기 기반 테두리 플러드필로 윤곽 안쪽 털 보존
- 떠다니는 반짝이 조각 제거, 내부 구멍 메움
- 표정별 파일명으로 저장 (pong_happy/cheer/thinking/magic)
"""
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CH = os.path.join(ROOT, "assets", "characters")

# 원본 ChatGPT 파일 -> 표정
SRC = {
    "ChatGPT Image Jun 16, 2026, 09_57_40 AM (1).png": "cheer",     # 양팔 들고 응원
    "ChatGPT Image Jun 16, 2026, 09_57_41 AM (2).png": "magic",     # 마법봉
    "ChatGPT Image Jun 16, 2026, 09_57_41 AM (3).png": "thinking",  # 턱에 손, 물음표
    "ChatGPT Image Jun 16, 2026, 09_57_41 AM (4).png": "happy",     # 한 손 들고 풍선
}

TH = 246          # 이보다 밝고 무채색이면 흰 배경 후보
SAT = 16          # max-min 채도 허용
MIN_PART = 4000   # 이보다 작은 떠다니는 조각(반짝이)은 제거

def make_sprite(path):
    im = Image.open(path).convert("RGB")
    arr = np.array(im).astype(np.int16)
    R, G, B = arr[..., 0], arr[..., 1], arr[..., 2]
    mn = np.minimum(np.minimum(R, G), B)
    mx = np.maximum(np.maximum(R, G), B)
    white = (mn > TH) & ((mx - mn) < SAT)
    # 테두리에 연결된 흰색만 배경으로
    lbl, n = ndimage.label(white)
    border = set(np.unique(np.concatenate([lbl[0, :], lbl[-1, :], lbl[:, 0], lbl[:, -1]])))
    border.discard(0)
    bg = np.isin(lbl, list(border))
    fg = ndimage.binary_fill_holes(~bg)          # 내부 흰털 구멍 메움
    # 떠다니는 작은 조각 제거(큰 덩어리=고양이+풍선만 남김)
    flbl, fn = ndimage.label(fg)
    if fn > 0:
        sizes = ndimage.sum(np.ones_like(flbl), flbl, range(1, fn + 1))
        keep = [i + 1 for i, s in enumerate(sizes) if s >= MIN_PART]
        fg = np.isin(flbl, keep)
    alpha = (fg * 255).astype(np.uint8)

    rgba = np.dstack([np.array(im), alpha])
    out = Image.fromarray(rgba, "RGBA")
    # 내용물 경계로 자르기 + 여백
    bbox = out.getbbox()
    if bbox:
        m = 12
        x0, y0, x1, y1 = bbox
        x0 = max(0, x0 - m); y0 = max(0, y0 - m)
        x1 = min(out.width, x1 + m); y1 = min(out.height, y1 + m)
        out = out.crop((x0, y0, x1, y1))
    # 가장자리 살짝 부드럽게
    a = out.split()[3].filter(ImageFilter.GaussianBlur(0.6))
    out.putalpha(a)
    # 세로 900px로 표준화(다른 캐릭터와 동일 스케일)
    tw, th = out.size
    scale = 900 / th
    out = out.resize((max(1, int(tw * scale)), 900), Image.LANCZOS)
    return out

for src, expr in SRC.items():
    p = os.path.join(CH, src)
    if not os.path.exists(p):
        print("!! 원본 없음:", src); continue
    sprite = make_sprite(p)
    dst = os.path.join(CH, "pong_" + expr + ".png")
    sprite.save(dst)
    print("pong_%-9s <- %s  %s" % (expr, src[-10:], sprite.size))
    os.remove(p)   # 원본 ChatGPT 파일 삭제

print("DONE")
