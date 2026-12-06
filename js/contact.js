/* ==========================================================================
   CONTACT.JS — Global Minimalist Contact Modal (Message Textarea Only)
   Delivers messages to secure backend endpoint (/api/contact) without
   exposing any private credentials in frontend JavaScript.
   ========================================================================== */

"use strict";

const CONTACT_ENDPOINT = "/api/contact";

function initGlobalContactModal() {
  const modalEl = document.getElementById("globalContactModal");
  const openTriggers = document.querySelectorAll("[data-open-global-contact]");
  const form = document.getElementById("globalMessageForm");
  const messageInput = document.getElementById("globalMessageInput");
  const sendBtn = document.getElementById("globalSendBtn");
  const sendLabel = document.getElementById("globalSendLabel");
  const feedbackEl = document.getElementById("globalContactFeedback");

  if (!modalEl || !form || typeof bootstrap === "undefined") return;

  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);
  let isSubmitting = false;

  openTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      modal.show();
      setTimeout(() => {
        if (messageInput) messageInput.focus();
      }, 180);
    });
  });

  function showFeedback(bsAlertClass, text) {
    feedbackEl.className = `alert ${bsAlertClass} mt-3 mb-0 small`;
    feedbackEl.textContent = text;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const messageText = messageInput.value.trim();
    if (!messageText) {
      showFeedback("alert-danger", "Please enter a message before sending.");
      messageInput.focus();
      return;
    }

    isSubmitting = true;
    sendBtn.disabled = true;
    sendLabel.textContent = "Sending...";
    feedbackEl.className = "alert mt-3 mb-0 small d-none";

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        showFeedback(
          "alert-danger",
          data.error ||
            "Email service is not configured or unavailable. Configure config/.env and start the backend server."
        );
        return;
      }

      form.reset();
      showFeedback("alert-success", "Your message has been delivered to Usman!");
    } catch {
      showFeedback(
        "alert-danger",
        "Could not connect to the backend email server (/api/contact). Start the Node.js server with config/.env configured."
      );
    } finally {
      isSubmitting = false;
      sendBtn.disabled = false;
      sendLabel.textContent = "Send Message";
    }
  });
}
