/* ==========================================================================
   SUPER VIP HSK5 VOCABULARY MASTER — MAIN APPLICATION CONTROLLER
   ========================================================================== */

const DEFAULT_LANG_STATE = { zh: true, py: true, vi: true, en: false };
const STORAGE_KEY_STATE = "SUPER_VIP_HSK5_STATE_V1";

const GAME_TITLES_16 = [
  "GAME 1 – WORD MATCHING",
  "GAME 2 – FLASHCARD CHALLENGE",
  "GAME 3 – LISTENING CHALLENGE",
  "GAME 4 – PINYIN MASTER",
  "GAME 5 – MEANING DETECTIVE",
  "GAME 6 – SENTENCE BUILDER",
  "GAME 7 – FILL IN THE BLANK",
  "GAME 8 – ERROR HUNTER",
  "GAME 9 – SYNONYM & ANTONYM BATTLE",
  "GAME 10 – MEMORY MATCH",
  "GAME 11 – SPEED QUIZ",
  "GAME 12 – SITUATION ROLE-PLAY",
  "GAME 13 – WORD FAMILY PUZZLE",
  "GAME 14 – TRANSLATION CHALLENGE",
  "GAME 15 – STORY COMPLETION",
  "GAME 16 – HSK5 BOSS CHALLENGE (15 CÂU)"
];

const SPEAKING_TOPICS_14 = [
  { zh: "自我介绍", vi: "Giới thiệu bản thân" },
  { zh: "我的学习", vi: "Việc học của tôi" },
  { zh: "我的工作", vi: "Công việc của tôi" },
  { zh: "我的家庭", vi: "Gia đình tôi" },
  { zh: "我的朋友", vi: "Bạn bè" },
  { zh: "我的城市", vi: "Thành phố tôi sống" },
  { zh: "旅行经历", vi: "Trải nghiệm du lịch" },
  { zh: "健康生活", vi: "Lối sống lành mạnh" },
  { zh: "科技与生活", vi: "Công nghệ và cuộc sống" },
  { zh: "环境保护", vi: "Bảo vệ môi trường" },
  { zh: "人际关系", vi: "Quan hệ giữa người với người" },
  { zh: "我的目标", vi: "Mục tiêu của tôi" },
  { zh: "社会现象", vi: "Hiện tượng xã hội" },
  { zh: "个人成长", vi: "Phát triển bản thân" }
];

const BADGE_DEFS = [
  { id: "first9", name: "First 9 Words", desc: "Xem đầy đủ 9 từ mục tiêu trong một ngày" },
  { id: "vocabExp", name: "Vocabulary Explorer", desc: "Kiểm tra câu hỏi từ vựng / giải thích 4 ngôn ngữ" },
  { id: "grammarMaster", name: "Grammar Master", desc: "Hoàn thành bài kiểm tra ngữ pháp / Writing" },
  { id: "readingChamp", name: "Reading Champion", desc: "Kiểm tra câu hỏi trong Reading Studio" },
  { id: "writingStar", name: "Writing Star", desc: "Nộp bài luyện viết trong Writing Studio" },
  { id: "speakingHero", name: "Speaking Hero", desc: "Thực hành hoặc nộp bài trong Speaking Studio" },
  { id: "memoryMaster", name: "Memory Master", desc: "Đánh giá thẻ trong Flashcard Spaced Repetition" },
  { id: "hsk5Warrior", name: "HSK5 Warrior", desc: "Nộp bài thi tổng hợp 30 câu HSK5 Exam Studio" }
];

let storageAvailable = false;
function detectStorage() {
  try {
    const k = "__hsk5_test__";
    window.localStorage.setItem(k, "1");
    window.localStorage.removeItem(k);
    storageAvailable = true;
  } catch (e) {
    storageAvailable = false;
  }
}

function loadAppState() {
  detectStorage();
  const base = {
    currentDay: 1,
    activeModule: "vocab",
    activeGame: 0,
    flashcardIndex: 0,
    flashcardFlipped: false,
    flashcardFilterHardOnly: false,
    lang: { ...DEFAULT_LANG_STATE },
    xp: 0,
    streakDays: 0,
    completedDays: [],
    srRatings: {},      // word -> "AGAIN" | "HARD" | "GOOD" | "EASY"
    hardWords: [],
    gameScores: {},
    readingScores: {},
    writingSubmitted: {},
    speakingSubmitted: {},
    examResult: null,
    badges: [],
    checkedQuestions: {} // key -> { isCorrect, userAns }
  };
  if (!storageAvailable) return base;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_STATE);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    return {
      ...base,
      ...parsed,
      lang: { ...DEFAULT_LANG_STATE, ...(parsed.lang || {}) }
    };
  } catch (e) {
    return base;
  }
}

let appState = loadAppState();

function saveAppState() {
  if (!storageAvailable) return;
  try {
    window.localStorage.setItem(STORAGE_KEY_STATE, JSON.stringify(appState));
  } catch (e) {
    // Ignore quota errors cleanly
  }
}

function addXp(points, badgeId = null) {
  appState.xp = (appState.xp || 0) + points;
  if (appState.xp > 0 && appState.streakDays === 0) {
    appState.streakDays = 1;
  }
  if (badgeId && !appState.badges.includes(badgeId)) {
    appState.badges.push(badgeId);
  }
  saveAppState();
  updateHeaderStats();
}

function computeLevel(xp) {
  return Math.max(1, Math.floor((xp || 0) / 100) + 1);
}

function updateHeaderStats() {
  const dayStr = `DAY ${String(appState.currentDay).padStart(2, "0")}`;
  document.getElementById("hdrDay").textContent = dayStr;
  document.getElementById("hdrXp").textContent = String(appState.xp || 0);
  document.getElementById("hdrLevel").textContent = `Lv.${computeLevel(appState.xp)}`;
  document.getElementById("hdrStreak").textContent = `${appState.streakDays || 0}d`;
}

/* ==========================================================================
   4-LANGUAGE GLOBAL CONTROL BAR
   ========================================================================== */
function applyLanguageState() {
  const map = [
    { key: "zh", cls: "lang-zh-on", btnId: "btnLangZh" },
    { key: "py", cls: "lang-py-on", btnId: "btnLangPy" },
    { key: "vi", cls: "lang-vi-on", btnId: "btnLangVi" },
    { key: "en", cls: "lang-en-on", btnId: "btnLangEn" }
  ];

  map.forEach(({ key, cls, btnId }) => {
    const isOn = Boolean(appState.lang[key]);
    document.body.classList.toggle(cls, isOn);
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.classList.toggle("is-on", isOn);
      const tag = btn.querySelector(".state-tag");
      if (tag) tag.textContent = isOn ? "ON" : "OFF";
    }
  });

  const noteEl = document.getElementById("langStorageNote");
  if (noteEl) {
    noteEl.textContent = storageAvailable
      ? "Trạng thái 4 ngôn ngữ (mặc định: 中文 ON, Pinyin ON, Tiếng Việt ON, English OFF) đồng bộ toàn hệ thống và lưu qua localStorage."
      : "Lưu ý giới hạn nền tảng: Trình duyệt không hỗ trợ lưu trữ vĩnh viễn; trạng thái 4 ngôn ngữ hoạt động tức thì trong phiên hiện tại mà không làm mất dữ liệu gốc.";
  }

  saveAppState();
}

function bindGlobalControls() {
  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.getAttribute("data-lang-toggle");
      appState.lang[k] = !appState.lang[k];
      applyLanguageState();
    });
  });

  document.getElementById("btnShowAll").addEventListener("click", () => {
    appState.lang = { zh: true, py: true, vi: true, en: true };
    applyLanguageState();
  });

  document.getElementById("btnHideAll").addEventListener("click", () => {
    appState.lang = { zh: false, py: false, vi: false, en: false };
    applyLanguageState();
  });

  document.getElementById("btnResetLang").addEventListener("click", () => {
    appState.lang = { ...DEFAULT_LANG_STATE };
    applyLanguageState();
  });

  const daySelect = document.getElementById("daySelect");
  daySelect.innerHTML = ROADMAP_30_DAYS.map(
    (d) => `<option value="${d.day}">DAY ${String(d.day).padStart(2, "0")} — ${d.topicVi} (${d.topicZh})</option>`
  ).join("");
  daySelect.value = String(appState.currentDay);

  daySelect.addEventListener("change", (e) => {
    setDay(Number(e.target.value));
  });

  document.getElementById("btnPrevDay").addEventListener("click", () => {
    setDay(appState.currentDay > 1 ? appState.currentDay - 1 : 30);
  });

  document.getElementById("btnNextDay").addEventListener("click", () => {
    setDay(appState.currentDay < 30 ? appState.currentDay + 1 : 1);
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.activeModule = btn.getAttribute("data-module");
      saveAppState();
      renderActiveTabState();
      renderActiveModule();
    });
  });

  document.getElementById("btnRoadmapModal").addEventListener("click", openRoadmapModal);
  document.getElementById("btnCheckRoadmap").addEventListener("click", openCheckRoadmapModal);
  document.getElementById("btnCloseModal").addEventListener("click", closeModal);
  document.getElementById("modalBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "modalBackdrop") closeModal();
  });
}

function setDay(dayNum) {
  appState.currentDay = Math.min(30, Math.max(1, Number(dayNum) || 1));
  appState.flashcardIndex = 0;
  appState.flashcardFlipped = false;
  document.getElementById("daySelect").value = String(appState.currentDay);
  saveAppState();
  updateHeaderStats();
  renderDayBanner();
  renderActiveModule();
}

function renderActiveTabState() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-module") === appState.activeModule);
  });
}

/* ==========================================================================
   DAY BANNER & QUALITY GATE CHECK
   ========================================================================== */
function renderDayBanner() {
  const dayObj = ROADMAP_30_DAYS.find((d) => d.day === appState.currentDay) || ROADMAP_30_DAYS[0];
  const words = getDayWords(appState.currentDay);
  const g1 = words.slice(0, 3).map((w) => w.word).join(" · ");
  const g2 = words.slice(3, 6).map((w) => w.word).join(" · ");
  const g3 = words.slice(6, 9).map((w) => w.word).join(" · ");

  document.getElementById("dayBanner").innerHTML = `
    <div class="section-heading">
      <div>
        <h2>DAY ${String(dayObj.day).padStart(2, "0")} — <span class="i18n-zh zh-text">${escapeHtml(dayObj.topicZh)}</span> <span class="i18n-vi vi-text">(${escapeHtml(dayObj.topicVi)})</span></h2>
        <p class="vi-text" style="margin:4px 0 0;color:var(--text-muted)">
          Chưa có dữ liệu đối chiếu ngày học trước đó nếu bạn chưa cung cấp lịch sử phiên trước. Danh sách dưới đây lấy đúng 9 từ cố định của DAY ${String(dayObj.day).padStart(2, "0")}, chia 3 nhóm × 3 từ.
        </p>
      </div>
      <span class="badge badge-green">QUALITY GATE: 9/9 TỪ · 20 TRƯỜNG · 9 TẦNG</span>
    </div>
    <div class="fields-20-grid">
      <div class="field-box"><div class="field-title">Nhóm 1 (Từ 1–3)</div><div class="zh-text">${escapeHtml(g1)}</div></div>
      <div class="field-box"><div class="field-title">Nhóm 2 (Từ 4–6)</div><div class="zh-text">${escapeHtml(g2)}</div></div>
      <div class="field-box"><div class="field-title">Nhóm 3 (Từ 7–9)</div><div class="zh-text">${escapeHtml(g3)}</div></div>
    </div>
  `;
}

/* ==========================================================================
   MODULE ROUTER
   ========================================================================== */
function renderActiveModule() {
  const container = document.getElementById("moduleContainer");
  switch (appState.activeModule) {
    case "flashcard":
      renderFlashcardModule(container);
      break;
    case "games":
      renderGamesModule(container);
      break;
    case "reading":
      renderReadingModule(container);
      break;
    case "writing":
      renderWritingModule(container);
      break;
    case "speaking":
      renderSpeakingModule(container);
      break;
    case "exam":
      renderExamModule(container);
      break;
    case "dashboard":
      renderDashboardModule(container);
      break;
    case "vocab":
    default:
      renderVocabModule(container);
      break;
  }
}

/* ==========================================================================
   MODULE 1: VOCABULARY OVERVIEW + 20 FIELDS + 9 LAYERS + 3D ILLUSTRATION
   ========================================================================== */
