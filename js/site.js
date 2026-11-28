function pagePath(href, base = window.location.href) {
  const url = new URL(href, base);
  let path = url.pathname;
  if (path.endsWith("/index.html")) path = path.slice(0, -"/index.html".length);
  if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
  return path || "/";
}

function initHeader() {
  const header = document.querySelector("header");
  const btn = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!header || !btn || !menu) return;

  const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;
  let focusable = [];

  function getFocusable() {
    return [...menu.querySelectorAll("a[href], button, input, textarea, select, [tabindex]:not([tabindex='-1'])")];
  }

  function trapFocus(event) {
    if (event.key !== "Tab" || focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === btn)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      btn.focus();
    }
  }

  const mobileCta = header.querySelector(".header-mobile-cta");

  function syncHeaderHeight() {
    const bar = header.firstElementChild;
    if (bar) header.style.setProperty("--header-bar-h", `${bar.getBoundingClientRect().height}px`);
  }

  function setMenuOpen(open) {
    if (isDesktop()) open = false;
    syncHeaderHeight();
    btn.setAttribute("aria-expanded", String(open));
    menu.toggleAttribute("inert", !open);
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("overflow-hidden", open);
    mobileCta?.toggleAttribute("inert", open);
    if (open) {
      focusable = getFocusable();
      document.addEventListener("keydown", trapFocus);
    } else {
      document.removeEventListener("keydown", trapFocus);
    }
  }

  function syncActiveLinks() {
    const path = pagePath(window.location.href);
    const groups = [
      [header.querySelectorAll('nav[aria-label="Primary navigation"] a'), ["text-text-muted", "hover:text-text"]],
      [menu.querySelectorAll("nav a"), ["text-text-muted", "hover:text-text", "hover:bg-surface"]],
    ];

    groups.forEach(([links, inactive]) => {
      links.forEach((link) => {
        const href = pagePath(link.href);
        const active = href === path;
        link.classList.toggle("bg-surface", active);
        link.classList.toggle("text-text", active);
        inactive.forEach((name) => link.classList.toggle(name, !active));
        if (active) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });
    });
  }

  btn.addEventListener("click", () => {
    if (isDesktop()) return;
    setMenuOpen(btn.getAttribute("aria-expanded") !== "true");
  });

  menu.addEventListener("click", (event) => {
    if (!event.target.closest("a[href]")) return;
    // Closing in this same click sets `inert` before the link activates.
    setTimeout(() => setMenuOpen(false), 0);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      btn.focus();
    }
  });

  window.addEventListener("resize", () => {
    syncHeaderHeight();
    if (isDesktop() && btn.getAttribute("aria-expanded") === "true") setMenuOpen(false);
  });

  setMenuOpen(false);
  syncActiveLinks();
}

function initSliders() {
  document.querySelectorAll("[data-ba-slider]").forEach((root) => {
    const input = root.querySelector("input[type='range']");
    if (!input) return;

    const setPos = (value) => {
      const next = Math.min(100, Math.max(0, Number(value)));
      input.value = String(Math.round(next));
      root.style.setProperty("--pos", `${next}%`);
    };

    const fromClientX = (clientX) => {
      const rect = root.getBoundingClientRect();
      if (rect.width <= 0) return Number(input.value);
      return ((clientX - rect.left) / rect.width) * 100;
    };

    setPos(input.value);
    input.addEventListener("input", () => setPos(input.value));

    let pointerId = null;
    let startX = 0;
    let startY = 0;
    let dragging = false;

    root.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      dragging = event.pointerType === "mouse";
      if (!dragging) return;
      try {
        root.setPointerCapture(event.pointerId);
      } catch {
        /* Synthetic events cannot capture. */
      }
      setPos(fromClientX(event.clientX));
    });

    root.addEventListener("pointermove", (event) => {
      if (event.pointerId !== pointerId) return;
      if (!dragging) {
        const dx = event.clientX - startX;
        const dy = event.clientY - startY;
        if (Math.hypot(dx, dy) < 8) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          pointerId = null;
          return;
        }
        dragging = true;
        try {
          root.setPointerCapture(event.pointerId);
        } catch {
          /* Synthetic events cannot capture. */
        }
      }
      setPos(fromClientX(event.clientX));
    });

    const end = (event) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      dragging = false;
    };
    root.addEventListener("pointerup", end);
    root.addEventListener("pointercancel", end);
  });
}

