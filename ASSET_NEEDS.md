# 🧺 아직 필요한 / 추가하면 좋은 에셋

> 결론부터: **그림(이미지)은 전부 준비됐어요.** 게임은 지금 그대로 완성 상태로 잘 돌아갑니다.
> 아래는 *있으면 더 좋은* 선택 항목들입니다. 안 넣어도 게임은 멈추지 않아요.

---

## ✅ 이미 완성된 에셋 (추가 작업 불필요)

- 배경 8장 — `assets/backgrounds/bg_01 ~ bg_08`
- 캐릭터 표정 12종 — `assets/characters/` (나은이 4 · 퐁냥이 4 · 코코 4, 배경 투명 처리 완료)
- 타이틀 화면 — `assets/ui/title.png`

`img/` 폴더의 원본을 `tools/process_assets.py`로 가공해 만들었습니다.
그래서 **크롬으로 새 그림을 생성할 필요는 없었습니다.**

---

## 🎵 1순위: 배경음악 (BGM) — ✅ 완료 (Suno 음악 연결됨)

`bgm/` 폴더의 Suno 음악을 분석해 장면 분위기에 맞게 `assets/audio/` 로 연결했습니다.
게임에서 **장면이 바뀌면 부드럽게 크로스페이드**되며 재생되고, 메뉴에서 **음악 크기**도 조절할 수 있어요.

| 게임 파일명 | 원본(Suno) | 쓰이는 장면 | 비고 |
|---|---|---|---|
| `bgm_room.mp3`   | Maple Gearbox   | 1장 (방, 밤)       | 포근한 오르골 (가장 따뜻·잔잔) |
| `bgm_dream.mp3`  | Cloud Sandwich  | 2·3장 (꿈의 하늘)  | 몽환적이고 밝음 |
| `bgm_shop.mp3`   | Candy Shop      | 4·5·7장 (가게)     | 가장 빠르고 밝음(108 BPM) → 신나는 가게 |
| `bgm_dark.mp3`   | The Quiet Room  | 6장 (흔들리는 마음)| 가장 차분한 음색 → 가라앉는 분위기 |
| `bgm_ending.mp3` | Cloud Sandwich  | 엔딩들             | 꿈 테마를 엔딩에 다시 (callback) |

> 다른 곡으로 바꾸고 싶으면 `assets/audio/` 안의 같은 이름 mp3만 교체하면 됩니다.
> 매칭은 `tools/analyze_bgm.py` 로 각 곡의 템포·밝기·음량을 분석해 정했어요.

---

## 🎨 2순위(선택): 떠다니는 소품 컷아웃

배경 안에 이미 풍선·구슬·슬러시·간판이 그려져 있어서 **꼭 필요하진 않습니다.**
다만 화면 위에 둥둥 떠다니는 소품 연출을 더 넣고 싶다면, 아래 프롬프트로 **배경이 투명한 PNG**를 만들어
`assets/props/` 에 넣어주세요. (`img/` 폴더의 소품 모음 시트에서 잘라 써도 됩니다.)

### 공통 스타일 프롬프트 (앞에 붙이세요)
```
A single cute object, soft pastel watercolor storybook style, gentle outline,
dreamy sparkle, centered, isolated on a pure transparent background (PNG, alpha),
no shadow on ground, high resolution.
```

| 추천 파일명 | 그릴 내용 (위 스타일 뒤에 붙이기) |
|---|---|
| `prop_invitation.png`     | `a glowing pink envelope with a heart seal and tiny rainbow, sparkling` |
| `prop_rainbow_slush.png`  | `a rainbow layered slush drink in a clear cup with a straw, sparkling` |
| `prop_dark_slush.png`     | `the same slush cup but colors faded to dark grey-purple, a little gloomy` |
| `prop_magic_orb.png`      | `a small glowing crystal ball with galaxy colors and stars inside` |
| `prop_balloon.png`        | `a single rainbow watercolor balloon with a curled purple string` |
| `prop_open_sign.png`      | `a cute "OPEN" wooden hanging shop sign with hearts and flowers` |

> 소품을 넣으면 코드에서 장면별로 띄우도록 추가할 수 있어요(현재는 미사용). 원하시면 말씀해 주세요.

---

## 🖼 3순위(선택): 표정 추가

지금은 표정 12종으로 충분합니다. 더 풍부하게 하고 싶다면, 캐릭터별 **반투명 PNG**로
아래 표정을 추가하고 `assets/characters/` 에 `<이름>_<표정>.png` 형식으로 넣어주세요.

- 나은이: `naeun_sad`, `naeun_laugh`
- 퐁냥이: `pong_sleepy`, `pong_wink`
- 코코: `coco_smile`, `coco_proud`

캐릭터 그림체는 `img/` 의 캐릭터 시트와 똑같이 맞춰 주세요
(나은이=빨강 곱슬머리+주황 원피스, 퐁냥이=흰 고양이+무지개 풍선, 코코=흑백 턱시도 고양이+마법구슬).

---

정리하면 — **지금 바로 즐기실 수 있고**, 음악만 천천히 채워 넣으시면 완성도가 한층 올라갑니다. 🌈