function renderVocabModule(container) {
  const words = getDayWords(appState.currentDay);
  addXp(0, "first9");

  const tableRows = words.map((w, i) => {
    const grp = i < 3 ? "Nhóm 1" : i < 6 ? "Nhóm 2" : "Nhóm 3";
    return `
      <tr>
        <td><strong>${i + 1}</strong></td>
        <td><span class="badge badge-blue">${grp}</span></td>
        <td>
          <div class="i18n-block i18n-zh zh-text">${escapeHtml(w.word)}</div>
          <div class="i18n-block i18n-py py-text">${escapeHtml(w.pinyin)}</div>
        </td>
        <td>${escapeHtml(w.pos)}</td>
        <td>
          <div class="i18n-block i18n-vi vi-text">${escapeHtml(w.viMeaning)}</div>
          <div class="i18n-block i18n-en en-text">${escapeHtml(w.enMeaning)}</div>
        </td>
      </tr>
    `;
  }).join("");

  const groupsHtml = [0, 1, 2].map((gIdx) => {
    const slice = words.slice(gIdx * 3, gIdx * 3 + 3);
    const label = gIdx === 0 ? "NHÓM 1 (TỪ 1–3)" : gIdx === 1 ? "NHÓM 2 (TỪ 4–6)" : "NHÓM 3 (TỪ 7–9)";
    const cards = slice.map((w) => {
      const qKey = `vocab_q_${appState.currentDay}_${w.indexInDay}`;
      const savedCheck = appState.checkedQuestions[qKey];
      return `
        <article class="word-card" id="word-${w.indexInDay}">
          <div class="word-top-grid">
            <div>
              <span class="badge badge-amber">TỪ #${w.indexInDay}</span>
              <div class="i18n-block i18n-zh zh-large">${escapeHtml(w.word)}</div>
              <div class="i18n-block i18n-py py-text" style="font-size:1.1rem">${escapeHtml(w.pinyin)}</div>
              <p class="vi-text"><strong>3. Cách đọc gần âm tiếng Việt:</strong> ${escapeHtml(w.approxVi)}</p>
              <p class="vi-text"><strong>4. Từ loại:</strong> ${escapeHtml(w.pos)}</p>
              <div class="i18n-block i18n-vi vi-text"><strong>5. Nghĩa tiếng Việt:</strong> ${escapeHtml(w.viMeaning)}</div>
              <div class="i18n-block i18n-en en-text"><strong>6. Meaning in English:</strong> ${escapeHtml(w.enMeaning)}</div>
            </div>

            <div class="illustration-3d-box">
              <div class="field-title">20. MINH HỌA 3D RIÊNG CHO TỪ "${escapeHtml(w.word)}"</div>
              <div class="illustration-3d-visual">
                <span class="illustration-emoji">${w.art3d.emoji}</span>
                <strong>${escapeHtml(w.art3d.title)}</strong>
              </div>
              <p class="vi-text" style="font-size:0.88rem;margin:0">${escapeHtml(w.art3d.desc)}</p>
              <div style="margin-top:8px">
                <button type="button" class="btn-outline" onclick="speakChinese('${escapeJs(w.word)}')">🔊 Đọc từ (TTS)</button>
              </div>
            </div>
          </div>

          <div class="fields-20-grid">
            <div class="field-box"><div class="field-title">7. Giải thích bản chất từ</div><div class="vi-text">${escapeHtml(w.nature)}</div></div>
            <div class="field-box"><div class="field-title">8. Cách dùng</div><div class="vi-text">${escapeHtml(w.usage)}</div></div>
            <div class="field-box"><div class="field-title">9. Cấu trúc ngữ pháp</div><div class="vi-text">${escapeHtml(w.grammar)}</div></div>
            <div class="field-box">
              <div class="field-title">10. Collocations (5 cụm)</div>
              ${w.collocations.map((c) => `
                <div style="margin-bottom:4px">
                  <span class="i18n-zh zh-text" style="font-size:0.95rem">${escapeHtml(c.zh)}</span>
                  <span class="i18n-py py-text">(${escapeHtml(c.py)})</span> —
                  <span class="i18n-vi vi-text">${escapeHtml(c.vi)}</span>
                </div>
              `).join("")}
            </div>
            <div class="field-box">
              <div class="field-title">11. Ví dụ cấp độ cơ bản</div>
              ${w.basicEx.map((ex) => `
                <div style="margin-bottom:6px">
                  <div class="i18n-block i18n-zh zh-text" style="font-size:0.95rem">${escapeHtml(ex.zh)}</div>
                  <div class="i18n-block i18n-py py-text">${escapeHtml(ex.py)}</div>
                  <div class="i18n-block i18n-vi vi-text">${escapeHtml(ex.vi)}</div>
                </div>
              `).join("")}
            </div>
            <div class="field-box">
              <div class="field-title">12. Ví dụ cấp độ HSK5</div>
              ${w.hsk5Ex.map((ex) => `
                <div style="margin-bottom:6px">
                  <div class="i18n-block i18n-zh zh-text" style="font-size:0.95rem">${escapeHtml(ex.zh)}</div>
                  <div class="i18n-block i18n-py py-text">${escapeHtml(ex.py)}</div>
                  <div class="i18n-block i18n-vi vi-text">${escapeHtml(ex.vi)}</div>
                </div>
              `).join("")}
            </div>
            <div class="field-box">
              <div class="field-title">13. Giao tiếp thực tế</div>
              ${w.dialogue.map((d) => `
                <div style="margin-bottom:4px">
                  <span class="i18n-zh zh-text" style="font-size:0.95rem">${escapeHtml(d.zh)}</span>
                  <span class="i18n-py py-text">[${escapeHtml(d.py)}]</span>
                  <div class="i18n-block i18n-vi vi-text">${escapeHtml(d.vi)}</div>
                </div>
              `).join("")}
            </div>
            <div class="field-box">
              <div class="field-title">14. Từ đồng nghĩa &amp; 15. Từ trái nghĩa</div>
              <div class="vi-text"><strong>Đồng nghĩa:</strong> ${escapeHtml(w.synonyms.join("; "))}</div>
              <div class="vi-text" style="margin-top:4px"><strong>Trái nghĩa:</strong> ${escapeHtml(w.antonyms.join("; "))}</div>
            </div>
            <div class="field-box">
              <div class="field-title">16. Từ dễ nhầm lẫn &amp; 17. Lỗi người Việt</div>
              <div class="vi-text"><strong>Dễ nhầm:</strong> ${escapeHtml(w.confused.join("; "))}</div>
              <div class="vi-text" style="margin-top:4px"><strong>Lỗi người Việt:</strong> ${escapeHtml(w.vnMistakes)}</div>
            </div>
            <div class="field-box">
              <div class="field-title">18. Mẹo ghi nhớ</div>
              <div class="vi-text">${escapeHtml(w.mnemonic)}</div>
            </div>
          </div>

          <!-- 19. CÂU HỎI TƯ DUY VỚI LỜI GIẢI THÍCH 4 NGÔN NGỮ -->
          <div class="q-card" style="margin-top:12px">
            <div class="field-title">19. CÂU HỎI TƯ DUY (NHẤN CHECK ANSWER ĐỂ XEM GIẢI THÍCH 4 NGÔN NGỮ)</div>
            <p class="vi-text"><strong>Câu hỏi:</strong> ${escapeHtml(w.thinkingQ.q)}</p>
            <button type="button" class="btn-primary" onclick="checkThinkingQuestion('${escapeJs(qKey)}', '${escapeJs(w.word)}')">CHECK ANSWER</button>
            <div id="exp-${qKey}">
              ${savedCheck ? renderThinkingExplanation(w, savedCheck.isCorrect) : ""}
            </div>
          </div>

          <!-- 9 TẦNG GIẢI PHẪU CHUYÊN SÂU -->
          <div class="layers-9-wrap">
            <div class="field-title" style="font-size:0.88rem;color:var(--green-800)">9 TẦNG GIẢI PHẪU CHUYÊN SÂU CHO TỪ "${escapeHtml(w.word)}"</div>
            <div class="layer-item"><div class="layer-title">TẦNG 1 – LINGUISTIC DNA</div><div class="vi-text">${escapeHtml(w.nature)} Pinyin chuẩn: <strong>${escapeHtml(w.pinyin)}</strong>.</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 2 – SEMANTIC CORE</div><div class="vi-text">${escapeHtml(w.viMeaning)}</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 3 – GRAMMAR &amp; COLLOCATION</div><div class="vi-text">${escapeHtml(w.grammar)}</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 4 – SEMANTIC NETWORK</div><div class="vi-text">Đồng nghĩa: ${escapeHtml(w.synonyms.join(", "))} | Trái nghĩa: ${escapeHtml(w.antonyms.join(", "))} | Liên quan: ${escapeHtml(w.confused.join(", "))}.</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 5 – MEMORY SCIENCE</div><div class="vi-text">Active Recall &amp; Spaced Repetition (10 phút, 1 ngày, 3 ngày, 7 ngày, 14 ngày, 30 ngày): ${escapeHtml(w.mnemonic)}</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 6 – REAL-LIFE CONNECTION</div><div class="vi-text">Áp dụng tự nhiên trong học tập, công việc, gia đình, xã hội và giao tiếp thực tiễn: ${escapeHtml(w.usage)}</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 7 – 16 HOT TOPICS</div><div class="vi-text">Chủ đề trọng tâm: <strong>${escapeHtml(w.hotTopics.join(" · "))}</strong>.</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 8 – CRITICAL THINKING</div><div class="vi-text">Phân tích lỗi thường gặp: ${escapeHtml(w.vnMistakes)}</div></div>
            <div class="layer-item"><div class="layer-title">TẦNG 9 – MASTERY &amp; TRANSFER</div><div class="vi-text">Tự đặt 2 câu HSK5 và 1 đoạn ngắn dùng "${escapeHtml(w.word)}" trong ngữ cảnh mới mà không nhìn Pinyin.</div></div>
          </div>
        </article>
      `;
    }).join("");

    return `<div class="group-header">${label}</div>${cards}`;
  }).join("");

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>BẢNG TỔNG QUAN 9 TỪ — DAY ${String(appState.currentDay).padStart(2, "0")}</h2>
        <span class="badge badge-blue">3 NHÓM × 3 TỪ</span>
      </div>
      <div style="overflow-x:auto">
        <table class="overview-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nhóm</th>
              <th>Từ vựng &amp; Pinyin</th>
              <th>Từ loại</th>
              <th>Nghĩa (Tiếng Việt / English)</th>
            </tr>
          </thead>
          <tbody>${tableRows}</tbody>
        </table>
      </div>
    </div>
    ${groupsHtml}
  `;
}

function renderThinkingExplanation(w, isCorrect) {
  return renderGlobalExplanation({
    isCorrect,
    userAnswerText: "Đã kiểm tra câu hỏi tư duy",
    correctAnswerText: w.thinkingQ.ans,
    reasonZh: w.thinkingQ.expZh,
    reasonPy: w.thinkingQ.expPy,
    reasonVi: `${w.thinkingQ.expVi} Đáp án chuẩn: ${w.thinkingQ.ans}`,
    reasonEn: `${w.thinkingQ.expEn} Key answer: ${w.thinkingQ.ans}`,
    wrongOptionsZh: `若仅凭表面字面义猜测，容易忽略“${w.word}”的搭配限制与语境要求。`,
    wrongOptionsPy: `Ruò jǐn píng biǎo miàn zì miàn yì cāi cè, róng yì hū lüè “${w.pinyin}” de dā pèi xiàn zhì yǔ yǔ jìng yāo qiú.`,
    wrongOptionsVi: `Nếu chỉ đoán theo nghĩa mặt chữ hoặc dịch cứng từ tiếng Việt, dễ mắc lỗi: ${w.vnMistakes}`,
    wrongOptionsEn: `Guessing by literal translation alone risks missing collocation rules: ${w.enMeaning}`,
    keyTakeawayZh: `牢记“${w.word}”（${w.pinyin}）的核心用法与常见搭配。`,
    keyTakeawayPy: `Láo jì “${w.word}” (${w.pinyin}) de hé xīn yòng fǎ yǔ cháng jiàn dā pèi.`,
    keyTakeawayVi: `Ghi nhớ bản chất và cụm từ đi kèm của "${w.word}" (${w.pinyin}) để áp dụng chính xác trong HSK5.`,
    keyTakeawayEn: `Remember "${w.word}" (${w.pinyin}) core usage and collocations for HSK5 mastery.`
  });
}

window.checkThinkingQuestion = function (qKey, word) {
  const words = getDayWords(appState.currentDay);
  const w = words.find((item) => item.word === word) || words[0];
  appState.checkedQuestions[qKey] = { isCorrect: true, userAns: w.thinkingQ.ans };
  addXp(10, "vocabExp");
  const target = document.getElementById(`exp-${qKey}`);
  if (target) {
    target.innerHTML = renderThinkingExplanation(w, true);
  }
};

/* ==========================================================================
   MODULE 2: FLASHCARD & SPACED REPETITION
   ========================================================================== */
function renderFlashcardModule(container) {
  const allWords = getDayWords(appState.currentDay);
  const pool = appState.flashcardFilterHardOnly
    ? allWords.filter((w) => appState.hardWords.includes(w.word))
    : allWords;

  const list = pool.length > 0 ? pool : allWords;
  const idx = appState.flashcardIndex % list.length;
  const card = list[idx];
  const isHard = appState.hardWords.includes(card.word);
  const srStatus = appState.srRatings[card.word] || "Chưa đánh giá";
  const fcKey = `fc_${appState.currentDay}_${card.word}`;
  const checked = appState.checkedQuestions[fcKey];

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>FLASHCARD &amp; SPACED REPETITION (9 TỪ NGÀY ${String(appState.currentDay).padStart(2, "0")})</h2>
        <span class="badge badge-green">Thẻ ${idx + 1}/${list.length} · SR: ${escapeHtml(srStatus)}</span>
      </div>

      <p class="vi-text">
        <strong>Chu kỳ Spaced Repetition gợi ý:</strong> 10 phút → 1 ngày → 3 ngày → 7 ngày → 14 ngày → 30 ngày.
        ${storageAvailable ? "Tiến độ được lưu trong trình duyệt." : "Lưu ý: Trình duyệt không hỗ trợ lưu trữ vĩnh viễn; tiến độ chỉ giữ trong phiên hiện tại."}
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        <button type="button" class="btn-outline" id="fcPrev">◀ Thẻ trước</button>
        <button type="button" class="btn-primary" id="fcFlip">🔄 Lật thẻ (Mặt trước / Mặt sau)</button>
        <button type="button" class="btn-outline" id="fcNext">Thẻ sau ▶</button>
        <button type="button" class="btn-amber" id="fcShuffle">🔀 Xáo trộn</button>
        <button type="button" class="btn-green" id="fcToggleHard">${isHard ? "★ Đã đánh dấu từ khó" : "☆ Đánh dấu từ khó"}</button>
        <button type="button" class="btn-outline" id="fcFilterHard">${appState.flashcardFilterHardOnly ? "Hiển thị đủ 9 từ" : "Lọc từ khó / chưa nhớ"}</button>
      </div>

      <div class="flashcard-stage">
        <div class="flashcard-box" id="fcCardSurface">
          <div class="badge badge-blue">${appState.flashcardFlipped ? "MẶT SAU (CHI TIẾT)" : "MẶT TRƯỚC (GỢI NHỚ)"}</div>
          <div style="margin-top:14px">
            <div class="i18n-block i18n-zh zh-large">${escapeHtml(card.word)}</div>
            <div class="i18n-block i18n-py py-text" style="font-size:1.1rem">${escapeHtml(card.pinyin)}</div>
          </div>

          ${appState.flashcardFlipped ? `
            <hr style="border:none;border-top:1px solid var(--border-color);margin:14px 0" />
            <p class="vi-text"><strong>Từ loại:</strong> ${escapeHtml(card.pos)}</p>
            <div class="i18n-block i18n-vi vi-text"><strong>Nghĩa tiếng Việt:</strong> ${escapeHtml(card.viMeaning)}</div>
            <div class="i18n-block i18n-en en-text"><strong>English:</strong> ${escapeHtml(card.enMeaning)}</div>
            <p class="vi-text"><strong>Ví dụ ngắn:</strong> <span class="i18n-zh zh-text">${escapeHtml(card.basicEx[0].zh)}</span> · <span class="i18n-py py-text">${escapeHtml(card.basicEx[0].py)}</span> · <span class="i18n-vi vi-text">${escapeHtml(card.basicEx[0].vi)}</span></p>
            <p class="vi-text"><strong>Collocation tiêu biểu:</strong> ${escapeHtml(card.collocations[0].zh)} (${escapeHtml(card.collocations[0].py)}) — ${escapeHtml(card.collocations[0].vi)}</p>
            <p class="vi-text"><strong>Mẹo ghi nhớ:</strong> ${escapeHtml(card.mnemonic)}</p>
          ` : `
            <p class="vi-text" style="color:var(--text-muted);margin-top:14px">Nhấn "Lật thẻ" để xem nghĩa, ví dụ, collocation và mẹo ghi nhớ.</p>
          `}
        </div>

        <div class="sr-controls">
          <button type="button" class="sr-btn sr-again" data-sr="AGAIN">AGAIN (Chưa nhớ)</button>
          <button type="button" class="sr-btn sr-hard" data-sr="HARD">HARD (Khó nhớ)</button>
          <button type="button" class="sr-btn sr-good" data-sr="GOOD">GOOD (Đã nhớ)</button>
          <button type="button" class="sr-btn sr-easy" data-sr="EASY">EASY (Nhớ dễ dàng)</button>
        </div>

        <div id="fcExplanationArea">
          ${checked ? renderFlashcardExplanation(card, checked.rating) : ""}
        </div>
      </div>
    </div>
  `;

  document.getElementById("fcPrev").addEventListener("click", () => {
    appState.flashcardIndex = (idx - 1 + list.length) % list.length;
    appState.flashcardFlipped = false;
    saveAppState();
    renderFlashcardModule(container);
  });

  document.getElementById("fcNext").addEventListener("click", () => {
    appState.flashcardIndex = (idx + 1) % list.length;
    appState.flashcardFlipped = false;
    saveAppState();
    renderFlashcardModule(container);
  });

  document.getElementById("fcFlip").addEventListener("click", () => {
    appState.flashcardFlipped = !appState.flashcardFlipped;
    saveAppState();
    renderFlashcardModule(container);
  });

  document.getElementById("fcShuffle").addEventListener("click", () => {
    appState.flashcardIndex = Math.floor(Math.random() * list.length);
    appState.flashcardFlipped = false;
    saveAppState();
    renderFlashcardModule(container);
  });

  document.getElementById("fcToggleHard").addEventListener("click", () => {
    if (isHard) {
      appState.hardWords = appState.hardWords.filter((w) => w !== card.word);
    } else {
      appState.hardWords.push(card.word);
    }
    saveAppState();
    renderFlashcardModule(container);
  });

  document.getElementById("fcFilterHard").addEventListener("click", () => {
    appState.flashcardFilterHardOnly = !appState.flashcardFilterHardOnly;
    appState.flashcardIndex = 0;
    saveAppState();
    renderFlashcardModule(container);
  });

  document.querySelectorAll("[data-sr]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const rating = btn.getAttribute("data-sr");
      appState.srRatings[card.word] = rating;
      if (rating === "AGAIN" || rating === "HARD") {
        if (!appState.hardWords.includes(card.word)) appState.hardWords.push(card.word);
      }
      appState.checkedQuestions[fcKey] = { isCorrect: rating === "GOOD" || rating === "EASY", rating };
      addXp(10, "memoryMaster");
      renderFlashcardModule(container);
    });
  });
}