function initReviews() {
  const root = document.querySelector("[data-reviews]");
  if (!root) return;

  const track = root.querySelector("[data-reviews-track]");
  const next = root.querySelector("[data-reviews-next]");
  const prev = root.querySelector("[data-reviews-prev]");
  const dotsWrap = root.querySelector("[data-reviews-dots]");
  if (!track || !next || !prev || !dotsWrap) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let builtPages = -1;
  let frame = 0;

  const cards = () => [...track.querySelectorAll("[data-review-card]")];

  function metrics() {
    const list = cards();
    const first = list[0];
    if (!first) return { stride: 1, pages: 1, index: 0 };
    const gap = parseFloat(getComputedStyle(track).columnGap || "0") || 0;
    const stride = first.offsetWidth + gap;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / stride));
    const pages = Math.max(1, list.length - visible + 1);
    const index = Math.min(pages - 1, Math.max(0, Math.round(track.scrollLeft / stride)));
    return { stride, pages, index };
  }

  function setArrow(button, show) {
    button.classList.toggle("hidden", !show);
    button.classList.toggle("inline-flex", show);
  }

  function scrollToPage(page) {
    const { stride, pages } = metrics();
    const nextPage = Math.max(0, Math.min(pages - 1, page));
    track.scrollTo({ left: nextPage * stride, behavior: reduced ? "auto" : "smooth" });
  }

  function render() {
    const { pages, index } = metrics();
    const multi = pages > 1;
    setArrow(next, multi && index < pages - 1);
    setArrow(prev, multi && index > 0);

    if (pages !== builtPages) {
      builtPages = pages;
      dotsWrap.replaceChildren();
      if (multi) {
        for (let i = 0; i < pages; i += 1) {
          const dot = document.createElement("button");
          dot.type = "button";
          dot.className = "inline-flex h-11 w-6 items-center justify-center";
          dot.setAttribute("aria-label", `Show review group ${i + 1} of ${pages}`);
          const mark = document.createElement("span");
          mark.setAttribute("aria-hidden", "true");
          dot.append(mark);
          dot.addEventListener("click", () => scrollToPage(i));
          dotsWrap.append(dot);
        }
      }
    }

    [...dotsWrap.children].forEach((dot, i) => {
      const mark = dot.querySelector("span");
      if (!mark) return;
      if (i === index) {
        dot.setAttribute("aria-current", "true");
        mark.className = "h-2 w-2 rounded-full bg-text";
      } else {
        dot.removeAttribute("aria-current");
        mark.className = "h-1.5 w-1.5 rounded-full bg-neutral-300";
      }
    });
  }

  next.addEventListener("click", () => scrollToPage(metrics().index + 1));
  prev.addEventListener("click", () => scrollToPage(metrics().index - 1));
  track.addEventListener(
    "scroll",
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(render);
    },
    { passive: true },
  );

  function updateReadMore() {
    root.querySelectorAll("[data-review-card]").forEach((card) => {
      const text = card.querySelector("[data-review-text]");
      const button = card.querySelector("[data-review-more]");
      if (!text || !button) return;
      if (button.getAttribute("aria-expanded") === "true") {
        button.classList.remove("hidden");
        return;
      }

      const probe = text.cloneNode(true);
      probe.classList.remove("line-clamp-3");
      probe.style.position = "absolute";
      probe.style.visibility = "hidden";
      probe.style.pointerEvents = "none";
      probe.style.width = `${text.clientWidth}px`;
      text.insertAdjacentElement("afterend", probe);
      const full = probe.scrollHeight;
      probe.remove();
      button.classList.toggle("hidden", full <= text.clientHeight + 1);
    });
  }

  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-review-more]");
    if (!button) return;
    const text = button.closest("[data-review-card]")?.querySelector("[data-review-text]");
    if (!text) return;
    const expanded = button.getAttribute("aria-expanded") === "true";
    text.classList.toggle("line-clamp-3", expanded);
    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? "Read more" : "Read less";
  });

  const observer = new ResizeObserver(() => {
    builtPages = -1;
    render();
    updateReadMore();
  });
  observer.observe(track);
  render();
  updateReadMore();
}

