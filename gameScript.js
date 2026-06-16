/* =====================================================================
   레인보우 슬러시 가게: 퐁냥이와 코코의 비밀 레시피
   게임 대본 데이터 + 엔딩 분기
   ===================================================================== */

const playerStats = {
  courage: 0,
  kindness: 0,
  honesty: 0,
  dream: 0,
  pongBond: 0,
  cocoTrust: 0
};

function getEnding(stats) {
  if (stats.pongBond + stats.cocoTrust >= 4) return "ending_cat_managers";
  if (stats.dream >= 3) return "ending_dream";
  if (stats.honesty >= 2) return "ending_happy";
  return "ending_normal";
}

/* 한글 화자 이름 -> 캐릭터 id / 스프라이트 접두어 */
const SPEAKER_INFO = {
  "나은이":   { id: "naeun", prefix: "naeun", color: "#e26d9a" },
  "퐁냥이":   { id: "pong",  prefix: "pong",  color: "#7aa7e2" },
  "코코":     { id: "coco",  prefix: "coco",  color: "#8a7bd8" },
  "신비한 손님": { id: "guest", prefix: null, color: "#c79be0" },
  "시스템":   { id: "system", prefix: null, color: "#9a8aa8" }
};

const gameScript = {
  title: "레인보우 슬러시 가게: 퐁냥이와 코코의 비밀 레시피",
  startScene: "scene01",

  scenes: {
    scene01: {
      id: "scene01",
      title: "초대장 발견",
      chapter: "제 1 장 · 초대장",
      background: "assets/backgrounds/bg_01_room_night.png",
      bgm: "assets/audio/bgm_room.mp3",
      characters: [
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_worried.png", position: "center" }
      ],
      lines: [
        { speaker: "나은이", expression: "worried", text: "오늘도 레인보우 슬러시 가게 그림을 그렸다." },
        { speaker: "나은이", expression: "happy", text: "딸기맛, 오렌지맛, 레몬맛, 청포도맛, 블루베리맛, 포도맛..." },
        { speaker: "나은이", expression: "happy", text: "전부 넣으면 정말 예쁜 무지개 슬러시가 되겠지?" },
        { speaker: "나은이", expression: "worried", text: "하지만... 이런 가게가 진짜로 생길 수 있을까?" },
        { speaker: "시스템", text: "그때 책상 위의 봉투가 반짝이기 시작했다." },
        { speaker: "나은이", expression: "surprised", text: "어? 이건 뭐지?" },
        { speaker: "시스템", text: "봉투에는 이렇게 쓰여 있었다. '오늘 밤, 네 꿈의 가게가 열린다.'" }
      ],
      choices: [
        { text: "조심스럽게 봉투를 열어 본다.", next: "scene02", effect: { courage: 1 } },
        { text: "반짝이는 봉투를 더 자세히 살펴본다.", next: "scene02", effect: { dream: 1 } },
        { text: "가게 그림 옆에 봉투를 소중히 놓는다.", next: "scene02", effect: { kindness: 1 } }
      ]
    },

    scene02: {
      id: "scene02",
      title: "꿈의 하늘",
      chapter: "제 2 장 · 꿈의 하늘",
      background: "assets/backgrounds/bg_02_dream_sky.png",
      bgm: "assets/audio/bgm_dream.mp3",
      characters: [
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_surprised.png", position: "left" },
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "나은이가 눈을 깜빡이자 방 안은 사라지고, 반짝이는 꿈의 하늘이 펼쳐졌다." },
        { speaker: "나은이", expression: "surprised", text: "우와... 여긴 어디야?" },
        { speaker: "퐁냥이", expression: "happy", text: "냐하! 드디어 찾았다!" },
        { speaker: "나은이", expression: "surprised", text: "고양이가... 말을 해?" },
        { speaker: "퐁냥이", expression: "cheer", text: "나는 퐁냥이야. 꿈의 풍선을 타고 다니는 안내자지!" },
        { speaker: "나은이", expression: "happy", text: "꿈의 풍선?" },
        { speaker: "퐁냥이", expression: "happy", text: "응! 네가 그린 레인보우 슬러시 가게, 오늘 밤 진짜로 열 수 있어." },
        { speaker: "나은이", expression: "surprised", text: "정말?" },
        { speaker: "퐁냥이", expression: "thinking", text: "하지만 조건이 있어. 마음의 색을 찾아야 해." }
      ],
      choices: [
        { text: "신나는 빨강을 먼저 찾고 싶어!", next: "scene03", effect: { courage: 1, pongBond: 1 } },
        { text: "따뜻한 분홍을 먼저 찾고 싶어.", next: "scene03", effect: { kindness: 1, pongBond: 1 } },
        { text: "반짝이는 꿈의 색을 찾고 싶어!", next: "scene03", effect: { dream: 1, pongBond: 1 } }
      ]
    },

    scene03: {
      id: "scene03",
      title: "가게 문 앞 도착",
      chapter: "제 3 장 · 가게 문 앞",
      background: "assets/backgrounds/bg_03_alley.png",
      bgm: "assets/audio/bgm_dream.mp3",
      characters: [
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_surprised.png", position: "left" },
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "무지개 길을 따라 내려오자, 작은 골목 끝에 반짝이는 가게가 보였다." },
        { speaker: "나은이", expression: "surprised", text: "저기... 저 가게 이름이..." },
        { speaker: "퐁냥이", expression: "cheer", text: "레인보우 슬러시 가게!" },
        { speaker: "나은이", expression: "happy", text: "내가 그린 가게랑 똑같아!" },
        { speaker: "코코", expression: "normal", text: "아직 문은 열리지 않았어." },
        { speaker: "나은이", expression: "surprised", text: "또 말하는 고양이야?" },
        { speaker: "코코", expression: "thinking", text: "나는 코코. 마법구슬로 마음의 빛을 보는 고양이야." },
        { speaker: "코코", expression: "normal", text: "진짜 가게는 열쇠로 여는 게 아니야. 진심으로 여는 거야." }
      ],
      choices: [
        { text: "나는 사람들을 행복하게 해 주고 싶어.", next: "scene04", effect: { kindness: 1, cocoTrust: 1 } },
        { text: "내 꿈이 진짜가 되는 걸 보고 싶어.", next: "scene04", effect: { dream: 1, cocoTrust: 1 } },
        { text: "조금 무섭지만, 그래도 해 보고 싶어.", next: "scene04", effect: { honesty: 1, courage: 1, cocoTrust: 1 } }
      ]
    },

    scene04: {
      id: "scene04",
      title: "레시피 만들기",
      chapter: "제 4 장 · 비밀 레시피",
      background: "assets/backgrounds/bg_04_shop_inside.png",
      bgm: "assets/audio/bgm_shop.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_cheer.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_thinking.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "가게 안에는 알록달록한 시럽과 투명한 컵, 반짝이는 얼음이 가득했다." },
        { speaker: "나은이", expression: "happy", text: "여기 정말 예쁘다!" },
        { speaker: "퐁냥이", expression: "happy", text: "자, 이제 비밀 레시피를 만들 시간이야!" },
        { speaker: "코코", expression: "thinking", text: "레인보우 슬러시는 그냥 맛으로 만드는 게 아니야." },
        { speaker: "나은이", expression: "surprised", text: "그럼 뭘로 만들어?" },
        { speaker: "코코", expression: "normal", text: "마음으로." },
        { speaker: "퐁냥이", expression: "cheer", text: "첫 번째 마음의 맛을 골라 보자!" }
      ],
      choices: [
        { text: "신나는 딸기맛", next: "scene05", effect: { courage: 1, pongBond: 1 } },
        { text: "용기 나는 레몬맛", next: "scene05", effect: { courage: 2 } },
        { text: "모두의 마음이 담긴 레인보우맛", next: "scene05", effect: { kindness: 1, dream: 1, cocoTrust: 1 } }
      ]
    },

    scene05: {
      id: "scene05",
      title: "첫 주문",
      chapter: "제 5 장 · 첫 손님",
      background: "assets/backgrounds/bg_05_counter.png",
      bgm: "assets/audio/bgm_shop.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "딸랑— 가게 문에 달린 종이 울렸다." },
        { speaker: "나은이", expression: "surprised", text: "손님이다!" },
        { speaker: "신비한 손님", text: "슬러시 하나 주세요." },
        { speaker: "나은이", expression: "happy", text: "어떤 맛으로 드릴까요?" },
        { speaker: "신비한 손님", text: "잘 모르겠어요. 오늘은 마음이 조금 이상해요." },
        { speaker: "퐁냥이", expression: "thinking", text: "한 가지 맛으로는 부족할지도 몰라." },
        { speaker: "코코", expression: "thinking", text: "손님의 말보다 마음 안쪽을 봐야 해." }
      ],
      choices: [
        { text: "기분이 좋아지는 딸기 슬러시를 만든다.", next: "scene06", effect: { kindness: 1 } },
        { text: "용기를 주는 레몬 슬러시를 만든다.", next: "scene06", effect: { courage: 1 } },
        { text: "여러 마음을 담은 레인보우 슬러시를 만든다.", next: "scene06", effect: { kindness: 1, honesty: 1, dream: 1 } }
      ]
    },

    scene06: {
      id: "scene06",
      title: "슬러시 색이 무너짐",
      chapter: "제 6 장 · 흔들리는 마음",
      background: "assets/backgrounds/bg_06_dark_shop.png",
      bgm: "assets/audio/bgm_dark.mp3",
      effect: "dark",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_thinking.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_worried.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_surprised.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "나은이가 슬러시를 완성하려는 순간, 컵 안의 색이 천천히 어두워지기 시작했다." },
        { speaker: "나은이", expression: "surprised", text: "어? 왜 색이 이렇게 변하지?" },
        { speaker: "퐁냥이", expression: "thinking", text: "나은아, 내 풍선이 작아지고 있어!" },
        { speaker: "코코", expression: "surprised", text: "불안이 색을 삼키고 있어." },
        { speaker: "나은이", expression: "worried", text: "나... 사실 무서워." },
        { speaker: "퐁냥이", expression: "thinking", text: "뭐가 무서워?" },
        { speaker: "나은이", expression: "worried", text: "내가 만든 가게가 별로일까 봐. 손님이 실망할까 봐." },
        { speaker: "코코", expression: "thinking", text: "꿈은 처음부터 완벽하지 않아." },
        { speaker: "퐁냥이", expression: "cheer", text: "풍선도 처음엔 작지만, 숨을 불어넣으면 점점 커지잖아!" }
      ],
      choices: [
        { text: "손님에게 솔직하게 말한다.", next: "scene07", effect: { honesty: 2, cocoTrust: 1 } },
        { text: "퐁냥이와 코코에게 도와 달라고 한다.", next: "scene07", effect: { pongBond: 1, cocoTrust: 1, kindness: 1 } },
        { text: "포기하지 않고 다시 마음을 담아 본다.", next: "scene07", effect: { courage: 1, dream: 1 } }
      ]
    },

    scene07: {
      id: "scene07",
      title: "진심 고백",
      chapter: "제 7 장 · 진심의 빛",
      background: "assets/backgrounds/bg_07_glowing_counter.png",
      bgm: "assets/audio/bgm_shop.mp3",
      effect: "shine",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_magic.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_determined.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_magic.png", position: "right" }
      ],
      lines: [
        { speaker: "나은이", expression: "determined", text: "완벽하지 않을 수도 있어요." },
        { speaker: "나은이", expression: "determined", text: "하지만 정성껏 만들었어요." },
        { speaker: "나은이", expression: "happy", text: "이 슬러시를 마시면 조금은 행복해졌으면 좋겠어요." },
        { speaker: "시스템", text: "그 순간, 검게 변했던 슬러시가 다시 빛나기 시작했다." },
        { speaker: "퐁냥이", expression: "cheer", text: "봐! 색이 돌아왔어!" },
        { speaker: "코코", expression: "normal", text: "진심이 들어갔기 때문이야." },
        { speaker: "신비한 손님", text: "차갑고... 달콤하고... 마음이 반짝거려요." },
        { speaker: "시스템", text: "신비한 손님은 작게 웃으며 별빛처럼 반짝였다." },
        { speaker: "신비한 손님", text: "이 가게는 진짜예요. 꿈을 믿는 마음이 있으니까요." }
      ],
      choices: [
        { text: "고마워요. 앞으로도 정성껏 만들게요.", next: "scene08", effect: { honesty: 1, kindness: 1 } },
        { text: "내 꿈이 정말 시작된 것 같아!", next: "scene08", effect: { dream: 2 } },
        { text: "퐁냥이, 코코! 앞으로도 함께해 줘!", next: "scene08", effect: { pongBond: 1, cocoTrust: 1 } }
      ]
    },

    scene08: {
      id: "scene08",
      title: "엔딩",
      chapter: "제 8 장 · 노을 바다",
      background: "assets/backgrounds/bg_08_sunset_sea.png",
      bgm: "assets/audio/bgm_ending.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "가게 일을 마친 나은이와 고양이들은 바닷가에 앉아 노을을 바라보았다." },
        { speaker: "나은이", expression: "happy", text: "오늘 정말 신기한 하루였어." },
        { speaker: "퐁냥이", expression: "happy", text: "아직 끝이 아니야. 꿈은 이제 막 자라기 시작했거든!" },
        { speaker: "코코", expression: "normal", text: "네 마음이 반짝이는 한, 이 가게도 계속 빛날 거야." },
        { speaker: "나은이", expression: "happy", text: "나도 꿈이 있어. 반짝반짝 꿈을 이루고 싶어." },
        { speaker: "시스템", text: "하늘 위로 퐁냥이의 풍선과 코코의 마법구슬이 천천히 빛났다." }
      ],
      endingCheck: true
    },

    ending_happy: {
      id: "ending_happy",
      title: "해피 엔딩: 반짝반짝 개점일",
      chapter: "해피 엔딩",
      background: "assets/backgrounds/bg_07_glowing_counter.png",
      bgm: "assets/audio/bgm_ending.mp3",
      effect: "shine",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_cheer.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "레인보우 슬러시 가게는 정식으로 문을 열었다." },
        { speaker: "나은이", expression: "happy", text: "오늘부터 레인보우 슬러시 가게, 정식으로 오픈이야!" },
        { speaker: "퐁냥이", expression: "cheer", text: "냐하! 손님들에게 행복 풍선도 나눠 주자!" },
        { speaker: "코코", expression: "normal", text: "그리고 진심은 꼭 잊지 말기." },
        { speaker: "시스템", text: "오늘도 가게 안에는 누군가의 마음이 달콤하게 반짝였다." }
      ],
      isEnding: true
    },

    ending_dream: {
      id: "ending_dream",
      title: "감동 엔딩: 꿈을 믿는 아이",
      chapter: "감동 엔딩",
      background: "assets/backgrounds/bg_08_sunset_sea.png",
      bgm: "assets/audio/bgm_ending.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "노을빛 바다 위로 무지개가 조용히 떠올랐다." },
        { speaker: "나은이", expression: "happy", text: "꿈은 멀리 있는 줄 알았는데..." },
        { speaker: "나은이", expression: "happy", text: "사실 내 마음속에서 조용히 빛나고 있었구나." },
        { speaker: "퐁냥이", expression: "happy", text: "꿈은 믿어 주는 마음을 먹고 자라!" },
        { speaker: "코코", expression: "normal", text: "그리고 오늘, 너는 그 첫걸음을 걸었어." },
        { speaker: "시스템", text: "나은이의 꿈은 바다 위 별빛처럼 오래도록 반짝였다." }
      ],
      isEnding: true
    },

    ending_cat_managers: {
      id: "ending_cat_managers",
      title: "귀여운 엔딩: 고양이 점장님들",
      chapter: "고양이 점장님 엔딩",
      background: "assets/backgrounds/bg_05_counter.png",
      bgm: "assets/audio/bgm_ending.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_cheer.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_magic.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "며칠 뒤, 레인보우 슬러시 가게 앞에는 새로운 팻말이 붙었다." },
        { speaker: "시스템", text: "'오늘의 특별 점장: 퐁냥이와 코코'" },
        { speaker: "퐁냥이", expression: "cheer", text: "풍선 토핑 하나 추가요!" },
        { speaker: "코코", expression: "magic", text: "마법구슬 토핑은 신중하게 넣어야 해." },
        { speaker: "나은이", expression: "surprised", text: "얘들아, 그런 메뉴는 없잖아!" },
        { speaker: "시스템", text: "웃음소리와 함께 가게는 오늘도 반짝반짝 열려 있었다." }
      ],
      isEnding: true
    },

    ending_normal: {
      id: "ending_normal",
      title: "노멀 엔딩: 작은 시작",
      chapter: "노멀 엔딩",
      background: "assets/backgrounds/bg_08_sunset_sea.png",
      bgm: "assets/audio/bgm_ending.mp3",
      characters: [
        { id: "pong", name: "퐁냥이", image: "assets/characters/pong_happy.png", position: "left" },
        { id: "naeun", name: "나은이", image: "assets/characters/naeun_happy.png", position: "center" },
        { id: "coco", name: "코코", image: "assets/characters/coco_normal.png", position: "right" }
      ],
      lines: [
        { speaker: "시스템", text: "나은이는 아직 모든 것이 완벽하지 않다는 걸 알았다." },
        { speaker: "나은이", expression: "happy", text: "그래도 괜찮아. 오늘 한 걸음 시작했으니까." },
        { speaker: "퐁냥이", expression: "cheer", text: "맞아! 두 번째 시도부터 진짜 마법이 일어나는 법이야!" },
        { speaker: "코코", expression: "normal", text: "다음에는 더 반짝이는 슬러시를 만들 수 있을 거야." },
        { speaker: "시스템", text: "작은 꿈은 천천히, 하지만 분명히 자라나고 있었다." }
      ],
      isEnding: true
    }
  }
};
