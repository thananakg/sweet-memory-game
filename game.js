(() => {
  "use strict";

  const STORAGE_KEY = "sweet_memory_match_v2";
  const MISMATCH_DELAY_MS = 1100;
  const PEEK_DURATION_MS = 2200;

  const LEVELS = [
    {
      id: 1,
      name: "สวนดอกไม้จิ๋ว",
      difficulty: "อุ่นเครื่อง",
      backIcon: "🌸",
      cols: 2,
      mobileCols: 2,
      maxWidth: 340,
      emojiSize: "3.6rem",
      labelSize: "0.95rem",
      peeks: 2,
      items: [
        { emoji: "🌸", label: "ซากุระ" },
        { emoji: "🌷", label: "ทิวลิป" },
      ],
    },
    {
      id: 2,
      name: "ผลไม้หวานฉ่ำ",
      difficulty: "เริ่มต้น",
      backIcon: "🍓",
      cols: 3,
      mobileCols: 3,
      maxWidth: 480,
      emojiSize: "3.2rem",
      labelSize: "0.88rem",
      peeks: 2,
      items: [
        { emoji: "🍓", label: "สตรอว์เบอร์รี" },
        { emoji: "🍑", label: "ลูกพีช" },
        { emoji: "🍒", label: "เชอร์รี" },
      ],
    },
    {
      id: 3,
      name: "ขนมหวานแสนอร่อย",
      difficulty: "เริ่มต้น",
      backIcon: "🧁",
      cols: 3,
      mobileCols: 3,
      maxWidth: 480,
      emojiSize: "3.2rem",
      labelSize: "0.88rem",
      peeks: 2,
      items: [
        { emoji: "🧁", label: "คัพเค้ก" },
        { emoji: "🍦", label: "ไอศกรีม" },
        { emoji: "🍭", label: "อมยิ้ม" },
      ],
    },
    {
      id: 4,
      name: "โบว์และของรัก",
      difficulty: "ง่ายมาก",
      backIcon: "🎀",
      cols: 4,
      mobileCols: 2,
      maxWidth: 590,
      emojiSize: "2.9rem",
      labelSize: "0.84rem",
      peeks: 2,
      items: [
        { emoji: "🎀", label: "โบว์สีชมพู" },
        { emoji: "🧸", label: "ตุ๊กตาหมี" },
        { emoji: "💖", label: "หัวใจวิ้ง" },
        { emoji: "🎈", label: "ลูกโป่ง" },
      ],
    },
    {
      id: 5,
      name: "สัตว์น้อยน่ารัก",
      difficulty: "ง่ายมาก",
      backIcon: "🐾",
      cols: 4,
      mobileCols: 2,
      maxWidth: 590,
      emojiSize: "2.9rem",
      labelSize: "0.84rem",
      peeks: 2,
      items: [
        { emoji: "🐰", label: "กระต่าย" },
        { emoji: "🐱", label: "ลูกแมว" },
        { emoji: "🐶", label: "ลูกหมา" },
        { emoji: "🐥", label: "ลูกเจี๊ยบ" },
      ],
    },
    {
      id: 6,
      name: "สวนผีเสื้อสีสวย",
      difficulty: "ง่าย",
      backIcon: "🦋",
      cols: 5,
      mobileCols: 3,
      maxWidth: 700,
      emojiSize: "2.65rem",
      labelSize: "0.8rem",
      peeks: 2,
      items: [
        { emoji: "🦋", label: "ผีเสื้อ" },
        { emoji: "🌺", label: "ชบา" },
        { emoji: "🌻", label: "ทานตะวัน" },
        { emoji: "🌈", label: "สายรุ้ง" },
        { emoji: "🐞", label: "เต่าทอง" },
      ],
    },
    {
      id: 7,
      name: "ร้านเบเกอรี่สีชมพู",
      difficulty: "ง่าย",
      backIcon: "🍰",
      cols: 5,
      mobileCols: 3,
      maxWidth: 700,
      emojiSize: "2.65rem",
      labelSize: "0.8rem",
      peeks: 2,
      items: [
        { emoji: "🍰", label: "เค้กสตรอว์ฯ" },
        { emoji: "🍩", label: "โดนัท" },
        { emoji: "🍪", label: "คุกกี้" },
        { emoji: "🍮", label: "พุดดิ้ง" },
        { emoji: "🍬", label: "ลูกอม" },
      ],
    },
    {
      id: 8,
      name: "เจ้าหญิงน้อย",
      difficulty: "สบายๆ",
      backIcon: "👑",
      cols: 4,
      mobileCols: 3,
      maxWidth: 600,
      emojiSize: "2.65rem",
      labelSize: "0.8rem",
      peeks: 2,
      items: [
        { emoji: "👑", label: "มงกุฎ" },
        { emoji: "👸", label: "เจ้าหญิง" },
        { emoji: "🏰", label: "ปราสาท" },
        { emoji: "🌹", label: "กุหลาบ" },
        { emoji: "🦢", label: "หงส์ขาว" },
        { emoji: "✨", label: "ประกายดาว" },
      ],
    },
    {
      id: 9,
      name: "แฟชั่นและเครื่องประดับ",
      difficulty: "สบายๆ",
      backIcon: "💎",
      cols: 4,
      mobileCols: 3,
      maxWidth: 600,
      emojiSize: "2.65rem",
      labelSize: "0.8rem",
      peeks: 2,
      items: [
        { emoji: "👗", label: "ชุดเดรส" },
        { emoji: "👜", label: "กระเป๋า" },
        { emoji: "👠", label: "รองเท้าสวย" },
        { emoji: "👒", label: "หมวกปีกกว้าง" },
        { emoji: "💍", label: "แหวนเพชร" },
        { emoji: "💄", label: "ลิปสติก" },
      ],
    },
    {
      id: 10,
      name: "ปาร์ตี้น้ำชา",
      difficulty: "กำลังสนุก",
      backIcon: "🫖",
      cols: 4,
      mobileCols: 4,
      maxWidth: 610,
      emojiSize: "2.45rem",
      labelSize: "0.76rem",
      peeks: 3,
      items: [
        { emoji: "🫖", label: "กาน้ำชา" },
        { emoji: "🎂", label: "เค้กวันเกิด" },
        { emoji: "🧇", label: "วาฟเฟิล" },
        { emoji: "🥞", label: "แพนเค้ก" },
        { emoji: "🍓", label: "สตรอว์เบอร์รี" },
        { emoji: "🍨", label: "ถ้วยไอติม" },
        { emoji: "🥐", label: "ครัวซองต์" },
        { emoji: "💐", label: "ช่อดอกไม้" },
      ],
    },
    {
      id: 11,
      name: "นางฟ้าและยูนิคอร์น",
      difficulty: "ท้าทายนิดๆ",
      backIcon: "🦄",
      cols: 6,
      mobileCols: 3,
      maxWidth: 790,
      emojiSize: "2.25rem",
      labelSize: "0.72rem",
      peeks: 3,
      items: [
        { emoji: "🦄", label: "ยูนิคอร์น" },
        { emoji: "🧚", label: "นางฟ้า" },
        { emoji: "🧜", label: "นางเงือก" },
        { emoji: "🌟", label: "ดาวนำโชค" },
        { emoji: "🌙", label: "พระจันทร์" },
        { emoji: "☁️", label: "ก้อนเมฆ" },
        { emoji: "🦋", label: "ผีเสื้อ" },
        { emoji: "🔮", label: "ลูกแก้ว" },
        { emoji: "🎀", label: "โบว์วิเศษ" },
      ],
    },
    {
      id: 12,
      name: "ปราสาทแห่งความฝัน",
      difficulty: "เจ้าหญิงนักจำ",
      backIcon: "🏰",
      cols: 5,
      mobileCols: 4,
      maxWidth: 740,
      emojiSize: "2.25rem",
      labelSize: "0.72rem",
      peeks: 3,
      items: [
        { emoji: "🏰", label: "ปราสาท" },
        { emoji: "👑", label: "มงกุฎทอง" },
        { emoji: "🦄", label: "ยูนิคอร์น" },
        { emoji: "👗", label: "ชุดราตรี" },
        { emoji: "💎", label: "อัญมณี" },
        { emoji: "🌹", label: "กุหลาบ" },
        { emoji: "🦢", label: "หงส์ขาว" },
        { emoji: "🧁", label: "คัพเค้ก" },
        { emoji: "🎀", label: "ริบบิ้น" },
        { emoji: "🌈", label: "สายรุ้ง" },
      ],
    },
  ];

  const MATCH_PRAISES = [
    "เก่งมากเลย!",
    "จำแม่นจังเลย!",
    "ว้าว ตรงกันเป๊ะ!",
    "สุดยอดไปเลยจ้า!",
    "น่ารักมาก จับคู่ได้แล้ว!",
  ];

  // DOM Elements
  const elBoard = document.getElementById("game-board");
  const elBoardWrapper = elBoard.parentElement;
  const elLevelSubtitle = document.getElementById("level-subtitle");
  const elStatLevel = document.getElementById("stat-level");
  const elStatPairs = document.getElementById("stat-pairs");
  const elStatMoves = document.getElementById("stat-moves");
  const elStatTime = document.getElementById("stat-time");
  const elStatCombo = document.getElementById("stat-combo");
  const elComboCard = document.getElementById("combo-card");
  const elProgressFill = document.getElementById("progress-fill");
  const elStatusMessage = document.getElementById("status-message");
  const elFooterNote = elStatusMessage.parentElement;

  const btnPeek = document.getElementById("btn-peek");
  const elPeekCount = document.getElementById("peek-count");
  const btnLevels = document.getElementById("btn-levels");
  const btnRestart = document.getElementById("btn-restart");
  const btnSound = document.getElementById("btn-sound");

  // Win Modal Elements
  const winModal = document.getElementById("win-modal");
  const elWinBadge = document.getElementById("win-badge");
  const elWinTitle = document.getElementById("win-title");
  const elWinSubtitle = document.getElementById("win-subtitle");
  const elWinStars = document.getElementById("win-stars");
  const elWinMoves = document.getElementById("win-moves");
  const elWinTime = document.getElementById("win-time");
  const elWinCombo = document.getElementById("win-combo");
  const elWinBestNote = document.getElementById("win-best-note");
  const btnReplayLevel = document.getElementById("btn-replay-level");
  const btnNextLevel = document.getElementById("btn-next-level");

  // Levels Modal Elements
  const levelsModal = document.getElementById("levels-modal");
  const elLevelsGrid = document.getElementById("levels-grid");
  const elTotalStarsLabel = document.getElementById("total-stars-label");
  const btnCloseLevels = document.getElementById("btn-close-levels");
  const btnResetProgress = document.getElementById("btn-reset-progress");

  // Confetti Canvas
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");

  // Game State
  let currentLevelIndex = 0;
  let flippedCards = [];
  let matchedPairs = 0;
  let moves = 0;
  let combo = 0;
  let maxCombo = 0;
  let peeksLeft = 2;
  let elapsedSeconds = 0;
  let timerInterval = null;
  let hasStartedTimer = false;
  let isLocked = false;
  let isPeeking = false;
  let pendingTimeout = null;
  let soundEnabled = true;
  let audioCtx = null;
  let progress = loadProgress();

  // Confetti State
  let confettiPieces = [];
  let confettiRaf = null;

  // --- Soft Music-Box Audio Synthesizer (Web Audio API) ---
  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", volume = 0.11, delay = 0) {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch {
      // Ignore audio errors
    }
  }

  function playFlipSound() {
    playTone(587.33, 0.09, "sine", 0.09);
  }

  function playMatchSound(currentCombo) {
    const boost = Math.min(currentCombo - 1, 5) * 40;
    playTone(659.25 + boost, 0.16, "sine", 0.11, 0);
    playTone(783.99 + boost, 0.18, "sine", 0.11, 0.08);
    playTone(1046.5 + boost, 0.24, "triangle", 0.1, 0.16);
  }

  function playMismatchSound() {
    // Gentle soft bubble sound (not harsh for kids)
    playTone(392, 0.14, "sine", 0.07, 0);
    playTone(329.63, 0.18, "sine", 0.07, 0.1);
  }

  function playPeekSound() {
    const notes = [659.25, 783.99, 987.77, 1318.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.2, "sine", 0.09, idx * 0.06);
    });
  }

  function playWinSound() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.28, "triangle", 0.12, idx * 0.1);
    });
  }

  // --- Persistence ---
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            records: parsed.records || {},
            soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return { records: {}, soundEnabled: true };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }

  // --- Utilities ---
  function shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  // Generous kid-friendly star scoring
  function calculateStars(totalPairs, totalMoves) {
    if (totalMoves <= Math.ceil(totalPairs * 1.8)) return 3;
    if (totalMoves <= Math.ceil(totalPairs * 2.6)) return 2;
    return 1;
  }

  function setStatus(message, tone = "") {
    elStatusMessage.textContent = message;
    elFooterNote.classList.remove("success", "mismatch");
    if (tone) {
      elFooterNote.classList.add(tone);
    }
  }

  function getExactGridCandidates(totalCards) {
    const balanced = [];
    const fallback = [];
    for (let cols = 2; cols <= totalCards; cols++) {
      if (totalCards % cols === 0) {
        const rows = totalCards / cols;
        if (rows >= 2) {
          const ratio = Math.max(cols, rows) / Math.min(cols, rows);
          fallback.push({ cols, rows });
          if (ratio <= 2.55) {
            balanced.push({ cols, rows });
          }
        }
      }
    }
    if (balanced.length > 0) return balanced;
    if (fallback.length > 0) return fallback;
    return [{ cols: totalCards, rows: 1 }];
  }

  function applyBoardGridLayout(level) {
    const totalCards = level.items.length * 2;
    const candidates = getExactGridCandidates(totalCards);

    const wrapperStyle = window.getComputedStyle(elBoardWrapper);
    const padX = (parseFloat(wrapperStyle.paddingLeft) || 0) + (parseFloat(wrapperStyle.paddingRight) || 0);
    const padY = (parseFloat(wrapperStyle.paddingTop) || 0) + (parseFloat(wrapperStyle.paddingBottom) || 0);
    const availW = Math.max(180, elBoardWrapper.clientWidth - padX - 2);
    const availH = Math.max(180, elBoardWrapper.clientHeight - padY - 2);

    const gap = availW < 440 || availH < 440 ? 8 : 12;
    const cardAspect = 0.92; // width / height
    const maxCardWCap = 175;
    const maxCardHCap = Math.round(maxCardWCap / cardAspect);

    let best = null;
    for (const cand of candidates) {
      const maxWByWidth = (availW - (cand.cols - 1) * gap) / cand.cols;
      const maxHByHeight = (availH - (cand.rows - 1) * gap) / cand.rows;
      const cardW = Math.max(36, Math.floor(Math.min(maxWByWidth, maxHByHeight * cardAspect, maxCardWCap)));
      const cardH = Math.max(40, Math.floor(Math.min(cardW / cardAspect, maxHByHeight, maxCardHCap)));
      const area = cardW * cardH;
      // Small tie-breaker favors landscape-oriented rows when sizes are virtually equal
      const score = area + (cand.cols >= cand.rows ? 10 : 0);

      if (!best || score > best.score) {
        best = { cols: cand.cols, rows: cand.rows, cardW, cardH, score };
      }
    }

    elBoard.style.gap = `${gap}px`;
    elBoard.style.gridTemplateColumns = `repeat(${best.cols}, ${best.cardW}px)`;
    elBoard.style.gridTemplateRows = `repeat(${best.rows}, ${best.cardH}px)`;
    elBoard.style.maxWidth = "none";

    const emojiPx = Math.round(Math.max(20, Math.min(best.cardH * 0.44, 68)));
    const labelPx = Math.round(Math.max(10, Math.min(best.cardH * 0.12, 16)));
    const backPx = Math.round(Math.max(20, Math.min(best.cardH * 0.36, 54)));
    const radiusPx = Math.round(Math.max(10, Math.min(best.cardW * 0.15, 22)));

    elBoard.style.setProperty("--emoji-size", `${emojiPx}px`);
    elBoard.style.setProperty("--label-size", `${labelPx}px`);
    elBoard.style.setProperty("--back-icon-size", `${backPx}px`);
    elBoard.style.setProperty("--card-radius", `${radiusPx}px`);
  }

  // --- Timer ---
  function startTimer() {
    if (hasStartedTimer) return;
    hasStartedTimer = true;
    timerInterval = window.setInterval(() => {
      elapsedSeconds += 1;
      elStatTime.textContent = formatTime(elapsedSeconds);
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval !== null) {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  // --- HUD Update ---
  function updateHud() {
    const level = LEVELS[currentLevelIndex];
    const totalPairs = level.items.length;

    elLevelSubtitle.textContent = `ด่าน ${level.id} • ${level.name} (${level.difficulty})`;
    elStatLevel.textContent = `${level.id} / ${LEVELS.length}`;
    elStatPairs.textContent = `${matchedPairs} / ${totalPairs}`;
    elStatMoves.textContent = String(moves);
    elStatTime.textContent = formatTime(elapsedSeconds);
    elStatCombo.textContent = `x${combo}`;
    elComboCard.classList.toggle("hot", combo >= 2);

    elPeekCount.textContent = String(peeksLeft);
    btnPeek.disabled = peeksLeft <= 0 || isPeeking || matchedPairs === totalPairs;

    const pct = totalPairs > 0 ? Math.round((matchedPairs / totalPairs) * 100) : 0;
    elProgressFill.style.width = `${pct}%`;
  }

  // --- Start / Load Level ---
  function loadLevel(index) {
    if (pendingTimeout !== null) {
      window.clearTimeout(pendingTimeout);
      pendingTimeout = null;
    }
    stopTimer();
    hideModals();

    currentLevelIndex = Math.max(0, Math.min(index, LEVELS.length - 1));
    const level = LEVELS[currentLevelIndex];

    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    combo = 0;
    maxCombo = 0;
    peeksLeft = level.peeks;
    elapsedSeconds = 0;
    hasStartedTimer = false;
    isLocked = false;
    isPeeking = false;

    const deckData = shuffle(
      level.items.flatMap((item, pairId) => [
        { pairId, emoji: item.emoji, label: item.label },
        { pairId, emoji: item.emoji, label: item.label },
      ])
    );

    elBoard.innerHTML = "";
    applyBoardGridLayout(level);
    window.requestAnimationFrame(() => {
      applyBoardGridLayout(LEVELS[currentLevelIndex]);
    });

    deckData.forEach((cardData, cardIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card";
      btn.dataset.pairId = String(cardData.pairId);
      btn.dataset.label = cardData.label;
      btn.setAttribute("aria-label", `การ์ดใบที่ ${cardIdx + 1} ยังไม่เปิด`);

      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">
            <span class="card-back-mark" aria-hidden="true">${level.backIcon}</span>
          </div>
          <div class="card-face card-front">
            <span class="card-emoji" aria-hidden="true">${cardData.emoji}</span>
            <span class="card-label">${cardData.label}</span>
          </div>
        </div>
      `;

      btn.addEventListener("click", () => handleCardClick(btn));
      elBoard.appendChild(btn);
    });

    updateHud();
    setStatus(`ด่าน ${level.id}: ${level.name} — มาจับคู่ให้ครบ ${level.items.length} คู่กันเถอะ 💕`);
  }

  // --- Peek / Hint Helper ---
  function handlePeek() {
    const level = LEVELS[currentLevelIndex];
    if (isLocked || isPeeking || peeksLeft <= 0 || matchedPairs === level.items.length) {
      return;
    }

    peeksLeft -= 1;
    isLocked = true;
    isPeeking = true;

    // Close any single flipped card first so state stays clean
    flippedCards.forEach((c) => {
      c.classList.remove("flipped");
      c.setAttribute("aria-label", "การ์ดปิดอยู่");
    });
    flippedCards = [];

    const unmatchedCards = Array.from(elBoard.querySelectorAll(".card:not(.matched)"));
    unmatchedCards.forEach((c) => c.classList.add("flipped"));

    playPeekSound();
    updateHud();
    setStatus("✨ แอบดูแป๊บนึงนะ... รีบจำตำแหน่งกันเร็ว!", "success");

    pendingTimeout = window.setTimeout(() => {
      pendingTimeout = null;
      unmatchedCards.forEach((c) => {
        if (!c.classList.contains("matched")) {
          c.classList.remove("flipped");
        }
      });
      isLocked = false;
      isPeeking = false;
      updateHud();
      setStatus("จำได้แล้วใช่ไหมเอ่ย ลองเปิดจับคู่เลยจ้า 💕");
    }, PEEK_DURATION_MS);
  }

  // --- Core Flip & Match Logic ---
  function handleCardClick(cardEl) {
    if (isLocked || isPeeking) return;
    if (cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) {
      return;
    }

    startTimer();
    playFlipSound();

    cardEl.classList.add("flipped");
    cardEl.setAttribute("aria-label", `เปิดแล้ว: ${cardEl.dataset.label}`);
    flippedCards.push(cardEl);

    if (flippedCards.length === 1) {
      setStatus(`เปิดเจอ "${cardEl.dataset.label}" แล้ว คู่ของมันอยู่ไหนน้า?`);
      return;
    }

    if (flippedCards.length === 2) {
      moves += 1;
      isLocked = true;
      const [firstCard, secondCard] = flippedCards;
      const isMatch = firstCard.dataset.pairId === secondCard.dataset.pairId;

      if (isMatch) {
        matchedPairs += 1;
        combo += 1;
        if (combo > maxCombo) maxCombo = combo;

        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        firstCard.setAttribute("aria-label", `จับคู่สำเร็จ: ${firstCard.dataset.label}`);
        secondCard.setAttribute("aria-label", `จับคู่สำเร็จ: ${secondCard.dataset.label}`);

        playMatchSound(combo);
        updateHud();

        const praise = MATCH_PRAISES[matchedPairs % MATCH_PRAISES.length];
        const comboMsg = combo >= 2 ? ` ✨ ติดกัน ${combo} คู่แล้ว!` : "";
        setStatus(`${praise} จับคู่ "${firstCard.dataset.label}" ได้แล้ว${comboMsg}`, "success");

        flippedCards = [];

        const totalPairs = LEVELS[currentLevelIndex].items.length;
        if (matchedPairs === totalPairs) {
          stopTimer();
          pendingTimeout = window.setTimeout(() => {
            pendingTimeout = null;
            isLocked = false;
            handleLevelWin();
          }, 520);
        } else {
          pendingTimeout = window.setTimeout(() => {
            pendingTimeout = null;
            isLocked = false;
          }, 240);
        }
      } else {
        combo = 0;
        updateHud();
        firstCard.classList.add("mismatch");
        secondCard.classList.add("mismatch");
        playMismatchSound();
        setStatus("ยังไม่ตรงกันจ้า จำไว้ให้ดีแล้วลองใหม่อีกทีนะ 💕", "mismatch");

        pendingTimeout = window.setTimeout(() => {
          pendingTimeout = null;
          firstCard.classList.remove("flipped", "mismatch");
          secondCard.classList.remove("flipped", "mismatch");
          firstCard.setAttribute("aria-label", "การ์ดปิดอยู่");
          secondCard.setAttribute("aria-label", "การ์ดปิดอยู่");
          flippedCards = [];
          isLocked = false;
        }, MISMATCH_DELAY_MS);
      }
    }
  }

  // --- Level Complete ---
  function handleLevelWin() {
    const level = LEVELS[currentLevelIndex];
    const stars = calculateStars(level.items.length, moves);
    const prev = progress.records[level.id];

    const isNewBest =
      !prev ||
      stars > prev.stars ||
      moves < prev.bestMoves ||
      (moves === prev.bestMoves && elapsedSeconds < prev.bestTime);

    progress.records[level.id] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      bestMoves: prev ? Math.min(prev.bestMoves, moves) : moves,
      bestTime: prev ? Math.min(prev.bestTime, elapsedSeconds) : elapsedSeconds,
    };
    saveProgress();

    const isLastLevel = currentLevelIndex === LEVELS.length - 1;
    elWinBadge.textContent = isLastLevel ? "👑" : level.backIcon;
    elWinTitle.textContent = isLastLevel
      ? "เก่งที่สุดเลย! ผ่านครบทั้ง 12 ด่านแล้ว!"
      : `เก่งมากเลย! ผ่านด่าน ${level.id} แล้ว`;
    elWinSubtitle.textContent = isLastLevel
      ? "ความจำสุดยอดเหมือนเจ้าหญิงคนเก่งเลยจ้า 💖"
      : `${level.name} — พร้อมไปสนุกด่านต่อไปหรือยังเอ่ย?`;

    const starSpans = elWinStars.querySelectorAll(".star");
    starSpans.forEach((span, idx) => {
      span.classList.toggle("earned", idx < stars);
    });

    elWinMoves.textContent = `${moves} ครั้ง`;
    elWinTime.textContent = formatTime(elapsedSeconds);
    elWinCombo.textContent = `${maxCombo} คู่`;
    elWinBestNote.classList.toggle("hidden", !isNewBest);

    btnNextLevel.textContent = isLastLevel ? "กลับไปเล่นด่าน 1 🎀" : `ไปด่าน ${level.id + 1} 🎀`;

    playWinSound();
    launchConfetti();
    winModal.classList.remove("hidden");
  }

  // --- Level Selector Modal ---
  function renderLevelsModal() {
    elLevelsGrid.innerHTML = "";
    let totalStars = 0;

    LEVELS.forEach((level, idx) => {
      const rec = progress.records[level.id];
      const earnedStars = rec ? rec.stars : 0;
      totalStars += earnedStars;

      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "level-tile";
      if (idx === currentLevelIndex) {
        tile.classList.add("current");
      }

      const starsHtml = "★".repeat(earnedStars) + "☆".repeat(3 - earnedStars);
      const bestText = rec
        ? `สถิติดีสุด: ${rec.bestMoves} ครั้ง • ${formatTime(rec.bestTime)}`
        : "ยังไม่เคยเล่นด่านนี้";

      tile.innerHTML = `
        <div class="level-tile-top">
          <span class="level-tile-name">${level.backIcon} ด่าน ${level.id}: ${level.name}</span>
          <span class="level-tile-stars" aria-label="${earnedStars} จาก 3 ดาว">${starsHtml}</span>
        </div>
        <div class="level-tile-meta">
          <span>${level.items.length * 2} ใบ (${level.items.length} คู่) • ${level.difficulty}</span>
        </div>
        <div class="level-tile-meta">
          <span>${bestText}</span>
        </div>
      `;

      tile.addEventListener("click", () => {
        loadLevel(idx);
      });

      elLevelsGrid.appendChild(tile);
    });

    elTotalStarsLabel.textContent = `⭐ ${totalStars} / ${LEVELS.length * 3} ดาว`;
    levelsModal.classList.remove("hidden");
  }

  function hideModals() {
    winModal.classList.add("hidden");
    levelsModal.classList.add("hidden");
  }

  // --- Pastel Confetti Effect ---
  function resizeConfettiCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
  }

  function launchConfetti() {
    resizeConfettiCanvas();
    const colors = ["#f472b6", "#f9a8d4", "#c084fc", "#fbbf24", "#fbcfe8", "#6ee7b7", "#ffffff"];
    confettiPieces = Array.from({ length: 90 }, () => ({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 140,
      size: 6 + Math.random() * 7,
      vx: (Math.random() - 0.5) * 3.8,
      vy: 2.2 + Math.random() * 4,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.18,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.5 ? "circle" : "petal",
      alpha: 1,
    }));

    if (confettiRaf !== null) {
      window.cancelAnimationFrame(confettiRaf);
    }

    const tick = () => {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      let alive = 0;

      for (const p of confettiPieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vRot;
        if (p.y > confettiCanvas.height * 0.78) {
          p.alpha = Math.max(0, p.alpha - 0.025);
        }
        if (p.alpha > 0.02 && p.y < confettiCanvas.height + 40) {
          alive += 1;
          confettiCtx.save();
          confettiCtx.globalAlpha = p.alpha;
          confettiCtx.translate(p.x, p.y);
          confettiCtx.rotate(p.rot);
          confettiCtx.fillStyle = p.color;
          if (p.shape === "circle") {
            confettiCtx.beginPath();
            confettiCtx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
            confettiCtx.fill();
          } else {
            confettiCtx.beginPath();
            confettiCtx.ellipse(0, 0, p.size * 0.65, p.size * 0.38, 0, 0, Math.PI * 2);
            confettiCtx.fill();
          }
          confettiCtx.restore();
        }
      }

      if (alive > 0) {
        confettiRaf = window.requestAnimationFrame(tick);
      } else {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confettiRaf = null;
      }
    };

    confettiRaf = window.requestAnimationFrame(tick);
  }

  // --- Sound Button ---
  function updateSoundButton() {
    btnSound.textContent = soundEnabled ? "🔊" : "🔇";
    btnSound.title = soundEnabled ? "เสียง: เปิด" : "เสียง: ปิด";
  }

  // --- Event Listeners ---
  btnPeek.addEventListener("click", handlePeek);

  btnRestart.addEventListener("click", () => {
    loadLevel(currentLevelIndex);
  });

  btnLevels.addEventListener("click", () => {
    renderLevelsModal();
  });

  btnCloseLevels.addEventListener("click", () => {
    levelsModal.classList.add("hidden");
  });

  levelsModal.addEventListener("click", (e) => {
    if (e.target === levelsModal) {
      levelsModal.classList.add("hidden");
    }
  });

  btnResetProgress.addEventListener("click", () => {
    progress.records = {};
    saveProgress();
    renderLevelsModal();
  });

  btnReplayLevel.addEventListener("click", () => {
    loadLevel(currentLevelIndex);
  });

  btnNextLevel.addEventListener("click", () => {
    const nextIdx = (currentLevelIndex + 1) % LEVELS.length;
    loadLevel(nextIdx);
  });

  btnSound.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    progress.soundEnabled = soundEnabled;
    saveProgress();
    updateSoundButton();
    if (soundEnabled) {
      playFlipSound();
    }
  });

  const refitBoard = () => {
    applyBoardGridLayout(LEVELS[currentLevelIndex]);
    resizeConfettiCanvas();
  };

  window.addEventListener("resize", refitBoard);
  window.addEventListener("orientationchange", () => {
    window.setTimeout(refitBoard, 120);
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      applyBoardGridLayout(LEVELS[currentLevelIndex]);
    });
    ro.observe(elBoardWrapper);
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      hideModals();
    }
  });

  // --- Init ---
  window.addEventListener(
    "touchstart",
    () => {
      if (soundEnabled) getAudioContext();
    },
    { once: true, passive: true }
  );
  soundEnabled = progress.soundEnabled;
  updateSoundButton();
  resizeConfettiCanvas();
  loadLevel(0);
})();