function initGallery() {
  document.querySelectorAll("[data-gallery-item]").forEach((item) => {
    const img = item.querySelector("[data-gallery-img]");
    const skeleton = item.querySelector("[data-skeleton]");
    const errorState = item.querySelector("[data-error-state]");
    if (!img || !skeleton || !errorState) return;

    function onLoad() {
      img.classList.remove("opacity-0");
      skeleton.remove();
    }

    function onError() {
      skeleton.remove();
      img.classList.add("hidden");
      errorState.classList.remove("hidden");
      errorState.classList.add("flex");
    }

    if (img.complete) {
      img.naturalWidth > 0 ? onLoad() : onError();
      return;
    }

    img.addEventListener("load", onLoad, { once: true });
    img.addEventListener("error", onError, { once: true });
  });

  const dialog = document.getElementById("gallery-lightbox");
  if (!dialog) return;

  const lbImg = dialog.querySelector("[data-lightbox-img]");
  const lbCounter = dialog.querySelector("[data-lightbox-counter]");
  const btnClose = dialog.querySelector("[data-lightbox-close]");
  const btnPrev = dialog.querySelector("[data-lightbox-prev]");
  const btnNext = dialog.querySelector("[data-lightbox-next]");

  let slides = [];
  let current = 0;
  let triggerEl = null;

  function collectSlides() {
    slides = [];
    document.querySelectorAll("[data-gallery-item]").forEach((item) => {
      const img = item.querySelector("[data-gallery-img]");
      if (!img) return;
      slides.push({ src: img.currentSrc || img.src, alt: img.alt });
    });
  }

  function show(index) {
    current = ((index % slides.length) + slides.length) % slides.length;
    const slide = slides[current];
    lbImg.src = slide.src;
    lbImg.alt = slide.alt;
    lbCounter.textContent = `${current + 1} / ${slides.length}`;
  }

  function open(index, trigger) {
    collectSlides();
    if (slides.length === 0) return;
    triggerEl = trigger;
    show(index);
    dialog.showModal();
  }

  function close() {
    dialog.close();
  }

  dialog.addEventListener("close", () => {
    triggerEl?.focus();
    triggerEl = null;
  });

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-gallery-index]");
    if (!btn) return;
    open(parseInt(btn.dataset.galleryIndex ?? "0", 10), btn);
  });

  btnClose.addEventListener("click", close);
  btnPrev.addEventListener("click", () => show(current - 1));
  btnNext.addEventListener("click", () => show(current + 1));

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(current - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      show(current + 1);
    }
  });

  let touchStartX = 0;
  let touchStartY = 0;
  let swiping = false;

  dialog.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
      swiping = true;
    },
    { passive: true },
  );

  dialog.addEventListener(
    "touchend",
    (event) => {
      if (!swiping || event.changedTouches.length !== 1) return;
      swiping = false;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 50 || Math.abs(dy) > Math.abs(dx)) return;
      show(dx < 0 ? current + 1 : current - 1);
    },
    { passive: true },
  );
}

function initYear() {
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initYear();
  initHeader();
  initSliders();
  initReviews();
  initGallery();
});
