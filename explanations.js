/* ==========================================================================
   GLOBAL ANSWER EXPLANATION RULE ENGINE (4 LANGUAGES: ZH + PY + VI + EN)
   Default: ZH ON, PY ON, VI ON, EN OFF. Independent & non-destructive.
   ========================================================================== */
function renderGlobalExplanation({
  isCorrect,
  userAnswerText = "",
  correctAnswerText,
  reasonZh,
  reasonPy,
  reasonVi,
  reasonEn,
  wrongOptionsZh,
  wrongOptionsPy,
  wrongOptionsVi,
  wrongOptionsEn,
  keyTakeawayZh,
  keyTakeawayPy,
  keyTakeawayVi,
  keyTakeawayEn
}) {
  const statusBadge = isCorrect
    ? `<span class="exp-status-ok">✓ CHÍNH XÁC / CORRECT</span>`
    : `<span class="exp-status-err">✕ CHƯA CHÍNH XÁC / NEEDS REVIEW</span>`;

  const userLine = userAnswerText
    ? `<div class="exp-row"><span class="exp-label">Câu trả lời của bạn / Your Answer:</span><div>${escapeHtml(userAnswerText)}</div></div>`
    : "";

  return `
    <div class="answer-explanation-box" role="region" aria-label="Lời giải thích đáp án 4 ngôn ngữ">
      <div class="exp-header">
        <strong>📘 GIẢI THÍCH ĐÁP ÁN CHI TIẾT (4 NGÔN NGỮ)</strong>
        ${statusBadge}
      </div>

      ${userLine}

      <div class="exp-row">
        <span class="exp-label">✅ Đáp án đúng / Correct Answer:</span>
        <div><strong>${escapeHtml(correctAnswerText)}</strong></div>
      </div>

      <div class="exp-row">
        <span class="exp-label">💡 Lý do đáp án đúng / Why This Is Correct:</span>
        <div class="i18n-block i18n-zh zh-text">${escapeHtml(reasonZh)}</div>
        <div class="i18n-block i18n-py py-text">${escapeHtml(reasonPy)}</div>
        <div class="i18n-block i18n-vi vi-text">${escapeHtml(reasonVi)}</div>
        <div class="i18n-block i18n-en en-text">${escapeHtml(reasonEn)}</div>
      </div>

      <div class="exp-row">
        <span class="exp-label">🔍 Phân tích lỗi phương án sai / Wrong Options Analysis:</span>
        <div class="i18n-block i18n-zh zh-text">${escapeHtml(wrongOptionsZh)}</div>
        <div class="i18n-block i18n-py py-text">${escapeHtml(wrongOptionsPy)}</div>
        <div class="i18n-block i18n-vi vi-text">${escapeHtml(wrongOptionsVi)}</div>
        <div class="i18n-block i18n-en en-text">${escapeHtml(wrongOptionsEn)}</div>
      </div>

      <div class="exp-row">
        <span class="exp-label">🧠 Kiến thức cần ghi nhớ / Key Takeaway:</span>
        <div class="i18n-block i18n-zh zh-text">${escapeHtml(keyTakeawayZh)}</div>
        <div class="i18n-block i18n-py py-text">${escapeHtml(keyTakeawayPy)}</div>
        <div class="i18n-block i18n-vi vi-text">${escapeHtml(keyTakeawayVi)}</div>
        <div class="i18n-block i18n-en en-text">${escapeHtml(keyTakeawayEn)}</div>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
