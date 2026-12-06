/* ==========================================================================
   NAVIGATION.JS — Mobile Drawer Auto-Close & Hash Link Active Spy
   ========================================================================== */

"use strict";

function initNavigation() {
  const navCollapseEl = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".aww-nav-link");

  if (navCollapseEl && typeof bootstrap !== "undefined") {
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapseEl.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
        }
      });
    });
  }

  // Highlight in-page section anchors when scrolling on index.html
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const href = link.getAttribute("href") || "";
            if (href.startsWith("#")) {
              link.classList.toggle("active", href === `#${id}`);
            }
          });
        });
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );
    sections.forEach((sec) => observer.observe(sec));
  }
}
