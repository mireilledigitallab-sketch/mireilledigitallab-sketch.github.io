/* ==========================================================================
   MIREILLE DIGITAL LAB | Dynamic Studio Engine (V5)
   ========================================================================== */

const MDL_CONFIG = {
  whatsapp: "22872624064",
  tiktokMain: "https://www.tiktok.com/@mireilledigital",
  tiktokMStudio: "https://www.tiktok.com/@mstudioia?_r=1&_t=ZG-9CY4lpXakjp",
};

function buildWaUrl(message) {
  return `https://wa.me/${MDL_CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

/* ---------- 1. SCROLL PROGRESS + NAV + WHATSAPP BINDING ---------- */
function initNavigation() {
  const header = document.querySelector(".site-header");
  const bar = document.querySelector(".scroll-progress");
  const onScroll = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 24);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = max > 0 ? `${(window.scrollY / max) * 100}%` : "0%";
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = document.querySelector(".menu-toggle");
  const drawer = document.querySelector(".mobile-drawer");
  const closeBtn = document.querySelector(".drawer-close");
  if (toggle && drawer) {
    const open = () => drawer.classList.add("open");
    const close = () => drawer.classList.remove("open");
    toggle.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
  }

  document.querySelectorAll(".js-wa").forEach((el) => {
    const msg = el.getAttribute("data-msg") || "Bonjour Mireille, je viens de ton site Mireille Digital Lab et je veux discuter de mon projet.";
    el.setAttribute("href", buildWaUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });
}

/* ---------- 2. HERO LIVE LOOK SWITCHER & LIVE REEL SWITCHER ---------- */
const HERO_REELS = {
  pub: {
    video: "assets/video/reel_kaly.mp4",
    poster: "assets/img/poster_reel_kaly.jpg",
    title: "Parfum KALY",
    sub: "Publicité Produit 15s",
    desc: "Réalisée à partir d'une simple photo prise au téléphone sans tournage ni studio.",
    wa: "Bonjour Mireille, j'ai vu la publicité Parfum KALY sur ton site et je veux en savoir plus."
  },
  motion: {
    video: "assets/video/reel_motion1.mp4",
    poster: "assets/img/poster_reel_motion1.jpg",
    title: "Motion Design Animé",
    sub: "Cartographie et Storytelling",
    desc: "Vidéo 100 % Motion Design illustrée et animée sur mesure pour capter l'attention.",
    wa: "Bonjour Mireille, j'adore ton exemple de Motion Design animé et je veux découvrir ton accompagnement."
  },
  film: {
    video: "assets/video/reel_mstudio.mp4",
    poster: "assets/img/poster_reel_mstudio.jpg",
    title: "Extrait M Studio",
    sub: "+90 000 abonnés faceless",
    desc: "Série IA issue de mon projet M Studio avec fiche personnage verrouillée et immersion sonore.",
    wa: "Bonjour Mireille, je veux apprendre la méthode Films IA de M Studio."
  },
  avatar: {
    video: "assets/video/reel_avatar.mp4",
    poster: "assets/img/poster_reel_avatar.jpg",
    title: "Split Screen Avatar",
    sub: "Zéro caméra 100 % IA",
    desc: "Deux tenues et deux coiffures différentes générées avec mon avatar IA réaliste.",
    wa: "Bonjour Mireille, je veux créer un avatar IA aussi réaliste que le tien."
  }
};

function initHeroDeck() {
  const player = document.getElementById("heroReelPlayer");
  const tabs = document.querySelectorAll(".hero-reel-tab");
  const soundBtn = document.getElementById("heroSoundToggle");
  if (player && tabs.length) {
    const vid = player.querySelector("video");
    const ttl = player.querySelector("[data-hero-reel='title']");
    const sub = player.querySelector("[data-hero-reel='sub']");
    let curKey = "pub";
    let isUnmuted = false;

    function syncSoundUI() {
      if (!soundBtn) return;
      soundBtn.classList.toggle("unmuted", isUnmuted);
      soundBtn.setAttribute("aria-pressed", String(isUnmuted));
      soundBtn.innerHTML = isUnmuted
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg><span>Son actif</span>'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg><span>Activer le son</span>';
    }

    function loadReel(k) {
      curKey = k;
      const d = HERO_REELS[k];
      if (!d) return;
      tabs.forEach((t) => t.classList.toggle("active", t.dataset.reel === k));
      ttl.textContent = d.title;
      sub.textContent = d.sub;
      vid.poster = d.poster;
      vid.src = d.video;
      vid.muted = !isUnmuted;
      vid.load();
      vid.play().catch(() => {
        isUnmuted = false;
        vid.muted = true;
        syncSoundUI();
        vid.play().catch(() => {});
      });
    }

    if (soundBtn) {
      syncSoundUI();
      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        isUnmuted = !isUnmuted;
        vid.muted = !isUnmuted;
        if (vid.paused) vid.play().catch(() => {});
        syncSoundUI();
      });
    }

    tabs.forEach((t) => t.addEventListener("click", () => loadReel(t.dataset.reel)));
    player.addEventListener("click", (e) => {
      if (e.target.closest(".sound-toggle")) return;
      if (isUnmuted) {
        isUnmuted = false;
        vid.muted = true;
        syncSoundUI();
      }
      const d = HERO_REELS[curKey];
      openVideoModal(d.video, d.title, d.desc, d.wa);
    });
    loadReel("pub");
  }
}

/* ---------- 3. SCROLL REVEAL, ANIMATED KPI GAUGES & SPOTLIGHT ---------- */
function initAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));

  const counters = document.querySelectorAll("[data-count]");
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const card = el.closest(".kpi-card");
      if (card) card.classList.add("kpi-active");
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const finalText = el.dataset.final || "";
      const start = performance.now();
      const dur = 1550;
      function tick(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
        const raw = target * eased;
        if (p < 1) {
          const formatted = decimals > 0
            ? raw.toFixed(decimals).replace(".", ",")
            : Math.round(raw).toLocaleString("fr-FR");
          el.textContent = prefix + formatted + suffix;
          requestAnimationFrame(tick);
        } else {
          el.textContent = finalText || (prefix + target.toLocaleString("fr-FR") + suffix);
          if (card) card.classList.add("kpi-done");
        }
      }
      requestAnimationFrame(tick);
      cio.unobserve(el);
    });
  }, { threshold: 0.25 });
  counters.forEach((c) => cio.observe(c));

  // Mouse-tracking soft lavender spotlight on interactive studio cards
  if (window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".kpi-card, .step-card, .spotlight-card").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    });
  }

  // Smart 4G viewport video playback (plays inline preview only when visible)
  const smartVids = document.querySelectorAll("video[data-smart-play]");
  if (smartVids.length) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.15 });
    smartVids.forEach((v) => vio.observe(v));
  }
}

/* ---------- 4. BEFORE / AFTER DRAGGABLE SLIDER ---------- */
function initBeforeAfter() {
  document.querySelectorAll(".ba-slider").forEach((slider) => {
    const beforeWrap = slider.querySelector(".ba-before-wrap");
    const handle = slider.querySelector(".ba-handle");
    let dragging = false;

    const setPct = (pct) => {
      const c = Math.max(6, Math.min(94, pct));
      beforeWrap.style.clipPath = `inset(0 ${100 - c}% 0 0)`;
      handle.style.left = `${c}%`;
    };
    const update = (x) => {
      const r = slider.getBoundingClientRect();
      setPct(((x - r.left) / r.width) * 100);
    };

    slider.addEventListener("pointerdown", (e) => {
      dragging = true;
      slider.setPointerCapture(e.pointerId);
      update(e.clientX);
    });
    slider.addEventListener("pointermove", (e) => { if (dragging) update(e.clientX); });
    slider.addEventListener("pointerup", () => { dragging = false; });
    slider.addEventListener("pointercancel", () => { dragging = false; });
    setPct(48);
  });
}

/* ---------- 5. INTERACTIVE 5-PROGRAM STUDIO STAGE (ACCUEIL) ---------- */
const PROGRAM_DATA = {
  avatar: {
    kicker: "Accompagnement 01",
    title: "Avatar IA et Création Faceless",
    desc: "Publie chaque semaine en vidéo avec un visage constant, tes propres tenues et ton décor studio sans jamais allumer ta caméra.",
    points: [
      "Création de ton avatar réaliste et de ton décor studio signature",
      "Changement de tenues, coiffures et plans avec le même visage",
      "Voix fluide, lip sync naturel et suivi direct jusqu'à publication"
    ],
    video: "assets/video/reel_avatar.mp4",
    poster: "assets/img/poster_reel_avatar.jpg",
    cta: "Rejoindre l'accompagnement",
    wa: "Bonjour Mireille, je suis intéressé(e) par l'Accompagnement Avatar IA et Création Faceless."
  },
  pubs: {
    kicker: "Accompagnement 02",
    title: "Publicités IA et UGC qui Vendent",
    desc: "Transforme une simple photo prise au téléphone en publicité vidéo niveau maison de luxe pour ta boutique ou tes clients.",
    points: [
      "Fidélité totale au produit réel sans déformation de logo",
      "Maîtrise des 3 styles qui vendent : Produit Luxe, UGC et Créatif",
      "Méthode multi plans 15 secondes pour économiser tes crédits"
    ],
    video: "assets/video/reel_kaly.mp4",
    poster: "assets/img/poster_reel_kaly.jpg",
    cta: "Découvrir l'accompagnement",
    wa: "Bonjour Mireille, je souhaite découvrir l'Accompagnement Publicités IA et UGC."
  },
  films: {
    kicker: "Accompagnement 03",
    title: "Films IA et Storytelling M Studio",
    desc: "La méthode exacte qui a porté M Studio au delà de 90 000 abonnés et 5 millions de vues sans jamais montrer mon visage.",
    points: [
      "Accroche par la tension ou l'émotion dès les 2 premières secondes",
      "Verrouillage de la fiche personnage sur tous les plans du film",
      "Rythme cinéma et sound design immersif qui font oublier l'IA"
    ],
    video: "assets/video/reel_mstudio.mp4",
    poster: "assets/img/poster_reel_mstudio.jpg",
    cta: "Apprendre la méthode",
    wa: "Bonjour Mireille, je veux découvrir l'Accompagnement Films IA (méthode M Studio)."
  },
  motion: {
    kicker: "Accompagnement 04",
    title: "Montage Vidéo et Motion Design IA",
    desc: "Maîtrise le montage haute rétention, les animations visuelles sur mesure et le motion design moderne avec l'IA sans CapCut.",
    points: [
      "Ouverture nette, rythme dynamique, jump cuts et sous titres animés",
      "Création de vidéos Motion Design illustrées pour marques et créateurs",
      "Workflows IA rapides pour monter un rendu pro en un temps record"
    ],
    video: "assets/video/reel_motion1.mp4",
    poster: "assets/img/poster_reel_motion1.jpg",
    cta: "Découvrir l'accompagnement",
    wa: "Bonjour Mireille, je suis intéressé(e) par l'Accompagnement Montage Vidéo et Motion Design IA."
  },
  deleguer: {
    kicker: "Prestations Studio",
    title: "Déléguer tes vidéos ou tes réseaux",
    desc: "Tu manques de temps pour produire ? Confie tes campagnes publicitaires IA, ton motion design ou ta gestion de comptes à MDL.",
    points: [
      "Publicités vidéo IA sur mesure à partir de tes photos produits",
      "Vidéos Motion Design dynamiques pour présenter tes offres",
      "Community Management et stratégie éditoriale orientée ventes"
    ],
    video: "assets/video/reel_sol.mp4",
    poster: "assets/img/poster_reel_sol.jpg",
    cta: "Discuter sur WhatsApp",
    wa: "Bonjour Mireille, je représente une marque et je souhaite déléguer nos vidéos IA ou la gestion de nos réseaux."
  }
};

function initStudioStage() {
  const rows = document.querySelectorAll(".prog-row");
  const box = document.getElementById("stagePreview");
  if (!rows.length || !box) return;

  const kicker = box.querySelector("[data-stage='kicker']");
  const title = box.querySelector("[data-stage='title']");
  const desc = box.querySelector("[data-stage='desc']");
  const list = box.querySelector("[data-stage='list']");
  const cta = box.querySelector("[data-stage='cta']");
  const vid = box.querySelector("video");
  const vframe = box.querySelector(".stage-video-frame");
  let active = "avatar";

  function select(k) {
    active = k;
    const d = PROGRAM_DATA[k];
    if (!d) return;
    rows.forEach((r) => r.classList.toggle("active", r.dataset.prog === k));
    kicker.textContent = d.kicker;
    title.textContent = d.title;
    desc.textContent = d.desc;
    list.innerHTML = d.points.map((p) => `<li>${p}</li>`).join("");
    cta.textContent = d.cta;
    cta.href = buildWaUrl(d.wa);
    vid.poster = d.poster;
    vid.src = d.video;
    vid.load();
    vid.play().catch(() => {});
  }

  rows.forEach((r) => {
    r.addEventListener("click", () => select(r.dataset.prog));
    r.addEventListener("mouseenter", () => {
      if (window.innerWidth > 1060 && active !== r.dataset.prog) select(r.dataset.prog);
    });
  });

  if (vframe) {
    vframe.addEventListener("click", () => {
      const d = PROGRAM_DATA[active];
      openVideoModal(d.video, d.title, d.desc, d.wa);
    });
  }
  select("avatar");
}

/* ---------- 6. CINEMA MODAL, FILMSTRIP & FILTERS ---------- */
let modalEl, modalVideo, modalTitle, modalDesc, modalCta;

function openVideoModal(src, title, desc, waMsg) {
  if (!modalEl) return;
  modalTitle.textContent = title;
  modalDesc.textContent = desc;
  modalCta.href = buildWaUrl(waMsg || `Bonjour Mireille, j'ai vu "${title}" sur ton site et je veux en savoir plus.`);
  modalVideo.src = src;
  modalVideo.muted = false;
  modalVideo.currentTime = 0;
  modalEl.classList.add("open");
  modalVideo.play().catch(() => {
    modalVideo.muted = true;
    modalVideo.play().catch(() => {});
  });
}

