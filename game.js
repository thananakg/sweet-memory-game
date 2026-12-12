(() => {
  "use strict";

  const STORAGE_KEY = "sweet_memory_match_v2";
  const CUSTOM_DB_NAME = "SweetMemoryCustomCardsDB";
  const CUSTOM_DB_STORE = "cards";
  const MISMATCH_DELAY_MS = 1100;
  const PEEK_DURATION_MS = 2200;
  const CROP_W = 320;
  const CROP_H = 348; // 0.92 aspect ratio matching card front

  const LEVELS = [
    {
      id: 1,
      name: "สวนดอกไม้จิ๋ว",
      difficulty: "อุ่นเครื่อง",
      backIcon: "🌸",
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

  const CUSTOM_BACK_ICONS = ["📸", "🎀", "🌸", "💖", "👑", "✨"];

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

  const btnPrevLevel = document.getElementById("btn-prev-level");
  const btnCustom = document.getElementById("btn-custom");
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
  const elLevelsTitle = document.getElementById("levels-title");
  const elLevelsSubtitle = document.getElementById("levels-subtitle");
  const elLevelsModeTabs = document.getElementById("levels-mode-tabs");
  const tabCustomLevels = document.getElementById("tab-custom-levels");
  const tabNormalLevels = document.getElementById("tab-normal-levels");
  const elLevelsGrid = document.getElementById("levels-grid");
  const elTotalStarsLabel = document.getElementById("total-stars-label");
  const btnCloseLevels = document.getElementById("btn-close-levels");
  const btnResetProgress = document.getElementById("btn-reset-progress");

  // Custom Cards Library Modal Elements
  const customModal = document.getElementById("custom-modal");
  const btnCloseCustom = document.getElementById("btn-close-custom");
  const elCustomFileInput = document.getElementById("custom-file-input");
  const btnSelectAllCustom = document.getElementById("btn-select-all-custom");
  const btnClearSelectCustom = document.getElementById("btn-clear-select-custom");
  const btnExportCustom = document.getElementById("btn-export-custom");
  const elCustomImportInput = document.getElementById("custom-import-input");
  const elCustomEmpty = document.getElementById("custom-empty");
  const elCustomCardsGrid = document.getElementById("custom-cards-grid");
  const elCustomMaxPills = document.getElementById("custom-max-pills");
  const elCustomSelectedCount = document.getElementById("custom-selected-count");
  const elCustomStagePreview = document.getElementById("custom-stage-preview");
  const btnBackNormal = document.getElementById("btn-back-normal");
  const btnStartCustom = document.getElementById("btn-start-custom");

  // Photo Crop Modal Elements
  const cropModal = document.getElementById("crop-modal");
  const elCropQueueSubtitle = document.getElementById("crop-queue-subtitle");
  const btnCancelCrop = document.getElementById("btn-cancel-crop");
  const elCropViewport = document.getElementById("crop-viewport");
  const elCropCanvas = document.getElementById("crop-canvas");
  const cropCtx = elCropCanvas.getContext("2d");
  const btnZoomOut = document.getElementById("btn-zoom-out");
  const elCropZoomSlider = document.getElementById("crop-zoom-slider");
  const btnZoomIn = document.getElementById("btn-zoom-in");
  const elCropZoomLabel = document.getElementById("crop-zoom-label");
  const btnCropRotate = document.getElementById("btn-crop-rotate");
  const btnCropReset = document.getElementById("btn-crop-reset");
  const elCropLabelInput = document.getElementById("crop-label-input");
  const btnSkipCrop = document.getElementById("btn-skip-crop");
  const btnSaveCrop = document.getElementById("btn-save-crop");

  // Confetti Canvas
  const confettiCanvas = document.getElementById("confetti-canvas");
  const confettiCtx = confettiCanvas.getContext("2d");

  // Game State
  let gameMode = "normal"; // "normal" | "custom"
  let levelsModalView = "normal"; // "normal" | "custom"
  let customCards = [];
  let customLevels = [];
  let customSessionSelected = [];
  let customCardBag = []; // Fair rolling shuffled pool so all selected photos rotate evenly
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

  // Cropper State
  let cropQueue = [];
  let cropQueueIndex = 0;
  let cropImage = null;
  let cropObjectUrl = null;
  let cropZoom = 1;
  let cropRotation = 0;
  let cropOffsetX = 0;
  let cropOffsetY = 0;
  const activePointers = new Map();
  let lastPinchDist = null;
  let lastPointerMid = null;

  // Confetti State
  let confettiPieces = [];
  let confettiRaf = null;

  // --- Helpers ---
  function getActiveLevels() {
    return gameMode === "custom" && customLevels.length > 0 ? customLevels : LEVELS;
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // --- IndexedDB for Custom Cards (100% Local on Device) ---
  function openCustomDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(CUSTOM_DB_NAME, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(CUSTOM_DB_STORE)) {
          db.createObjectStore(CUSTOM_DB_STORE, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadCustomCardsFromDB() {
    try {
      const db = await openCustomDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(CUSTOM_DB_STORE, "readonly");
        const store = tx.objectStore(CUSTOM_DB_STORE);
        const req = store.getAll();
        req.onsuccess = () => {
          const items = (req.result || []).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
          resolve(items);
        };
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  async function saveCustomCardToDB(card) {
    try {
      const db = await openCustomDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(CUSTOM_DB_STORE, "readwrite");
        tx.objectStore(CUSTOM_DB_STORE).put(card);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Fallback: stays in memory for this session
    }
  }

  async function deleteCustomCardFromDB(id) {
    try {
      const db = await openCustomDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(CUSTOM_DB_STORE, "readwrite");
        tx.objectStore(CUSTOM_DB_STORE).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch {
      // Ignore storage error
    }
  }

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

  // --- Persistence (Normal Mode Records & Preferences) ---
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            records: parsed.records || {},
            soundEnabled: typeof parsed.soundEnabled === "boolean" ? parsed.soundEnabled : true,
            lastMode: parsed.lastMode === "custom" ? "custom" : "normal",
            customMaxPairs: [5, 6, 8, 10].includes(parsed.customMaxPairs) ? parsed.customMaxPairs : 10,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return { records: {}, soundEnabled: true, lastMode: "normal", customMaxPairs: 10 };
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

  // --- Custom Level Progression & Fair Rolling Random Pool ---
  function buildCustomStagePairCounts(selectedCount, maxPairs = 10) {
    const cap = Math.min(Math.max(0, Math.floor(selectedCount)), Math.max(2, Math.floor(maxPairs)));
    if (cap < 2) return [];
    const presets = {
      2: [2],
      3: [2, 3],
      4: [2, 3, 4],
      5: [3, 4, 5],
      6: [3, 4, 5, 6],
      7: [3, 5, 6, 7],
      8: [3, 4, 6, 8],
      9: [3, 5, 6, 8, 9],
      10: [3, 4, 6, 8, 10],
    };
    return presets[cap] || [3, 4, 6, 8, 10];
  }

  function resetCustomCardBag() {
    customCardBag = shuffle(customSessionSelected);
  }

  // Draws `pairCount` distinct photos fairly from `customSessionSelected`,
  // rotating through unseen photos first before reshuffling the pool!
  function drawFromCustomPool(pairCount) {
    const pool = customSessionSelected;
    if (pool.length === 0) return [];
    const target = Math.min(pairCount, pool.length);
    const chosen = [];
    const fromOldBag = [];
    const chosenIds = new Set();

    while (chosen.length < target && customCardBag.length > 0) {
      const next = customCardBag.pop();
      if (next && !chosenIds.has(next.id)) {
        chosen.push(next);
        fromOldBag.push(next);
        chosenIds.add(next.id);
      }
    }

    if (chosen.length < target) {
      // Start a fresh cycle: draw remaining needed cards from unseen pool items,
      // and keep only items NOT yet used in this new cycle inside customCardBag.
      const freshRest = shuffle(pool.filter((c) => !chosenIds.has(c.id)));
      while (chosen.length < target && freshRest.length > 0) {
        const next = freshRest.pop();
        chosen.push(next);
        chosenIds.add(next.id);
      }
      customCardBag = [...shuffle(fromOldBag), ...freshRest];
    }

    return chosen;
  }

  function buildCustomLevels(selectedCards, maxPairs = 10) {
    const counts = buildCustomStagePairCounts(selectedCards.length, maxPairs);
    return counts.map((pairCount, idx) => ({
      id: idx + 1,
      pairCount,
      name: `การ์ดรูปเอง ด่าน ${idx + 1}`,
      difficulty: `${pairCount * 2} ใบ`,
      backIcon: CUSTOM_BACK_ICONS[idx % CUSTOM_BACK_ICONS.length],
      peeks: pairCount >= 8 ? 3 : 2,
      isCustom: true,
      items: [],
    }));
  }

  function startCustomSession(selectedCards, levelIdx = 0) {
    if (!selectedCards || selectedCards.length < 2) return false;
    customSessionSelected = selectedCards.slice();
    resetCustomCardBag();
    customLevels = buildCustomLevels(customSessionSelected, progress.customMaxPairs);
    gameMode = "custom";
    progress.lastMode = "custom";
    saveProgress();
    loadLevel(levelIdx);
    return true;
  }

  // --- Balanced Zero-Scroll Board Fitter (Never creates skinny 11x2 or 2x11 strips!) ---
  function getGridCandidates(totalCards) {
    const exactBalanced = [];
    for (let cols = 2; cols <= totalCards; cols++) {
      if (totalCards % cols === 0) {
        const rows = totalCards / cols;
        if (rows >= 2) {
          const ratio = Math.max(cols, rows) / Math.min(cols, rows);
          if (ratio <= 2.55) {
            exactBalanced.push({ cols, rows, empty: 0 });
          }
        }
      }
    }
    if (exactBalanced.length > 0) return exactBalanced;

    // For 2*prime counts (like 14, 22, 26), build balanced near-rectangles with a centered last row
    const nearBalanced = [];
    for (let cols = 3; cols <= Math.min(totalCards, 7); cols++) {
      const rows = Math.ceil(totalCards / cols);
      if (rows < 2) continue;
      const ratio = Math.max(cols, rows) / Math.min(cols, rows);
      const lastRowCount = totalCards % cols || cols;
      const empty = cols * rows - totalCards;
      // Avoid ugly skinny strips and lonely 1-card last rows
      if (ratio <= 2.15 && lastRowCount >= 2) {
        nearBalanced.push({ cols, rows, empty });
      }
    }
    if (nearBalanced.length > 0) return nearBalanced;

    const sqCols = Math.ceil(Math.sqrt(totalCards));
    const sqRows = Math.ceil(totalCards / sqCols);
    return [{ cols: sqCols, rows: sqRows, empty: sqCols * sqRows - totalCards }];
  }

  function applyBoardGridLayout(level) {
    if (!level) return;
    const totalCards = level.items.length * 2;
    const candidates = getGridCandidates(totalCards);

    const wrapperStyle = window.getComputedStyle(elBoardWrapper);
    const padX = (parseFloat(wrapperStyle.paddingLeft) || 0) + (parseFloat(wrapperStyle.paddingRight) || 0);
    const padY = (parseFloat(wrapperStyle.paddingTop) || 0) + (parseFloat(wrapperStyle.paddingBottom) || 0);
    const availW = Math.max(180, elBoardWrapper.clientWidth - padX - 2);
    const availH = Math.max(180, elBoardWrapper.clientHeight - padY - 2);

    const gap = availW < 440 || availH < 440 ? 8 : 12;
    const cardAspect = 0.92;
    const maxCardWCap = 175;
    const maxCardHCap = Math.round(maxCardWCap / cardAspect);

    let best = null;
    for (const cand of candidates) {
      const maxWByWidth = (availW - (cand.cols - 1) * gap) / cand.cols;
      const maxHByHeight = (availH - (cand.rows - 1) * gap) / cand.rows;
      const cardW = Math.max(36, Math.floor(Math.min(maxWByWidth, maxHByHeight * cardAspect, maxCardWCap)));
      const cardH = Math.max(40, Math.floor(Math.min(cardW / cardAspect, maxHByHeight, maxCardHCap)));
      const area = cardW * cardH;
      const score = area - cand.empty * 140 + (cand.cols >= cand.rows ? 10 : 0);

      if (!best || score > best.score) {
        best = { cols: cand.cols, rows: cand.rows, cardW, cardH, score };
      }
    }

    const boardWidth = best.cols * best.cardW + (best.cols - 1) * gap;
    elBoard.style.gap = `${gap}px`;
    elBoard.style.width = `${boardWidth}px`;
    elBoard.style.maxWidth = "100%";

    const emojiPx = Math.round(Math.max(20, Math.min(best.cardH * 0.44, 68)));
    const labelPx = Math.round(Math.max(10, Math.min(best.cardH * 0.12, 16)));
    const backPx = Math.round(Math.max(20, Math.min(best.cardH * 0.36, 54)));
    const radiusPx = Math.round(Math.max(10, Math.min(best.cardW * 0.15, 22)));

    elBoard.style.setProperty("--card-w", `${best.cardW}px`);
    elBoard.style.setProperty("--card-h", `${best.cardH}px`);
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
    const activeLevels = getActiveLevels();
    const level = activeLevels[currentLevelIndex];
    const totalPairs = level.items.length;

    btnCustom.classList.toggle("active-mode", gameMode === "custom");
    btnPrevLevel.classList.toggle("hidden", !(gameMode === "custom" && currentLevelIndex > 0));

    if (gameMode === "custom") {
      elLevelSubtitle.textContent = `โหมดรูปเอง • ด่าน ${level.id}/${activeLevels.length} (${totalPairs} คู่)`;
    } else {
      elLevelSubtitle.textContent = `ด่าน ${level.id} • ${level.name} (${level.difficulty})`;
    }

    elStatLevel.textContent = `${level.id} / ${activeLevels.length}`;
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

    const activeLevels = getActiveLevels();
    currentLevelIndex = Math.max(0, Math.min(index, activeLevels.length - 1));
    const level = activeLevels[currentLevelIndex];

    // In custom mode, draw a fresh rotating random subset of photos every stage & every restart!
    if (gameMode === "custom" && level.isCustom) {
      const drawn = drawFromCustomPool(level.pairCount);
      level.items = drawn.map((card, i) => ({
        image: card.image,
        label: card.label || `รูปที่ ${i + 1}`,
        showCaption: Boolean(card.label && card.label.trim()),
      }));
    }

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
        { pairId, ...item },
        { pairId, ...item },
      ])
    );

    elBoard.innerHTML = "";
    applyBoardGridLayout(level);
    window.requestAnimationFrame(() => {
      applyBoardGridLayout(getActiveLevels()[currentLevelIndex]);
    });

    deckData.forEach((cardData, cardIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card";
      btn.dataset.pairId = String(cardData.pairId);
      btn.dataset.label = cardData.label || `รูปที่ ${cardData.pairId + 1}`;
      btn.setAttribute("aria-label", `การ์ดใบที่ ${cardIdx + 1} ยังไม่เปิด`);

      const frontHtml = cardData.image
        ? `<div class="card-face card-front has-photo">
             <img class="card-photo" src="${cardData.image}" alt="${escapeHtml(cardData.label)}" draggable="false" />
             ${cardData.showCaption ? `<span class="card-photo-caption">${escapeHtml(cardData.label)}</span>` : ""}
           </div>`
        : `<div class="card-face card-front">
             <span class="card-emoji" aria-hidden="true">${cardData.emoji}</span>
             <span class="card-label">${escapeHtml(cardData.label)}</span>
           </div>`;

      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">
            <span class="card-back-mark" aria-hidden="true">${level.backIcon}</span>
          </div>
          ${frontHtml}
        </div>
      `;

      btn.addEventListener("click", () => handleCardClick(btn));
      elBoard.appendChild(btn);
    });

    updateHud();
    if (gameMode === "custom") {
      const poolNote =
        customSessionSelected.length > level.items.length
          ? ` (สุ่มจาก ${customSessionSelected.length} รูป)`
          : "";
      setStatus(`📸 โหมดรูปเอง ด่าน ${level.id}/${activeLevels.length} — จับคู่ให้ครบ ${level.items.length} คู่${poolNote}`);
    } else {
      setStatus(`ด่าน ${level.id}: ${level.name} — มาจับคู่ให้ครบ ${level.items.length} คู่กันเถอะ 💕`);
    }
  }

  // --- Peek / Hint Helper ---
  function handlePeek() {
    const level = getActiveLevels()[currentLevelIndex];
    if (isLocked || isPeeking || peeksLeft <= 0 || matchedPairs === level.items.length) {
      return;
    }

    peeksLeft -= 1;
    isLocked = true;
    isPeeking = true;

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

        const totalPairs = getActiveLevels()[currentLevelIndex].items.length;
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
    const activeLevels = getActiveLevels();
    const level = activeLevels[currentLevelIndex];
    const stars = calculateStars(level.items.length, moves);
    let isNewBest = false;

    if (gameMode === "normal") {
      const prev = progress.records[level.id];
      isNewBest =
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
    }

    const isLastLevel = currentLevelIndex === activeLevels.length - 1;
    elWinBadge.textContent = isLastLevel ? "👑" : level.backIcon;

    if (gameMode === "custom") {
      elWinTitle.textContent = isLastLevel
        ? "เก่งที่สุดเลย! ผ่านครบทุกด่านรูปเองแล้ว!"
        : `เก่งมากเลย! ผ่านด่านรูปเอง ${level.id}/${activeLevels.length} แล้ว`;
      elWinSubtitle.textContent = isLastLevel
        ? "จำรูปของตัวเองได้แม่นสุดๆ ไปเลยจ้า 💖"
        : `ต่อไปจะเพิ่มเป็น ${activeLevels[currentLevelIndex + 1].items.length} คู่ (${activeLevels[currentLevelIndex + 1].items.length * 2} ใบ) นะ!`;
      btnNextLevel.textContent = isLastLevel ? "เล่นโหมดรูปเองอีกครั้ง 🎀" : `ไปด่านรูปเอง ${level.id + 1} 🎀`;
    } else {
      elWinTitle.textContent = isLastLevel
        ? "เก่งที่สุดเลย! ผ่านครบทั้ง 12 ด่านแล้ว!"
        : `เก่งมากเลย! ผ่านด่าน ${level.id} แล้ว`;
      elWinSubtitle.textContent = isLastLevel
        ? "ความจำสุดยอดเหมือนเจ้าหญิงคนเก่งเลยจ้า 💖"
        : `${level.name} — พร้อมไปสนุกด่านต่อไปหรือยังเอ่ย?`;
      btnNextLevel.textContent = isLastLevel ? "กลับไปเล่นด่าน 1 🎀" : `ไปด่าน ${level.id + 1} 🎀`;
    }

    const starSpans = elWinStars.querySelectorAll(".star");
    starSpans.forEach((span, idx) => {
      span.classList.toggle("earned", idx < stars);
    });

    elWinMoves.textContent = `${moves} ครั้ง`;
    elWinTime.textContent = formatTime(elapsedSeconds);
    elWinCombo.textContent = `${maxCombo} คู่`;
    elWinBestNote.classList.toggle("hidden", !isNewBest);

    playWinSound();
    launchConfetti();
    winModal.classList.remove("hidden");
  }

  // --- Level Selector Modal (Supports both Custom Stages & Normal 12 Levels) ---
  function renderLevelsModal(viewMode) {
    const hasCustomSession = customLevels.length > 0 && customSessionSelected.length >= 2;
    if (viewMode) {
      levelsModalView = viewMode;
    } else {
      levelsModalView = gameMode === "custom" && hasCustomSession ? "custom" : "normal";
    }
    if (levelsModalView === "custom" && !hasCustomSession) {
      levelsModalView = "normal";
    }

    elLevelsModeTabs.classList.toggle("hidden", !hasCustomSession);
    tabCustomLevels.classList.toggle("active", levelsModalView === "custom");
    tabNormalLevels.classList.toggle("active", levelsModalView === "normal");

    elLevelsGrid.innerHTML = "";

    if (levelsModalView === "custom") {
      elLevelsTitle.textContent = "เลือกด่านรูปเอง 📸";
      elLevelsSubtitle.textContent = `ย้อนกลับหรือข้ามไปเล่นด่านไหนก็ได้ (สุ่มจาก ${customSessionSelected.length} รูปที่เลือกไว้)`;

      customLevels.forEach((level, idx) => {
        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "level-tile";
        if (gameMode === "custom" && idx === currentLevelIndex) {
          tile.classList.add("current");
        }

        const statusBadge =
          gameMode === "custom" && idx === currentLevelIndex
            ? "กำลังเล่น"
            : idx < currentLevelIndex && gameMode === "custom"
            ? "ย้อนกลับได้"
            : "กดเพื่อเล่น";

        tile.innerHTML = `
          <div class="level-tile-top">
            <span class="level-tile-name">${level.backIcon} ด่านรูปเอง ${level.id}</span>
            <span class="level-tile-stars">${level.pairCount * 2} ใบ</span>
          </div>
          <div class="level-tile-meta">
            <span>${level.pairCount} คู่ (${level.pairCount * 2} ใบ) • สุ่มรูปใหม่ทุกครั้ง</span>
          </div>
          <div class="level-tile-meta">
            <span>${statusBadge}</span>
          </div>
        `;

        tile.addEventListener("click", () => {
          gameMode = "custom";
          progress.lastMode = "custom";
          saveProgress();
          loadLevel(idx);
        });

        elLevelsGrid.appendChild(tile);
      });

      elTotalStarsLabel.textContent = `📸 ทั้งหมด ${customLevels.length} ด่าน (จาก ${customSessionSelected.length} รูป)`;
      btnResetProgress.classList.add("hidden");
    } else {
      elLevelsTitle.textContent = "เลือกด่านแสนสนุก 🌸";
      elLevelsSubtitle.textContent = "ค่อยๆ ไต่ระดับไปทีละนิด เล่นสนุกได้ทุกด่านเลย";
      let totalStars = 0;

      LEVELS.forEach((level, idx) => {
        const rec = progress.records[level.id];
        const earnedStars = rec ? rec.stars : 0;
        totalStars += earnedStars;

        const tile = document.createElement("button");
        tile.type = "button";
        tile.className = "level-tile";
        if (gameMode === "normal" && idx === currentLevelIndex) {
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
          gameMode = "normal";
          progress.lastMode = "normal";
          saveProgress();
          loadLevel(idx);
        });

        elLevelsGrid.appendChild(tile);
      });

      elTotalStarsLabel.textContent = `⭐ ${totalStars} / ${LEVELS.length * 3} ดาว`;
      btnResetProgress.classList.remove("hidden");
    }

    levelsModal.classList.remove("hidden");
  }

  // --- Custom Cards Library Modal ---
  function renderCustomModal() {
    const selected = customCards.filter((c) => c.selected);
    const hasCards = customCards.length > 0;

    elCustomEmpty.classList.toggle("hidden", hasCards);
    elCustomCardsGrid.classList.toggle("hidden", !hasCards);
    btnBackNormal.classList.toggle("hidden", gameMode !== "custom");

    elCustomCardsGrid.innerHTML = "";
    customCards.forEach((card) => {
      const item = document.createElement("div");
      item.className = `custom-card-item${card.selected ? " selected" : ""}`;
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.setAttribute("aria-pressed", String(Boolean(card.selected)));

      item.innerHTML = `
        <img src="${card.image}" alt="${escapeHtml(card.label || "การ์ดรูปเอง")}" />
        <span class="custom-card-check" aria-hidden="true">✓</span>
        <button class="custom-card-delete" type="button" title="ลบการ์ดนี้" aria-label="ลบการ์ดนี้">✕</button>
        ${card.label ? `<span class="custom-card-name">${escapeHtml(card.label)}</span>` : ""}
      `;

      const toggleSelect = async () => {
        card.selected = !card.selected;
        await saveCustomCardToDB(card);
        renderCustomModal();
      };

      item.addEventListener("click", (e) => {
        if (e.target.closest(".custom-card-delete")) return;
        toggleSelect();
      });

      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSelect();
        }
      });

      const delBtn = item.querySelector(".custom-card-delete");
      delBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        customCards = customCards.filter((c) => c.id !== card.id);
        await deleteCustomCardFromDB(card.id);
        renderCustomModal();
      });

      elCustomCardsGrid.appendChild(item);
    });

    const count = selected.length;
    elCustomSelectedCount.textContent = `เลือกแล้ว ${count} รูป (จากทั้งหมด ${customCards.length} รูป)`;
    btnExportCustom.disabled = customCards.length === 0;

    // Sync max-pairs pill highlight
    elCustomMaxPills.querySelectorAll(".size-pill").forEach((pill) => {
      const val = parseInt(pill.dataset.maxPairs, 10);
      pill.classList.toggle("active", val === progress.customMaxPairs);
    });

    if (count < 2) {
      elCustomStagePreview.textContent = "เลือกรูปอย่างน้อย 2 รูปเพื่อเริ่มเล่น";
      btnStartCustom.disabled = true;
    } else {
      const stages = buildCustomStagePairCounts(count, progress.customMaxPairs);
      const cardCountsStr = stages.map((p) => `${p * 2} ใบ`).join(" ➜ ");
      const maxUsed = stages[stages.length - 1];
      const rotateNote = count > maxUsed ? ` • สุ่มสลับจากทั้ง ${count} รูป` : "";
      elCustomStagePreview.textContent = `ไต่ระดับ ${stages.length} ด่าน: ${cardCountsStr}${rotateNote}`;
      btnStartCustom.disabled = false;
    }

    customModal.classList.remove("hidden");
  }

  // --- Interactive Photo Cropper (Touch Pan + Pinch Zoom + Rotate) ---
  function getRotatedImgDims() {
    if (!cropImage) return { w: 1, h: 1 };
    const swapped = cropRotation % 180 !== 0;
    return {
      w: swapped ? cropImage.naturalHeight : cropImage.naturalWidth,
      h: swapped ? cropImage.naturalWidth : cropImage.naturalHeight,
    };
  }

  function getCropBaseScale() {
    const dims = getRotatedImgDims();
    return Math.max(CROP_W / dims.w, CROP_H / dims.h);
  }

  function clampCropOffsets() {
    if (!cropImage) return;
    const dims = getRotatedImgDims();
    const scale = getCropBaseScale() * cropZoom;
    const drawnW = dims.w * scale;
    const drawnH = dims.h * scale;
    const maxX = Math.max(0, (drawnW - CROP_W) / 2);
    const maxY = Math.max(0, (drawnH - CROP_H) / 2);
    cropOffsetX = Math.max(-maxX, Math.min(maxX, cropOffsetX));
    cropOffsetY = Math.max(-maxY, Math.min(maxY, cropOffsetY));
  }

  function renderCropCanvas() {
    if (!cropImage) return;
    clampCropOffsets();

    elCropCanvas.width = CROP_W;
    elCropCanvas.height = CROP_H;

    cropCtx.save();
    cropCtx.fillStyle = "#fff5f8";
    cropCtx.fillRect(0, 0, CROP_W, CROP_H);

    const scale = getCropBaseScale() * cropZoom;
    cropCtx.translate(CROP_W / 2 + cropOffsetX, CROP_H / 2 + cropOffsetY);
    cropCtx.rotate((cropRotation * Math.PI) / 180);
    cropCtx.scale(scale, scale);
    cropCtx.drawImage(cropImage, -cropImage.naturalWidth / 2, -cropImage.naturalHeight / 2);
    cropCtx.restore();

    elCropZoomSlider.value = String(cropZoom);
    elCropZoomLabel.textContent = `${cropZoom.toFixed(1)}x`;
  }

  function setCropZoom(nextZoom) {
    cropZoom = Math.max(1, Math.min(3.5, nextZoom));
    renderCropCanvas();
  }

  function cleanupCropObjectUrl() {
    if (cropObjectUrl) {
      URL.revokeObjectURL(cropObjectUrl);
      cropObjectUrl = null;
    }
  }

  function loadCurrentCropQueueItem() {
    cleanupCropObjectUrl();
    activePointers.clear();
    lastPinchDist = null;
    lastPointerMid = null;

    if (cropQueueIndex >= cropQueue.length) {
      cropQueue = [];
      cropQueueIndex = 0;
      cropImage = null;
      cropModal.classList.add("hidden");
      renderCustomModal();
      return;
    }

    const file = cropQueue[cropQueueIndex];
    const total = cropQueue.length;
    elCropQueueSubtitle.textContent =
      total > 1
        ? `รูปที่ ${cropQueueIndex + 1} / ${total} • ลากจัดตำแหน่ง หรือใช้นิ้วถ่างเพื่อขยาย`
        : "ลากจัดตำแหน่ง หรือใช้นิ้วถ่าง/เลื่อนเพื่อขยาย";
    btnSaveCrop.textContent =
      cropQueueIndex < total - 1 ? "บันทึกและไปรูปถัดไป ➜" : "บันทึกการ์ดนี้ ✨";
    btnSkipCrop.textContent = total > 1 ? "ข้ามรูปนี้" : "ยกเลิก";

    elCropLabelInput.value = "";
    cropZoom = 1;
    cropRotation = 0;
    cropOffsetX = 0;
    cropOffsetY = 0;

    cropObjectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      cropImage = img;
      customModal.classList.add("hidden");
      cropModal.classList.remove("hidden");
      renderCropCanvas();
    };
    img.onerror = () => {
      cropQueueIndex += 1;
      loadCurrentCropQueueItem();
    };
    img.src = cropObjectUrl;
  }

  function startCropQueue(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;
    cropQueue = files;
    cropQueueIndex = 0;
    loadCurrentCropQueueItem();
  }

  // Pointer Events for smooth 1-finger pan + 2-finger pinch-zoom on iPad/iPhone & Desktop
  function getPointerDistance(p1, p2) {
    return Math.hypot(p2.x - p1.x, p2.y - p1.y);
  }

  function getPointerMidpoint(p1, p2) {
    return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  }

  elCropViewport.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    elCropViewport.setPointerCapture(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const pts = Array.from(activePointers.values());
    if (pts.length === 2) {
      lastPinchDist = getPointerDistance(pts[0], pts[1]);
      lastPointerMid = getPointerMidpoint(pts[0], pts[1]);
    } else if (pts.length === 1) {
      lastPinchDist = null;
      lastPointerMid = { x: pts[0].x, y: pts[0].y };
    }
  });

  elCropViewport.addEventListener("pointermove", (e) => {
    if (!activePointers.has(e.pointerId) || !cropImage) return;
    e.preventDefault();
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    const rect = elCropViewport.getBoundingClientRect();
    const scaleToCanvas = rect.width > 0 ? CROP_W / rect.width : 1;
    const pts = Array.from(activePointers.values());

    if (pts.length === 1 && lastPointerMid) {
      const dx = (pts[0].x - lastPointerMid.x) * scaleToCanvas;
      const dy = (pts[0].y - lastPointerMid.y) * scaleToCanvas;
      cropOffsetX += dx;
      cropOffsetY += dy;
      lastPointerMid = { x: pts[0].x, y: pts[0].y };
      renderCropCanvas();
    } else if (pts.length === 2) {
      const dist = getPointerDistance(pts[0], pts[1]);
      const mid = getPointerMidpoint(pts[0], pts[1]);
      if (lastPinchDist && lastPinchDist > 8) {
        const factor = dist / lastPinchDist;
        cropZoom = Math.max(1, Math.min(3.5, cropZoom * factor));
      }
      if (lastPointerMid) {
        cropOffsetX += (mid.x - lastPointerMid.x) * scaleToCanvas;
        cropOffsetY += (mid.y - lastPointerMid.y) * scaleToCanvas;
      }
      lastPinchDist = dist;
      lastPointerMid = mid;
      renderCropCanvas();
    }
  });

  function handlePointerRelease(e) {
    activePointers.delete(e.pointerId);
    const pts = Array.from(activePointers.values());
    if (pts.length === 1) {
      lastPinchDist = null;
      lastPointerMid = { x: pts[0].x, y: pts[0].y };
    } else if (pts.length === 2) {
      lastPinchDist = getPointerDistance(pts[0], pts[1]);
      lastPointerMid = getPointerMidpoint(pts[0], pts[1]);
    } else {
      lastPinchDist = null;
      lastPointerMid = null;
    }
  }

  elCropViewport.addEventListener("pointerup", handlePointerRelease);
  elCropViewport.addEventListener("pointercancel", handlePointerRelease);

  elCropViewport.addEventListener(
    "wheel",
    (e) => {
      if (!cropImage) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      setCropZoom(cropZoom + delta);
    },
    { passive: false }
  );

  function hideModals() {
    winModal.classList.add("hidden");
    levelsModal.classList.add("hidden");
    customModal.classList.add("hidden");
    cropModal.classList.add("hidden");
    cleanupCropObjectUrl();
    cropQueue = [];
    cropImage = null;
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
  btnPrevLevel.addEventListener("click", () => {
    if (currentLevelIndex > 0) {
      loadLevel(currentLevelIndex - 1);
    }
  });

  btnPeek.addEventListener("click", handlePeek);

  btnRestart.addEventListener("click", () => {
    loadLevel(currentLevelIndex);
  });

  btnLevels.addEventListener("click", () => {
    renderLevelsModal();
  });

  tabCustomLevels.addEventListener("click", () => {
    renderLevelsModal("custom");
  });

  tabNormalLevels.addEventListener("click", () => {
    renderLevelsModal("normal");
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

  // Custom Cards Library Listeners
  btnCustom.addEventListener("click", () => {
    renderCustomModal();
  });

  btnCloseCustom.addEventListener("click", () => {
    customModal.classList.add("hidden");
  });

  customModal.addEventListener("click", (e) => {
    if (e.target === customModal) {
      customModal.classList.add("hidden");
    }
  });

  elCustomFileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files.length > 0) {
      startCropQueue(e.target.files);
    }
    e.target.value = "";
  });

  btnSelectAllCustom.addEventListener("click", async () => {
    for (const card of customCards) {
      card.selected = true;
      await saveCustomCardToDB(card);
    }
    renderCustomModal();
  });

  btnClearSelectCustom.addEventListener("click", async () => {
    for (const card of customCards) {
      card.selected = false;
      await saveCustomCardToDB(card);
    }
    renderCustomModal();
  });

  btnBackNormal.addEventListener("click", () => {
    gameMode = "normal";
    progress.lastMode = "normal";
    saveProgress();
    loadLevel(0);
  });

  btnStartCustom.addEventListener("click", () => {
    const selected = customCards.filter((c) => c.selected);
    startCustomSession(selected, 0);
  });

  elCustomMaxPills.addEventListener("click", (e) => {
    const pill = e.target.closest(".size-pill");
    if (!pill) return;
    const val = parseInt(pill.dataset.maxPairs, 10);
    if ([5, 6, 8, 10].includes(val)) {
      progress.customMaxPairs = val;
      saveProgress();
      renderCustomModal();
    }
  });

  btnExportCustom.addEventListener("click", () => {
    if (customCards.length === 0) return;
    const payload = {
      app: "sweet-memory-match",
      version: 1,
      exportedAt: new Date().toISOString(),
      cards: customCards,
    };
    const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sweet-memory-cards-backup.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatus(`💾 สำรองการ์ดรูปเอง ${customCards.length} รูปเรียบร้อยแล้ว!`, "success");
  });

  elCustomImportInput.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed.cards) ? parsed.cards : [];
      const existingIds = new Set(customCards.map((c) => c.id));
      let added = 0;

      for (const raw of list) {
        if (!raw || typeof raw.image !== "string" || !raw.image.startsWith("data:image/")) continue;
        const cardId =
          typeof raw.id === "string" && !existingIds.has(raw.id)
            ? raw.id
            : `c_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
        existingIds.add(cardId);
        const card = {
          id: cardId,
          label: typeof raw.label === "string" ? raw.label.slice(0, 16) : "",
          image: raw.image,
          selected: typeof raw.selected === "boolean" ? raw.selected : true,
          createdAt: typeof raw.createdAt === "number" ? raw.createdAt : Date.now() + added,
        };
        customCards.push(card);
        await saveCustomCardToDB(card);
        added += 1;
      }

      renderCustomModal();
      if (added > 0) {
        setStatus(`📥 นำเข้าการ์ดรูปเองเพิ่ม ${added} รูปเรียบร้อยแล้ว!`, "success");
      } else {
        setStatus("ไม่พบข้อมูลการ์ดรูปภาพในไฟล์ที่เลือก", "mismatch");
      }
    } catch {
      setStatus("ไม่สามารถอ่านไฟล์สำรองได้ กรุณาเลือกไฟล์ .json ที่สำรองจากเกมนี้", "mismatch");
    }
  });

  // Photo Cropper Listeners
  elCropZoomSlider.addEventListener("input", () => {
    setCropZoom(parseFloat(elCropZoomSlider.value));
  });

  btnZoomOut.addEventListener("click", () => {
    setCropZoom(cropZoom - 0.18);
  });

  btnZoomIn.addEventListener("click", () => {
    setCropZoom(cropZoom + 0.18);
  });

  btnCropRotate.addEventListener("click", () => {
    cropRotation = (cropRotation + 90) % 360;
    cropOffsetX = 0;
    cropOffsetY = 0;
    renderCropCanvas();
  });

  btnCropReset.addEventListener("click", () => {
    cropZoom = 1;
    cropRotation = 0;
    cropOffsetX = 0;
    cropOffsetY = 0;
    renderCropCanvas();
  });

  btnSaveCrop.addEventListener("click", async () => {
    if (!cropImage) return;
    renderCropCanvas();
    const dataUrl = elCropCanvas.toDataURL("image/jpeg", 0.86);
    const newCard = {
      id: `c_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      label: elCropLabelInput.value.trim(),
      image: dataUrl,
      selected: true,
      createdAt: Date.now(),
    };
    customCards.push(newCard);
    await saveCustomCardToDB(newCard);
    cropQueueIndex += 1;
    loadCurrentCropQueueItem();
  });

  btnSkipCrop.addEventListener("click", () => {
    cropQueueIndex += 1;
    loadCurrentCropQueueItem();
  });

  btnCancelCrop.addEventListener("click", () => {
    cleanupCropObjectUrl();
    cropQueue = [];
    cropImage = null;
    cropModal.classList.add("hidden");
    renderCustomModal();
  });

  // Win Modal Listeners
  btnReplayLevel.addEventListener("click", () => {
    loadLevel(currentLevelIndex);
  });

  btnNextLevel.addEventListener("click", () => {
    const activeLevels = getActiveLevels();
    const isLast = currentLevelIndex === activeLevels.length - 1;
    if (gameMode === "custom" && isLast) {
      customLevels = buildCustomLevels(customSessionSelected, progress.customMaxPairs);
      loadLevel(0);
    } else {
      const nextIdx = (currentLevelIndex + 1) % activeLevels.length;
      loadLevel(nextIdx);
    }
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
    applyBoardGridLayout(getActiveLevels()[currentLevelIndex]);
    resizeConfettiCanvas();
  };

  window.addEventListener("resize", refitBoard);
  window.addEventListener("orientationchange", () => {
    window.setTimeout(refitBoard, 120);
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(() => {
      applyBoardGridLayout(getActiveLevels()[currentLevelIndex]);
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
  if (navigator.storage && typeof navigator.storage.persist === "function") {
    navigator.storage.persist().catch(() => {});
  }
  soundEnabled = progress.soundEnabled;
  updateSoundButton();
  resizeConfettiCanvas();

  loadCustomCardsFromDB().then((cards) => {
    customCards = cards;
    const selected = customCards.filter((c) => c.selected);
    if (progress.lastMode === "custom" && selected.length >= 2) {
      startCustomSession(selected, 0);
    } else {
      gameMode = "normal";
      loadLevel(0);
    }
  });
})();
