(function () {
  "use strict";

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll(".ds-section"));
  if (!sections.length) return;

  const state = {
    mode: root.getAttribute("data-mode") || "doc",
    theme: root.getAttribute("data-theme") || "light",
    currentIndex: 0,
    overviewOpen: false,
  };

  const params = new URLSearchParams(window.location.search);
  const urlMode = params.get("mode");
  const savedTheme = localStorage.getItem("ds-deck-theme");

  if (urlMode === "doc" || urlMode === "slides") state.mode = urlMode;
  if (savedTheme === "light" || savedTheme === "dark") state.theme = savedTheme;

  const progressBar = document.querySelector(".ds-progress__bar");
  const navContainer = document.querySelector(".ds-topbar__nav");
  const counterEl = document.querySelector("[data-ds-counter]");
  const overviewEl = document.querySelector(".ds-overview");
  const overviewGrid = document.querySelector(".ds-overview__grid");

  function pad(n) { return String(n).padStart(2, "0"); }

  function escapeHtml(str) {
    return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function buildNavigation() {
    if (navContainer) {
      navContainer.innerHTML = "";
      sections.forEach((sec, idx) => {
        const title = sec.getAttribute("data-title") || `Seção ${idx + 1}`;
        const a = document.createElement("a");
        a.className = "ds-nav-link";
        a.href = `#${sec.id || `section-${idx + 1}`}`;
        a.textContent = title;
        a.addEventListener("click", (e) => {
          if (state.mode === "slides") {
            e.preventDefault();
            goToSlide(idx);
          }
        });
        navContainer.appendChild(a);
      });
    }

    if (overviewGrid) {
      overviewGrid.innerHTML = "";
      sections.forEach((sec, idx) => {
        const title = sec.getAttribute("data-title") || `Slide ${idx + 1}`;
        const eyebrow = sec.querySelector(".ds-eyebrow")?.textContent?.trim() || "";
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ds-overview__card";
        btn.innerHTML = `
          <span class="ds-overview__num">${pad(idx + 1)} / ${pad(sections.length)}</span>
          <span class="ds-overview__title">${escapeHtml(title)}</span>
          ${eyebrow ? `<span class="ds-overview__sub">${escapeHtml(eyebrow)}</span>` : ""}
        `;
        btn.addEventListener("click", () => {
          goToSlide(idx);
          toggleOverview(false);
        });
        overviewGrid.appendChild(btn);
      });
    }
  }

  function setMode(mode) {
    state.mode = mode === "slides" ? "slides" : "doc";
    root.setAttribute("data-mode", state.mode);
    document.querySelectorAll("[data-set-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-set-mode") === state.mode);
    });
    if (state.mode === "slides") {
      goToSlide(state.currentIndex, false);
    } else {
      toggleOverview(false);
      updateDocProgress();
      const target = sections[state.currentIndex];
      if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    }
  }

  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    root.setAttribute("data-theme", state.theme);
    localStorage.setItem("ds-deck-theme", state.theme);
    document.querySelectorAll("[data-toggle-theme]").forEach((btn) => {
      btn.textContent = state.theme === "dark" ? "Claro" : "Escuro";
    });
  }

  function toggleTheme() { setTheme(state.theme === "dark" ? "light" : "dark"); }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }

  function goToSlide(index, updateHash = true) {
    const clamped = Math.max(0, Math.min(sections.length - 1, index));
    state.currentIndex = clamped;
    sections.forEach((sec, idx) => {
      sec.classList.toggle("is-active", idx === clamped);
      if (idx === clamped) sec.scrollTop = 0;
    });
    if (counterEl) counterEl.textContent = `${pad(clamped + 1)} / ${pad(sections.length)}`;
    if (progressBar && state.mode === "slides") progressBar.style.width = `${((clamped + 1) / sections.length) * 100}%`;
    document.querySelectorAll(".ds-overview__card").forEach((card, idx) => card.classList.toggle("is-current", idx === clamped));
    if (updateHash && sections[clamped].id) history.replaceState(null, "", `#${sections[clamped].id}`);
  }

  function toggleOverview(force) {
    if (!overviewEl) return;
    state.overviewOpen = typeof force === "boolean" ? force : !state.overviewOpen;
    overviewEl.classList.toggle("is-open", state.overviewOpen);
  }

  function updateDocProgress() {
    if (state.mode !== "doc" || !progressBar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = `${docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 100}%`;
    const links = Array.from(document.querySelectorAll(".ds-nav-link"));
    let activeIdx = 0;
    sections.forEach((sec, idx) => { if (sec.getBoundingClientRect().top <= 140) activeIdx = idx; });
    state.currentIndex = activeIdx;
    links.forEach((link, idx) => link.classList.toggle("is-active", idx === activeIdx));
  }

  function bindInspectors() {
    document.querySelectorAll(".ds-timeline, .ds-arch").forEach((widget) => {
      const inspector = widget.querySelector(".ds-inspector");
      if (!inspector) return;
      const metaEl = inspector.querySelector(".ds-inspector__meta");
      const titleEl = inspector.querySelector(".ds-inspector__title");
      const bodyEl = inspector.querySelector(".ds-inspector__body");
      const codeEl = inspector.querySelector(".ds-inspector__code");
      const selectables = Array.from(widget.querySelectorAll("[data-detail-title]"));

      function selectItem(el) {
        selectables.forEach((item) => item.classList.remove("is-selected"));
        el.classList.add("is-selected");
        if (metaEl) metaEl.textContent = el.getAttribute("data-detail-meta") || "";
        if (titleEl) titleEl.textContent = el.getAttribute("data-detail-title") || "";
        if (bodyEl) bodyEl.textContent = el.getAttribute("data-detail-body") || "";
        if (codeEl) {
          const codeText = el.getAttribute("data-detail-code") || "";
          if (codeText.trim()) {
            codeEl.textContent = codeText;
            codeEl.style.display = "block";
            inspector.classList.remove("ds-inspector--single");
          } else {
            codeEl.style.display = "none";
            inspector.classList.add("ds-inspector--single");
          }
        }
      }

      selectables.forEach((item) => item.addEventListener("click", () => selectItem(item)));
      const initial = widget.querySelector("[data-detail-title].is-selected") || selectables[0];
      if (initial) selectItem(initial);
    });
  }

  function bindTimelineFilters() {
    document.querySelectorAll(".ds-timeline").forEach((timeline) => {
      const buttons = Array.from(timeline.querySelectorAll("[data-phase-filter]"));
      const phases = Array.from(timeline.querySelectorAll(".ds-phase[data-phase]"));
      if (!buttons.length || !phases.length) return;
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = btn.getAttribute("data-phase-filter");
          buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
          phases.forEach((phase) => phase.classList.toggle("is-dimmed", !(target === "all" || phase.getAttribute("data-phase") === target)));
        });
      });
    });
  }

  function bindMatrixFilters() {
    document.querySelectorAll("[data-matrix-scope]").forEach((scope) => {
      const buttons = Array.from(scope.querySelectorAll("[data-rule-filter]"));
      const rows = Array.from(scope.querySelectorAll("tbody tr[data-rule]"));
      if (!buttons.length || !rows.length) return;
      buttons.forEach((btn) => {
        btn.addEventListener("click", () => {
          const rule = btn.getAttribute("data-rule-filter");
          buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
          rows.forEach((row) => row.classList.toggle("is-hidden", !(rule === "all" || row.getAttribute("data-rule") === rule)));
        });
      });
    });
  }

  function bindCopyButtons() {
    document.querySelectorAll(".ds-code__copy").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const pre = btn.closest(".ds-code")?.querySelector("pre");
        if (!pre) return;
        try {
          await navigator.clipboard.writeText(pre.textContent || "");
          const prev = btn.textContent;
          btn.textContent = "Copiado!";
          setTimeout(() => { btn.textContent = prev; }, 1400);
        } catch { btn.textContent = "Erro"; }
      });
    });
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-set-mode]").forEach((btn) => btn.addEventListener("click", () => setMode(btn.getAttribute("data-set-mode"))));
    document.querySelectorAll("[data-toggle-theme]").forEach((btn) => btn.addEventListener("click", toggleTheme));
    document.querySelectorAll("[data-nav-prev]").forEach((btn) => btn.addEventListener("click", () => goToSlide(state.currentIndex - 1)));
    document.querySelectorAll("[data-nav-next]").forEach((btn) => btn.addEventListener("click", () => goToSlide(state.currentIndex + 1)));
    document.querySelectorAll("[data-toggle-overview]").forEach((btn) => btn.addEventListener("click", () => toggleOverview()));
    document.querySelectorAll("[data-toggle-fullscreen]").forEach((btn) => btn.addEventListener("click", toggleFullscreen));
    document.querySelectorAll("[data-print]").forEach((btn) => btn.addEventListener("click", () => window.print()));
    window.addEventListener("scroll", updateDocProgress, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (e.key === "Escape" && state.overviewOpen) { toggleOverview(false); return; }
      if (e.key === "m" || e.key === "M") { setMode(state.mode === "doc" ? "slides" : "doc"); return; }
      if (e.key === "t" || e.key === "T") { toggleTheme(); return; }
      if (e.key === "f" || e.key === "F") { toggleFullscreen(); return; }
      if (state.mode !== "slides") return;
      if (e.key === "g" || e.key === "G") toggleOverview();
      else if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !e.shiftKey)) { e.preventDefault(); goToSlide(state.currentIndex + 1); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp" || (e.key === " " && e.shiftKey)) { e.preventDefault(); goToSlide(state.currentIndex - 1); }
      else if (e.key === "Home") { e.preventDefault(); goToSlide(0); }
      else if (e.key === "End") { e.preventDefault(); goToSlide(sections.length - 1); }
    });

    let touchStartX = 0, touchStartY = 0;
    document.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].clientX;
      touchStartY = e.changedTouches[0].clientY;
    }, { passive: true });
    document.addEventListener("touchend", (e) => {
      if (state.mode !== "slides" || state.overviewOpen) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) goToSlide(state.currentIndex + 1);
        else goToSlide(state.currentIndex - 1);
      }
    }, { passive: true });
  }

  function initFromHash() {
    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    const found = sections.findIndex((sec) => sec.id === hash);
    if (found >= 0) state.currentIndex = found;
  }

  buildNavigation();
  bindInspectors();
  bindTimelineFilters();
  bindMatrixFilters();
  bindCopyButtons();
  bindGlobalEvents();
  initFromHash();
  setTheme(state.theme);
  setMode(state.mode);
})();