function closeVideoModal() {
  if (!modalEl) return;
  modalEl.classList.remove("open");
  modalVideo.pause();
  modalVideo.removeAttribute("src");
}

function initModalAndMedia() {
  modalEl = document.getElementById("videoModal");
  if (modalEl) {
    modalVideo = modalEl.querySelector("video");
    modalTitle = modalEl.querySelector("[data-modal='title']");
    modalDesc = modalEl.querySelector("[data-modal='desc']");
    modalCta = modalEl.querySelector("[data-modal='cta']");
    modalEl.querySelector(".modal-close").addEventListener("click", closeVideoModal);
    modalEl.addEventListener("click", (e) => { if (e.target === modalEl) closeVideoModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeVideoModal(); });
  }

  document.querySelectorAll("[data-open-video]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      openVideoModal(el.dataset.openVideo, el.dataset.title || "Réalisation MDL", el.dataset.desc || "", el.dataset.wa || "");
    });
  });

  document.querySelectorAll(".film-card video").forEach((v) => {
    const card = v.closest(".film-card");
    card.addEventListener("mouseenter", () => v.play().catch(() => {}));
    card.addEventListener("mouseleave", () => v.pause());
  });

  // Portfolio category filter
  const filterBtns = document.querySelectorAll("[data-filter]");
  const items = document.querySelectorAll("[data-category]");
  if (filterBtns.length && items.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = btn.dataset.filter;
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        items.forEach((it) => {
          const cats = (it.dataset.category || "").split(/\s+/);
          it.style.display = (f === "all" || cats.includes(f)) ? "" : "none";
        });
      });
    });
  }

  // Offers mode filter
  const offerBtns = document.querySelectorAll("[data-offer-tab]");
  const offerPanels = document.querySelectorAll("[data-offer-panel]");
  if (offerBtns.length && offerPanels.length) {
    offerBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = btn.dataset.offerTab;
        offerBtns.forEach((b) => b.classList.toggle("active", b === btn));
        offerPanels.forEach((p) => {
          p.style.display = (t === "all" || p.dataset.offerPanel === t) ? "" : "none";
        });
      });
    });
  }

  document.querySelectorAll(".faq-q").forEach((q) => {
    q.addEventListener("click", () => q.closest(".faq-item").classList.toggle("open"));
  });
}

