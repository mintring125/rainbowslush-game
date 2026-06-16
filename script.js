/* =====================================================================
   레인보우 슬러시 가게 — 게임 엔진
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- DOM ---------- */
  const $ = (id) => document.getElementById(id);
  const stage        = $("stage");
  const bgA          = $("bg-a");
  const bgB          = $("bg-b");
  const darkOverlay  = $("dark-overlay");
  const shineOverlay = $("shine-overlay");
  const sparkleLayer = $("sparkle-layer");
  const charLayer    = $("char-layer");
  const chapterBanner= $("chapter-banner");
  const chapterText  = $("chapter-text");
  const dialogueBox  = $("dialogue-box");
  const nameBox      = $("name-box");
  const nameText     = $("name-text");
  const dialogueText = $("dialogue-text");
  const nextArrow    = $("next-arrow");
  const choiceLayer  = $("choice-layer");
  const controlBar   = $("control-bar");
  const titleScreen  = $("title-screen");
  const menuPopup    = $("menu-popup");
  const logPopup     = $("log-popup");
  const logList      = $("log-list");
  const toast        = $("toast");
  const bgmEl        = $("bgm");

  /* ---------- 상태 ---------- */
  const SAVE_KEY = "rainbowslush_save_v1";
  const OPT_KEY  = "rainbowslush_opt_v1";
  /* 에셋 버전: 이미지를 새로 만들면 숫자를 올려 브라우저 캐시를 강제로 갱신 */
  const ASSET_VER = "3";
  const ver = (p) => p ? (p + (p.indexOf("?") < 0 ? "?v=" + ASSET_VER : "")) : p;

  const state = {
    sceneId: null,
    lineIndex: 0,
    typing: false,
    auto: false,
    skip: false,
    started: false,
    bgFront: null,          // 현재 보이는 배경 레이어
    chars: {},              // id -> element
    log: []
  };

  const opt = { textSpeed: 55, autoSpeed: 50, sound: true, bgmVolume: 70 };

  let typeTimer = null, autoTimer = null, skipTimer = null, sparkleTimer = null;
  let curBgm = null;
  const bgmEl2 = $("bgm2");
  let bgmEls = [bgmEl, bgmEl2], bgmActive = 0;     // 크로스페이드용 2채널

  /* ---------- 옵션 저장/복구 ---------- */
  function loadOpt() {
    try {
      const s = JSON.parse(localStorage.getItem(OPT_KEY));
      if (s) Object.assign(opt, s);
    } catch (e) {}
    $("opt-textspeed").value = opt.textSpeed;
    $("opt-autospeed").value = opt.autoSpeed;
    $("opt-bgmvol").value = opt.bgmVolume;
    const sb = $("opt-sound");
    sb.classList.toggle("on", opt.sound);
    sb.textContent = opt.sound ? "켜짐" : "꺼짐";
  }
  function saveOpt() { try { localStorage.setItem(OPT_KEY, JSON.stringify(opt)); } catch (e) {} }

  /* 글자 간 지연(ms): 속도 슬라이더 0(느림)~100(빠름) */
  function charDelay() { return Math.round(8 + (100 - opt.textSpeed) * 0.55); }
  /* 자동 넘김 대기(ms) */
  function autoDelay() { return Math.round(2400 - opt.autoSpeed * 18); }

  /* ---------- 사운드 (WebAudio, 에셋 불필요) ---------- */
  let actx = null;
  function audio() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
    if (actx && actx.state === "suspended") { actx.resume().catch(() => {}); }
    return actx;
  }
  function tone(freq, dur, type, vol, slideTo) {
    if (!opt.sound) return;
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, a.currentTime);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + dur);
    g.gain.setValueAtTime(0.0001, a.currentTime);
    g.gain.exponentialRampToValueAtTime(vol || 0.05, a.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
    o.connect(g); g.connect(a.destination);
    o.start(); o.stop(a.currentTime + dur + 0.02);
  }
  const sfxBlip   = () => tone(520, 0.06, "sine", 0.025);
  const sfxAdvance= () => tone(380, 0.08, "triangle", 0.04, 460);
  const sfxChoice = () => { tone(523, 0.12, "sine", 0.05); setTimeout(() => tone(784, 0.16, "sine", 0.05), 90); };
  const sfxSparkle= () => { tone(1180, 0.18, "sine", 0.03, 1760); };

  /* ---------- BGM (mp3 있으면 부드럽게 크로스페이드, 없으면 무음) ---------- */
  function bgmTarget() { return opt.sound ? Math.max(0, Math.min(1, (opt.bgmVolume / 100) * 0.55)) : 0; }

  function fadeAudio(el, to, ms, thenPause) {
    if (el._fade) clearInterval(el._fade);
    const from = el.volume, start = Date.now(), tick = 40;
    el._fade = setInterval(() => {
      const k = Math.min(1, (Date.now() - start) / ms);
      el.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k >= 1) {
        clearInterval(el._fade); el._fade = null;
        if (thenPause && to === 0) { try { el.pause(); } catch (e) {} }
      }
    }, tick);
  }

  function playBgm(src) {
    if (!src || curBgm === src) return;
    curBgm = src;
    // fetch 탐지 없이 바로 재생 → file:// 로 열어도, 자동재생 정책에도 안전
    const cur = bgmEls[bgmActive];
    const nxt = bgmEls[bgmActive ^ 1];
    try { nxt.src = ver(src); nxt.volume = 0; } catch (e) { return; }
    const target = bgmTarget();
    const p = nxt.play();
    if (p && p.catch) p.catch(() => {});   // 파일 없거나 차단되면 조용히 무시
    if (target > 0) fadeAudio(nxt, target, 1200, false);
    fadeAudio(cur, 0, 900, true);
    bgmActive ^= 1;
  }
  function applyBgmVolume() {
    const cur = bgmEls[bgmActive];
    if (!cur.paused) fadeAudio(cur, bgmTarget(), 250, false);
  }
  function stopBgm() {
    bgmEls.forEach((el) => fadeAudio(el, 0, 600, true));
    curBgm = null;
  }

  /* ---------- 토스트 ---------- */
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.remove("hidden");
    requestAnimationFrame(() => toast.classList.add("show"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.classList.add("hidden"), 350);
    }, 1600);
  }

  /* ---------- 반짝임 ---------- */
  const SPARK_CHARS = ["✨", "⭐", "🌟", "💫", "🩷", "💜"];
  function spawnSparkle() {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = SPARK_CHARS[Math.floor(Math.random() * SPARK_CHARS.length)];
    s.style.left = Math.random() * 100 + "%";
    s.style.bottom = "10%";
    s.style.fontSize = (1.8 + Math.random() * 2.4) + "cqh";
    s.style.animationDuration = (2.6 + Math.random() * 1.8) + "s";
    sparkleLayer.appendChild(s);
    setTimeout(() => s.remove(), 4600);
  }
  function sparkleBurst(n) { for (let i = 0; i < (n || 8); i++) setTimeout(spawnSparkle, i * 70); }
  function startSparkleAmbient() {
    stopSparkleAmbient();
    sparkleTimer = setInterval(spawnSparkle, 700);
  }
  function stopSparkleAmbient() { if (sparkleTimer) { clearInterval(sparkleTimer); sparkleTimer = null; } }

  /* ---------- 배경 전환 ---------- */
  function setBackground(src) {
    const front = state.bgFront === bgA ? bgB : bgA;   // 다음에 보일 레이어
    const back  = state.bgFront === bgA ? bgA : bgB;
    front.style.backgroundImage = "url('" + ver(src) + "')";
    // 로드 실패 대비: 그라데이션은 #bg-layer가 깔려 있음
    front.classList.add("show");
    if (back) back.classList.remove("show");
    state.bgFront = front;
  }

  /* ---------- 캐릭터 ---------- */
  function renderCharacters(scene) {
    charLayer.innerHTML = "";
    state.chars = {};
    (scene.characters || []).forEach((c, i) => {
      const el = document.createElement("div");
      el.className = "character pos-" + (c.position || "center");
      const img = document.createElement("img");
      img.alt = c.name;
      img.src = ver(c.image);
      img.onerror = function () {
        // 이미지 없을 때 대체 박스
        el.classList.add("fallback");
        el.innerHTML = "<span>" + c.name + "</span>";
      };
      el.appendChild(img);
      el.dataset.id = c.id;
      el.dataset.prefix = (SPEAKER_INFO[c.name] && SPEAKER_INFO[c.name].prefix) || c.id;
      charLayer.appendChild(el);
      state.chars[c.id] = el;
      // 살짝 떠오르며 등장
      setTimeout(() => el.classList.add("enter"), 120 + i * 150);
    });
  }

  function updateSpeakerVisual(speaker, expression) {
    const info = SPEAKER_INFO[speaker];
    Object.keys(state.chars).forEach((id) => {
      const el = state.chars[id];
      const isSpeaker = info && info.id === id;
      el.classList.toggle("dim", !!info && info.id !== "system" && info.id !== "guest" && !isSpeaker);
      el.classList.toggle("speaking", isSpeaker);
      el.classList.toggle("bob", isSpeaker);
    });
    // 표정 교체
    if (info && info.prefix && expression && state.chars[info.id]) {
      const el = state.chars[info.id];
      if (!el.classList.contains("fallback")) {
        const img = el.querySelector("img");
        if (img) {
          const newSrc = ver("assets/characters/" + info.prefix + "_" + expression + ".png");
          if (img.getAttribute("src") !== newSrc) img.src = newSrc;
        }
      }
    }
  }

  /* ---------- 챕터 배너 ---------- */
  function showChapter(text) {
    if (!text) return;
    chapterText.textContent = text;
    chapterBanner.classList.add("show");
    setTimeout(() => chapterBanner.classList.remove("show"), 2600);
  }

  /* ---------- 장면 로드 ---------- */
  function loadScene(sceneId, opts) {
    opts = opts || {};
    const scene = gameScript.scenes[sceneId];
    if (!scene) { console.warn("장면 없음:", sceneId); return; }
    state.sceneId = sceneId;
    state.lineIndex = opts.lineIndex || 0;

    hideChoices();
    setBackground(scene.background);
    renderCharacters(scene);
    playBgm(scene.bgm);
    showChapter(scene.chapter);

    // 연출 효과
    darkOverlay.classList.toggle("on", scene.effect === "dark");
    if (scene.effect === "shine") {
      darkOverlay.classList.remove("on");
      shineOverlay.classList.remove("flash");
      void shineOverlay.offsetWidth;
      shineOverlay.classList.add("flash");
      sparkleBurst(14);
      startSparkleAmbient();
    } else if (scene.isEnding) {
      startSparkleAmbient();
    } else if (scene.effect !== "dark") {
      stopSparkleAmbient();
    } else {
      stopSparkleAmbient();
    }

    dialogueBox.classList.remove("hidden");
    controlBar.classList.remove("hidden");
    showLine(state.lineIndex);
  }

  /* ---------- 한 줄 출력 ---------- */
  function showLine(index) {
    const scene = gameScript.scenes[state.sceneId];
    const line = scene.lines[index];
    if (!line) return;

    const info = SPEAKER_INFO[line.speaker] || {};
    const isSystem = info.id === "system";

    // 이름창
    if (isSystem || !line.speaker) {
      nameBox.classList.add("empty");
    } else {
      nameBox.classList.remove("empty");
      nameText.textContent = line.speaker;
      nameBox.style.background = info.color
        ? "linear-gradient(120deg," + info.color + ",#ffffffaa)"
        : "linear-gradient(120deg,var(--pink),var(--lavender))";
    }

    updateSpeakerVisual(line.speaker, line.expression);
    dialogueText.classList.toggle("system", isSystem);

    // 기록 적재
    state.log.push({ speaker: isSystem ? "" : line.speaker, text: line.text });
    if (state.log.length > 200) state.log.shift();

    typeText(line.text);
  }

  function typeText(text) {
    clearTimeout(typeTimer);
    state.typing = true;
    nextArrow.classList.remove("show");
    dialogueText.textContent = "";

    if (state.skip) { dialogueText.textContent = text; finishTyping(); return; }

    let i = 0;
    const d = charDelay();
    (function step() {
      if (i <= text.length) {
        dialogueText.textContent = text.slice(0, i);
        if (i > 0 && i % 3 === 0) sfxBlip();
        i++;
        typeTimer = setTimeout(step, d);
      } else { finishTyping(); }
    })();
  }

  function finishTyping() {
    clearTimeout(typeTimer);
    state.typing = false;
    nextArrow.classList.add("show");
    // 자동 진행
    if (state.auto && !isChoiceOpen()) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(() => { if (state.auto) advance(); }, autoDelay());
    }
  }

  function completeLineInstant() {
    const scene = gameScript.scenes[state.sceneId];
    const line = scene.lines[state.lineIndex];
    clearTimeout(typeTimer);
    dialogueText.textContent = line ? line.text : "";
    finishTyping();
  }

  /* ---------- 진행 ---------- */
  function advance() {
    if (isChoiceOpen()) return;
    if (state.typing) { completeLineInstant(); return; }

    const scene = gameScript.scenes[state.sceneId];
    state.lineIndex++;
    if (state.lineIndex < scene.lines.length) {
      sfxAdvance();
      showLine(state.lineIndex);
    } else {
      onSceneEnd(scene);
    }
  }

  function onSceneEnd(scene) {
    if (scene.choices && scene.choices.length) {
      showChoices(scene);
    } else if (scene.endingCheck) {
      const endId = getEnding(playerStats);
      autoSave();
      loadScene(endId);
    } else if (scene.isEnding) {
      showEndScreen();
    }
  }

  /* ---------- 선택지 ---------- */
  function isChoiceOpen() { return !choiceLayer.classList.contains("hidden"); }
  function hideChoices() { choiceLayer.classList.add("hidden"); choiceLayer.innerHTML = ""; }

  function showChoices(scene) {
    stopAuto(); stopSkip();
    nextArrow.classList.remove("show");
    dialogueBox.classList.add("hidden");   // 선택지에 집중
    choiceLayer.innerHTML = "";
    scene.choices.forEach((ch) => {
      const b = document.createElement("button");
      b.className = "choice-btn";
      b.textContent = ch.text;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        sfxChoice();
        sparkleBurst(10);
        applyEffect(ch.effect);
        hideChoices();
        autoSave();
        loadScene(ch.next);
      });
      choiceLayer.appendChild(b);
    });
    choiceLayer.classList.remove("hidden");
  }

  function applyEffect(effect) {
    if (!effect) return;
    Object.keys(effect).forEach((k) => {
      if (k in playerStats) playerStats[k] += effect[k];
    });
  }

  /* ---------- 엔딩 화면 ---------- */
  function showEndScreen() {
    sparkleBurst(20);
    clearSave();
    choiceLayer.innerHTML = "";
    const title = document.createElement("button");
    title.className = "choice-btn";
    title.textContent = "🍧 다시 처음부터";
    title.addEventListener("click", (e) => { e.stopPropagation(); sfxChoice(); goTitle(); });
    const replay = document.createElement("button");
    replay.className = "choice-btn";
    replay.textContent = "💖 한 번 더 놀기";
    replay.addEventListener("click", (e) => { e.stopPropagation(); sfxChoice(); startNewGame(); });
    choiceLayer.appendChild(title);
    choiceLayer.appendChild(replay);
    choiceLayer.classList.remove("hidden");
  }

  /* ---------- 자동 / 스킵 ---------- */
  function toggleAuto() {
    state.auto = !state.auto;
    setBtnActive("auto", state.auto);
    if (state.auto) { stopSkip(); if (!state.typing && !isChoiceOpen()) finishTyping(); }
    else clearTimeout(autoTimer);
  }
  function stopAuto() { state.auto = false; setBtnActive("auto", false); clearTimeout(autoTimer); }

  function toggleSkip() {
    state.skip = !state.skip;
    setBtnActive("skip", state.skip);
    if (state.skip) {
      stopAuto();
      clearInterval(skipTimer);
      skipTimer = setInterval(() => {
        if (!state.skip || isChoiceOpen()) { stopSkip(); return; }
        advance();
      }, 240);
    } else { stopSkip(); }
  }
  function stopSkip() { state.skip = false; setBtnActive("skip", false); clearInterval(skipTimer); }

  function setBtnActive(act, on) {
    const b = controlBar.querySelector('[data-act="' + act + '"]');
    if (b) b.classList.toggle("active", !!on);
  }

  /* ---------- 저장 / 불러오기 ---------- */
  function saveData() {
    return {
      sceneId: state.sceneId,
      lineIndex: state.lineIndex,
      stats: Object.assign({}, playerStats),
      log: state.log.slice(-60),
      at: new Date().toISOString()
    };
  }
  function manualSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(saveData()));
      showToast("저장했어요! 💾");
    } catch (e) { showToast("저장하지 못했어요"); }
  }
  function autoSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveData())); } catch (e) {} }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function hasSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }

  function doLoad() {
    let data;
    try { data = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {}
    if (!data || !data.sceneId) { showToast("저장된 게임이 없어요"); return false; }
    Object.keys(playerStats).forEach((k) => { playerStats[k] = (data.stats && data.stats[k]) || 0; });
    state.log = data.log || [];
    hideTitle();
    stopAuto(); stopSkip();
    loadScene(data.sceneId, { lineIndex: data.lineIndex || 0 });
    showToast("이어서 시작! 📂");
    return true;
  }

  /* ---------- 시작 / 타이틀 ---------- */
  function resetStats() { Object.keys(playerStats).forEach((k) => playerStats[k] = 0); }

  function startNewGame() {
    resetStats();
    state.log = [];
    clearSave();
    hideTitle();
    closePopup(menuPopup); closePopup(logPopup);
    stopAuto(); stopSkip();
    state.bgFront = null;
    bgA.classList.remove("show"); bgB.classList.remove("show");
    loadScene(gameScript.startScene);
  }

  function hideTitle() {
    titleScreen.classList.add("hide");
    state.started = true;
    setTimeout(() => titleScreen.classList.add("hidden"), 800);
  }
  function goTitle() {
    stopAuto(); stopSkip(); stopBgm(); stopSparkleAmbient();
    hideChoices();
    dialogueBox.classList.add("hidden");
    controlBar.classList.add("hidden");
    darkOverlay.classList.remove("on");
    closePopup(menuPopup); closePopup(logPopup);
    titleScreen.classList.remove("hidden");
    requestAnimationFrame(() => titleScreen.classList.remove("hide"));
    state.started = false;
    refreshContinueBtn();
  }
  function refreshContinueBtn() {
    const b = $("btn-continue");
    if (b) b.disabled = !hasSave();
  }

  /* ---------- 팝업 ---------- */
  function openPopup(p) { p.classList.remove("hidden"); }
  function closePopup(p) { p.classList.add("hidden"); }

  function openLog() {
    logList.innerHTML = "";
    state.log.slice(-60).forEach((l) => {
      const d = document.createElement("div");
      d.className = "log-item";
      d.innerHTML = (l.speaker ? "<b>" + l.speaker + "</b><br>" : "") +
        l.text.replace(/</g, "&lt;");
      logList.appendChild(d);
    });
    openPopup(logPopup);
    logList.scrollTop = logList.scrollHeight;
  }

  /* ---------- 입력 ---------- */
  function onStageTap(e) {
    if (!state.started) return;
    if (e.target.closest("#control-bar")) return;
    if (e.target.closest(".popup")) return;
    if (e.target.closest("#title-screen")) return;
    if (isChoiceOpen()) return;
    if (!menuPopup.classList.contains("hidden") || !logPopup.classList.contains("hidden")) return;
    advance();
  }

  function wire() {
    // 무대 탭/클릭으로 진행
    stage.addEventListener("click", onStageTap);

    // 키보드
    document.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Enter") {
        if (!state.started) return;
        if (isChoiceOpen()) return;
        if (!menuPopup.classList.contains("hidden") || !logPopup.classList.contains("hidden")) return;
        e.preventDefault(); advance();
      } else if (e.key === "Escape") {
        if (state.started) toggleMenu();
      }
    });

    // 타이틀 버튼
    $("btn-start").addEventListener("click", (e) => { e.stopPropagation(); audio(); startNewGame(); });
    $("btn-continue").addEventListener("click", (e) => { e.stopPropagation(); audio(); doLoad(); });
    // 타이틀 화면 아무 곳이나 → 새 게임 (버튼 외 영역)
    titleScreen.addEventListener("click", (e) => {
      if (e.target.closest(".title-btn")) return;
      audio();
      if (hasSave()) doLoad(); else startNewGame();
    });

    // 컨트롤 바
    controlBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".ctrl-btn");
      if (!btn) return;
      e.stopPropagation();
      const act = btn.dataset.act;
      if (act === "save") manualSave();
      else if (act === "load") doLoad();
      else if (act === "auto") toggleAuto();
      else if (act === "skip") toggleSkip();
      else if (act === "log") openLog();
      else if (act === "menu") toggleMenu();
    });

    // 메뉴 팝업
    menuPopup.addEventListener("click", (e) => {
      const a = e.target.closest(".menu-action"); if (!a) { return; }
      const act = a.dataset.act;
      if (act === "resume") closePopup(menuPopup);
      else if (act === "save") { manualSave(); }
      else if (act === "load") { closePopup(menuPopup); doLoad(); }
      else if (act === "title") { goTitle(); }
    });
    $("opt-textspeed").addEventListener("input", (e) => { opt.textSpeed = +e.target.value; saveOpt(); });
    $("opt-autospeed").addEventListener("input", (e) => { opt.autoSpeed = +e.target.value; saveOpt(); });
    $("opt-bgmvol").addEventListener("input", (e) => { opt.bgmVolume = +e.target.value; applyBgmVolume(); saveOpt(); });
    $("opt-sound").addEventListener("click", () => {
      opt.sound = !opt.sound;
      const sb = $("opt-sound");
      sb.classList.toggle("on", opt.sound);
      sb.textContent = opt.sound ? "켜짐" : "꺼짐";
      if (opt.sound && state.sceneId) {
        const cur = bgmEls[bgmActive];
        if (cur.paused) playBgm(gameScript.scenes[state.sceneId].bgm); else applyBgmVolume();
      } else {
        applyBgmVolume();
      }
      saveOpt();
    });

    // 로그 팝업
    logPopup.addEventListener("click", (e) => {
      if (e.target.closest('[data-act="logclose"]') || e.target === logPopup) closePopup(logPopup);
    });
    menuPopup.addEventListener("click", (e) => { if (e.target === menuPopup) closePopup(menuPopup); });
  }

  function toggleMenu() {
    if (menuPopup.classList.contains("hidden")) { stopAuto(); stopSkip(); openPopup(menuPopup); }
    else closePopup(menuPopup);
  }

  /* ---------- 시작 ---------- */
  function init() {
    loadOpt();
    wire();
    refreshContinueBtn();
    // 배경 + 캐릭터 이미지 프리로드 (부드러운 전환 / 표정 교체 깜빡임 방지)
    const seen = {};
    Object.values(gameScript.scenes).forEach((s) => {
      if (s.background && !seen[s.background]) { seen[s.background] = 1; const im = new Image(); im.src = ver(s.background); }
      (s.characters || []).forEach((c) => { if (c.image && !seen[c.image]) { seen[c.image] = 1; const im = new Image(); im.src = ver(c.image); } });
    });
    ["happy", "surprised", "worried", "determined"].forEach((e) => preimg("naeun", e));
    ["happy", "cheer", "thinking", "magic"].forEach((e) => preimg("pong", e));
    ["normal", "thinking", "surprised", "magic"].forEach((e) => preimg("coco", e));
    function preimg(p, e) { const im = new Image(); im.src = ver("assets/characters/" + p + "_" + e + ".png"); }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
