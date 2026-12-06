/* ==========================================================================
   MAIN.JS — Application Entry, Scroll Progress, Copyright Year & Projects
   ========================================================================== */

"use strict";

function initDynamicCopyright() {
  const yearEl = document.getElementById("copyrightYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initScrollProgressBar() {
  const bar = document.getElementById("scrollProgressBar");
  if (!bar) return;

  window.addEventListener(
    "scroll",
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    },
    { passive: true }
  );
}

function initProjectLinks() {
  const noticeEl = document.getElementById("projectPlaceholderNotice");
  const links = document.querySelectorAll(".project-demo-link");

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const realUrl = link.getAttribute("data-url");
      const name = link.getAttribute("data-project") || "Project";

      if (realUrl) {
        link.href = realUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        return;
      }

      event.preventDefault();
      if (noticeEl) {
        noticeEl.className = "alert alert-info mt-4";
        noticeEl.textContent = `${name} is an editable placeholder card — add your live link to the data-url attribute.`;
      }
    });
  });
}

function hidePageLoader() {
  const loader = document.getElementById("pageLoader");
  if (!loader) return;
  setTimeout(() => loader.classList.add("is-done"), 250);
}

document.addEventListener("DOMContentLoaded", () => {
  initDynamicCopyright();
  initScrollProgressBar();
  initProjectLinks();

  if (typeof initThemeSystem === "function") initThemeSystem();
  if (typeof initNavigation === "function") initNavigation();
  if (typeof initCursorFollower === "function") initCursorFollower();
  if (typeof initAnimations === "function") initAnimations();
  if (typeof initGlobalContactModal === "function") initGlobalContactModal();
  if (typeof initBackToTop === "function") initBackToTop();
});

window.addEventListener("load", hidePageLoader);
