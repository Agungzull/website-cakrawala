/* =========================================================
   CAKRAWALA EDUCENTRE — APP.JS
   Navbar, modal legalitas, infinite carousel, dan lightbox.
   Chat widget tetap ditangani oleh file chat-widget.js.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // -------------------------------------------------------
  // 1. MOBILE MENU + DROPDOWN HEADER
  // -------------------------------------------------------
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navbar = document.querySelector(".navbar");
  const dropdownToggles = document.querySelectorAll(".nav-dropdown-toggle");

  const closeDropdowns = (except = null) => {
    document.querySelectorAll(".nav-item.is-open").forEach((item) => {
      if (item === except) return;
      item.classList.remove("is-open");
      item.querySelector(".nav-dropdown-toggle")?.setAttribute("aria-expanded", "false");
    });
  };

  const closeMobileMenu = () => {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    navMenu.classList.remove("open");
    closeDropdowns();
  };

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      navMenu.classList.toggle("open", open);
      if (!open) closeDropdowns();
    });
  }

  dropdownToggles.forEach((toggle) => {
    toggle.addEventListener("click", (event) => {
      event.stopPropagation();
      const item = toggle.closest(".nav-item");
      if (!item) return;

      const shouldOpen = !item.classList.contains("is-open");
      closeDropdowns(item);
      item.classList.toggle("is-open", shouldOpen);
      toggle.setAttribute("aria-expanded", String(shouldOpen));
    });
  });

  navMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (navbar && !navbar.contains(event.target)) {
      closeDropdowns();
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDropdowns();
      closeMobileMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) closeMobileMenu();
  });

  // -------------------------------------------------------
  // 2. LEGALITY DOCUMENT ZOOM MODAL
  // -------------------------------------------------------
  const docModal = document.querySelector("#doc-modal");
  const docModalImg = document.querySelector("#doc-modal-img");
  const docModalTitle = document.querySelector("#doc-modal-title");
  let lastDocTrigger = null;

  const closeDocModal = () => {
    if (!docModal || !docModalImg) return;
    docModal.hidden = true;
    docModalImg.src = "";
    lastDocTrigger?.focus();
  };

  if (docModal && docModalImg && docModalTitle) {
    document.querySelectorAll(".legality-card").forEach((card) => {
      card.addEventListener("click", () => {
        const imagePath = card.dataset.docImg;
        if (!imagePath) return;
        lastDocTrigger = card;
        docModalImg.src = imagePath;
        docModalImg.alt = card.dataset.docTitle || "Dokumen legalitas perusahaan";
        docModalTitle.textContent = card.dataset.docTitle || "Pratinjau Dokumen";
        docModal.hidden = false;
        docModal.querySelector(".doc-modal-close")?.focus();
      });
    });

    docModal.querySelectorAll("[data-close-doc]").forEach((element) => {
      element.addEventListener("click", closeDocModal);
    });
  }

  // -------------------------------------------------------
  // 3. INFINITE CAROUSEL (PROGRAM, TESTIMONI, TOKO BUKU)
  //    Menggandakan kartu di kedua ujung agar dapat loop.
  // -------------------------------------------------------
  function initInfiniteCarousel({ sliderId, prevBtnId, nextBtnId, dotsContainerId, cardSelector }) {
    const slider = document.getElementById(sliderId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);
    const dotsContainer = document.getElementById(dotsContainerId);

    if (!slider || !prevBtn || !nextBtn || !dotsContainer) return;

    const dots = Array.from(dotsContainer.querySelectorAll(".dot"));
    const originalCards = Array.from(slider.querySelectorAll(`:scope > ${cardSelector}`));
    const total = originalCards.length;

    if (total < 2 || dots.length === 0) return;

    let cloneCount = 1;
    let scrollTimer = null;
    let resizeTimer = null;
    let rebuilding = false;

    const getGap = () => {
      const style = window.getComputedStyle(slider);
      return parseFloat(style.columnGap || style.gap || "0") || 0;
    };

    const getStep = () => {
      const firstCard = slider.querySelector(cardSelector);
      if (!firstCard) return 300;
      return firstCard.getBoundingClientRect().width + getGap();
    };

    const modulo = (number, length) => ((number % length) + length) % length;

    const currentIndex = () => {
      const step = getStep();
      if (!step) return 0;
      return modulo(Math.round(slider.scrollLeft / step) - cloneCount, total);
    };

    const updateDots = () => {
      const activeIndex = currentIndex();
      dots.forEach((dot, index) => {
        const active = index === activeIndex;
        dot.classList.toggle("active", active);
        dot.setAttribute("aria-current", active ? "true" : "false");
      });
    };

    const makeClone = (card) => {
      const clone = card.cloneNode(true);
      clone.dataset.carouselClone = "true";
      clone.setAttribute("aria-hidden", "true");
      clone.setAttribute("inert", "");
      return clone;
    };

    const setInstantPosition = (left) => {
      slider.scrollTo({ left, behavior: "instant" });
    };

    const removeClones = () => {
      slider.querySelectorAll('[data-carousel-clone="true"]').forEach((clone) => clone.remove());
    };

    const buildClones = (preserveIndex = 0) => {
      rebuilding = true;
      removeClones();

      // Tunggu layout diperbarui agar jumlah kartu yang terlihat akurat.
      requestAnimationFrame(() => {
        const step = getStep();
        const visibleCards = Math.max(1, Math.ceil(slider.clientWidth / step));
        cloneCount = Math.min(total, visibleCards);

        const before = document.createDocumentFragment();
        originalCards.slice(-cloneCount).forEach((card) => before.appendChild(makeClone(card)));
        slider.prepend(before);

        const after = document.createDocumentFragment();
        originalCards.slice(0, cloneCount).forEach((card) => after.appendChild(makeClone(card)));
        slider.append(after);

        requestAnimationFrame(() => {
          const updatedStep = getStep();
          setInstantPosition(updatedStep * (cloneCount + modulo(preserveIndex, total)));
          updateDots();
          rebuilding = false;
        });
      });
    };

    const settleLoop = () => {
      if (rebuilding) return;
      const step = getStep();
      const position = Math.round(slider.scrollLeft / step);

      // Terlalu ke kiri: pindahkan ke kartu asli terakhir tanpa animasi terlihat.
      if (position < cloneCount) {
        setInstantPosition(step * (cloneCount + total - 1));
      }
      // Terlalu ke kanan: pindahkan ke kartu asli pertama.
      else if (position >= cloneCount + total) {
        setInstantPosition(step * cloneCount);
      }
      updateDots();
    };

    const scheduleSettle = () => {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(settleLoop, 110);
      updateDots();
    };

    const go = (direction) => {
      const index = currentIndex();
      const step = getStep();
      let targetIndex;

      if (direction > 0 && index === total - 1) {
        targetIndex = cloneCount + total; // clone pertama di ujung kanan
      } else if (direction < 0 && index === 0) {
        targetIndex = cloneCount - 1; // clone terakhir di ujung kiri
      } else {
        targetIndex = cloneCount + modulo(index + direction, total);
      }

      slider.scrollTo({ left: targetIndex * step, behavior: "smooth" });
    };

    nextBtn.addEventListener("click", () => go(1));
    prevBtn.addEventListener("click", () => go(-1));

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        slider.scrollTo({
          left: getStep() * (cloneCount + index),
          behavior: "smooth",
        });
      });
    });

    slider.addEventListener("scroll", scheduleSettle, { passive: true });
    // scrollend membantu browser modern; debounce di atas menjadi fallback.
    slider.addEventListener("scrollend", settleLoop);

    buildClones(0);

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        const index = currentIndex();
        buildClones(index);
      }, 160);
    });
  }

  initInfiniteCarousel({
    sliderId: "program-slider",
    prevBtnId: "prog-prev-btn",
    nextBtnId: "prog-next-btn",
    dotsContainerId: "program-dots",
    cardSelector: ".program-card",
  });

  initInfiniteCarousel({
    sliderId: "testi-slider",
    prevBtnId: "prev-btn",
    nextBtnId: "next-btn",
    dotsContainerId: "carousel-dots",
    cardSelector: ".testi-card",
  });

  initInfiniteCarousel({
    sliderId: "book-slider",
    prevBtnId: "book-prev-btn",
    nextBtnId: "book-next-btn",
    dotsContainerId: "book-dots",
    cardSelector: ".book-card",
  });

  // -------------------------------------------------------
  // 4. SHARED LIGHTBOX: GAMBAR PROGRAM + KATALOG BUKU
  // -------------------------------------------------------
  const lightbox = document.getElementById("program-lightbox");
  const lightboxContent = document.getElementById("lightbox-content");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastLightboxTrigger = null;

  const openLightbox = (images, trigger) => {
    if (!lightbox || !lightboxContent || images.length === 0) return;
    lastLightboxTrigger = trigger;
    lightboxContent.replaceChildren();

    images.forEach(({ src, alt }) => {
      const image = document.createElement("img");
      image.src = src;
      image.alt = alt;
      image.loading = "eager";
      lightboxContent.appendChild(image);
    });

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxContent) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    window.setTimeout(() => lightboxContent.replaceChildren(), 220);
    lastLightboxTrigger?.focus();
  };

  document.addEventListener("click", (event) => {
    const image = event.target.closest(".program-img, .book-img");
    if (!image || image.closest('[data-carousel-clone="true"]')) return;

    if (image.classList.contains("program-img")) {
      const images = [{ src: image.src, alt: `${image.alt} (Bagian 1)` }];
      const secondImage = image.dataset.img2;
      if (secondImage && secondImage.trim()) {
        images.push({ src: secondImage, alt: `${image.alt} (Bagian 2)` });
      }
      openLightbox(images, image);
    } else {
      openLightbox([{ src: image.src, alt: image.alt || "Gambar produk" }], image);
    }
  });

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // Tutup semua overlay menggunakan Escape.
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (docModal && !docModal.hidden) closeDocModal();
    if (lightbox?.classList.contains("open")) closeLightbox();
  });
});