/* ---------- 7. WHATSAPP PROJECT BUILDER ---------- */
function initWaBuilder() {
  const form = document.getElementById("waBuilderForm");
  if (!form) return;
  const pills = form.querySelectorAll(".choice-pill");
  const nameIn = form.querySelector("#waName");
  const noteIn = form.querySelector("#waNote");
  const preview = form.querySelector("#waPreview");
  const sendBtn = form.querySelector("#waSendBtn");
  let chosen = pills[0] ? pills[0].dataset.choice : "Accompagnement Avatar IA";

  function update() {
    const n = (nameIn.value || "").trim();
    const note = (noteIn.value || "").trim();
    let msg = "Bonjour Mireille, je viens de ton site Mireille Digital Lab.";
    if (n) msg += ` Je m'appelle ${n}.`;
    msg += ` Je suis intéressé(e) par : ${chosen}.`;
    if (note) msg += ` Mon projet : ${note}`;
    preview.textContent = msg;
    sendBtn.href = buildWaUrl(msg);
  }

  pills.forEach((p) => {
    p.addEventListener("click", () => {
      pills.forEach((x) => x.classList.remove("active"));
      p.classList.add("active");
      chosen = p.dataset.choice;
      update();
    });
  });
  nameIn.addEventListener("input", update);
  noteIn.addEventListener("input", update);
  update();
}