function renderFlashcardExplanation(card, rating) {
  const intervalMap = {
    AGAIN: "Ôn lại sau 10 phút (chưa nhớ).",
    HARD: "Ôn lại sau 1 ngày (khó nhớ).",
    GOOD: "Ôn lại sau 3 ngày (đã nhớ).",
    EASY: "Ôn lại sau 7 ngày (nhớ dễ dàng)."
  };
  return renderGlobalExplanation({
    isCorrect: rating === "GOOD" || rating === "EASY",
    userAnswerText: `Mức đánh giá: ${rating}`,
    correctAnswerText: `${card.word} (${card.pinyin}) — ${card.viMeaning}`,
    reasonZh: `词条“${card.word}”（${card.pinyin}）的核心释义为：${card.viMeaning}。建议搭配短语“${card.collocations[0].zh}”巩固记忆。`,
    reasonPy: `Cí tiáo “${card.word}” (${card.pinyin}) de hé xīn shì yì wèi: ${card.pinyin}。Jiàn yì dā pèi duǎn yǔ “${card.collocations[0].zh}” gǒng gù jì yì。`,
    reasonVi: `${intervalMap[rating] || ""} Từ "${card.word}" (${card.pinyin}) có nghĩa: ${card.viMeaning}. Cụm kết hợp tiêu biểu: ${card.collocations[0].zh} (${card.collocations[0].vi}).`,
    reasonEn: `Review schedule: ${rating}. "${card.word}" (${card.pinyin}) means: ${card.enMeaning}. Collocation: ${card.collocations[0].zh} (${card.collocations[0].vi}).`,
    wrongOptionsZh: `若混淆词义或声调，易在听力与完形填空中误判。`,
    wrongOptionsPy: `Ruò hùn xiáo cí yì huò shēng diào, yì zài tīng lì yǔ wán xíng tián kōng zhōng wù pàn.`,
    wrongOptionsVi: `Tránh nhầm lẫn sắc thái nghĩa hoặc sai thanh điệu khi đọc nhẩm; lưu ý: ${card.vnMistakes}`,
    wrongOptionsEn: `Avoid confusing nuances or tones; note Vietnamese learner trap: ${card.vnMistakes}`,
    keyTakeawayZh: `记忆窍门：${card.mnemonic}`,
    keyTakeawayPy: `Jì yì qiào mén: ${card.mnemonic}`,
    keyTakeawayVi: `Mẹo ghi nhớ: ${card.mnemonic}`,
    keyTakeawayEn: `Mnemonic: ${card.mnemonic}`
  });
}

/* ==========================================================================
   MODULE 3: 16 INTERACTIVE GAMES (GAME 16 HAS 15 QUESTIONS)
   ========================================================================== */
