/* ==========================================================================
   THEME.JS — Light & Dark Mode Switcher (localStorage + System Theme)
   ========================================================================== */

"use strict";

function initThemeSystem() {
  const STORAGE_KEY = "usmanAwwwardsTheme";
  const toggleBtn = document.getElementById("themeToggleBtn");
  const toggleIcon = document.getElementById("themeToggleIcon");

  function applyTheme(theme) {
    const resolved = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", resolved);

    if (toggleIcon) {
      toggleIcon.classList.toggle("fa-sun", resolved === "dark");
      toggleIcon.classList.toggle("fa-moon", resolved === "light");
    }

    if (toggleBtn) {
      const label = resolved === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
      toggleBtn.setAttribute("aria-label", label);
      toggleBtn.setAttribute("title", label);
    }
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem(STORAGE_KEY);
  } catch {
    savedTheme = null;
  }

  // Respect system preference on first visit if no preference was saved
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  });
}
