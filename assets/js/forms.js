/* ==========================================================================
   MALI CREATION (PVT) LTD — Smart Quotation WhatsApp Builder, Contact Form
   Validation & FAQ Accordion
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const WA_NUMBER = "94726358976";

  // 1. Preselect service if URL contains ?service=... or ?project=...
  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get("service");
  const projectParam = params.get("project");
  const serviceSelect = document.querySelector('select[name="service"]');
  const reqTextarea = document.querySelector('textarea[name="requirements"]');

  if (serviceSelect && serviceParam) {
    const match = Array.from(serviceSelect.options).find(
      opt => opt.value.toLowerCase() === serviceParam.toLowerCase() || opt.textContent.toLowerCase().includes(serviceParam.toLowerCase())
    );
    if (match) serviceSelect.value = match.value;
  }

  if (reqTextarea && projectParam) {
    reqTextarea.value = `Interested in a project similar to: ${projectParam}`;
  }

  // 2. FAQ Accordion (Contact Page)
  document.querySelectorAll(".faq-item").forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
          const p = openItem.querySelector(".faq-panel");
          if (p) p.style.maxHeight = null;
        }
      });

      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      panel.style.maxHeight = willOpen ? `${panel.scrollHeight}px` : null;
    });
  });

  // 3. Smart Quote & Contact Form Validation + WhatsApp Message Preview
  document.querySelectorAll("form[data-wa-form]").forEach(form => {
    const previewBox = form.querySelector(".wa-preview-box");
    const previewText = form.querySelector(".wa-preview-text");
    const sendBtn = form.querySelector(".wa-send-direct");
    const copyBtn = form.querySelector(".wa-copy-btn");

    const validateField = input => {
      const group = input.closest(".form-group");
      if (!group) return true;
      let valid = true;
      const val = input.value.trim();

      if (input.hasAttribute("required") && !val) valid = false;
      if (valid && input.type === "email" && val) {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      }
      if (valid && input.type === "tel" && val) {
        valid = val.replace(/\D/g, "").length >= 9;
      }

      group.classList.toggle("has-error", !valid);
      return valid;
    };

    form.querySelectorAll("input, select, textarea").forEach(field => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-group")?.classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input, select, textarea"));
      let allValid = true;
      let firstInvalid = null;

      fields.forEach(f => {
        const ok = validateField(f);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = f;
        }
      });

      if (!allValid) {
        firstInvalid?.focus();
        return;
      }

      const fd = new FormData(form);
      const isQuote = form.dataset.waForm === "quote";
      const lines = [
        isQuote ? "*QUOTATION REQUEST — MALI CREATION (PVT) LTD*" : "*NEW ENQUIRY — MALI CREATION (PVT) LTD*",
        "",
        `Name: ${fd.get("name") || "-"}`,
        fd.get("company") ? `Company: ${fd.get("company")}` : null,
        `Phone: ${fd.get("phone") || "-"}`,
        fd.get("email") ? `Email: ${fd.get("email")}` : null,
        fd.get("service") ? `Required Service: ${fd.get("service")}` : null,
        fd.get("location") ? `Project Location: ${fd.get("location")}` : null,
        fd.get("size") ? `Approximate Size: ${fd.get("size")}` : null,
        fd.get("date") ? `Target Date: ${fd.get("date")}` : null,
        fd.get("subject") ? `Subject: ${fd.get("subject")}` : null,
        "",
        "Details / Requirements:",
        String(fd.get("requirements") || fd.get("message") || "Please share more details and estimated pricing.")
      ].filter(Boolean);

      const message = lines.join("\n");
      const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;

      if (previewBox && previewText && sendBtn) {
        previewText.textContent = message;
        sendBtn.href = waUrl;
        previewBox.classList.add("is-visible");
        previewBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }

      if (copyBtn) {
        copyBtn.onclick = () => {
          navigator.clipboard?.writeText(message).then(() => {
            const orig = copyBtn.textContent;
            copyBtn.textContent = "Copied!";
            setTimeout(() => (copyBtn.textContent = orig), 1800);
          });
        };
      }
    });
  });
});