function renderGamesModule(container) {
  const words = getDayWords(appState.currentDay);
  const gIdx = appState.activeGame || 0;
  const isBoss = gIdx === 15;
  const questionCount = isBoss ? 15 : 5;

  const questions = Array.from({ length: questionCount }, (_, qIdx) => {
    const target = words[qIdx % words.length];
    const distractor1 = words[(qIdx + 1) % words.length];
    const distractor2 = words[(qIdx + 2) % words.length];
    const distractor3 = words[(qIdx + 3) % words.length];

    let promptText = "";
    let correctOption = "";
    let options = [];

    if (gIdx === 2) {
      // Listening Challenge -> Pinyin & Tone recognition fallback with clear notice
      promptText = `[Chế độ nhận diện Pinyin & Thanh điệu — không phát âm thanh tự động] Phiên âm chuẩn của từ "${target.word}" là gì?`;
      correctOption = `${target.pinyin} (${target.word})`;
      options = [correctOption, `${distractor1.pinyin} (${distractor1.word})`, `${distractor2.pinyin} (${distractor2.word})`, `${distractor3.pinyin} (${distractor3.word})`];
    } else if (gIdx === 3) {
      promptText = `Chọn Pinyin chính xác cho từ "${target.word}" trong ngữ cảnh HSK5:`;
      correctOption = target.pinyin;
      options = [target.pinyin, distractor1.pinyin, distractor2.pinyin, distractor3.pinyin];
    } else if (gIdx === 5) {
      promptText = `Sắp xếp / chọn câu đúng ngữ pháp sử dụng từ "${target.word}":`;
      correctOption = target.basicEx[0].zh;
      options = [target.basicEx[0].zh, `${distractor1.word} 很 错 的 句子`, `不 会 ${distractor2.word} 了 吗`, `太 ${distractor3.word} 非常 了`];
    } else if (gIdx === 7) {
      promptText = `Tìm phương án sửa lỗi / dùng đúng từ "${target.word}" nhất:`;
      correctOption = `${target.word} — ${target.collocations[0].zh} (${target.collocations[0].vi})`;
      options = [
        correctOption,
        `Sai kết hợp: ${target.word} + ${distractor1.collocations[1].zh}`,
        `Sai ngữ pháp: 很 ${target.word} 非常`,
        `Dịch sai trực tiếp từ tiếng Việt`
      ];
    } else {
      promptText = `${GAME_TITLES_16[gIdx]} · Câu ${qIdx + 1}/${questionCount}: Chọn nghĩa tiếng Việt đúng của từ "${target.word}" (${target.pinyin}):`;
      correctOption = `${target.word}: ${target.viMeaning}`;
      options = [
        correctOption,
        `${distractor1.word}: ${distractor1.viMeaning}`,
        `${distractor2.word}: ${distractor2.viMeaning}`,
        `${distractor3.word}: ${distractor3.viMeaning}`
      ];
    }

    // Deterministic rotation of options per question so answers aren't always first
    const shift = qIdx % options.length;
    const rotated = options.map((_, idx) => options[(idx + shift) % options.length]);

    return {
      qId: `game_${appState.currentDay}_${gIdx}_${qIdx}`,
      qNumber: qIdx + 1,
      target,
      promptText,
      correctOption,
      options: rotated
    };
  });

  const pickButtons = GAME_TITLES_16.map((title, idx) => (
    `<button type="button" class="game-pick-btn ${idx === gIdx ? "active" : ""}" data-game-pick="${idx}">${escapeHtml(title)}</button>`
  )).join("");

  const currentScore = appState.gameScores[`${appState.currentDay}_${gIdx}`] ?? 0;

  const questionsHtml = questions.map((q) => {
    const saved = appState.checkedQuestions[q.qId];
    return `
      <div class="q-card" id="box-${q.qId}">
        <p class="vi-text"><strong>Câu ${q.qNumber}:</strong> ${escapeHtml(q.promptText)}</p>
        ${gIdx === 2 ? `<p class="vi-text" style="color:var(--amber-800);font-size:0.84rem">Lưu ý: Nền tảng hiện chuyển sang chế độ nhận diện Pinyin &amp; thanh điệu thay vì âm thanh tự động.</p>` : ""}
        <div class="option-list">
          ${q.options.map((opt, oIdx) => {
            const picked = saved && saved.selected === opt;
            return `<button type="button" class="option-btn ${picked ? "selected" : ""}" data-q="${q.qId}" data-opt="${escapeHtml(opt)}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn-primary" onclick="checkGameQuestion('${escapeJs(q.qId)}', ${gIdx}, ${questionCount})">CHECK ANSWER</button>
          <button type="button" class="btn-outline" onclick="retryGameQuestion('${escapeJs(q.qId)}')">Làm lại câu này</button>
        </div>
        <div id="exp-${q.qId}">
          ${saved ? buildGameQuestionExplanation(q, saved.isCorrect, saved.selected) : ""}
        </div>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>16 DẠNG GAME TƯƠNG TÁC — DAY ${String(appState.currentDay).padStart(2, "0")}</h2>
        <span class="badge badge-amber">Điểm game: ${currentScore} / ${questionCount * 10}</span>
      </div>
      <div class="game-grid-16">${pickButtons}</div>
      <div class="card" style="background:var(--blue-50);margin-bottom:14px">
        <h3 style="margin:0 0 6px;color:var(--blue-900)">${escapeHtml(GAME_TITLES_16[gIdx])}</h3>
        <p class="vi-text" style="margin:0">
          <strong>Hướng dẫn chơi:</strong> Chọn đáp án phù hợp cho từng lượt (${questionCount} câu hỏi) rồi nhấn <strong>CHECK ANSWER</strong> để kiểm tra và xem lời giải thích đầy đủ 4 ngôn ngữ. Mỗi câu đúng cộng 10 điểm &amp; XP.
        </p>
      </div>
      ${questionsHtml}
      <div style="margin-top:12px">
        <button type="button" class="btn-amber" id="btnReplayWholeGame">🔄 Chơi lại toàn bộ ${escapeHtml(GAME_TITLES_16[gIdx])}</button>
      </div>
    </div>
  `;

  document.querySelectorAll("[data-game-pick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.activeGame = Number(btn.getAttribute("data-game-pick"));
      saveAppState();
      renderGamesModule(container);
    });
  });

  document.querySelectorAll(".option-btn[data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qId = btn.getAttribute("data-q");
      const optVal = btn.getAttribute("data-opt");
      appState.checkedQuestions[qId] = {
        ...(appState.checkedQuestions[qId] || {}),
        selected: optVal
      };
      saveAppState();
      document.querySelectorAll(`.option-btn[data-q="${qId}"]`).forEach((b) => {
        b.classList.toggle("selected", b.getAttribute("data-opt") === optVal);
      });
    });
  });

  document.getElementById("btnReplayWholeGame").addEventListener("click", () => {
    questions.forEach((q) => {
      delete appState.checkedQuestions[q.qId];
    });
    appState.gameScores[`${appState.currentDay}_${gIdx}`] = 0;
    saveAppState();
    renderGamesModule(container);
  });
}

function buildGameQuestionExplanation(q, isCorrect, selectedOpt) {
  const t = q.target;
  return renderGlobalExplanation({
    isCorrect,
    userAnswerText: selectedOpt || "(Chưa chọn phương án)",
    correctAnswerText: q.correctOption,
    reasonZh: `正确答案与“${t.word}”（${t.pinyin}）的词义及用法一致：${t.viMeaning}`,
    reasonPy: `Zhèng què dá àn yǔ “${t.word}” (${t.pinyin}) de cí yì jí yòng fǎ yí zhì: ${t.pinyin}。`,
    reasonVi: `Đáp án đúng gắn với từ "${t.word}" (${t.pinyin}) — ${t.viMeaning}. Cách dùng chuẩn: ${t.usage}`,
    reasonEn: `The right answer matches "${t.word}" (${t.pinyin}): ${t.enMeaning}. Usage: ${t.usage}`,
    wrongOptionsZh: `其他选项属于干扰项或不同词条（如 ${t.synonyms.join("、")}），在当前语境下不契合。`,
    wrongOptionsPy: `Qí tā xuǎn xiàng shǔ yú gān rǎo xiàng huò bù tóng cí tiáo, zài dāng qián yǔ jìng xià bù qì hé。`,
    wrongOptionsVi: `Các phương án nhiễu thuộc từ khác hoặc sai kết hợp ngữ pháp; lưu ý lỗi thường gặp: ${t.vnMistakes}`,
    wrongOptionsEn: `Distractors belong to other words or grammar traps; watch out for: ${t.vnMistakes}`,
    keyTakeawayZh: `记住“${t.word}”（${t.pinyin}）+ ${t.collocations[0].zh}。`,
    keyTakeawayPy: `Jì zhù “${t.word}” (${t.pinyin}) + ${t.collocations[0].zh}。`,
    keyTakeawayVi: `Ghi nhớ "${t.word}" (${t.pinyin}) cùng cụm "${t.collocations[0].zh}" (${t.collocations[0].vi}).`,
    keyTakeawayEn: `Keep in mind "${t.word}" (${t.pinyin}) with collocation "${t.collocations[0].zh}".`
  });
}

window.checkGameQuestion = function (qId, gIdx, totalQ) {
  const words = getDayWords(appState.currentDay);
  const parts = qId.split("_");
  const qIdx = Number(parts[parts.length - 1]) || 0;
  const target = words[qIdx % words.length];
  const saved = appState.checkedQuestions[qId] || {};
  const selectedOpt = saved.selected || "";

  // Reconstruct expected answer matching renderGamesModule
  const distractor1 = words[(qIdx + 1) % words.length];
  const distractor2 = words[(qIdx + 2) % words.length];
  const distractor3 = words[(qIdx + 3) % words.length];
  let correctOption = `${target.word}: ${target.viMeaning}`;
  if (gIdx === 2) correctOption = `${target.pinyin} (${target.word})`;
  else if (gIdx === 3) correctOption = target.pinyin;
  else if (gIdx === 5) correctOption = target.basicEx[0].zh;
  else if (gIdx === 7) correctOption = `${target.word} — ${target.collocations[0].zh} (${target.collocations[0].vi})`;

  const isCorrect = selectedOpt === correctOption;
  appState.checkedQuestions[qId] = { selected: selectedOpt, isCorrect };

  // Recalculate game score for this game
  let score = 0;
  for (let i = 0; i < totalQ; i++) {
    const id = `game_${appState.currentDay}_${gIdx}_${i}`;
    if (appState.checkedQuestions[id]?.isCorrect) score += 10;
  }
  appState.gameScores[`${appState.currentDay}_${gIdx}`] = score;
  addXp(isCorrect ? 10 : 2, "vocabExp");

  const qObj = {
    qId,
    qNumber: qIdx + 1,
    target,
    promptText: "",
    correctOption,
    options: [correctOption, distractor1.word, distractor2.word, distractor3.word]
  };
  const expEl = document.getElementById(`exp-${qId}`);
  if (expEl) {
    expEl.innerHTML = buildGameQuestionExplanation(qObj, isCorrect, selectedOpt);
  }
  renderGamesModule(document.getElementById("moduleContainer"));
};

window.retryGameQuestion = function (qId) {
  delete appState.checkedQuestions[qId];
  saveAppState();
  renderGamesModule(document.getElementById("moduleContainer"));
};

/* ==========================================================================
   MODULE 4: READING STUDIO (3 PASSAGES × 5 QUESTIONS EACH)
   ========================================================================== */
function renderReadingModule(container) {
  const words = getDayWords(appState.currentDay);
  const w1 = words[0], w2 = words[1], w3 = words[2];
  const w4 = words[3], w5 = words[4], w6 = words[5];
  const w7 = words[6], w8 = words[7], w9 = words[8];

  const passages = [
    {
      idx: 1,
      level: "Bài 1: Đọc hiểu cơ bản — Củng cố từ mới",
      titleZh: `围绕“${w1.word}”与“${w2.word}”的日常学习`,
      titlePy: `Wéi rào “${w1.pinyin}” yǔ “${w2.pinyin}” de rì cháng xué xí`,
      titleVi: `Học tập hằng ngày xoay quanh "${w1.word}" và "${w2.word}"`,
      textZh: `在学习外语的过程中，先打好“${w3.word}”非常重要。每天坚持积累“${w2.word}”，并努力“${w1.word}”实用方法，学习效率就会稳步提升。`,
      textPy: `Zài xué xí wài yǔ de guò chéng zhōng, xiān dǎ hǎo “${w3.pinyin}” fēi cháng zhòng yào. Měi tiān jiān chí jī lěi “${w2.pinyin}”, bìng nǔ lì “${w1.pinyin}” shí yòng fāng fǎ, xué xí xiào lǜ jiù huì wěn bù tí shēng.`,
      textVi: `Trong quá trình học ngoại ngữ, xây dựng vững "${w3.word}" trước tiên rất quan trọng. Mỗi ngày kiên trì tích lũy "${w2.word}" và nỗ lực "${w1.word}" phương pháp thực tế thì hiệu quả học tập sẽ tăng đều.`,
      keyWords: `${w1.word} (${w1.pinyin}), ${w2.word} (${w2.pinyin}), ${w3.word} (${w3.pinyin})`,
      grammarNote: `Cấu trúc “先……，并……，就……” nêu trình tự hợp lý và kết quả tích cực.`,
      questions: [
        { q: `Theo đoạn 1, bước đầu quan trọng trong học ngoại ngữ là gì?`, opts: [`Đặt nền tảng (${w3.word})`, `Bỏ qua luyện tập`, `Chỉ học thuộc lòng`, `Không cần kế hoạch`], ans: `Đặt nền tảng (${w3.word})`, evidence: `Câu 1: "先打好‘${w3.word}’非常重要"` },
        { q: `Hành động nào giúp hiệu quả học tập tăng đều?`, opts: [`Tích lũy ${w2.word} và nắm ${w1.word} phương pháp`, `Ngừng ôn tập`, `Học ngẫu nhiên`, `Bỏ qua ngữ cảnh`], ans: `Tích lũy ${w2.word} và nắm ${w1.word} phương pháp`, evidence: `Câu 2: "坚持积累‘${w2.word}’，并努力‘${w1.word}’实用方法"` },
        { q: `Từ "${w1.word}" trong bài nhấn mạnh điều gì?`, opts: [`Nắm vững và vận dụng`, `Quên đi`, `Từ chối`, `Trì hoãn`], ans: `Nắm vững và vận dụng`, evidence: `Ngữ cảnh học phương pháp thực tế` },
        { q: `Từ "${w2.word}" thuộc loại từ nào?`, opts: [`Danh từ`, `Liên từ`, `Thán từ`, `Số từ`], ans: `Danh từ`, evidence: `Làm tân ngữ cho động từ 积累` },
        { q: `Thái độ của đoạn văn đối với việc học là gì?`, opts: [`Tích cực và có phương pháp`, `Bi quan`, `Thờ ơ`, `Cực đoan`], ans: `Tích cực và có phương pháp`, evidence: `Nhấn mạnh nền tảng và phương pháp thực tế` }
      ]
    },
    {
      idx: 2,
      level: "Bài 2: Đọc hiểu trung cấp — Cấu trúc HSK5",
      titleZh: `合理规划与“${w4.word}”的长期价值`,
      titlePy: `Hé lǐ guī huà yǔ “${w4.pinyin}” de cháng qī jià zhí`,
      titleVi: `Lập kế hoạch hợp lý và giá trị lâu dài của "${w4.word}"`,
      textZh: `很多学习者只关注眼前的“${w4.word}”，却忽略了阶段性的“${w5.word}”与提前“${w6.word}”。其实，把节奏理顺后，学习会更加从容。`,
      textPy: `Hěn duō xué xí zhě zhǐ guān zhù yǎn qián de “${w4.pinyin}”, què hū lüè le jiē duàn xìng de “${w5.pinyin}” yǔ tí qián “${w6.pinyin}”. Qí shí, bǎ jié zòu lǐ shùn hòu, xué xí huì gèng jiā cóng róng.`,
      textVi: `Nhiều người học chỉ chú ý "${w4.word}" trước mắt mà bỏ qua việc "${w5.word}" theo giai đoạn và "${w6.word}" từ sớm. Thực ra, sau khi sắp xếp nhịp điệu hợp lý, việc học sẽ ung dung hơn.`,
      keyWords: `${w4.word} (${w4.pinyin}), ${w5.word} (${w5.pinyin}), ${w6.word} (${w6.pinyin})`,
      grammarNote: `Cấu trúc “只关注……，却忽略了……” tạo sự tương phản rõ rệt giữa hai vế.`,
      questions: [
        { q: `Nhiều người học thường bỏ qua điều gì?`, opts: [`${w5.word} và ${w6.word}`, `Đọc tiêu đề`, `Nghỉ ngơi`, `Đổi tên`], ans: `${w5.word} và ${w6.word}`, evidence: `Câu 1: "忽略了阶段性的‘${w5.word}’与提前‘${w6.word}’"` },
        { q: `Việc sắp xếp nhịp điệu hợp lý mang lại kết quả gì?`, opts: [`Học tập ung dung hơn`, `Tăng áp lực vô ích`, `Mất phương hướng`, `Giảm hứng thú`], ans: `Học tập ung dung hơn`, evidence: `Câu 2: "把节奏理顺后，学习会更加从容"` },
        { q: `Từ "${w6.word}" chỉ hoạt động nào?`, opts: [`Chuẩn bị/xem trước bài`, `Tổng kết cuối năm`, `Nghỉ hẳn`, `Thi cử`], ans: `Chuẩn bị/xem trước bài`, evidence: `Đi cùng trạng từ 提前` },
        { q: `Từ "${w5.word}" chỉ hoạt động nào?`, opts: [`Ôn tập lại kiến thức`, `Xóa tài liệu`, `Đổi ngành`, `Tạm dừng`], ans: `Ôn tập lại kiến thức`, evidence: `Tính chất giai đoạn của 复习` },
        { q: `Thông điệp chính của Bài 2 là gì?`, opts: [`Cân bằng mục tiêu ngắn hạn và thói quen ôn/chuẩn bị`, `Chỉ chú trọng điểm số`, `Không cần ôn bài`, `Học dồn một ngày`], ans: `Cân bằng mục tiêu ngắn hạn và thói quen ôn/chuẩn bị`, evidence: `Toàn đoạn văn` }
      ]
    },
    {
      idx: 3,
      level: "Bài 3: Đọc hiểu nâng cao — Suy luận & Tư duy",
      titleZh: `从“${w7.word}”到“${w9.word}”：持续深耕的意义`,
      titlePy: `Cóng “${w7.pinyin}” dào “${w9.pinyin}”: chí xù shēn gēng de yì yì`,
      titleVi: `Từ "${w7.word}" đến "${w9.word}": Ý nghĩa của sự trau dồi bền bỉ`,
      textZh: `“${w7.word}”不仅是阶段节点的标志，更是新起点。无论是系统“${w8.word}”，还是向“${w9.word}”请教经验，持续投入才能转化为真正的实力。`,
      textPy: `“${w7.pinyin}” bù jǐn shì jiē duàn jié diǎn de biāo zhì, gèng shì xīn qǐ diǎn. Wú lùn shì xì tǒng “${w8.pinyin}”, hái shì xiàng “${w9.pinyin}” qǐng jiào jīng yàn, chí xù tóu rù cái néng zhuǎn huà wéi zhēn zhèng de shí lì.`,
      textVi: `"${w7.word}" không chỉ là dấu mốc của một giai đoạn mà còn là điểm khởi đầu mới. Dù là "${w8.word}" có hệ thống hay thỉnh giáo kinh nghiệm từ "${w9.word}", chỉ khi đầu tư bền bỉ mới chuyển hóa thành thực lực thực sự.`,
      keyWords: `${w7.word} (${w7.pinyin}), ${w8.word} (${w8.pinyin}), ${w9.word} (${w9.pinyin})`,
      grammarNote: `Cấu trúc “不仅……，更是……” nâng tầm ý nghĩa; “无论……，还是……，才……” nhấn mạnh điều kiện đủ.`,
      questions: [
        { q: `Tác giả nhìn nhận "${w7.word}" như thế nào?`, opts: [`Vừa là dấu mốc vừa là điểm khởi đầu mới`, `Chỉ là sự kết thúc`, `Không có ý nghĩa`, `Chỉ mang tính hình thức`], ans: `Vừa là dấu mốc vừa là điểm khởi đầu mới`, evidence: `Câu 1: "不仅是阶段节点的标志，更是新起点"` },
        { q: `Yếu tố then chốt để biến nỗ lực thành thực lực là gì?`, opts: [`Đầu tư liên tục, bền bỉ`, `Học ngắt quãng`, `Tránh trao đổi`, `Phụ thuộc may mắn`], ans: `Đầu tư liên tục, bền bỉ`, evidence: `Câu 2: "持续投入才能转化为真正的实力"` },
        { q: `Người có vai trò học thuật cao được nhắc tới trong bài là ai?`, opts: [`${w9.word}`, `Khách vãng lai`, `Người mới vào nghề`, `Khán giả`], ans: `${w9.word}`, evidence: `Cụm "向${w9.word}请教经验"` },
        { q: `Suy luận nào hợp lý nhất từ đoạn 3?`, opts: [`Học tập suốt đời giúp thích ứng linh hoạt`, `Hoàn thành một giai đoạn là đủ`, `Không cần học hỏi thêm`, `Chỉ cần lý thuyết suông`], ans: `Học tập suốt đời giúp thích ứng linh hoạt`, evidence: `Lập luận "新起点" và "持续投入"` },
        { q: `Từ "${w8.word}" chỉ nội dung gì?`, opts: [`Môn học / chuỗi bài học`, `Thời tiết`, `Giá cả`, `Phương tiện`], ans: `Môn học / chuỗi bài học`, evidence: `Cụm "系统${w8.word}"` }
      ]
    }
  ];

  container.innerHTML = passages.map((p) => {
    const qHtml = p.questions.map((item, qI) => {
      const qKey = `read_${appState.currentDay}_${p.idx}_${qI}`;
      const saved = appState.checkedQuestions[qKey];
      return `
        <div class="q-card">
          <p class="vi-text"><strong>Câu ${qI + 1}:</strong> ${escapeHtml(item.q)}</p>
          <div class="option-list">
            ${item.opts.map((opt, oI) => {
              const picked = saved && saved.selected === opt;
              return `<button type="button" class="option-btn ${picked ? "selected" : ""}" data-read-q="${qKey}" data-opt="${escapeHtml(opt)}">${String.fromCharCode(65 + oI)}. ${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
          <button type="button" class="btn-primary" onclick="checkReadingQuestion('${escapeJs(qKey)}', ${p.idx}, ${qI})">CHECK ANSWER</button>
          <div id="exp-${qKey}">
            ${saved ? buildReadingExplanation(p, item, saved.isCorrect, saved.selected) : ""}
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card">
        <div class="section-heading">
          <h2>${escapeHtml(p.level)}</h2>
          <span class="badge badge-blue">READING #${p.idx} · 5 CÂU HỎI</span>
        </div>
        <div class="i18n-block i18n-zh zh-text" style="font-size:1.25rem">${escapeHtml(p.titleZh)}</div>
        <div class="i18n-block i18n-py py-text">${escapeHtml(p.titlePy)}</div>
        <div class="i18n-block i18n-vi vi-text"><strong>Tiêu đề tiếng Việt:</strong> ${escapeHtml(p.titleVi)}</div>

        <div class="card" style="background:var(--blue-50);margin:12px 0">
          <div class="i18n-block i18n-zh zh-text" style="font-size:1.1rem">${escapeHtml(p.textZh)}</div>
          <div class="i18n-block i18n-py py-text">${escapeHtml(p.textPy)}</div>
          <div class="i18n-block i18n-vi vi-text">${escapeHtml(p.textVi)}</div>
        </div>

        <p class="vi-text"><strong>Từ vựng quan trọng:</strong> ${escapeHtml(p.keyWords)}</p>
        <p class="vi-text"><strong>Phân tích ngữ pháp:</strong> ${escapeHtml(p.grammarNote)}</p>
        ${qHtml}
      </div>
    `;
  }).join("");

  document.querySelectorAll(".option-btn[data-read-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qKey = btn.getAttribute("data-read-q");
      const opt = btn.getAttribute("data-opt");
      appState.checkedQuestions[qKey] = { ...(appState.checkedQuestions[qKey] || {}), selected: opt };
      saveAppState();
      document.querySelectorAll(`.option-btn[data-read-q="${qKey}"]`).forEach((b) => {
        b.classList.toggle("selected", b.getAttribute("data-opt") === opt);
      });
    });
  });
}

