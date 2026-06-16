# 🎵 Suno BGM 생성 프롬프트 — 레인보우 슬러시 가게

게임에 쓸 배경음악 5곡을 [Suno](https://suno.com) 로 만들기 위한 프롬프트 모음입니다.

## 만드는 법 (공통)
1. Suno에서 **Create → Custom** 모드.
2. **Instrumental(연주곡) 토글 ON** — 가사 없이 만듭니다. (대사를 가리지 않게)
3. 아래 각 곡의 **`스타일`** 칸 내용을 **Style of Music** 입력란에 붙여넣기.
4. **Title** 칸에 곡 제목을 넣기.
5. 생성 후 마음에 드는 버전을 **mp3로 다운로드** → 파일 이름을 표의 **`파일명`** 으로 바꿔서
   `assets/audio/` 폴더에 넣으면 **게임에서 자동 재생**됩니다.

> 팁: 게임에서 계속 반복 재생되므로, **잔잔하게 반복돼도 안 질리는** 버전을 고르세요.
> 초등학생 대상이라 전 곡 공통으로 **밝고 부드럽고 무섭지 않게**.
> 공통 태그로 넣으면 좋은 것: `instrumental, no vocals, loopable, soft, gentle, children's storybook, watercolor pastel mood`

---

## 1) 나은이 방 (1장)
- **파일명:** `bgm_room.mp3`
- **Title:** Rainbow Slush - Cozy Night
- **장면:** 밤, 책상에서 그림을 그리는 포근한 시작
- **스타일:**
```
Cozy bedtime music box lullaby, soft celesta and gentle glockenspiel, warm twinkling stars at night, slow tempo around 70 BPM, dreamy and tender, children's storybook, instrumental, no vocals, soft and calm, loopable
```

---

## 2) 꿈의 하늘 (2~3장)
- **파일명:** `bgm_dream.mp3`
- **Title:** Rainbow Slush - Sky of Dreams
- **장면:** 꿈의 하늘로 빨려 들어가 모험이 시작되는 설레는 순간
- **스타일:**
```
Whimsical dreamy adventure, sparkling harp and bells, airy pads, light pizzicato strings, sense of wonder and floating through clouds, moderate tempo around 95 BPM, magical and uplifting, fantasy storybook, instrumental, no vocals, loopable
```

---

## 3) 슬러시 가게 (4·5·7장)
- **파일명:** `bgm_shop.mp3`
- **Title:** Rainbow Slush - Sweet Little Shop
- **장면:** 알록달록 가게 안, 레시피 만들기와 첫 손님, 진심으로 빛이 돌아오는 밝은 장면
- **스타일:**
```
Cheerful cute cafe tune, bouncy marimba and ukulele, playful pizzicato strings, claps and light bells, happy and sweet like a candy shop, upbeat tempo around 110 BPM, kawaii and warm, children's animation, instrumental, no vocals, loopable
```

---

## 4) 흔들리는 마음 (6장)
- **파일명:** `bgm_dark.mp3`
- **장면:** 슬러시 색이 어두워지고 나은이가 불안해지는 장면 — **무섭지 않게**, 살짝 가라앉는 정도
- **Title:** Rainbow Slush - A Little Worried
- **스타일:**
```
Soft gentle melancholy, slow music box and warm low piano, hush ambient pads, a little uncertain and wobbly but not scary, tender and comforting underneath, slow tempo around 65 BPM, children's storybook quiet moment, instrumental, no vocals, loopable
```

---

## 5) 엔딩 (모든 엔딩 공통)
- **파일명:** `bgm_ending.mp3`
- **Title:** Rainbow Slush - Shining Dream
- **장면:** 노을 바다·개점일 등 따뜻하고 벅찬 마무리
- **스타일:**
```
Heartwarming hopeful finale, soft piano with swelling strings and gentle glockenspiel, sunset by the sea, emotional and tender, growing into a warm uplifting glow, slow to mid tempo around 80 BPM, inspiring children's storybook ending, instrumental, no vocals, loopable
```

---

## 정리표

| # | 파일명 | 장면 | 한 줄 분위기 |
|---|---|---|---|
| 1 | `bgm_room.mp3`   | 1장      | 포근한 밤 오르골 자장가 |
| 2 | `bgm_dream.mp3`  | 2·3장    | 반짝이는 몽환 모험 |
| 3 | `bgm_shop.mp3`   | 4·5·7장  | 밝고 귀여운 가게 |
| 4 | `bgm_dark.mp3`   | 6장      | 부드럽게 가라앉는(무섭지 않은) |
| 5 | `bgm_ending.mp3` | 엔딩     | 따뜻하고 벅찬 마무리 |

> 5곡 다 만들어 `assets/audio/` 에 위 이름으로 넣으면 끝! 일부만 넣어도 그 장면만 음악이 나오고
> 나머지는 조용히 진행됩니다.
