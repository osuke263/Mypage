/**
 * ========================================
 * Research Profile Template JavaScript
 * ========================================
 * 機能:
 * - 年表示の自動更新
 * - テーマ切替（オプション）
 * - スムーススクロール
 * - キーワードハイライト（オプション）
 * ========================================
 */

// ===== DOM読み込み完了後の初期化 =====
document.addEventListener("DOMContentLoaded", function () {
  initializeYearDisplay();
  initializeThemeToggle();
  initializeSmoothScrolling();
  initializeKeywordHighlighting();
  initializeCVLink();
});

/**
 * 年表示の自動更新
 * フッターの年を現在の年に設定
 */
function initializeYearDisplay() {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * テーマ切替機能（オプション）
 * #themeToggle 要素がある場合のみ動作
 */
function initializeThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return; // 要素がない場合は何もしない

  toggle.addEventListener("click", () => {
    const current =
      document.documentElement.style.colorScheme ||
      (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.style.colorScheme = next;
  });
}

/**
 * キーワードハイライト機能（オプション）
 * 研究キーワードクリックで関連論文をハイライト
 */
function initializeKeywordHighlighting() {
  const chips = document.querySelectorAll("#keywordChips .chip");
  const pubs = document.querySelectorAll("#pubList .pub");

  // キーワードチップが存在しない場合は何もしない
  if (chips.length === 0) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.key;

      // 全チップのアクティブ状態をリセット
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      // 関連論文をハイライト
      pubs.forEach((pub) => {
        const tags = pub.dataset.tags || "";
        const hasKeyword = tags.includes(key);

        pub.style.outline = hasKeyword ? "2px solid var(--acc)" : "none";
        pub.style.background = hasKeyword
          ? "color-mix(in hsl, var(--card) 65%, transparent)"
          : "color-mix(in hsl, var(--card) 75%, transparent)";
      });
    });
  });
}

/**
 * CVリンクの設定（オプション）
 * cv.pdf ファイルがある場合のダウンロードリンク
 */
function initializeCVLink() {
  const cvLink = document.getElementById("cv-link");
  if (cvLink) {
    cvLink.href = "./cv.pdf";
  }
}

/**
 * スムーススクロール機能
 * ナビゲーションリンクのクリックでスムーズにスクロール
 */
function initializeSmoothScrolling() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}
