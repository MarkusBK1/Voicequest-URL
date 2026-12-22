// MY VOICE QUEST — High-End Editorial Webseite & Interaktives Klang-Orakel
(function () {
  const DATA = window.VOICEQUEST_DATA;
  if (!DATA) return;

  // ================= STATE =================
  const state = {
    theme: localStorage.getItem("vq_theme_v2") || "light",
    unlocked: localStorage.getItem("vq_unlocked") === "true",
    mode: "tarot",
    filterCat: "alle",
    searchQuery: ""
  };

  // ================= DOM REFS =================
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");
  const unlockStatusBtn = document.getElementById("unlockStatusBtn");
  const unlockIcon = document.getElementById("unlockIcon");
  const unlockLabel = document.getElementById("unlockLabel");
  const mainNav = document.getElementById("mainNav");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");

  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalContent = document.getElementById("modalContent");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // ================= THEME SWITCH (Tag <-> Nacht) =================
  function applyTheme(theme) {
    state.theme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("vq_theme_v2", theme);
    themeIcon.textContent = theme === "light" ? "☀" : "☽";
    themeLabel.textContent = theme === "light" ? "Tag" : "Nacht";
  }

  themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "mystic" ? "light" : "mystic");
  });

  // ================= SCROLL REVEAL =================
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // ================= MOBILE MENU =================
  mobileMenuBtn.addEventListener("click", () => mainNav.classList.toggle("open"));
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mainNav.classList.remove("open"));
  });

  // ================= UNLOCK / PAYWALL STATE =================
  function isCardAccessible(card) {
    return card.free || state.unlocked;
  }

  function updateUnlockUI() {
    unlockStatusBtn.classList.toggle("unlocked", state.unlocked);
    unlockIcon.textContent = state.unlocked ? "✦" : "🔒";
    unlockLabel.textContent = state.unlocked ? "33/33 Unlocked" : "4/33 Frei";

    const sub = document.getElementById("appSubtitle");
    if (sub) {
      sub.innerHTML = state.unlocked
        ? "<strong>Vollversion aktiv:</strong> Alle 33 Übungskarten und Videos sind für dich freigeschaltet!"
        : "Ziehe intuitiv eine verdeckte Karte oder stöbere durch alle 33 Übungskarten. <strong>4 Karten inkl. Video sind komplett frei</strong> – alle 33 schaltest du mit deinem Code frei.";
    }
    renderAppCards();
  }

  // ================= APP MODE SWITCHING =================
  function switchAppMode(mode) {
    state.mode = mode;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
    document.querySelectorAll(".app-panel").forEach((p) => {
      p.style.display = p.id === `panel-${mode}` ? "block" : "none";
    });
  }

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchAppMode(btn.dataset.mode));
  });

  // Hero & Section Shortcuts
  document.getElementById("heroDrawCta").addEventListener("click", () => switchAppMode("tarot"));
  const floatCover = document.getElementById("heroFloatCover");
  if (floatCover) floatCover.addEventListener("click", () => {
    document.getElementById("kartenset").scrollIntoView({ behavior: "smooth" });
  });
  const floatLotus = document.getElementById("heroFloatLotus");
  if (floatLotus) floatLotus.addEventListener("click", () => {
    const lotus = DATA.cards.find((c) => c.slug === "lotusbluete");
    if (lotus) openCardDetailModal(lotus);
  });
  document.getElementById("silkeGuideBtn").addEventListener("click", () => {
    document.getElementById("starter-guide").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("shopBuyBtn").addEventListener("click", openBuyModal);
  document.getElementById("shopUnlockBtn").addEventListener("click", openUnlockModal);
  unlockStatusBtn.addEventListener("click", openUnlockModal);
  document.getElementById("coachingBookBtn").addEventListener("click", openContactModal);
  document.getElementById("silkeContactBtn").addEventListener("click", openContactModal);
  const smBtn = document.getElementById("silkymusicInfoBtn");
  if (smBtn) smBtn.addEventListener("click", openContactModal);

  // ================= MODAL HELPERS =================
  function openModal(html) {
    modalContent.innerHTML = html;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalContent.innerHTML = "";
    if (window.location.hash.startsWith("#/karte/")) {
      history.replaceState(null, "", "#orakel");
    }
  }

  // ================= UNIVERSELLER INLINE-VIDEO-ADAPTER (YouTube / Bunny / Cloudflare / MP4) =================
  function parseVideoSource(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return { type: "none" };
    const url = rawUrl.trim();
    if (!url) return { type: "none" };

    // YouTube: watch?v=, youtu.be/, shorts/, embed/
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtube-nocookie\.com\/embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/
    );
    if (ytMatch) {
      return {
        type: "iframe",
        provider: "YouTube",
        embedUrl: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1&playsinline=1`
      };
    }

    // Bunny Stream: iframe.mediadelivery.net/embed/... oder /play/...
    if (/^https:\/\/iframe\.mediadelivery\.net\/(embed|play)\//i.test(url)) {
      const normalized = url.replace(/\/play\//i, "/embed/");
      const sep = normalized.includes("?") ? "&" : "?";
      return {
        type: "iframe",
        provider: "Stream",
        embedUrl: normalized.includes("responsive=") ? normalized : `${normalized}${sep}autoplay=false&preload=true&responsive=true`
      };
    }

    // Cloudflare Stream
    if (/^https:\/\/(?:iframe\.videodelivery\.net|customer-[a-z0-9]+\.cloudflarestream\.com)\//i.test(url)) {
      return { type: "iframe", provider: "Stream", embedUrl: url };
    }

    // Direkte MP4 / WebM Datei
    if (/\.(mp4|webm)(\?.*)?$/i.test(url)) {
      return { type: "video", provider: "Video", src: url };
    }

    // Fallback (z. B. noch nicht migrierte OneDrive-Links)
    return { type: "external", provider: "Extern", href: url };
  }

  function renderInlinePlayerMarkup(parsed, title, duration) {
    if (parsed.type === "iframe") {
      return `
        <div class="modal-video-section" id="modalVideoPlayer">
          <div class="modal-video-meta">
            <strong>Übungsvideo · ${title}</strong>
            <span>${duration ? duration + " · " : ""}${parsed.provider}</span>
          </div>
          <div class="modal-video-box">
            <iframe
              src="${parsed.embedUrl}"
              title="Übungsvideo: ${title}"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerpolicy="strict-origin-when-cross-origin"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      `;
    }
    if (parsed.type === "video") {
      return `
        <div class="modal-video-section" id="modalVideoPlayer">
          <div class="modal-video-meta">
            <strong>Übungsvideo · ${title}</strong>
            <span>${duration || ""}</span>
          </div>
          <div class="modal-video-box is-mp4">
            <video controls playsinline preload="metadata">
              <source src="${parsed.src}" type="video/mp4" />
              Dein Browser unterstützt kein HTML5-Video.
            </video>
          </div>
        </div>
      `;
    }
    return "";
  }

  function openIntroVideoModal(videoItem) {
    const parsed = parseVideoSource(videoItem.videoUrl);
    if (parsed.type === "iframe" || parsed.type === "video") {
      openModal(`
        <div class="eyebrow">${videoItem.badge || "Einführung"} · ${videoItem.duration || ""}</div>
        <h2 style="font-size:1.85rem;margin-bottom:0.5rem;">${videoItem.title}</h2>
        <p style="color:var(--text-muted);margin-bottom:0.5rem;">${videoItem.description || ""}</p>
        ${renderInlinePlayerMarkup(parsed, videoItem.title, videoItem.duration)}
      `);
    } else if (videoItem.videoUrl) {
      window.open(videoItem.videoUrl, "_blank", "noopener");
    }
  }

  modalCloseBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // ================= RENDER 4 STATIONEN: PARTITUR-FLUSS (OBEN) + TAB (VARIANTE B) =================
  function openColorInDeck(catId) {
    state.filterCat = catId;
    updateFilterButtons();
    switchAppMode("explorer");
    renderAppCards();
    document.getElementById("orakel").scrollIntoView({ behavior: "smooth" });
  }

  function renderPartiturFlow() {
    const flow = document.getElementById("partiturFlow");
    if (!flow) return;
    const spine = flow.querySelector(".partitur-spine");
    flow.innerHTML = "";
    if (spine) flow.appendChild(spine);

    const ordered = Object.values(DATA.categories).sort((a, b) => a.order - b.order);
    const tilts = ["-3deg", "3deg", "-2.5deg", "2.5deg"];
    const softMap = { blau: "var(--vq-blau-soft)", orange: "var(--vq-orange-soft)", lila: "var(--vq-lila-soft)", gruen: "var(--vq-gruen-soft)" };

    ordered.forEach((cat, idx) => {
      const count = DATA.cards.filter((c) => c.category === cat.id).length;
      const row = document.createElement("div");
      row.className = "station-row reveal" + (idx % 2 === 1 ? " flip" : "");
      row.style.setProperty("--st-color", cat.color);
      row.style.setProperty("--st-bg", softMap[cat.id] || "var(--bg-surface)");

      row.innerHTML = `
        <div class="station-node">0${cat.order}</div>
        <div class="station-card-panel" data-num="0${cat.order}">
          <div class="element-head" style="margin-bottom:0.5rem;">
            <span style="color:${cat.colorDeep};">${cat.stationHeading} · ${cat.title}</span>
            <span>${count} Karten</span>
          </div>
          <h3 style="font-size:1.45rem;margin-bottom:0.65rem;">${cat.keywords}</h3>
          <p style="color:var(--text-muted);font-size:0.93rem;margin:0 0 1.1rem;">${cat.hoverText}</p>
          <span class="element-cta" style="color:${cat.colorDeep};">Karten dieser Farbe öffnen →</span>
        </div>
        <div class="station-deck-visual">
          <div class="station-back-card" style="--tilt:${tilts[idx]};">
            <img src="${cat.backImage}" alt="${cat.label} Deckblatt" loading="lazy" />
            <div class="station-hover-overlay">
              <strong style="color:${cat.color};margin-bottom:0.45rem;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;">${cat.stationHeading}</strong>
              <span>${cat.hoverText}</span>
            </div>
          </div>
        </div>
      `;

      row.querySelector(".station-card-panel").addEventListener("click", () => openColorInDeck(cat.id));
      row.querySelector(".station-deck-visual").addEventListener("click", () => openColorInDeck(cat.id));
      flow.appendChild(row);
      revealObserver.observe(row);
    });
  }

  function buildStationCards(grid) {
    if (!grid) return;
    const ordered = Object.values(DATA.categories).sort((a, b) => a.order - b.order);
    const softMap = { blau: "var(--vq-blau-soft)", orange: "var(--vq-orange-soft)", lila: "var(--vq-lila-soft)", gruen: "var(--vq-gruen-soft)" };
    grid.innerHTML = "";
    ordered.forEach((cat) => {
      const count = DATA.cards.filter((c) => c.category === cat.id).length;
      const card = document.createElement("div");
      card.className = "element-card";
      card.style.setProperty("--el-color", cat.color);
      card.style.setProperty("--el-bg", softMap[cat.id] || "var(--bg-surface)");
      card.innerHTML = `
        <div class="element-head">
          <span>${cat.stationHeading}</span>
          <span>${count} Karten</span>
        </div>
        <h3>${cat.keywords}</h3>
        <div class="element-back-preview">
          <img src="${cat.backImage}" alt="${cat.label} Deckblatt" loading="lazy" />
          <div class="element-hover-info">
            <strong style="color:${cat.color};margin-bottom:0.45rem;font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;">${cat.stationHeading} · ${cat.title}</strong>
            <span>${cat.hoverText}</span>
          </div>
        </div>
        <span class="element-cta">Karten dieser Farbe öffnen →</span>
      `;
      card.addEventListener("click", () => openColorInDeck(cat.id));
      grid.appendChild(card);
    });
  }

  function renderElements() {
    renderPartiturFlow();
    buildStationCards(document.getElementById("stationenTabGrid"));
  }

  // ================= 3D TAROT CARD COMPONENT =================
  function createCardElement(card, options = {}) {
    const cat = DATA.categories[card.category];
    const accessible = isCardAccessible(card);
    const startFlipped = options.startFlipped ?? (accessible && !options.startBack);

    const slot = document.createElement("div");
    slot.className = "tarot-card-slot" + (startFlipped ? " is-flipped" : "");

    const badgeText = card.free ? "✦ Frei" : (state.unlocked ? "✦ Unlocked" : "🔒 Unlocked");
    const badgeClass = accessible ? "free" : "locked";

    slot.innerHTML = `
      <div class="tarot-card-inner">
        <div class="tarot-face tarot-face-back">
          <span class="card-badge ${badgeClass}">${badgeText}</span>
          <img src="${cat.backImage}" alt="${cat.label} Tarot-Rückseite" loading="lazy" />
          <div class="card-lock-overlay">
            <div style="color:var(--gold);margin-bottom:0.2rem;">${accessible ? "✦" : "🔒"}</div>
            <div class="lock-title">${card.title}</div>
            <small style="opacity:0.8;margin-top:0.2rem;">${accessible ? "Antippen zum Umdrehen" : "In der Vollversion"}</small>
          </div>
        </div>
        <div class="tarot-face tarot-face-front">
          <span class="card-badge ${badgeClass}">${badgeText}</span>
          <img src="${card.image}" alt="${card.title}" loading="lazy" />
        </div>
      </div>
      <div class="card-meta-bar">
        <span class="card-meta-title">${card.number}. ${card.title}</span>
        <span class="card-meta-cat" style="background:${cat.color};">${cat.title}</span>
      </div>
    `;

    slot.querySelector(".tarot-card-inner").addEventListener("click", () => {
      if (!accessible) {
        openLockedCardModal(card);
        return;
      }
      if (!slot.classList.contains("is-flipped")) {
        slot.classList.add("is-flipped");
        setTimeout(() => openCardDetailModal(card), 500);
      } else {
        openCardDetailModal(card);
      }
    });

    return slot;
  }

  // ================= EXPLORER (33 CARDS) =================
  function updateFilterButtons() {
    document.querySelectorAll("#categoryFilters .filter-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.cat === state.filterCat);
    });
  }

  function renderAppCards() {
    const grid = document.getElementById("appCardsGrid");
    if (!grid) return;
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = DATA.cards.filter((card) => {
      if (state.filterCat === "free" && !card.free) return false;
      if (["blau", "orange", "lila", "gruen"].includes(state.filterCat) && card.category !== state.filterCat) {
        return false;
      }
      if (q) {
        const hay = `${card.title} ${card.shortDesc} ${card.instructions}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    grid.innerHTML = "";
    if (!filtered.length) {
      grid.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;">Keine Karte gefunden für „${state.searchQuery}“.</p>`;
      return;
    }

    filtered.forEach((card) => {
      grid.appendChild(createCardElement(card, { startFlipped: isCardAccessible(card) }));
    });
  }

  document.querySelectorAll("#categoryFilters .filter-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filterCat = btn.dataset.cat;
      updateFilterButtons();
      renderAppCards();
    });
  });

  document.getElementById("cardSearchInput").addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderAppCards();
  });

  // ================= TAROT DRAW =================
  function drawCard(categoryFilter = "any") {
    let pool = DATA.cards.filter((c) => isCardAccessible(c));
    if (categoryFilter !== "any") {
      const catPool = pool.filter((c) => c.category === categoryFilter);
      if (catPool.length) pool = catPool;
    }
    const picked = pool[Math.floor(Math.random() * pool.length)];
    const cat = DATA.categories[picked.category];

    const mount = document.getElementById("drawnSpotlightMount");
    mount.innerHTML = `
      <div class="drawn-spotlight">
        <div id="drawnCardSlot"></div>
        <div>
          <div class="eyebrow">${cat.label} · ${cat.title}</div>
          <h3 style="font-size:2.1rem;margin-bottom:0.55rem;">${picked.title}</h3>
          <p style="color:var(--gold);font-weight:500;margin-bottom:0.8rem;">${picked.shortDesc}</p>
          <p style="color:var(--text-muted);font-size:0.95rem;margin-bottom:1.3rem;">${picked.instructions}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <button class="btn btn-primary btn-sm" id="drawnOpenVideoBtn">Video &amp; Vollansicht</button>
            <button class="btn btn-outline btn-sm" id="drawnAgainBtn">Noch eine Karte ziehen</button>
          </div>
          ${!state.unlocked ? `<p style="font-size:0.8rem;color:var(--text-soft);margin-top:0.9rem;">Du ziehst aus den 4 freien Vorschau-Karten. <a href="#" id="drawnUnlockLink" style="color:var(--gold);text-decoration:underline;">Alle 33 Karten freischalten</a></p>` : ""}
        </div>
      </div>
    `;

    const cardEl = createCardElement(picked, { startBack: true });
    document.getElementById("drawnCardSlot").appendChild(cardEl);
    setTimeout(() => cardEl.classList.add("is-flipped"), 180);

    document.getElementById("drawnOpenVideoBtn").addEventListener("click", () => openCardDetailModal(picked));
    document.getElementById("drawnAgainBtn").addEventListener("click", () => drawCard(categoryFilter));
    const uLink = document.getElementById("drawnUnlockLink");
    if (uLink) uLink.addEventListener("click", (e) => { e.preventDefault(); openUnlockModal(); });
  }

  document.querySelectorAll("#tarotFanDeck .fan-pick-btn").forEach((btn) => {
    btn.addEventListener("click", () => drawCard(btn.dataset.draw));
  });
  document.getElementById("drawRandomBtn").addEventListener("click", () => drawCard("any"));

  // ================= STARTER GUIDE (FARBIGE KAPITEL-PARTITUR) =================
  function renderStarterGuide() {
    const container = document.getElementById("starterGuideContainer");
    const mainGuide = DATA.introVideos[0];
    const extras = DATA.introVideos.slice(1);
    const chColors = ["var(--vq-blau)", "var(--vq-orange)", "var(--vq-lila)", "var(--vq-gruen)"];

    container.innerHTML = `
      <div class="guide-card">
        <div class="eyebrow">${mainGuide.badge} · ${mainGuide.duration}</div>
        <h3 style="font-size:1.85rem;margin-bottom:0.65rem;">${mainGuide.title}</h3>
        <p style="color:var(--text-muted);">${mainGuide.description}</p>
        <ul class="chapter-list">
          ${mainGuide.chapters.map((ch, i) => `<li style="--ch-col:${chColors[i % chColors.length]};">${ch}</li>`).join("")}
        </ul>
        ${
          parseVideoSource(mainGuide.videoUrl).type === "iframe" || parseVideoSource(mainGuide.videoUrl).type === "video"
            ? `<button type="button" class="btn btn-primary" data-intro-play="0">Starter-Guide ansehen</button>`
            : `<a class="btn btn-primary" href="${mainGuide.videoUrl}" target="_blank" rel="noopener">Starter-Guide ansehen</a>`
        }
      </div>
      <div style="display:grid;gap:1.2rem;">
        ${extras.map((v, i) => {
          const vp = parseVideoSource(v.videoUrl);
          const btnHtml = (vp.type === "iframe" || vp.type === "video")
            ? `<button type="button" class="btn btn-outline btn-sm" data-intro-play="${i + 1}">Video ansehen</button>`
            : `<a class="btn btn-outline btn-sm" href="${v.videoUrl}" target="_blank" rel="noopener">Video öffnen</a>`;
          return `
          <div class="guide-card" style="border-top: 4px solid ${i === 0 ? "var(--vq-lila)" : "var(--vq-orange)"};">
            <div class="eyebrow">${v.badge} · ${v.duration}</div>
            <h4 style="font-size:1.4rem;margin-bottom:0.5rem;">${v.title}</h4>
            <p style="color:var(--text-muted);font-size:0.9rem;margin-bottom:1.1rem;">${v.description}</p>
            ${btnHtml}
          </div>
        `;
        }).join("")}
      </div>
    `;

    container.querySelectorAll("[data-intro-play]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.introPlay);
        if (DATA.introVideos[idx]) openIntroVideoModal(DATA.introVideos[idx]);
      });
    });
  }

  // ================= MODALS =================
  function openCardDetailModal(card) {
    const cat = DATA.categories[card.category];
    const qrUrl = `myvoicequest.de/#/karte/${card.slug}`;
    history.replaceState(null, "", `#/karte/${card.slug}`);

    const parsedVideo = parseVideoSource(card.videoUrl);
    const inlinePlayerHtml = renderInlinePlayerMarkup(parsedVideo, card.title, card.duration);

    let videoBtn = `<button class="btn btn-outline" disabled>Video wird noch hochgeladen</button>`;
    if (parsedVideo.type === "iframe" || parsedVideo.type === "video") {
      videoBtn = `<button type="button" class="btn btn-primary" id="scrollToModalVideoBtn">Zum Übungsvideo (${card.duration})</button>`;
    } else if (parsedVideo.type === "external") {
      videoBtn = `<a class="btn btn-primary" href="${parsedVideo.href}" target="_blank" rel="noopener">Übungsvideo öffnen (${card.duration})</a>`;
    }

    openModal(`
      <div class="modal-card-layout">
        <div>
          <img src="${card.image}" alt="${card.title}" style="border-radius:16px;border:1.5px solid var(--gold);box-shadow:var(--shadow-luxury);width:100%;" />
          <div class="qr-pill">QR-Ziel: ${qrUrl}</div>
        </div>
        <div>
          <div class="eyebrow">${cat.label} · ${cat.title} · Karte #${card.number}</div>
          <h2 style="font-size:2.3rem;margin-bottom:0.6rem;">${card.title}</h2>
          <p style="color:var(--gold);font-weight:500;margin-bottom:1rem;">${card.shortDesc}</p>
          <p style="color:var(--text-muted);margin-bottom:1.6rem;">${card.instructions}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.8rem;align-items:center;">
            ${videoBtn}
            <button class="btn btn-ghost btn-sm" id="nextStationBtn">Nächste Karte →</button>
          </div>
        </div>
      </div>
      ${inlinePlayerHtml}
    `);

    const scrollVideoBtn = document.getElementById("scrollToModalVideoBtn");
    if (scrollVideoBtn) {
      scrollVideoBtn.addEventListener("click", () => {
        const playerEl = document.getElementById("modalVideoPlayer");
        if (playerEl) playerEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    document.getElementById("nextStationBtn").addEventListener("click", () => {
      const idx = DATA.cards.findIndex((c) => c.slug === card.slug);
      const next = DATA.cards[(idx + 1) % DATA.cards.length];
      isCardAccessible(next) ? openCardDetailModal(next) : openLockedCardModal(next);
    });
  }

  function openLockedCardModal(card) {
    const cat = DATA.categories[card.category];
    openModal(`
      <div class="modal-card-layout">
        <div style="text-align:center;">
          <img src="${cat.backImage}" alt="${cat.label} Rückseite" style="border-radius:16px;border:1.5px solid var(--gold);box-shadow:var(--shadow-luxury);max-width:220px;margin:0 auto;" />
        </div>
        <div>
          <div class="eyebrow">🔒 Vollversion · ${cat.label} (${cat.title})</div>
          <h2 style="font-size:2.1rem;margin-bottom:0.6rem;">${card.title}</h2>
          <p style="color:var(--text-muted);">
            Diese Karte inkl. persönlichem Übungsvideo gehört zu den <strong>27 erweiterten Karten</strong> im kompletten MY VOICE QUEST Deck.
          </p>
          <p style="color:var(--text-muted);">
            Mit dem Kauf des Kartensets oder der Online-Freischaltung erhältst du sofort Zugriff auf <strong>alle 33 Karten &amp; Videos</strong>.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:0.8rem;margin-top:1.5rem;">
            <button class="btn btn-primary" id="lockedBuyBtn">Kartenset kaufen</button>
            <button class="btn btn-outline" id="lockedUnlockBtn">Freischaltcode eingeben</button>
          </div>
        </div>
      </div>
    `);
    document.getElementById("lockedBuyBtn").addEventListener("click", openBuyModal);
    document.getElementById("lockedUnlockBtn").addEventListener("click", openUnlockModal);
  }

  function openUnlockModal() {
    openModal(`
      <div class="eyebrow">Zugang &amp; Freischaltung</div>
      <h2 style="font-size:2.1rem;margin-bottom:0.6rem;">${state.unlocked ? "✦ Alle 33 Karten sind freigeschaltet!" : "Alle 33 Karten freischalten"}</h2>
      <p style="color:var(--text-muted);">
        Hast du bereits dein MY VOICE QUEST Kartenset? Gib hier deinen Freischaltcode ein, um sofort alle 33 Karten &amp; Videos zu öffnen.
      </p>
      <div class="code-input-row">
        <input type="text" id="unlockCodeInput" class="code-input" placeholder="Code (z. B. VOICEQUEST33)" />
        <button class="btn btn-primary" id="applyUnlockCodeBtn">Freischalten</button>
      </div>
      <p id="unlockFeedback" style="font-size:0.88rem;margin-top:0.6rem;color:var(--gold);"></p>

      <div style="margin-top:1.6rem;padding:1.1rem 1.25rem;border-radius:16px;background:var(--bg-surface-2);border:1px solid var(--border-subtle);">
        <strong style="font-size:0.86rem;color:var(--gold);">Entwickler-Vorschau (für dich &amp; Silke):</strong>
        <p style="margin:0.35rem 0 0.85rem;font-size:0.84rem;color:var(--text-muted);">
          Test-Code: <code>VOICEQUEST33</code> – oder direkt per Klick zwischen 4-Karten-Vorschau und allen 33 Karten umschalten:
        </p>
        <button class="btn btn-outline btn-sm" id="devToggleUnlockBtn">
          ${state.unlocked ? "🔒 Zurück zur 4-Karten-Vorschau" : "✦ Alle 33 Karten zum Testen freischalten"}
        </button>
      </div>
    `);

    document.getElementById("applyUnlockCodeBtn").addEventListener("click", () => {
      const val = document.getElementById("unlockCodeInput").value.trim().toUpperCase();
      const fb = document.getElementById("unlockFeedback");
      if (DATA.brand.demoUnlockCodes.includes(val)) {
        state.unlocked = true;
        localStorage.setItem("vq_unlocked", "true");
        updateUnlockUI();
        fb.textContent = "✦ Code akzeptiert! Alle 33 Karten & Videos sind jetzt frei.";
        setTimeout(closeModal, 900);
      } else {
        fb.textContent = "Code nicht erkannt. Tipp zum Testen: VOICEQUEST33";
      }
    });

    document.getElementById("devToggleUnlockBtn").addEventListener("click", () => {
      state.unlocked = !state.unlocked;
      localStorage.setItem("vq_unlocked", String(state.unlocked));
      updateUnlockUI();
      closeModal();
    });
  }

  function openSilkeModal() {
    openModal(`
      <div class="buy-modal-hero">
        <div class="buy-modal-cover is-silke" id="silkeModalPhotoTarget">
          <img src="assets/photos/silke-buehne-live.jpg?v=orig2" alt="Silke Breidbach live auf der Bühne mit Band" />
        </div>
        <div>
          <div class="eyebrow">Über Silke Breidbach</div>
          <h2 style="font-size:2rem;margin-bottom:0.45rem;">Willkommen! Ich bin Silke.</h2>
          <p style="color:var(--text-muted);margin:0;">
            Gründerin von <strong>MY VOICE QUEST</strong> – Sängerin, Vocal Coach, Atem-Forscherin, Liedermacherin und Musikerin. Spielerisches, ganzheitliches Stimmcoaching mit Leichtigkeit und Humor.
          </p>
        </div>
      </div>
      <div class="dual-offer-grid" style="margin-top:1.4rem;gap:1.2rem;">
        <div class="guide-card">
          <div class="eyebrow" style="margin-bottom:0.5rem;">Stimme &amp; Haltung</div>
          <h3 style="font-size:1.4rem;margin-bottom:0.4rem;">Die Kraft des befreiten Atems</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;">„Die Magie der Stimme – die Kraft der Musik. Den Zauber des Augenblicks, ganzheitliches Stimmcoaching und Lebensfreude.“</p>
          <button class="btn btn-primary btn-sm" style="margin-top:0.8rem;width:100%;" id="silkeModalFullBtn">Mehr über Silke lesen</button>
        </div>
        <div class="guide-card">
          <div class="eyebrow" style="margin-bottom:0.5rem;">1:1 Coaching &amp; Musik</div>
          <h3 style="font-size:1.4rem;margin-bottom:0.4rem;">Persönliche Begleitung</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;">Individuelles Stimmcoaching (live oder online), Workshops, 15-Min.-Starter-Guide sowie Hörproben auf YouTube.</p>
          <button class="btn btn-outline btn-sm" style="margin-top:0.8rem;width:100%;" id="silkeModalContactBtn">Kontakt zu Silke</button>
        </div>
      </div>
    `);
    document.getElementById("silkeModalFullBtn").addEventListener("click", () => {
      closeModal();
      const s = document.getElementById("silke");
      if (s) s.scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("silkeModalContactBtn").addEventListener("click", openContactModal);
  }

  function openBuyModal() {
    openModal(`
      <div class="buy-modal-hero">
        <div class="buy-modal-cover" id="buyModalCoverTarget">
          <img src="assets/photos/cover-my-voice-quest.jpg" alt="MY VOICE QUEST 33-Karten-Set" />
        </div>
        <div>
          <div class="eyebrow">Bestellen &amp; Freischalten</div>
          <h2 style="font-size:2rem;margin-bottom:0.45rem;">MY VOICE QUEST Kartenset kaufen</h2>
          <p style="color:var(--text-muted);margin:0;">
            Wähle deine Variante – im nächsten Schritt verknüpfen wir hier euren direkten Checkout (Stripe, PayPal, Digistore24 oder Apple/Google In-App-Kauf):
          </p>
        </div>
      </div>
      <div class="dual-offer-grid" style="margin-top:1.4rem;gap:1.2rem;">
        <div class="guide-card">
          <div class="eyebrow" style="margin-bottom:0.5rem;">Physisch + Digital</div>
          <h3 style="font-size:1.5rem;margin-bottom:0.4rem;">Das 33-Karten-Set</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;">33 handillustrierte Karten mit QR-Codes + Freischaltcode für alle Videos in der Online-App.</p>
          <button class="btn btn-primary btn-sm" style="margin-top:0.8rem;width:100%;" id="buyPhysicalDemo">Jetzt anfragen / bestellen</button>
        </div>
        <div class="guide-card">
          <div class="eyebrow" style="margin-bottom:0.5rem;">Sofort digital</div>
          <h3 style="font-size:1.5rem;margin-bottom:0.4rem;">Online-App Unlocked</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;">Sofortiger Zugang zu allen 33 Karten, Übungsvideos, Tarot-Orakel &amp; 4-Karten-Ritual.</p>
          <button class="btn btn-outline btn-sm" style="margin-top:0.8rem;width:100%;" id="buyDigitalDemo">Digital freischalten</button>
        </div>
      </div>
      <p id="buyFeedback" style="margin-top:1rem;color:var(--gold);font-size:0.9rem;"></p>
    `);
    document.getElementById("buyPhysicalDemo").addEventListener("click", () => {
      document.getElementById("buyFeedback").textContent = "✦ Demo-Hinweis: Sobald Preis & Zahlungsanbieter feststehen, führt dieser Button direkt zum Checkout.";
    });
    document.getElementById("buyDigitalDemo").addEventListener("click", openUnlockModal);
  }

  function openContactModal() {
    openModal(`
      <div class="eyebrow">Persönlicher Kontakt</div>
      <h2 style="font-size:2.1rem;margin-bottom:0.6rem;">Schreib Silke Breidbach</h2>
      <p style="color:var(--text-muted);">
        Für kostenlose Erstberatung, 1:1 Stimmcoaching, Workshops, Konzerte oder Fragen zum Kartenset:
      </p>
      <p style="margin-top:1.2rem;">
        <a class="btn btn-primary" href="mailto:silkymusic.berlin@gmail.com?subject=Anfrage%20MY%20VOICE%20QUEST">E-Mail an Silke senden</a>
      </p>
    `);
  }

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const titles = { impressum: "Impressum", datenschutz: "Datenschutzerklärung", agb: "Allgemeine Geschäftsbedingungen (AGB)" };
      openModal(`
        <div class="eyebrow">Rechtliches</div>
        <h2 style="font-size:2rem;">${titles[btn.dataset.legal]}</h2>
        <p style="color:var(--text-muted);">
          Platzhalter für die finalen rechtlichen Angaben von <strong>Silke Breidbach / MY VOICE QUEST</strong> vor dem offiziellen Livegang.
        </p>
      `);
    });
  });

  // ================= QR DEEP LINKING (#/karte/<slug>) =================
  function checkHashRoute() {
    const hash = window.location.hash || "";
    const match = hash.match(/^#\/karte\/([a-z0-9-]+)$/i);
    if (match) {
      const card = DATA.cards.find((c) => c.slug === match[1].toLowerCase());
      if (card) {
        isCardAccessible(card) ? openCardDetailModal(card) : openLockedCardModal(card);
      }
    }
  }
  window.addEventListener("hashchange", checkHashRoute);

  // ================= SCROLL KLANG-PROGRESS-LINIE =================
  const klangProgress = document.getElementById("klangProgress");
  if (klangProgress) {
    window.addEventListener("scroll", () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.max(0, (h.scrollTop / max) * 100)) : 0;
      klangProgress.style.width = `${pct}%`;
    }, { passive: true });
  }

  // ================= PROMO-VIDEO INTERAKTIVE END-SLIDE (AB 25,0s) =================
  const promoVideo = document.getElementById("promoVideo");
  const promoVideoStage = document.getElementById("promoVideoStage");
  const promoVideoCta = document.getElementById("promoVideoCta");
  const promoVideoReplay = document.getElementById("promoVideoReplay");
  const promoVideoMute = document.getElementById("promoVideoMute");
  const promoVideoExpand = document.getElementById("promoVideoExpand");
  const promoPhotoSilke = document.getElementById("promoPhotoSilke");
  const promoPhotoCover = document.getElementById("promoPhotoCover");

  if (promoVideo && promoVideoStage && promoVideoCta) {
    promoVideo.disablePictureInPicture = true;

    const PROMO_CTA_START_SEC = 27.70; // Slide 5 ist ab 27,76s vollstaendig eingeblendet (33,0s Video)
    const endOverlayEls = [promoVideoCta, promoVideoReplay, promoPhotoSilke, promoPhotoCover].filter(Boolean);
    let userPausedPromo = false;
    let promoAutoStarted = false;

    const syncPromoCta = () => {
      const show = promoVideo.ended || promoVideo.currentTime >= PROMO_CTA_START_SEC;
      endOverlayEls.forEach((el) => {
        el.classList.toggle("is-visible", show);
        el.setAttribute("aria-hidden", show ? "false" : "true");
        el.tabIndex = show ? 0 : -1;
      });
      promoVideoStage.classList.toggle("is-ended", promoVideo.ended);
    };

    const isStageExpanded = () =>
      document.fullscreenElement === promoVideoStage ||
      document.webkitFullscreenElement === promoVideoStage ||
      promoVideoStage.classList.contains("is-lightbox");

    const syncExpandState = () => {
      const exp = isStageExpanded();
      promoVideoStage.classList.toggle("is-expanded", exp);
      if (promoVideoExpand) {
        promoVideoExpand.setAttribute("aria-label", exp ? "Vollbild beenden" : "Video größer anzeigen");
        promoVideoExpand.title = exp ? "Verkleinern" : "Größer anzeigen";
      }
    };

    const exitStageExpanded = () => {
      if (document.fullscreenElement === promoVideoStage && document.exitFullscreen) {
        return document.exitFullscreen().catch(() => {}).then(syncExpandState);
      }
      if (document.webkitFullscreenElement === promoVideoStage && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
        syncExpandState();
        return Promise.resolve();
      }
      if (promoVideoStage.classList.contains("is-lightbox")) {
        promoVideoStage.classList.remove("is-lightbox");
        syncExpandState();
      }
      return Promise.resolve();
    };

    document.addEventListener("fullscreenchange", syncExpandState);
    document.addEventListener("webkitfullscreenchange", syncExpandState);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && promoVideoStage.classList.contains("is-lightbox")) {
        promoVideoStage.classList.remove("is-lightbox");
        syncExpandState();
      }
    });

    const syncMuteState = () => {
      const unmuted = !promoVideo.muted && promoVideo.volume > 0;
      promoVideoStage.classList.toggle("is-unmuted", unmuted);
      if (promoVideoMute) {
        promoVideoMute.setAttribute("aria-pressed", unmuted ? "true" : "false");
        promoVideoMute.setAttribute("aria-label", unmuted ? "Ton ausschalten" : "Ton einschalten");
        promoVideoMute.title = unmuted ? "Ton aus" : "Ton einschalten";
      }
    };

    if (promoVideoMute) {
      promoVideoMute.addEventListener("click", (e) => {
        e.stopPropagation();
        promoVideo.muted = !promoVideo.muted;
        if (!promoVideo.muted) {
          promoVideo.volume = 1.0;
          if (promoVideo.ended) {
            userPausedPromo = false;
            promoVideo.currentTime = 0;
            const p = promoVideo.play();
            if (p && p.catch) p.catch(() => {});
            syncPromoCta();
          } else if (promoVideo.paused) {
            userPausedPromo = false;
            const p = promoVideo.play();
            if (p && p.catch) p.catch(() => {});
          }
        }
        syncMuteState();
      });
    }

    promoVideo.addEventListener("volumechange", syncMuteState);
    syncMuteState();

    if (promoVideoExpand) {
      promoVideoExpand.addEventListener("click", (e) => {
        e.stopPropagation();
        if (isStageExpanded()) {
          exitStageExpanded();
        } else if (promoVideoStage.requestFullscreen) {
          promoVideoStage.requestFullscreen().catch(() => {
            promoVideoStage.classList.add("is-lightbox");
            syncExpandState();
          });
        } else if (promoVideoStage.webkitRequestFullscreen) {
          promoVideoStage.webkitRequestFullscreen();
        } else {
          promoVideoStage.classList.add("is-lightbox");
          syncExpandState();
        }
      });
    }

    // Autoplay beim Einscrollen (ohne Tonspur in allen Browsern zulaessig)
    if ("IntersectionObserver" in window) {
      const promoAutoObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !promoAutoStarted && !userPausedPromo && !promoVideo.ended) {
              promoAutoStarted = true;
              const p = promoVideo.play();
              if (p && p.catch) p.catch(() => {});
            }
          });
        },
        { threshold: 0.45 }
      );
      promoAutoObserver.observe(promoVideoStage);
    }

    // Klick direkt aufs Video schaltet Pause / Weiter um (ohne native Player-Leiste)
    promoVideo.addEventListener("click", () => {
      if (promoVideo.ended) {
        userPausedPromo = false;
        promoVideo.currentTime = 0;
        const p = promoVideo.play();
        if (p && p.catch) p.catch(() => {});
        syncPromoCta();
      } else if (promoVideo.paused) {
        userPausedPromo = false;
        const p = promoVideo.play();
        if (p && p.catch) p.catch(() => {});
      } else {
        userPausedPromo = true;
        promoVideo.pause();
      }
    });

    promoVideo.addEventListener("timeupdate", syncPromoCta);
    promoVideo.addEventListener("seeked", syncPromoCta);
    promoVideo.addEventListener("ended", syncPromoCta);
    promoVideo.addEventListener("play", syncPromoCta);

    promoVideoCta.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!promoVideo.paused) promoVideo.pause();
      exitStageExpanded().then(() => openColorInDeck("free"));
    });

    if (promoVideoReplay) {
      promoVideoReplay.addEventListener("click", (e) => {
        e.stopPropagation();
        userPausedPromo = false;
        promoVideo.currentTime = 0;
        const p = promoVideo.play();
        if (p && p.catch) p.catch(() => {});
        syncPromoCta();
      });
    }

    // Reiner visueller FLIP-Morph-Effekt aus dem Video-Foto in das Webseiten-Zielbild
    let isMorphRunning = false;
    function easeInOutCubic(u) {
      return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
    }

    function runPromoPhotoMorph({ fromEl, fromSrc, toElGetter, toSrc, scrollTargetGetter, durationMs = 780, onBeforeStart }) {
      if (isMorphRunning || !fromEl) return;
      isMorphRunning = true;

      if (!promoVideo.paused) promoVideo.pause();
      const fromRect = fromEl.getBoundingClientRect();
      const fromStyle = getComputedStyle(fromEl);
      const fromRadius = parseFloat(fromStyle.borderRadius) || 12;

      if (typeof onBeforeStart === "function") onBeforeStart();

      const toEl = toElGetter();
      if (!toEl) {
        isMorphRunning = false;
        return;
      }

      // Sicherstellen, dass Zielsektion sofort und ohne Reveal-Transition-Versatz an ihrer Endposition steht
      const revealNodes = [];
      let ancestor = toEl;
      while (ancestor && ancestor !== document.body) {
        if (ancestor.classList && ancestor.classList.contains("reveal") && !ancestor.classList.contains("in-view")) {
          revealNodes.push(ancestor);
        }
        ancestor = ancestor.parentElement;
      }
      const sectionRoot = toEl.closest ? toEl.closest("section") : null;
      if (sectionRoot) {
        sectionRoot.querySelectorAll(".reveal:not(.in-view)").forEach((n) => {
          if (!revealNodes.includes(n)) revealNodes.push(n);
        });
      }
      if (revealNodes.length) {
        revealNodes.forEach((n) => {
          n.style.transition = "none";
          n.classList.add("in-view");
        });
        void document.body.offsetHeight;
        revealNodes.forEach((n) => { n.style.transition = ""; });
      }

      const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const scrollEl = typeof scrollTargetGetter === "function" ? scrollTargetGetter() : null;

      if (reducedMotion) {
        if (scrollEl) scrollEl.scrollIntoView({ behavior: "auto", block: "center" });
        isMorphRunning = false;
        return;
      }

      const startScrollY = window.scrollY;
      let destScrollY = startScrollY;
      if (scrollEl) {
        const sr = scrollEl.getBoundingClientRect();
        const rawTargetY = startScrollY + sr.top - Math.max(88, (window.innerHeight - sr.height) * 0.45);
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        destScrollY = Math.max(0, Math.min(maxScroll, rawTargetY));
      }

      const toStyle = getComputedStyle(toEl);
      const toRadius = parseFloat(toStyle.borderRadius) || 24;

      const ghost = document.createElement("div");
      ghost.className = "vq-morph-ghost";
      ghost.style.left = `${fromRect.left}px`;
      ghost.style.top = `${fromRect.top}px`;
      ghost.style.width = `${fromRect.width}px`;
      ghost.style.height = `${fromRect.height}px`;
      ghost.style.borderRadius = `${fromRadius}px`;

      const imgFrom = document.createElement("img");
      imgFrom.className = "vq-morph-img-from";
      imgFrom.src = fromSrc;
      ghost.appendChild(imgFrom);

      let imgTo = null;
      if (toSrc && toSrc !== fromSrc) {
        imgTo = document.createElement("img");
        imgTo.className = "vq-morph-img-to";
        imgTo.src = toSrc;
        ghost.appendChild(imgTo);
      }

      document.body.appendChild(ghost);
      toEl.style.visibility = "hidden";

      // CSS scroll-behavior: smooth fuer die Dauer des RAF-Morphs deaktivieren,
      // damit Scroll und schwebender Rahmen exakt synchron landen (0 ms Nachlauf).
      const prevScrollBehavior = document.documentElement.style.scrollBehavior;
      if (scrollEl) document.documentElement.style.scrollBehavior = "auto";

      const startTime = performance.now();
      const fadeModal = !scrollEl && modalBackdrop.classList.contains("open");
      if (fadeModal) modalBackdrop.style.opacity = "0";

      function step(now) {
        const u = Math.min(1, (now - startTime) / durationMs);
        const e = easeInOutCubic(u);

        if (fadeModal) {
          modalBackdrop.style.opacity = String(Math.min(1, u / 0.55));
        }

        if (scrollEl && Math.abs(destScrollY - startScrollY) > 1) {
          window.scrollTo(0, startScrollY + (destScrollY - startScrollY) * e);
        }

        const liveTo = toEl.getBoundingClientRect();
        const curLeft = fromRect.left + (liveTo.left - fromRect.left) * e;
        const curTop = fromRect.top + (liveTo.top - fromRect.top) * e;
        const curW = fromRect.width + (liveTo.width - fromRect.width) * e;
        const curH = fromRect.height + (liveTo.height - fromRect.height) * e;
        const curRad = fromRadius + (toRadius - fromRadius) * e;

        ghost.style.left = `${curLeft}px`;
        ghost.style.top = `${curTop}px`;
        ghost.style.width = `${curW}px`;
        ghost.style.height = `${curH}px`;
        ghost.style.borderRadius = `${curRad}px`;

        if (imgTo) {
          const cross = Math.max(0, Math.min(1, (u - 0.25) / 0.57));
          imgTo.style.opacity = String(cross);
        }

        if (u < 1) {
          requestAnimationFrame(step);
        } else {
          if (scrollEl) {
            window.scrollTo(0, destScrollY);
            document.documentElement.style.scrollBehavior = prevScrollBehavior;
          }
          if (fadeModal) modalBackdrop.style.opacity = "";
          toEl.style.visibility = "";
          ghost.remove();
          toEl.classList.remove("vq-morph-landed");
          void toEl.offsetWidth;
          toEl.classList.add("vq-morph-landed");
          setTimeout(() => toEl.classList.remove("vq-morph-landed"), 700);
          isMorphRunning = false;
        }
      }

      requestAnimationFrame(step);
    }

    if (promoPhotoSilke) {
      promoPhotoSilke.addEventListener("click", (e) => {
        e.stopPropagation();
        exitStageExpanded().then(() => {
          requestAnimationFrame(() => {
            runPromoPhotoMorph({
              fromEl: promoPhotoSilke,
              fromSrc: "assets/photos/silke-buehne-ausschnitt.jpg?v=orig2",
              toElGetter: () => document.getElementById("silkeModalPhotoTarget"),
              toSrc: "assets/photos/silke-buehne-live.jpg?v=orig2",
              scrollTargetGetter: null,
              durationMs: 560,
              onBeforeStart: openSilkeModal
            });
          });
        });
      });
    }

    if (promoPhotoCover) {
      promoPhotoCover.addEventListener("click", (e) => {
        e.stopPropagation();
        exitStageExpanded().then(() => {
          requestAnimationFrame(() => {
            runPromoPhotoMorph({
              fromEl: promoPhotoCover,
              fromSrc: "assets/photos/cover-my-voice-quest.jpg",
              toElGetter: () => document.getElementById("buyModalCoverTarget"),
              toSrc: "assets/photos/cover-my-voice-quest.jpg",
              scrollTargetGetter: null,
              durationMs: 560,
              onBeforeStart: openBuyModal
            });
          });
        });
      });
    }
  }

  // ================= INIT =================
  applyTheme(state.theme);
  renderElements();
  renderStarterGuide();
  updateUnlockUI();
  checkHashRoute();
})();
