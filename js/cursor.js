/* ==========================================================================
   CURSOR.JS — Interactive Custom Cursor Follower & Magnetic Buttons
   Automatically disabled on touch devices and reduced-motion preferences.
   ========================================================================== */

"use strict";

function initCursorFollower() {
  const isTouchDevice =
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.matchMedia("(hover: none), (pointer: coarse)").matches;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isTouchDevice || prefersReducedMotion || window.innerWidth < 992) {
    return;
  }

  const dot = document.getElementById("cursorDot");
  const circle = document.getElementById("cursorCircle");
  if (!dot || !circle) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let circleX = mouseX;
  let circleY = mouseY;
  let visible = false;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;

    if (!visible) {
      visible = true;
      dot.style.opacity = "1";
      circle.style.opacity = "1";
    }
  });

  document.addEventListener("mouseleave", () => {
    visible = false;
    dot.style.opacity = "0";
    circle.style.opacity = "0";
  });

  // Hover state on buttons & links
  document.querySelectorAll("a, button, textarea").forEach((el) => {
    el.addEventListener("mouseenter", () => {
      if (!circle.classList.contains("is-project")) {
        circle.classList.add("is-hover");
      }
    });
    el.addEventListener("mouseleave", () => {
      circle.classList.remove("is-hover");
    });
  });

  // Project card hover state
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      circle.classList.remove("is-hover");
      circle.classList.add("is-project");
      circle.textContent = "VIEW";
    });
    card.addEventListener("mouseleave", () => {
      circle.classList.remove("is-project");
      circle.textContent = "";
    });
  });

  // Magnetic button effect
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("mousemove", (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });

  function render() {
    circleX += (mouseX - circleX) * 0.16;
    circleY += (mouseY - circleY) * 0.16;
    circle.style.left = `${circleX}px`;
    circle.style.top = `${circleY}px`;
    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}