function buildReadingExplanation(passage, item, isCorrect, selectedOpt) {
  return renderGlobalExplanation({
    isCorrect,
    userAnswerText: selectedOpt || "(Chưa chọn phương án)",
    correctAnswerText: item.ans,
    reasonZh: `文中依据：${item.evidence}。因此“${item.ans}”符合文意。`,
    reasonPy: `Wén zhōng yī jù: ${item.evidence}。Yīn cǐ fú hé wén yì。`,
    reasonVi: `Căn cứ trong bài (${item.evidence}): đáp án đúng là "${item.ans}".`,
    reasonEn: `Text evidence (${item.evidence}) supports "${item.ans}".`,
    wrongOptionsZh: `其他选项与短文陈述或推理逻辑不符。`,
    wrongOptionsPy: `Qí tā xuǎn xiàng yǔ duǎn wén chén shù huò tuī lǐ luó jí bù fú。`,
    wrongOptionsVi: `Các phương án khác không bám sát căn cứ trong bài đọc hoặc suy luận sai lệch.`,
    wrongOptionsEn: `Other choices contradict or go beyond the passage evidence.`,
    keyTakeawayZh: `重点词汇与语法：${passage.keyWords}；${passage.grammarNote}`,
    keyTakeawayPy: `Zhòng diǎn cí huì yǔ yǔ fǎ: ${passage.keyWords}。`,
    keyTakeawayVi: `Ghi nhớ từ khóa (${passage.keyWords}) và cấu trúc ngữ pháp: ${passage.grammarNote}`,
    keyTakeawayEn: `Key vocabulary (${passage.keyWords}) and grammar: ${passage.grammarNote}`
  });
}

window.checkReadingQuestion = function (qKey, pIdx, qI) {
  const words = getDayWords(appState.currentDay);
  const w1 = words[0], w2 = words[1], w3 = words[2], w4 = words[3], w5 = words[4], w6 = words[5], w7 = words[6], w8 = words[7], w9 = words[8];
  const defs = [
    [
      { ans: `Đặt nền tảng (${w3.word})`, evidence: `Câu 1: "先打好‘${w3.word}’非常重要"` },
      { ans: `Tích lũy ${w2.word} và nắm ${w1.word} phương pháp`, evidence: `Câu 2: "坚持积累‘${w2.word}’，并努力‘${w1.word}’实用方法"` },
      { ans: `Nắm vững và vận dụng`, evidence: `Ngữ cảnh học phương pháp thực tế` },
      { ans: `Danh từ`, evidence: `Làm tân ngữ cho động từ 积累` },
      { ans: `Tích cực và có phương pháp`, evidence: `Nhấn mạnh nền tảng và phương pháp thực tế` }
    ],
    [
      { ans: `${w5.word} và ${w6.word}`, evidence: `Câu 1: "忽略了阶段性的‘${w5.word}’与提前‘${w6.word}’"` },
      { ans: `Học tập ung dung hơn`, evidence: `Câu 2: "把节奏理顺后，学习会更加从容"` },
      { ans: `Chuẩn bị/xem trước bài`, evidence: `Đi cùng trạng từ 提前` },
      { ans: `Ôn tập lại kiến thức`, evidence: `Tính chất giai đoạn của 复习` },
      { ans: `Cân bằng mục tiêu ngắn hạn và thói quen ôn/chuẩn bị`, evidence: `Toàn đoạn văn` }
    ],
    [
      { ans: `Vừa là dấu mốc vừa là điểm khởi đầu mới`, evidence: `Câu 1: "不仅是阶段节点的标志，更是新起点"` },
      { ans: `Đầu tư liên tục, bền bỉ`, evidence: `Câu 2: "持续投入才能转化为真正的实力"` },
      { ans: `${w9.word}`, evidence: `Cụm "向${w9.word}请教经验"` },
      { ans: `Học tập suốt đời giúp thích ứng linh hoạt`, evidence: `Lập luận "新起点" và "持续投入"` },
      { ans: `Môn học / chuỗi bài học`, evidence: `Cụm "系统${w8.word}"` }
    ]
  ];
  const item = (defs[pIdx - 1] && defs[pIdx - 1][qI]) || defs[0][0];
  const saved = appState.checkedQuestions[qKey] || {};
  const isCorrect = saved.selected === item.ans;
  appState.checkedQuestions[qKey] = { ...saved, isCorrect };
  appState.readingScores[appState.currentDay] = (appState.readingScores[appState.currentDay] || 0) + (isCorrect ? 10 : 0);
  addXp(isCorrect ? 10 : 2, "readingChamp");

  const passageStub = {
    keyWords: `${w1.word}, ${w4.word}, ${w7.word}`,
    grammarNote: "Đọc kỹ câu dẫn chứng và phân biệt nghĩa sát ngữ cảnh."
  };
  const expEl = document.getElementById(`exp-${qKey}`);
  if (expEl) {
    expEl.innerHTML = buildReadingExplanation(passageStub, item, isCorrect, saved.selected);
  }
};

/* ==========================================================================
   MODULE 5: WRITING STUDIO (7 WRITING FORMATS)
   ========================================================================== */
