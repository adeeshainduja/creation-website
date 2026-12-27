/* ==========================================================================
   MALI CREATION (PVT) LTD — Shared Navigation, Mega Menu, Mobile Drawer,
   Lucide Icons & Subtle GSAP ScrollTrigger Animations
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize Lucide icons
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }

  // 2. Sticky Header Scroll Transition
  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  // 3. Accessible Keyboard Mega Menu Toggle
  const dropdownItems = document.querySelectorAll(".nav-item.has-dropdown");
  dropdownItems.forEach(item => {
    const trigger = item.querySelector(".nav-link");
    if (!trigger) return;

    trigger.addEventListener("click", e => {
      if (e.target.closest(".chevron") || trigger.getAttribute("href") === "#") {
        e.preventDefault();
        const open = !item.classList.contains("is-open");
        dropdownItems.forEach(i => i.classList.remove("is-open"));
        item.classList.toggle("is-open", open);
        trigger.setAttribute("aria-expanded", String(open));
      }
    });
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".nav-item.has-dropdown")) {
      dropdownItems.forEach(i => {
        i.classList.remove("is-open");
        const t = i.querySelector(".nav-link");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      dropdownItems.forEach(i => i.classList.remove("is-open"));
    }
  });

  // 4. Full-screen Mobile Navigation Drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileClose = document.querySelector(".mobile-nav-close");

  const setMobileOpen = open => {
    if (!mobileNav) return;
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    if (menuToggle) menuToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  if (menuToggle) menuToggle.addEventListener("click", () => setMobileOpen(true));
  if (mobileClose) mobileClose.addEventListener("click", () => setMobileOpen(false));
  if (mobileNav) {
    mobileNav.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => setMobileOpen(false));
    });
  }

  // Mobile Services accordion
  const mobServicesBtn = document.querySelector(".mobile-services-toggle");
  const mobServicesList = document.querySelector(".mobile-services-list");
  if (mobServicesBtn && mobServicesList) {
    mobServicesBtn.addEventListener("click", () => {
      const open = mobServicesList.classList.toggle("is-open");
      mobServicesBtn.setAttribute("aria-expanded", String(open));
    });
  }

  // 5. GSAP + ScrollTrigger Reveals (respect prefers-reduced-motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // Subtle reveal for below-the-fold cards & section blocks (never hide above-the-fold!)
    document.querySelectorAll("[data-reveal-group]").forEach(group => {
      if (group.closest(".pillars-overlap")) return;
      const rect = group.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;
      const children = Array.from(group.children).filter(el => el.offsetParent !== null);
      if (!children.length) return;
      gsap.from(children, {
        y: 22,
        opacity: 0,
        duration: 0.48,
        ease: "power2.out",
        stagger: 0.05,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: group,
          start: "top 92%",
          once: true
        }
      });
    });

    // Subtle section heading reveal (below the fold only)
    document.querySelectorAll("[data-reveal]").forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;
      gsap.from(el, {
        y: 18,
        opacity: 0,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 94%",
          once: true
        }
      });
    });

    // Subtle parallax on CTA banner background
    document.querySelectorAll(".cta-banner-bg img").forEach(img => {
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.12 },
        {
          yPercent: 6,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest(".cta-banner"),
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8
          }
        }
      );
    });
  }

  // 6. Set current year in footer copyright
  const yearEl = document.querySelectorAll("[data-year]");
  yearEl.forEach(el => (el.textContent = new Date().getFullYear()));
});
