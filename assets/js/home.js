/* ==========================================================================
   MALI CREATION (PVT) LTD — Homepage Cinematic Hero Slider
   Progress indicators, Pause/Play control, Swipe, Keyboard Arrows
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const heroEl = document.querySelector(".hero-swiper");
  if (!heroEl || !window.Swiper) return;

  const AUTOPLAY_DELAY = 6000;
  const counterCur = document.querySelector(".hero-counter .cur");
  const counterTotal = document.querySelector(".hero-counter .total");
  const dotsWrap = document.querySelector(".hero-dots");
  const toggleBtn = document.querySelector(".hero-toggle-autoplay");
  const slideCount = heroEl.querySelectorAll(".swiper-slide").length;

  let isPaused = false;

  if (counterTotal) {
    counterTotal.textContent = String(slideCount).padStart(2, "0");
  }

  // Build progress bar dots
  const dotEls = [];
  if (dotsWrap) {
    dotsWrap.innerHTML = "";
    for (let i = 0; i < slideCount; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hero-dot" + (i === 0 ? " is-active" : "");
      btn.setAttribute("aria-label", `Go to slide ${i + 1}`);
      btn.innerHTML = '<span class="hero-dot-fill"></span>';
      btn.addEventListener("click", () => swiper.slideToLoop(i));
      dotsWrap.appendChild(btn);
      dotEls.push(btn);
    }
  }

  const resetProgress = activeIdx => {
    dotEls.forEach((dot, idx) => {
      const fill = dot.querySelector(".hero-dot-fill");
      dot.classList.toggle("is-active", idx === activeIdx);
      if (fill) {
        fill.style.transition = "none";
        fill.style.transform = idx < activeIdx ? "scaleX(1)" : "scaleX(0)";
      }
    });
    if (!isPaused) {
      const activeFill = dotEls[activeIdx]?.querySelector(".hero-dot-fill");
      if (activeFill) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            activeFill.style.transition = `transform ${AUTOPLAY_DELAY}ms linear`;
            activeFill.style.transform = "scaleX(1)";
          });
        });
      }
    }
  };

  const swiper = new Swiper(heroEl, {
    loop: true,
    speed: 950,
    effect: "fade",
    fadeEffect: { crossFade: true },
    grabCursor: true,
    keyboard: { enabled: true, onlyInViewport: true },
    autoplay: {
      delay: AUTOPLAY_DELAY,
      disableOnInteraction: false
    },
    navigation: {
      prevEl: ".hero-prev",
      nextEl: ".hero-next"
    },
    on: {
      init(s) {
        if (counterCur) counterCur.textContent = String(s.realIndex + 1).padStart(2, "0");
        resetProgress(s.realIndex);
      },
      slideChangeTransitionStart(s) {
        if (counterCur) counterCur.textContent = String(s.realIndex + 1).padStart(2, "0");
        resetProgress(s.realIndex);
      }
    }
  });

  // Pause / Play toggle
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      toggleBtn.setAttribute("aria-pressed", String(isPaused));
      toggleBtn.setAttribute("aria-label", isPaused ? "Play slideshow" : "Pause slideshow");
      const iconName = isPaused ? "play" : "pause";
      toggleBtn.innerHTML = `<i data-lucide="${iconName}"></i>`;
      if (window.lucide) window.lucide.createIcons();

      if (isPaused) {
        swiper.autoplay.stop();
        const activeFill = dotEls[swiper.realIndex]?.querySelector(".hero-dot-fill");
        if (activeFill) {
          const computed = getComputedStyle(activeFill).transform;
          activeFill.style.transition = "none";
          activeFill.style.transform = computed;
        }
      } else {
        swiper.autoplay.start();
        resetProgress(swiper.realIndex);
      }
    });
  }
});