function renderWritingModule(container) {
  const words = getDayWords(appState.currentDay);
  const w0 = words[0];
  const w1 = words[1];

  const formats = [
    { id: 1, name: "1. Đặt câu với từ mục tiêu", prompt: `Đặt 1 câu hoàn chỉnh sử dụng từ "${w0.word}" (${w0.pinyin}) trong ngữ cảnh học tập HSK5.`, sampleZh: `我希望通过每天练习，熟练${w0.word}这些核心表达。`, samplePy: `Wǒ xī wàng tōng guò měi tiān liàn xí, shú liàn ${w0.pinyin} zhè xiē hé xīn biǎo dá.`, sampleVi: `Tôi hy vọng qua luyện tập hằng ngày sẽ nắm vững thành thạo các cách diễn đạt cốt lõi này.`, sampleEn: `I hope through daily practice to master these core expressions.` },
    { id: 2, name: "2. Điền từ vào câu", prompt: `Điền từ phù hợp nhất vào chỗ trống: "要想学好语言，必须重视打好____。" (Gợi ý: ${words[2].word})`, sampleZh: `要想学好语言，必须重视打好基础。`, samplePy: `Yào xiǎng xué hǎo yǔ yán, bì xū zhòng shì dǎ hǎo jī chǔ.`, sampleVi: `Muốn học tốt ngôn ngữ, phải coi trọng xây dựng nền tảng vững chắc.`, sampleEn: `To learn a language well, one must focus on building a solid foundation.` },
    { id: 3, name: "3. Sắp xếp câu thành đoạn văn", prompt: `Sắp xếp các ý sau thành đoạn văn mạch lạc: (A) 制定计划 -> (B) 认真执行 -> (C) 及时总结.`, sampleZh: `我们先制定计划，再认真执行，最后及时总结。`, samplePy: `Wǒ men xiān zhì dìng jì huà, zài rèn zhēn zhí xíng, zuì hòu jí shí zǒng jié.`, sampleVi: `Đầu tiên chúng ta lập kế hoạch, sau đó thực hiện nghiêm túc, cuối cùng tổng kết kịp thời.`, sampleEn: `First we make a plan, then execute earnestly, and finally review in time.` },
    { id: 4, name: "4. Viết lại câu bằng cấu trúc được yêu cầu", prompt: `Viết lại câu sử dụng cấu trúc "不仅……，而且/更……" để nhấn mạnh tầm quan trọng của "${w1.word}".`, sampleZh: `学习不仅能增长知识，更能开阔视野。`, samplePy: `Xué xí bù jǐn néng zēng zhǎng zhī shi, gèng néng kāi kuò shì yě.`, sampleVi: `Học tập không chỉ mở mang kiến thức mà còn mở rộng tầm nhìn.`, sampleEn: `Learning not only expands knowledge but also broadens horizons.` },
    { id: 5, name: "5. Dịch Việt – Trung", prompt: `Dịch sang tiếng Trung tự nhiên: "Kiên trì mỗi ngày quan trọng hơn học dồn một lúc."`, sampleZh: `每天坚持比一次性突击更重要。`, samplePy: `Měi tiān jiān chí bǐ yí cì xìng tū jī gèng zhòng yào.`, sampleVi: `Kiên trì mỗi ngày quan trọng hơn dồn sức một lần.`, sampleEn: `Daily persistence matters more than last-minute cramming.` },
    { id: 6, name: "6. Viết đoạn văn theo chủ đề", prompt: `Viết đoạn văn ngắn (80–120 chữ) về chủ đề "${ROADMAP_30_DAYS[appState.currentDay - 1].topicVi}".`, sampleZh: `在学习中，合理安排时间、掌握方法并保持耐心，能帮助我们稳步进步。`, samplePy: `Zài xué xí zhōng, hé lǐ ān pái shí jiān, zhǎng wò fāng fǎ bìng bǎo chí nài xīn, néng bāng zhù wǒ men wěn bù jìn bù.`, sampleVi: `Trong học tập, sắp xếp thời gian hợp lý, nắm vững phương pháp và giữ sự kiên nhẫn giúp ta tiến bộ vững chắc.`, sampleEn: `In study, planning time well, mastering methods, and staying patient help steady progress.` },
    { id: 7, name: "7. Viết bài theo tình huống / đề bài HSK5", prompt: `Tình huống HSK5: Bạn khuyên một người bạn đang lo lắng trước kỳ thi cách ôn tập hiệu quả.`, sampleZh: `别太紧张，先梳理重点知识，再做模拟题查漏补缺，一步步来就会更有信心。`, samplePy: `Bié tài jǐn zhāng, xiān shū lǐ zhòng diǎn zhī shi, zài zuò mó nǐ tí chá lòu bǔ quē, yí bù bù lái jiù huì gèng yǒu xìn xīn.`, sampleVi: `Đừng quá căng thẳng, hãy hệ thống kiến thức trọng tâm trước, rồi làm đề mô phỏng để lấp lỗ hổng, làm từng bước sẽ tự tin hơn.`, sampleEn: `Don't be too nervous; organize key knowledge first, then do mock tests to fill gaps step by step.` }
  ];

  container.innerHTML = formats.map((f) => {
    const wKey = `write_${appState.currentDay}_${f.id}`;
    const saved = appState.checkedQuestions[wKey];
    return `
      <div class="card">
        <div class="section-heading">
          <h2>${escapeHtml(f.name)}</h2>
          <span class="badge badge-green">WRITING #${f.id}/7</span>
        </div>
        <p class="vi-text"><strong>Đề bài:</strong> ${escapeHtml(f.prompt)}</p>
        <p class="vi-text"><strong>Hướng dẫn &amp; Tiêu chí:</strong> Viết đúng ngữ pháp, dùng từ tự nhiên phù hợp HSK5, mạch lạc, không sai chính tả/dấu câu.</p>
        <textarea id="txt-${wKey}" rows="3" style="width:100%;padding:10px;border-radius:8px;border:1.5px solid var(--blue-600);font-size:0.95rem" placeholder="Nhập bài viết của bạn tại đây...">${escapeHtml(saved?.userText || "")}</textarea>
        <div style="margin-top:8px">
          <button type="button" class="btn-primary" onclick="submitWritingFormat('${escapeJs(wKey)}', ${f.id})">SUBMIT &amp; CHECK ANSWER</button>
        </div>
        <div id="exp-${wKey}">
          ${saved ? buildWritingExplanation(f, saved.userText) : ""}
        </div>
      </div>
    `;
  }).join("");
}

function buildWritingExplanation(f, userText) {
  return renderGlobalExplanation({
    isCorrect: Boolean(userText && userText.trim().length > 0),
    userAnswerText: userText && userText.trim().length > 0 ? userText.trim() : "(Chưa nhập nội dung — đối chiếu bài mẫu chuẩn)",
    correctAnswerText: `Bài mẫu: ${f.sampleZh} (${f.samplePy}) — ${f.sampleVi}`,
    reasonZh: `参考范文：${f.sampleZh}。句式结构清晰，符合HSK5书面表达规范。`,
    reasonPy: `Cān kǎo fàn wén: ${f.samplePy}。Jù shì jié gòu qīng xī, fú hé HSK5 shū miàn biǎo dá guī fàn。`,
    reasonVi: `Bài mẫu tham khảo: "${f.sampleZh}" (${f.samplePy}) — "${f.sampleVi}". Đối chiếu trật tự từ, từ vựng và dấu câu với bài làm của bạn.`,
    reasonEn: `Model answer: "${f.sampleZh}" (${f.samplePy}) — "${f.sampleEn}". Compare word order, vocabulary precision, and punctuation.`,
    wrongOptionsZh: `常见失误包括直译母语语序、遗漏关键宾语或未紧扣题干要求。`,
    wrongOptionsPy: `Cháng jiàn shī wù bāo kuò zhí yì mǔ yǔ yǔ xù, yí lòu guān jiàn bīn yǔ huò wèi jǐn kòu tí gàn yāo qiú。`,
    wrongOptionsVi: `Lỗi thường gặp: dịch word-by-word từ tiếng Việt, thiếu thành phần câu hoặc lạc ý đề bài. Gợi ý cải thiện: kiểm tra lại chủ ngữ – vị ngữ – tân ngữ và bổ sung từ nối hợp lý.`,
    wrongOptionsEn: `Common pitfalls: literal translation, missing sentence elements, or off-topic phrasing. Improvement tip: verify S-V-O order and add natural connectors.`,
    keyTakeawayZh: `掌握标准表达并多加仿写：${f.sampleZh}`,
    keyTakeawayPy: `Zhǎng wò biāo zhǔn biǎo dá bìng duō jiā fǎng xiě: ${f.samplePy}`,
    keyTakeawayVi: `Nắm mẫu câu chuẩn và luyện viết lại nhiều lần để tăng độ trôi chảy khi thi HSK5.`,
    keyTakeawayEn: `Internalize the model structure and practice rewriting for HSK5 fluency.`
  });
}

window.submitWritingFormat = function (wKey, fId) {
  const words = getDayWords(appState.currentDay);
  const w0 = words[0], w1 = words[1];
  const samples = [
    { sampleZh: `我希望通过每天练习，熟练${w0.word}这些核心表达。`, samplePy: `Wǒ xī wàng tōng guò měi tiān liàn xí, shú liàn ${w0.pinyin} zhè xiē hé xīn biǎo dá.`, sampleVi: `Tôi hy vọng qua luyện tập hằng ngày sẽ nắm vững thành thạo các cách diễn đạt cốt lõi này.`, sampleEn: `I hope through daily practice to master these core expressions.` },
    { sampleZh: `要想学好语言，必须重视打好基础。`, samplePy: `Yào xiǎng xué hǎo yǔ yán, bì xū zhòng shì dǎ hǎo jī chǔ.`, sampleVi: `Muốn học tốt ngôn ngữ, phải coi trọng xây dựng nền tảng vững chắc.`, sampleEn: `To learn a language well, one must focus on building a solid foundation.` },
    { sampleZh: `我们先制定计划，再认真执行，最后及时总结。`, samplePy: `Wǒ men xiān zhì dìng jì huà, zài rèn zhēn zhí xíng, zuì hòu jí shí zǒng jié.`, sampleVi: `Đầu tiên chúng ta lập kế hoạch, sau đó thực hiện nghiêm túc, cuối cùng tổng kết kịp thời.`, sampleEn: `First we make a plan, then execute earnestly, and finally review in time.` },
    { sampleZh: `学习不仅能增长知识，更能开阔视野。`, samplePy: `Xué xí bù jǐn néng zēng zhǎng zhī shi, gèng néng kāi kuò shì yě.`, sampleVi: `Học tập không chỉ mở mang kiến thức mà còn mở rộng tầm nhìn.`, sampleEn: `Learning not only expands knowledge but also broadens horizons.` },
    { sampleZh: `每天坚持比一次性突击更重要。`, samplePy: `Měi tiān jiān chí bǐ yí cì xìng tū jī gèng zhòng yào.`, sampleVi: `Kiên trì mỗi ngày quan trọng hơn dồn sức một lần.`, sampleEn: `Daily persistence matters more than last-minute cramming.` },
    { sampleZh: `在学习中，合理安排时间、掌握方法并保持耐心，能帮助我们稳步进步。`, samplePy: `Zài xué xí zhōng, hé lǐ ān pái shí jiān, zhǎng wò fāng fǎ bìng bǎo chí nài xīn, néng bāng zhù wǒ men wěn bù jìn bù.`, sampleVi: `Trong học tập, sắp xếp thời gian hợp lý, nắm vững phương pháp và giữ sự kiên nhẫn giúp ta tiến bộ vững chắc.`, sampleEn: `In study, planning time well, mastering methods, and staying patient help steady progress.` },
    { sampleZh: `别太紧张，先梳理重点知识，再做模拟题查漏补缺，一步步来就会更有信心。`, samplePy: `Bié tài jǐn zhāng, xiān shū lǐ zhòng diǎn zhī shi, zài zuò mó nǐ tí chá lòu bǔ quē, yí bù bù lái jiù huì gèng yǒu xìn xīn.`, sampleVi: `Đừng quá căng thẳng, hãy hệ thống kiến thức trọng tâm trước, rồi làm đề mô phỏng để lấp lỗ hổng, làm từng bước sẽ tự tin hơn.`, sampleEn: `Don't be too nervous; organize key knowledge first, then do mock tests to fill gaps step by step.` }
  ];
  const fObj = samples[fId - 1] || samples[0];
  const txtEl = document.getElementById(`txt-${wKey}`);
  const userText = txtEl ? txtEl.value : "";

  appState.checkedQuestions[wKey] = { isCorrect: Boolean(userText.trim()), userText };
  appState.writingSubmitted[`${appState.currentDay}_${fId}`] = true;
  addXp(15, "writingStar");

  const expEl = document.getElementById(`exp-${wKey}`);
  if (expEl) {
    expEl.innerHTML = buildWritingExplanation(fObj, userText);
  }
};

/* ==========================================================================
   MODULE 6: SPEAKING STUDIO (MICROPHONE PERMISSION + 5 TASKS + 14 TOPICS)
   ========================================================================== */
let mediaRecorderRef = null;
let audioChunksRef = [];
let recordedAudioUrl = null;
let isRecordingActive = false;