/* ---------- 8. V7 3D PERSPECTIVE TILT ENGINE ---------- */
function initTilt3D() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  document.querySelectorAll(".tilt-3d").forEach((card) => {
    const maxTilt = parseFloat(card.dataset.tilt || "8");
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * maxTilt * 2;
      const ry = (px - 0.5) * maxTilt * 2;
      card.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
      card.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    });
  });
}

/* ---------- 9. V7 INTERACTIVE 3D COVERFLOW SHOWREEL CAROUSEL ---------- */
function initStage3DCarousel() {
  const wrap = document.getElementById("stage3dCarousel");
  if (!wrap) return;

  const cards = Array.from(wrap.querySelectorAll(".stage3d-card"));
  const prevBtn = document.getElementById("stage3dPrev");
  const nextBtn = document.getElementById("stage3dNext");
  const counterEl = document.getElementById("stage3dCounter");
  const titleEl = document.getElementById("stage3dTitle");
  const descEl = document.getElementById("stage3dDesc");
  const openBtn = document.getElementById("stage3dOpenBtn");
  const viewport = wrap.querySelector(".stage3d-viewport");

  if (!cards.length) return;
  let active = 0;
  const total = cards.length;

  function render() {
    cards.forEach((card, i) => {
      let diff = i - active;
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;

      let pos = "far";
      if (diff === 0) pos = "0";
      else if (diff === -1) pos = "-1";
      else if (diff === 1) pos = "1";
      else if (diff === -2) pos = "-2";
      else if (diff === 2) pos = "2";
      card.setAttribute("data-pos", pos);

      const vid = card.querySelector("video");
      if (vid) {
        if (diff === 0) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      }
    });

    const cur = cards[active];
    if (counterEl) counterEl.textContent = `${String(active + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    if (titleEl) titleEl.textContent = cur.dataset.title || "";
    if (descEl) descEl.textContent = cur.dataset.desc || "";
    if (openBtn) {
      openBtn.onclick = () => openVideoModal(cur.dataset.video, cur.dataset.title, cur.dataset.desc, cur.dataset.wa);
    }
  }

  cards.forEach((card, i) => {
    card.addEventListener("click", () => {
      if (i === active) {
        openVideoModal(card.dataset.video, card.dataset.title, card.dataset.desc, card.dataset.wa);
      } else {
        active = i;
        render();
      }
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => { active = (active - 1 + total) % total; render(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { active = (active + 1) % total; render(); });

  // Swipe support on mobile & trackpad
  if (viewport) {
    let startX = 0;
    viewport.addEventListener("pointerdown", (e) => { startX = e.clientX; });
    viewport.addEventListener("pointerup", (e) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) {
        active = dx < 0 ? (active + 1) % total : (active - 1 + total) % total;
        render();
      }
    });
  }

  render();
}

/* ---------- 10. IMAGE LIGHTBOX MODAL ---------- */
let imgModalEl, imgModalImg, imgModalTitle, imgModalDesc, imgModalCta;

function openImageModal(src, title, desc, wa) {
  if (!imgModalEl) return;
  imgModalImg.src = src;
  imgModalImg.alt = title || "Visuel Mireille Digital Lab";
  imgModalTitle.textContent = title || "";
  imgModalDesc.textContent = desc || "";
  imgModalCta.href = buildWaUrl(wa || "Bonjour Mireille, j'ai vu ce visuel sur ton site et je veux en savoir plus.");
  imgModalEl.classList.add("open");
}

function initImageModal() {
  imgModalEl = document.getElementById("imageModal");
  if (!imgModalEl) return;
  imgModalImg = imgModalEl.querySelector("img");
  imgModalTitle = imgModalEl.querySelector("[data-img-modal='title']");
  imgModalDesc = imgModalEl.querySelector("[data-img-modal='desc']");
  imgModalCta = imgModalEl.querySelector("[data-img-modal='cta']");

  const close = () => imgModalEl.classList.remove("open");
  imgModalEl.querySelector(".modal-close").addEventListener("click", close);
  imgModalEl.addEventListener("click", (e) => { if (e.target === imgModalEl) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  document.querySelectorAll("[data-open-image]").forEach((el) => {
    el.addEventListener("click", () => {
      openImageModal(el.dataset.openImage, el.dataset.title, el.dataset.desc, el.dataset.wa);
    });
  });
}

window.mdlOpenVideo = openVideoModal;
window.mdlOpenImage = openImageModal;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initHeroDeck();
  initAnimations();
  initBeforeAfter();
  initStudioStage();
  initModalAndMedia();
  initWaBuilder();
  initTilt3D();
  initStage3DCarousel();
  initImageModal();
});
