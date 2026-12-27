/* ==========================================================================
   MALI CREATION (PVT) LTD — Portfolio Category Filtering, Alternating Swipers
   & Full-Screen Lightbox Gallery (with Counter, Thumbnails, Keyboard & Swipe)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize all category feature Swipers
  if (window.Swiper) {
    document.querySelectorAll(".cat-swiper").forEach(el => {
      const slideCount = el.querySelectorAll(".swiper-slide").length;
      if (slideCount <= 1) {
        // Hide controls if only 1 slide
        el.querySelectorAll(".swiper-button-prev, .swiper-button-next, .swiper-pagination").forEach(n => (n.style.display = "none"));
      }
      new Swiper(el, {
        loop: slideCount > 1,
        speed: 650,
        grabCursor: true,
        spaceBetween: 0,
        navigation: {
          nextEl: el.querySelector(".swiper-button-next"),
          prevEl: el.querySelector(".swiper-button-prev")
        },
        pagination: {
          el: el.querySelector(".swiper-pagination"),
          clickable: true
        }
      });
    });
  }

  // 2. Category Pill Filtering
  const filterBtns = document.querySelectorAll(".filter-pill[data-filter]");
  const catBands = document.querySelectorAll(".portfolio-cat-band[data-category]");

  if (filterBtns.length && catBands.length) {
    const applyFilter = filter => {
      filterBtns.forEach(b => {
        const active = b.dataset.filter === filter;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      catBands.forEach(band => {
        const show = filter === "all" || band.dataset.category === filter;
        band.classList.toggle("is-hidden", !show);
      });

      // Scroll smoothly to start of visible bands when selecting a category
      if (filter !== "all") {
        const target = document.getElementById(filter);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }

      if (window.ScrollTrigger) {
        setTimeout(() => ScrollTrigger.refresh(), 120);
      }
    };

    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });

    // Respect hash links like portfolio.html#outdoor-branding
    if (window.location.hash) {
      const hashId = window.location.hash.slice(1);
      const matchingBand = document.querySelector(`.portfolio-cat-band[data-category="${hashId}"]`);
      if (matchingBand) {
        setTimeout(() => matchingBand.scrollIntoView({ behavior: "smooth", block: "start" }), 180);
      }
    }
  }

  // 3. Fullscreen Lightbox Gallery (works on Portfolio, Service pages, and Project Case Studies)
  const lightbox = document.getElementById("mali-lightbox");
  if (!lightbox) return;

  const lbImg = lightbox.querySelector(".lightbox-img");
  const lbTitle = lightbox.querySelector(".lightbox-title");
  const lbMeta = lightbox.querySelector(".lightbox-meta");
  const lbCounter = lightbox.querySelector(".lightbox-counter");
  const lbThumbs = lightbox.querySelector(".lightbox-thumbs");
  const lbCaseLink = lightbox.querySelector(".lightbox-case-link");
  const btnClose = lightbox.querySelector(".lightbox-close");
  const btnPrev = lightbox.querySelector(".lightbox-nav--prev");
  const btnNext = lightbox.querySelector(".lightbox-nav--next");

  let items = [];
  let currentIndex = 0;
  let touchStartX = 0;

  const renderThumbs = () => {
    if (!lbThumbs) return;
    if (items.length <= 1) {
      lbThumbs.innerHTML = "";
      lbThumbs.style.display = "none";
      return;
    }
    lbThumbs.style.display = "flex";
    lbThumbs.innerHTML = items
      .map(
        (it, idx) => `
      <button type="button" class="lightbox-thumb ${idx === currentIndex ? "is-active" : ""}" data-idx="${idx}" aria-label="View image ${idx + 1}">
        <img src="${it.thumb || it.src}" alt="">
      </button>`
      )
      .join("");
    lbThumbs.querySelectorAll(".lightbox-thumb").forEach(btn => {
      btn.addEventListener("click", () => {
        currentIndex = Number(btn.dataset.idx);
        updateLightbox();
      });
    });
  };

  const updateLightbox = () => {
    const it = items[currentIndex];
    if (!it) return;
    lbImg.style.opacity = "0";
    setTimeout(() => {
      lbImg.src = it.src;
      lbImg.alt = it.title || "Portfolio image";
      lbImg.style.opacity = "1";
    }, 80);

    if (lbTitle) lbTitle.textContent = it.title || "";
    if (lbMeta) lbMeta.textContent = it.meta || "";
    if (lbCounter) lbCounter.textContent = `${currentIndex + 1} / ${items.length}`;
    if (lbCaseLink) {
      if (it.href) {
        lbCaseLink.href = it.href;
        lbCaseLink.style.display = "inline-flex";
      } else {
        lbCaseLink.style.display = "none";
      }
    }
    if (btnPrev) btnPrev.style.display = items.length > 1 ? "inline-flex" : "none";
    if (btnNext) btnNext.style.display = items.length > 1 ? "inline-flex" : "none";

    if (lbThumbs) {
      lbThumbs.querySelectorAll(".lightbox-thumb").forEach((t, idx) => {
        t.classList.toggle("is-active", idx === currentIndex);
        if (idx === currentIndex) {
          t.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    }
  };

  const openLightbox = (galleryItems, startIndex = 0) => {
    items = galleryItems;
    currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    renderThumbs();
    updateLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    btnClose?.focus();
  };

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  const step = dir => {
    if (items.length <= 1) return;
    currentIndex = (currentIndex + dir + items.length) % items.length;
    updateLightbox();
  };

  // Delegate clicks on [data-lightbox-src]
  document.addEventListener("click", e => {
    const trigger = e.target.closest("[data-lightbox-src]");
    if (!trigger) return;
    // Allow direct click on nested "View Case Study" anchor
    if (e.target.closest(".gallery-tile-link")) return;

    e.preventDefault();
    const groupName = trigger.dataset.lightboxGroup;
    const scope = groupName
      ? document.querySelectorAll(`[data-lightbox-group="${groupName}"]`)
      : [trigger];

    const list = [];
    const seen = new Set();
    let startIdx = 0;
    scope.forEach(el => {
      const src = el.dataset.lightboxSrc;
      if (seen.has(src)) {
        if (el === trigger) {
          startIdx = list.findIndex(x => x.src === src);
        }
        return;
      }
      seen.add(src);
      if (el === trigger) startIdx = list.length;
      list.push({
        src,
        thumb: el.dataset.lightboxThumb || src,
        title: el.dataset.lightboxTitle || "",
        meta: el.dataset.lightboxMeta || "",
        href: el.dataset.lightboxHref || ""
      });
    });
    openLightbox(list, startIdx);
  });

  btnClose?.addEventListener("click", closeLightbox);
  btnPrev?.addEventListener("click", () => step(-1));
  btnNext?.addEventListener("click", () => step(1));

  lightbox.addEventListener("click", e => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-stage")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", e => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Touch swipe inside lightbox stage
  const stage = lightbox.querySelector(".lightbox-stage");
  if (stage) {
    stage.addEventListener("touchstart", e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 48) {
        step(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }
});