function renderSpeakingModule(container) {
  const words = getDayWords(appState.currentDay);
  const w0 = words[0];
  const spKey = `speak_${appState.currentDay}`;
  const saved = appState.checkedQuestions[spKey];
  const micSupported = Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);

  const topicsListHtml = SPEAKING_TOPICS_14.map((t, idx) => (
    `<div class="field-box">
      <div class="field-title">Chủ đề ${idx + 1}/14: <span class="i18n-zh zh-text">${escapeHtml(t.zh)}</span> — <span class="i18n-vi vi-text">${escapeHtml(t.vi)}</span></div>
      <div class="vi-text" style="font-size:0.88rem">
        <strong>Gợi ý nói:</strong> Tôi đang luyện chủ đề "${escapeHtml(t.vi)}" và vận dụng từ "${escapeHtml(words[idx % words.length].word)}" (${escapeHtml(words[idx % words.length].pinyin)}).
      </div>
    </div>`
  )).join("");

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>SPEAKING STUDIO &amp; MICROPHONE — DAY ${String(appState.currentDay).padStart(2, "0")}</h2>
        <span class="badge badge-amber">${micSupported ? "HỖ TRỢ MICRO TRÌNH DUYỆT" : "CHẾ ĐỘ THAY THẾ VĂN BẢN / TỰ ĐỌC"}</span>
      </div>

      <p class="vi-text">
        <strong>Quyền riêng tư &amp; Micro:</strong> Hệ thống chỉ yêu cầu quyền truy cập microphone khi bạn chủ động nhấn <strong>START RECORDING</strong> và sau khi bạn đồng ý. Nếu từ chối hoặc trình duyệt không hỗ trợ, bạn vẫn có thể nhập câu trả lời bằng văn bản và đối chiếu bài mẫu.
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">
        <button type="button" class="btn-green" id="btnStartRec">🎙️ START RECORDING</button>
        <button type="button" class="btn-outline" id="btnStopRec">⏹ STOP RECORDING</button>
        <button type="button" class="btn-amber" id="btnPlayRec">▶ PLAY BACK</button>
        <button type="button" class="btn-primary" id="btnSubmitSpeaking">✓ SUBMIT ANSWER</button>
      </div>

      <div id="recStatusBanner" class="field-box" style="margin-bottom:12px">
        <strong>Trạng thái micro:</strong> ${isRecordingActive ? "🔴 Đang ghi âm..." : "Sẵn sàng (chưa ghi âm)."}
      </div>

      <audio id="audioPlaybackEl" controls style="width:100%;margin-bottom:12px" ${recordedAudioUrl ? `src="${recordedAudioUrl}"` : ""}></audio>

      <div class="field-box" style="margin-bottom:12px">
        <div class="field-title">5 Nhiệm vụ Speaking bắt buộc hôm nay</div>
        <ol class="vi-text" style="margin:6px 0 0 18px">
          <li>Đọc to 9 từ mới: ${words.map((w) => `${w.word} (${w.pinyin})`).join(", ")}.</li>
          <li>Đọc câu ví dụ: ${w0.basicEx[0].zh} (${w0.basicEx[0].py}).</li>
          <li>Trả lời câu hỏi ngắn: 你每天花多少时间复习汉语？</li>
          <li>Mô tả tình huống: Giới thiệu cách bạn ôn từ vựng HSK5 hiệu quả.</li>
          <li>Nói đoạn văn ngắn sử dụng từ "${w0.word}" (${w0.pinyin}).</li>
        </ol>
      </div>

      <textarea id="speakingTextInput" rows="3" style="width:100%;padding:10px;border-radius:8px;border:1.5px solid var(--blue-600)" placeholder="Nhập câu trả lời nói / ghi chú tự đánh giá phát âm (thanh điệu, thanh mẫu, vận mẫu, độ trôi chảy)...">${escapeHtml(saved?.userText || "")}</textarea>

      <div id="exp-${spKey}">
        ${saved ? buildSpeakingExplanation(w0, saved.userText) : ""}
      </div>
    </div>

    <div class="card">
      <div class="section-heading">
        <h2>14 CHỦ ĐỀ SPEAKING TRỌNG TÂM</h2>
        <span class="badge badge-blue">14 TOPICS</span>
      </div>
      <div class="fields-20-grid">${topicsListHtml}</div>
    </div>
  `;

  document.getElementById("btnStartRec").addEventListener("click", async () => {
    if (!micSupported) {
      document.getElementById("recStatusBanner").innerHTML =
        "<strong>Thông báo giới hạn:</strong> Trình duyệt hiện tại không hỗ trợ truy cập micro/MediaRecorder. Vui lòng sử dụng ô nhập văn bản bên dưới hoặc tự luyện đọc to theo bài mẫu.";
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef = [];
      mediaRecorderRef = new MediaRecorder(stream);
      mediaRecorderRef.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) audioChunksRef.push(ev.data);
      };
      mediaRecorderRef.onstop = () => {
        const blob = new Blob(audioChunksRef, { type: "audio/webm" });
        recordedAudioUrl = URL.createObjectURL(blob);
        const audioEl = document.getElementById("audioPlaybackEl");
        if (audioEl) audioEl.src = recordedAudioUrl;
        stream.getTracks().forEach((tr) => tr.stop());
      };
      mediaRecorderRef.start();
      isRecordingActive = true;
      document.getElementById("recStatusBanner").innerHTML = "<strong>Trạng thái:</strong> 🔴 Đang ghi âm (nhấn STOP RECORDING để dừng).";
    } catch (err) {
      isRecordingActive = false;
      document.getElementById("recStatusBanner").innerHTML =
        "<strong>Quyền micro chưa được cấp hoặc bị từ chối:</strong> Bạn vẫn có thể nhập câu trả lời bằng văn bản và nhấn SUBMIT ANSWER.";
    }
  });

  document.getElementById("btnStopRec").addEventListener("click", () => {
    if (mediaRecorderRef && isRecordingActive) {
      mediaRecorderRef.stop();
      isRecordingActive = false;
      document.getElementById("recStatusBanner").innerHTML = "<strong>Trạng thái:</strong> ✅ Đã dừng ghi âm. Nhấn PLAY BACK để nghe lại.";
    }
  });

  document.getElementById("btnPlayRec").addEventListener("click", () => {
    const audioEl = document.getElementById("audioPlaybackEl");
    if (audioEl && audioEl.src) {
      audioEl.play().catch(() => {});
    } else {
      speakChinese(`${w0.word}。${w0.basicEx[0].zh}`);
    }
  });

  document.getElementById("btnSubmitSpeaking").addEventListener("click", () => {
    const textVal = document.getElementById("speakingTextInput").value || "";
    const hasInput = Boolean(textVal.trim() || recordedAudioUrl);
    appState.checkedQuestions[spKey] = { isCorrect: hasInput, userText: textVal };
    appState.speakingSubmitted[appState.currentDay] = true;
    addXp(hasInput ? 15 : 5, "speakingHero");
    document.getElementById(`exp-${spKey}`).innerHTML = buildSpeakingExplanation(w0, textVal);
  });
}

function buildSpeakingExplanation(w0, userText) {
  return renderGlobalExplanation({
    isCorrect: true,
    userAnswerText: userText.trim() || (recordedAudioUrl ? "[Đã ghi âm bản thu trên trình duyệt]" : "[Tự luyện đọc / Chưa nhập văn bản]"),
    correctAnswerText: `Bài nói mẫu: ${w0.basicEx[0].zh} (${w0.basicEx[0].py}) — ${w0.basicEx[0].vi}`,
    reasonZh: `示范表达：${w0.basicEx[0].zh}。注意声调准确与语速自然。`,
    reasonPy: `Shì fàn biǎo dá: ${w0.basicEx[0].py}。Zhù yì shēng diào zhǔn què yǔ yǔ sù zì rán。`,
    reasonVi: `Bài nói mẫu: "${w0.basicEx[0].zh}" (${w0.basicEx[0].py}) — "${w0.basicEx[0].vi}". Bảng tự đánh giá: (1) Thanh điệu chuẩn, (2) Âm đầu/vận mẫu rõ, (3) Ngắt nghỉ tự nhiên.`,
    reasonEn: `Model speech: "${w0.basicEx[0].zh}" (${w0.basicEx[0].py}) — "${w0.basicEx[0].vi}". Self-check: tones, initials/finals, and natural pacing.`,
    wrongOptionsZh: `无自动语音识别评分时，请结合拼音逐字核对声调与停顿。`,
    wrongOptionsPy: `Wú zì dòng yǔ yīn shí bié píng fēn shí, qǐng jié hé pīn yīn zhú zì hé duì shēng diào yǔ tíng dùn。`,
    wrongOptionsVi: `Hệ thống không tự chấm điểm phát âm tự động để tránh đánh giá sai; hãy tự đối chiếu thanh điệu và các lỗi dễ gặp: ${w0.vnMistakes}`,
    wrongOptionsEn: `No automated pronunciation score is fabricated; self-check tones and watch out for: ${w0.vnMistakes}`,
    keyTakeawayZh: `朗读并模仿标准发音：${w0.word}（${w0.pinyin}）。`,
    keyTakeawayPy: `Lǎng dú bìng mó fǎng biāo zhǔn fā yīn: ${w0.word} (${w0.pinyin})。`,
    keyTakeawayVi: `Luyện đọc to nhiều lần từ "${w0.word}" (${w0.pinyin}) trong câu hoàn chỉnh để tăng phản xạ.`,
    keyTakeawayEn: `Read "${w0.word}" (${w0.pinyin}) aloud in full sentences to build speaking reflex.`
  });
}

/* ==========================================================================
   MODULE 7: HSK5 EXAM STUDIO (30 QUESTIONS: 10 VOCAB + 8 GRAMMAR + 6 READ + 6 APPLY)
   ========================================================================== */
function buildExam30Questions(dayNum) {
  const words = getDayWords(dayNum);
  const list = [];

  // 1-10: 10 Vocabulary questions
  for (let i = 0; i < 10; i++) {
    const w = words[i % words.length];
    const d1 = words[(i + 1) % words.length];
    const d2 = words[(i + 2) % words.length];
    const d3 = words[(i + 3) % words.length];
    list.push({
      num: i + 1,
      section: "Từ vựng (1–10)",
      word: w,
      q: `Từ "${w.word}" (${w.pinyin}) có nghĩa chính xác là gì?`,
      opts: [w.viMeaning, d1.viMeaning, d2.viMeaning, d3.viMeaning],
      ans: w.viMeaning
    });
  }

  // 11-18: 8 Grammar & Usage questions
  for (let i = 0; i < 8; i++) {
    const w = words[i % words.length];
    const d1 = words[(i + 1) % words.length];
    const rightCol = `${w.collocations[0].zh} (${w.collocations[0].vi})`;
    list.push({
      num: 11 + i,
      section: "Ngữ pháp & Cách dùng (11–18)",
      word: w,
      q: `Cách kết hợp / cấu trúc chuẩn liên quan đến "${w.word}" là phương án nào?`,
      opts: [rightCol, `Sai kết hợp: ${w.word} + ${d1.collocations[1].zh}`, `Sai trật tự từ: 很 ${w.word} 非常`, `Dùng sai ngữ cảnh trang trọng`],
      ans: rightCol
    });
  }

  // 19-24: 6 Reading comprehension questions
  for (let i = 0; i < 6; i++) {
    const w = words[i % words.length];
    const rightEx = w.hsk5Ex[0].zh;
    list.push({
      num: 19 + i,
      section: "Đọc hiểu (19–24)",
      word: w,
      q: `Câu HSK5 nào sử dụng tự nhiên từ "${w.word}" với nghĩa "${w.viMeaning}"?`,
      opts: [rightEx, `他完全没有${w.word}任何意思。`, `今天天气非常${w.word}吗？`, `这把椅子很${w.word}地跑了。`],
      ans: rightEx
    });
  }

  // 25-30: 6 Comprehensive application questions
  for (let i = 0; i < 6; i++) {
    const w = words[i % words.length];
    const rightDial = w.dialogue[1].zh;
    list.push({
      num: 25 + i,
      section: "Vận dụng tổng hợp (25–30)",
      word: w,
      q: `Trong tình huống giao tiếp thực tế, câu phản hồi phù hợp nhất gắn với "${w.word}" là gì?`,
      opts: [rightDial, `我不回答这个问题。`, `明天再说吧，我不知道。`, `随便选一个就好了。`],
      ans: rightDial
    });
  }

  return list;
}

function renderExamModule(container) {
  const examQs = buildExam30Questions(appState.currentDay);
  const savedExam = appState.examResult && appState.examResult.day === appState.currentDay ? appState.examResult : null;

  const qCards = examQs.map((item) => {
    const qKey = `exam_${appState.currentDay}_${item.num}`;
    const qState = appState.checkedQuestions[qKey] || {};
    const selected = qState.selected || "";
    const showExp = Boolean(savedExam || qState.checked);

    return `
      <div class="q-card">
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span class="badge badge-blue">Câu ${item.num}/30 · ${escapeHtml(item.section)}</span>
        </div>
        <p class="vi-text" style="margin-top:8px"><strong>${escapeHtml(item.q)}</strong></p>
        <div class="option-list">
          ${item.opts.map((opt, idx) => {
            const isSel = selected === opt;
            return `<button type="button" class="option-btn ${isSel ? "selected" : ""}" data-exam-q="${qKey}" data-opt="${escapeHtml(opt)}">${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
        <button type="button" class="btn-outline" onclick="checkSingleExamQuestion('${escapeJs(qKey)}', ${item.num})">CHECK ANSWER</button>
        <div id="exp-${qKey}">
          ${showExp ? buildExamItemExplanation(item, selected === item.ans, selected) : ""}
        </div>
      </div>
    `;
  }).join("");

  const summaryHtml = savedExam ? `
    <div class="card" style="background:var(--green-50);border-color:var(--green-600)">
      <div class="section-heading">
        <h2>KẾT QUẢ ĐÁNH GIÁ BÀI KIỂM TRA 30 CÂU — DAY ${String(appState.currentDay).padStart(2, "0")}</h2>
        <span class="badge badge-green">ĐIỂM: ${savedExam.score} / 100 (${savedExam.correctCount}/30 đúng)</span>
      </div>
      <p class="vi-text"><strong>Đúng:</strong> ${savedExam.correctCount} câu · <strong>Sai:</strong> ${savedExam.wrongCount} câu</p>
      <p class="vi-text"><strong>Đánh giá năng lực:</strong> ${escapeHtml(savedExam.levelEval)}</p>
      <p class="vi-text"><strong>Phân tích phần còn yếu &amp; Đề xuất ôn tập:</strong> ${escapeHtml(savedExam.weakAnalysis)}</p>
    </div>
  ` : "";

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>HSK5 EXAM STUDIO — ĐỀ KIỂM TRA TỔNG HỢP 30 CÂU</h2>
        <span class="badge badge-amber">10 Từ vựng · 8 Ngữ pháp · 6 Đọc hiểu · 6 Vận dụng</span>
      </div>
      <p class="vi-text">
        Chế độ kiểm tra mặc định không hiển thị đáp án trước khi bạn chọn/nộp; nhấn <strong>NỘP BÀI KIỂM TRA (30 CÂU)</strong> hoặc <strong>CHECK ANSWER</strong> từng câu để xem tổng điểm, phân tích năng lực và lời giải thích 4 ngôn ngữ.
      </p>
      <div style="margin-bottom:14px">
        <button type="button" class="btn-green" id="btnSubmitFullExam">✓ NỘP BÀI KIỂM TRA (30 CÂU)</button>
      </div>
      ${summaryHtml}
      ${qCards}
    </div>
  `;

  document.querySelectorAll(".option-btn[data-exam-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qKey = btn.getAttribute("data-exam-q");
      const opt = btn.getAttribute("data-opt");
      appState.checkedQuestions[qKey] = { ...(appState.checkedQuestions[qKey] || {}), selected: opt };
      saveAppState();
      document.querySelectorAll(`.option-btn[data-exam-q="${qKey}"]`).forEach((b) => {
        b.classList.toggle("selected", b.getAttribute("data-opt") === opt);
      });
    });
  });

  document.getElementById("btnSubmitFullExam").addEventListener("click", () => {
    let correctCount = 0;
    examQs.forEach((item) => {
      const qKey = `exam_${appState.currentDay}_${item.num}`;
      const sel = appState.checkedQuestions[qKey]?.selected || "";
      const ok = sel === item.ans;
      if (ok) correctCount++;
      appState.checkedQuestions[qKey] = { selected: sel, isCorrect: ok, checked: true };
    });

    const wrongCount = 30 - correctCount;
    const score = Math.round((correctCount / 30) * 100);
    const levelEval = score >= 80
      ? "Vững vàng mức HSK5, phản xạ từ vựng và ngữ cảnh tốt."
      : score >= 60
        ? "Đạt mức khá, cần củng cố thêm kết hợp từ và câu HSK5."
        : "Cần ôn lại 20 trường thông tin, 9 tầng giải phẫu và làm thêm Game/Flashcard.";
    const weakAnalysis = wrongCount === 0
      ? "Không có câu sai; tiếp tục duy trì Spaced Repetition để ghi nhớ dài hạn."
      : `Còn ${wrongCount} câu chưa chính xác. Hãy xem lời giải thích 4 ngôn ngữ ở từng câu và ôn lại từ vựng trọng tâm của DAY ${String(appState.currentDay).padStart(2, "0")}.`;

    appState.examResult = { day: appState.currentDay, score, correctCount, wrongCount, levelEval, weakAnalysis };
    if (!appState.completedDays.includes(appState.currentDay)) {
      appState.completedDays.push(appState.currentDay);
    }
    addXp(correctCount * 5, "hsk5Warrior");
    renderExamModule(container);
  });
}

function buildExamItemExplanation(item, isCorrect, selectedOpt) {
  const w = item.word;
  return renderGlobalExplanation({
    isCorrect,
    userAnswerText: selectedOpt || "(Chưa chọn phương án)",
    correctAnswerText: item.ans,
    reasonZh: `本题考查“${w.word}”（${w.pinyin}）：${w.viMeaning}。`,
    reasonPy: `Běn tí kǎo chá “${w.word}” (${w.pinyin}): ${w.pinyin}。`,
    reasonVi: `Kiến thức kiểm tra (${item.section}) gắn với từ "${w.word}" (${w.pinyin}): ${w.viMeaning}.`,
    reasonEn: `Tested skill (${item.section}) centers on "${w.word}" (${w.pinyin}): ${w.enMeaning}.`,
    wrongOptionsZh: `错误选项未贴合词义、搭配或上下文语境。`,
    wrongOptionsPy: `Cuò wù xuǎn xiàng wèi tiē hé cí yì, dā pèi huò shàng xià wén yǔ jìng。`,
    wrongOptionsVi: `Các phương án sai không đúng nghĩa, sai kết hợp từ hoặc không hợp ngữ cảnh giao tiếp/HSK5.`,
    wrongOptionsEn: `Incorrect choices mismatch meaning, collocation, or HSK5 context.`,
    keyTakeawayZh: `熟记“${w.word}”（${w.pinyin}）及其例句与搭配。`,
    keyTakeawayPy: `Shú jì “${w.word}” (${w.pinyin}) jí qí lì jù yǔ dā pèi。`,
    keyTakeawayVi: `Ghi nhớ "${w.word}" (${w.pinyin}) và ví dụ HSK5: ${w.hsk5Ex[0].zh}`,
    keyTakeawayEn: `Memorize "${w.word}" (${w.pinyin}) and HSK5 example: ${w.hsk5Ex[0].zh}`
  });
}

window.checkSingleExamQuestion = function (qKey, num) {
  const examQs = buildExam30Questions(appState.currentDay);
  const item = examQs.find((x) => x.num === num) || examQs[0];
  const saved = appState.checkedQuestions[qKey] || {};
  const isCorrect = saved.selected === item.ans;
  appState.checkedQuestions[qKey] = { ...saved, isCorrect, checked: true };
  addXp(isCorrect ? 5 : 1, "grammarMaster");
  const expEl = document.getElementById(`exp-${qKey}`);
  if (expEl) {
    expEl.innerHTML = buildExamItemExplanation(item, isCorrect, saved.selected);
  }
};

/* ==========================================================================
   MODULE 8: DASHBOARD & GAMIFICATION
   ========================================================================== */
function renderDashboardModule(container) {
  const totalDaysDone = appState.completedDays.length;
  const pct30 = Math.round((totalDaysDone / 30) * 100);
  const wordsLearnedCount = totalDaysDone * 9;
  const memorizedCount = Object.values(appState.srRatings).filter((r) => r === "GOOD" || r === "EASY").length;
  const reviewNeededCount = Object.values(appState.srRatings).filter((r) => r === "AGAIN" || r === "HARD").length + appState.hardWords.length;
  const gameTotalScore = Object.values(appState.gameScores).reduce((a, b) => a + b, 0);
  const readingTotalScore = Object.values(appState.readingScores).reduce((a, b) => a + b, 0);
  const writingCount = Object.keys(appState.writingSubmitted).length;
  const speakingCount = Object.keys(appState.speakingSubmitted).length;
  const examScoreText = appState.examResult ? `${appState.examResult.score}/100 (DAY ${appState.examResult.day})` : "Chưa có dữ liệu";

  const badgesHtml = BADGE_DEFS.map((b) => {
    const unlocked = appState.badges.includes(b.id);
    return `
      <div class="badge-card ${unlocked ? "unlocked" : ""}">
        <strong>${unlocked ? "🏅" : "🔒"} ${escapeHtml(b.name)}</strong>
        <p class="vi-text" style="font-size:0.84rem;margin:4px 0 0">${escapeHtml(b.desc)}</p>
      </div>
    `;
  }).join("");

  container.innerHTML = `
    <div class="card">
      <div class="section-heading">
        <h2>DASHBOARD &amp; GAMIFICATION — TIẾN ĐỘ THỰC TẾ</h2>
        <span class="badge badge-green">LEVEL ${computeLevel(appState.xp)} · ${appState.xp || 0} XP</span>
      </div>

      <p class="vi-text" style="margin-bottom:8px">
        <strong>Tiến độ 30 ngày:</strong> ${totalDaysDone}/30 ngày hoàn thành (${pct30}%) · <strong>Chuỗi ngày học:</strong> ${appState.streakDays > 0 ? `${appState.streakDays} ngày (theo dữ liệu phiên)` : "Chưa có dữ liệu"}
      </p>
      <div class="progress-track" style="margin-bottom:16px">
        <div class="progress-fill" style="width:${pct30}%"></div>
      </div>

      <div class="fields-20-grid">
        <div class="field-box"><div class="field-title">Ngày học hiện tại</div><div class="zh-text">DAY ${String(appState.currentDay).padStart(2, "0")} / 30</div></div>
        <div class="field-box"><div class="field-title">Số từ đã học</div><div class="zh-text">${wordsLearnedCount} / 270 từ</div></div>
        <div class="field-box"><div class="field-title">Số từ đã ghi nhớ (GOOD/EASY)</div><div class="zh-text">${memorizedCount} từ</div></div>
        <div class="field-box"><div class="field-title">Số từ cần ôn</div><div class="zh-text">${reviewNeededCount > 0 ? `${reviewNeededCount} từ` : "Chưa có dữ liệu"}</div></div>
        <div class="field-box"><div class="field-title">Điểm Game</div><div class="zh-text">${gameTotalScore > 0 ? `${gameTotalScore} điểm` : "Chưa có dữ liệu"}</div></div>
        <div class="field-box"><div class="field-title">Điểm Reading</div><div class="zh-text">${readingTotalScore > 0 ? `${readingTotalScore} điểm` : "Chưa có dữ liệu"}</div></div>
        <div class="field-box"><div class="field-title">Bài Writing đã nộp</div><div class="zh-text">${writingCount > 0 ? `${writingCount} bài` : "Chưa có dữ liệu"}</div></div>
        <div class="field-box"><div class="field-title">Bài Speaking đã thực hành</div><div class="zh-text">${speakingCount > 0 ? `${speakingCount} ngày` : "Chưa có dữ liệu"}</div></div>
        <div class="field-box"><div class="field-title">Điểm bài kiểm tra 30 câu</div><div class="zh-text">${escapeHtml(examScoreText)}</div></div>
      </div>

      <h3 style="margin:18px 0 6px;color:var(--blue-900)">HUY HIỆU (BADGES) &amp; NHIỆM VỤ (DAILY / WEEKLY / FINAL BOSS)</h3>
      <p class="vi-text">
        <strong>Daily Mission:</strong> Hoàn thành 9 từ DAY ${String(appState.currentDay).padStart(2, "0")}, làm Flashcard và kiểm tra ít nhất 1 Game. ·
        <strong>Weekly Challenge:</strong> Hoàn tất 7 ngày liên tiếp và đạt ≥ 70 điểm Exam. ·
        <strong>Final Boss:</strong> Hoàn tất 30 ngày / 270 từ và tổng hợp 15 câu Boss Challenge.
      </p>
      <div class="badges-grid">${badgesHtml}</div>
    </div>
  `;
}

/* ==========================================================================
   ROADMAP & CHECK ROADMAP MODAL + TTS HELPER
   ========================================================================== */
function openRoadmapModal() {
  const totalWords = ROADMAP_30_DAYS.reduce((sum, d) => sum + d.words.length, 0);
  const rows = ROADMAP_30_DAYS.map((d) => (
    `<tr>
      <td><strong>DAY ${String(d.day).padStart(2, "0")}</strong></td>
      <td>${escapeHtml(d.topicZh)} (${escapeHtml(d.topicVi)})</td>
      <td class="zh-text">${escapeHtml(d.words.join(" · "))}</td>
      <td>${d.words.length}</td>
    </tr>`
  )).join("");

  document.getElementById("modalTitle").textContent = `MASTER VOCABULARY ROADMAP — 30 DAYS / ${totalWords} WORDS`;
  document.getElementById("modalBody").innerHTML = `
    <p class="vi-text">Danh sách cố định 30 ngày × 9 từ = <strong>${totalWords} từ mục tiêu</strong>.</p>
    <div style="overflow-x:auto">
      <table class="overview-table">
        <thead><tr><th>Ngày</th><th>Chủ đề</th><th>9 từ mục tiêu (Nhóm 1 · Nhóm 2 · Nhóm 3)</th><th>Số từ</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function openCheckRoadmapModal() {
  const allWords = ROADMAP_30_DAYS.flatMap((d) => d.words);
  const uniqueWords = new Set(allWords);
  const dayCountsOk = ROADMAP_30_DAYS.every((d) => d.words.length === 9);
  const noDuplicates = uniqueWords.size === allWords.length;

  document.getElementById("modalTitle").textContent = "CHECK ROADMAP — KIỂM TRA TOÀN BỘ LỘ TRÌNH";
  document.getElementById("modalBody").innerHTML = `
    <ul class="vi-text">
      <li><strong>Tổng số ngày:</strong> ${ROADMAP_30_DAYS.length} ngày (chuẩn: 30 ngày).</li>
      <li><strong>Số từ mỗi ngày:</strong> ${dayCountsOk ? "Đạt — Mỗi ngày đúng 9 từ (3 nhóm × 3 từ)." : "Chưa đạt."}</li>
      <li><strong>Tổng số từ mục tiêu:</strong> ${allWords.length} từ (chuẩn: 270 từ).</li>
      <li><strong>Kiểm tra trùng lặp trong lộ trình:</strong> ${noDuplicates ? `Đạt — ${uniqueWords.size}/${allWords.length} từ không trùng nhau.` : `Phát hiện ${allWords.length - uniqueWords.size} mục trùng.`}</li>
    </ul>
  `;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

function speakChinese(text) {
  if (!("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    window.speechSynthesis.speak(utter);
  } catch (e) {
    // Ignore unsupported TTS environments
  }
}

function escapeJs(str) {
  return String(str ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  bindGlobalControls();
  applyLanguageState();
  updateHeaderStats();
  renderActiveTabState();
  renderDayBanner();
  renderActiveModule();
});
