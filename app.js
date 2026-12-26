/* AcentePro Interactive Engine:
 * 1. Scroll-Drawn Brass & Cobalt Catmull-Rom Silk Ribbon (Canvas)
 * 2. Living Articulated Cat Companion (Cursor-Tracking Eyes, Scroll Speech, Pet Reactions)
 * 3. Full Interactive 3-Pane Cloud Workspace (5 Live Modules + Animated Ruhsat QR Scan)
 * 4. Daylight-to-Dusk "Acentede Bir Gün" Auto-Play Theater (07:00 → 21:15)
 * 5. Interactive Quote Card Builder, Duplicate Receipt Shield, Cross-Sell Radar, Customer Portal & ROI
 */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { el.hidden = true; }, 2800);
}

/* =========================================================
   1. SCROLL-DRAWN BRASS & COBALT CATMULL-ROM SILK RIBBON
   ========================================================= */
function initSilkRibbon() {
  const canvas = document.getElementById("silk-ribbon-canvas");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let docPoints = [];
  let sampled = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    computeControlPoints();
    draw();
  }

  function computeControlPoints() {
    const w = window.innerWidth;
    const h = document.documentElement.scrollHeight;
    if (w < 900) {
      sampled = [];
      return;
    }
    // Anchor gently along page rhythm without cluttering reading columns
    const anchors = [...document.querySelectorAll(".thread-anchor")];
    const pts = [{ x: w * 0.84, y: 120 }];
    anchors.forEach((el, idx) => {
      const r = el.getBoundingClientRect();
      const y = r.top + window.scrollY + r.height * 0.48;
      const sideX = idx % 2 === 0 ? Math.min(w - 34, w * 0.94) : Math.max(34, w * 0.055);
      pts.push({ x: sideX, y });
    });
    pts.push({ x: w * 0.86, y: h - 180 });
    docPoints = pts;

    // Sample smooth Catmull-Rom spline points
    sampled = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const steps = 28;
      for (let s = 0; s < steps; s++) {
        const t = s / steps;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
        const y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
        sampled.push({ x, y });
      }
    }
    sampled.push(pts[pts.length - 1]);
  }

  let raf = 0;
  function draw() {
    raf = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    if (sampled.length < 2) return;

    const sy = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0.06, (sy / maxScroll) * 0.94 + 0.06));
    const endIdx = Math.max(2, Math.floor(progress * (sampled.length - 1)));

    // Soft paper drop shadow beneath ribbon
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sampled[0].x, sampled[0].y - sy + 4);
    for (let i = 1; i <= endIdx; i++) {
      ctx.lineTo(sampled[i].x, sampled[i].y - sy + 4);
    }
    ctx.strokeStyle = "rgba(24, 27, 35, 0.05)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.stroke();

    // Brass-to-Cobalt silk ribbon
    const grad = ctx.createLinearGradient(0, 0, window.innerWidth, window.innerHeight);
    grad.addColorStop(0, "rgba(201, 146, 66, 0.58)");
    grad.addColorStop(0.5, "rgba(0, 57, 166, 0.36)");
    grad.addColorStop(1, "rgba(201, 146, 66, 0.62)");

    ctx.beginPath();
    ctx.moveTo(sampled[0].x, sampled[0].y - sy);
    for (let i = 1; i <= endIdx; i++) {
      ctx.lineTo(sampled[i].x, sampled[i].y - sy);
    }
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2.8;
    ctx.lineCap = "round";
    ctx.stroke();

    // Gliding brass bell charm orb at live drawing tip
    const tip = sampled[endIdx];
    const ty = tip.y - sy;
    if (ty > -30 && ty < window.innerHeight + 30) {
      ctx.beginPath();
      ctx.arc(tip.x, ty, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(201, 146, 66, 0.24)";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tip.x, ty, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = "#C99242";
      ctx.fill();
    }
    ctx.restore();
  }

  function schedule() {
    if (!raf) raf = requestAnimationFrame(draw);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", resize);
  new ResizeObserver(computeControlPoints).observe(document.body);
  resize();
}

/* =========================================================
   2. LIVING CAT MASCOT ENGINE (HERO STAGE + FLOATING PATI)
   ========================================================= */
function initLivingCat() {
  // A) Hero Studio Cat 3D Mouse Parallax + Pet Interaction + Live Glass Card Ticker
  const heroStage = document.getElementById("hero-cat-stage");
  const purrBurst = document.getElementById("purr-burst");
  const petHint = document.getElementById("cat-pet-hint");

  const tickerEvents = [
    ["Sabah 07.00 yenilemeleri hazır", "Trafik & Kasko hatırlatmaları", "18/18"],
    ["Ruhsat karekodu okundu", "34 AC 4820 · 2023 VW Golf", "0,8 sn"],
    ["Dekont poliçeyle eşleşti", "Demirtaş Lojistik · Trafik", "11.840 ₺"],
    ["Mükerrer dekont yakalandı", "Ref #TR48-9921 engellendi", "Güvende"]
  ];
  let tickIdx = 0;

  if (heroStage) {
    if (!prefersReducedMotion) {
      heroStage.addEventListener("pointermove", (e) => {
        const r = heroStage.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        heroStage.style.transform = `perspective(900px) rotateY(${nx * 8}deg) rotateX(${-ny * 6}deg)`;
      });
      heroStage.addEventListener("pointerleave", () => {
        heroStage.style.transform = "";
      });
    }

    const petLines = [
      "Mırr... 18 yenileme çoktan gitti!",
      "Ruhsat karekodu hazır, plaka hatasız!",
      "Mükerrer dekontları ben yakalıyorum.",
      "Gün sonu raporu 18.30'da grupta!"
    ];
    let petCount = 0;

    function petCat() {
      heroStage.classList.remove("is-petted");
      void heroStage.offsetWidth;
      heroStage.classList.add("is-petted");
      const msg = petLines[petCount % petLines.length];
      petCount++;
      if (petHint) petHint.textContent = "Pati mutlu";

      if (purrBurst) {
        ["✦", "mırr", "✓"].forEach((sym, i) => {
          const sp = document.createElement("span");
          sp.className = "purr-spark";
          sp.textContent = sym;
          sp.style.setProperty("--tx", `${(i - 1) * 28}px`);
          sp.style.left = `${i * 10}px`;
          purrBurst.appendChild(sp);
          setTimeout(() => sp.remove(), 980);
        });
      }
      setPatiBubble(msg);
      showToast(`Pati: ${msg}`);
    }

    heroStage.addEventListener("click", petCat);
    heroStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); petCat(); }
    });

    setInterval(() => {
      tickIdx = (tickIdx + 1) % tickerEvents.length;
      const [title, sub, metric] = tickerEvents[tickIdx];
      const tEl = document.getElementById("cat-ticker-title");
      const sEl = document.getElementById("cat-ticker-sub");
      const mEl = document.getElementById("cat-ticker-metric");
      if (tEl && sEl && mEl) {
        tEl.textContent = title;
        sEl.textContent = sub;
        mEl.textContent = metric;
      }
    }, 3600);
  }

  // B) Floating Articulated SVG Cat ("Pati") — Cursor Eye Tracking + Scroll Context Speech + Hop
  const companion = document.getElementById("pati-companion");
  const pupils = document.getElementById("pati-pupils");
  const patiTrigger = document.getElementById("pati-trigger");
  const patiBubbleText = document.getElementById("pati-bubble-text");

  // Reveal floating Pati smoothly once user scrolls past Hero cat (avoids duplicate cat at top)
  function syncCompanionVisibility() {
    if (!companion) return;
    companion.classList.toggle("is-visible", window.scrollY > 240);
  }
  window.addEventListener("scroll", syncCompanionVisibility, { passive: true });
  syncCompanionVisibility();

  function setPatiBubble(text) {
    if (patiBubbleText) patiBubbleText.textContent = text;
  }

  if (pupils && !prefersReducedMotion) {
    window.addEventListener("pointermove", (e) => {
      if (!patiTrigger) return;
      const r = patiTrigger.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(2.1, Math.hypot(dx, dy) / 140);
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      pupils.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
    }, { passive: true });
  }

  const sectionSayings = {
    hero: "07.00 yenilemeleri hazır — canlı paneli dene!",
    day: "Saatlere tıkla, gün ışığının değişimini gör.",
    features: "Teklif kartı ve çapraz satış radarı yayında.",
    compare: "Windows .exe yok — 5 dakikada buluttayız.",
    pricing: "₺790/ay + 14 gün kartsız ücretsiz deneme.",
    cta: "Hemen başlayalım, ben poliçelerde nöbetteyim!"
  };

  const secObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const key = entry.target.dataset.catSection;
        if (sectionSayings[key]) setPatiBubble(sectionSayings[key]);
      }
    });
  }, { threshold: 0.35 });

  document.querySelectorAll("[data-cat-section]").forEach((s) => secObserver.observe(s));

  if (patiTrigger) {
    patiTrigger.addEventListener("click", () => {
      patiTrigger.classList.remove("is-hopping");
      void patiTrigger.offsetWidth;
      patiTrigger.classList.add("is-hopping");
      setPatiBubble("14 gün ücretsiz denemeyi hemen açayım mı?");
      document.getElementById("canli-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

/* =========================================================
   3. FULL INTERACTIVE 3-PANE CLOUD WORKSPACE (5 MODULES)
   ========================================================= */
const wsState = {
  view: "sohbetler",
  thread: 0,
  renewalFilter: "today",
  policyQuery: "",
  reconciled: { r1: true, r2: false, r3: false }
};

const wsThreads = [
  {
    name: "Ahmet Yılmaz",
    phone: "+90 532 418 90 12 · Merkez Hattı",
    stage: "Teklif aşaması",
    hasPhoto: true,
    msg: "Merhaba, yeni aracın ruhsatını iletiyorum. Kasko ve trafik teklifi rica edebilir miyim?",
    time: "10:24",
    cardTitle: "Ruhsat karekodu okundu",
    cardMeta: "34 AC 4820 · EC 741928 · 2023 VW Golf",
    btn: "Teklif kaydına aktar",
    doneBtn: "Teklif kaydı açıldı",
    policies: [
      { title: "Trafik · 34 AC 4820", badge: "Ödendi", cls: "status-ok", val: "11.840 ₺", note: "Tahsilat tamamlandı" },
      { title: "Kasko · 34 AC 1190", badge: "142 gün", cls: "status-warn", val: "Allianz", note: "Yenileme takibinde" }
    ]
  },
  {
    name: "Demirtaş Lojistik",
    phone: "+90 533 219 40 88 · Kasko Hattı",
    stage: "Dekont eşleşti",
    hasPhoto: false,
    msg: "34 DM 482 trafik sigortası EFT dekontunu paylaştım, teyit edebilir misiniz?",
    time: "10:18",
    cardTitle: "Banka dekontu poliçeyle eşleşti",
    cardMeta: "11.840 ₺ · Demirtaş Nakliyat · Mükerrer yok",
    btn: "Tahsilatı kapat",
    doneBtn: "Tahsilat kapatıldı",
    policies: [
      { title: "Trafik · 34 DM 482", badge: "Ödendi", cls: "status-ok", val: "11.840 ₺", note: "Axa Sigorta" },
      { title: "Kasko · 34 DM 904", badge: "Kısmi", cls: "status-warn", val: "28.400 ₺", note: "Kalan: 8.400 ₺" }
    ]
  },
  {
    name: "Selin Karaca",
    phone: "+90 542 781 11 04 · Merkez Hattı",
    stage: "07.00 Yenileme",
    hasPhoto: false,
    msg: "Günaydın, 06 SK 215 Clio için yenileyelim lütfen. Kredi kartı linki atar mısınız?",
    time: "09:12",
    cardTitle: "07.00 Otomatik Yenileme Yanıtı",
    cardMeta: "06 SK 215 · Renault Clio · Son gün",
    btn: "Poliçe PDF & ödeme linki gönder",
    doneBtn: "PDF ve link iletildi",
    policies: [
      { title: "Trafik · 06 SK 215", badge: "Son gün", cls: "status-warn", val: "13.420 ₺", note: "Sompo · Yenileniyor" },
      { title: "Kasko · 06 SK 215", badge: "18 gün", cls: "status-info", val: "HDI", note: "Hatırlatma planlı" }
    ]
  }
];

const wsPoliciesData = [
  { plate: "34 AC 4820", owner: "Ahmet Yılmaz", branch: "Trafik", insurer: "Allianz", premium: "11.840 ₺", status: "Ödendi", cls: "status-ok" },
  { plate: "06 SK 215", owner: "Selin Karaca", branch: "Trafik", insurer: "Sompo", premium: "13.420 ₺", status: "Son gün", cls: "status-warn" },
  { plate: "34 DM 904", owner: "Demirtaş Lojistik", branch: "Kasko", insurer: "Anadolu", premium: "28.400 ₺", status: "Kısmi", cls: "status-warn" },
  { plate: "35 KA 409", owner: "Kaan Aksoy", branch: "DASK", insurer: "Türkiye", premium: "2.180 ₺", status: "Ödendi", cls: "status-ok" },
  { plate: "16 BR 550", owner: "Burak Yılmazer", branch: "Kasko", insurer: "Axa", premium: "21.950 ₺", status: "Ödendi", cls: "status-ok" }
];

function renderWorkspace() {
  const center = document.getElementById("ws-center");
  const inspector = document.getElementById("ws-inspector");
  const urlEl = document.getElementById("ws-url");
  if (!center || !inspector) return;

  if (urlEl) urlEl.textContent = `panel.acentepro.app / merkez-sube / ${wsState.view}`;

  if (wsState.view === "sohbetler") {
    const t = wsThreads[wsState.thread];
    center.innerHTML = `
      <div class="ws-subbar">
        <div class="thread-pills">
          ${wsThreads.map((th, i) => `<button type="button" class="thread-chip ${i === wsState.thread ? "is-active" : ""}" data-pick-thread="${i}">${th.name}</button>`).join("")}
        </div>
        <span class="status-pill status-info">${t.stage}</span>
      </div>
      <div class="ws-body">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8125rem;color:var(--on-surface-variant)">
          <span><strong style="color:var(--on-surface)">${t.name}</strong> · <span class="mono">${t.phone}</span></span>
          <span class="mono">Atanan: Defne Aydın</span>
        </div>

        <div class="chat-bubble-card">
          ${t.hasPhoto ? `
            <div class="ruhsat-scan-wrap is-scanning" id="live-ruhsat-scan">
              <img src="assets/ruhsat_photo.webp" alt="Araç ruhsatı fotoğrafı">
              <span class="scan-beam" aria-hidden="true"></span>
            </div>` : ""}
          <div class="bubble-row">
            <p>${t.msg}</p>
            <span class="mono bubble-time">${t.time}</span>
          </div>
        </div>

        <article class="ocr-extract-card">
          <div class="ocr-extract-top">
            <strong>${t.cardTitle}</strong>
            <span class="mono ocr-extract-meta">${t.cardMeta}</span>
          </div>
          <div class="ocr-extract-foot">
            <button class="btn btn-primary btn-sm" type="button" id="ws-primary-act">${t.btn}</button>
            <span class="sbm-ready">✓ SBM &amp; poliçe eşleşmesi hazır</span>
          </div>
        </article>
      </div>
    `;

    inspector.innerHTML = `
      <div>
        <div class="insp-head">
          <span class="ws-section-label" style="padding:0">Poliçe Denetçisi</span>
          <span class="mono" style="font-size:0.75rem;color:var(--outline)">${t.policies.length} aktif</span>
        </div>
        <div class="insp-cards" style="margin-top:12px">
          ${t.policies.map((p) => `
            <div class="insp-card">
              <div class="insp-card-row">
                <strong>${p.title}</strong>
                <span class="status-pill ${p.cls}">${p.badge}</span>
              </div>
              <div class="insp-card-row">
                <span class="mono" style="font-size:0.84375rem;font-weight:500">${p.val}</span>
                <span class="insp-sub">${p.note}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
      <div class="insp-footer-status">
        <span class="line-left"><span class="live-dot"></span><span class="mono">07.00 yenileme: 18/18</span></span>
        <span style="color:var(--success);font-weight:600">✓</span>
      </div>
    `;

    center.querySelectorAll("[data-pick-thread]").forEach((b) => {
      b.addEventListener("click", () => {
        wsState.thread = Number(b.dataset.pickThread);
        renderWorkspace();
      });
    });

    const actBtn = document.getElementById("ws-primary-act");
    if (actBtn) {
      actBtn.addEventListener("click", () => {
        actBtn.textContent = "✓ " + t.doneBtn;
        actBtn.disabled = true;
        const scan = document.getElementById("live-ruhsat-scan");
        if (scan) scan.classList.remove("is-scanning");
        showToast(`${t.name}: ${t.doneBtn}`);
      });
    }
  } else if (wsState.view === "yenilemeler") {
    const sets = {
      today: [
        ["06 SK 215", "Selin Karaca", "Trafik", "07.00 gönderildi · Yanıt geldi", "status-ok"],
        ["34 MR 812", "Mert Çelik", "Trafik", "07.00 gönderildi", "status-info"],
        ["35 KA 409", "Kaan Aksoy", "Kasko", "07.00 gönderildi", "status-info"]
      ],
      "5d": [
        ["16 BR 550", "Burak Yılmazer", "Kasko", "3 gün kaldı · Teklif hazır", "status-warn"],
        ["34 DM 904", "Demirtaş Lojistik", "Kasko", "5 gün kaldı · 1. hatırlatma gitti", "status-info"]
      ],
      "15d": [
        ["34 AC 1190", "Ahmet Yılmaz", "DASK", "14 gün kaldı · Planlı", "status-info"],
        ["07 AN 731", "Antalya Turizm", "Filo (6 araç)", "15 gün kaldı · Toplu mesaj", "status-info"]
      ]
    };
    const rows = sets[wsState.renewalFilter];
    center.innerHTML = `
      <div class="ws-subbar">
        <div class="thread-pills">
          <button class="thread-chip ${wsState.renewalFilter === "today" ? "is-active" : ""}" data-rf="today">Bugün (3)</button>
          <button class="thread-chip ${wsState.renewalFilter === "5d" ? "is-active" : ""}" data-rf="5d">5 gün (2)</button>
          <button class="thread-chip ${wsState.renewalFilter === "15d" ? "is-active" : ""}" data-rf="15d">15 gün (2)</button>
        </div>
        <span class="mono" style="font-size:0.75rem;color:var(--success)">Kademeli akış aktif</span>
      </div>
      <div class="ws-body">
        <table class="ws-table">
          <thead><tr><th>Plaka</th><th>Müşteri</th><th>Branş</th><th>Durum</th></tr></thead>
          <tbody>
            ${rows.map(([pl, ow, br, st, cls]) => `<tr><td class="mono"><strong>${pl}</strong></td><td>${ow}</td><td>${br}</td><td><span class="status-pill ${cls}">${st}</span></td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    inspector.innerHTML = `
      <div>
        <div class="insp-head"><span class="ws-section-label" style="padding:0">Kişisel Mesaj Önizleme</span><span class="mono" style="font-size:0.75rem">07.00</span></div>
        <div class="insp-card" style="margin-top:12px">
          <strong>Selin Karaca · 06 SK 215</strong>
          <p class="insp-sub" style="margin-top:4px;line-height:1.5">"Sayın Selin Karaca, 06 SK 215 plakalı Renault Clio aracınızın trafik sigortası bugün bitiyor. Yenileme teklifiniz için yanıt vermeniz yeterli."</p>
        </div>
      </div>
      <div class="insp-footer-status"><span>Çift gönderim koruması</span><span class="status-pill status-ok">Açık</span></div>
    `;
    center.querySelectorAll("[data-rf]").forEach((b) => b.addEventListener("click", () => { wsState.renewalFilter = b.dataset.rf; renderWorkspace(); }));
  } else if (wsState.view === "policeler") {
    const q = wsState.policyQuery.toLowerCase();
    const filtered = wsPoliciesData.filter((p) => `${p.plate} ${p.owner} ${p.branch} ${p.insurer}`.toLowerCase().includes(q));
    center.innerHTML = `
      <div class="ws-subbar">
        <input class="ws-search" id="ws-policy-search" type="search" placeholder="Plaka, müşteri veya şirket ara..." value="${wsState.policyQuery}">
        <span class="mono" style="font-size:0.78125rem;color:var(--on-surface-variant)">${filtered.length} poliçe</span>
      </div>
      <div class="ws-body">
        <table class="ws-table">
          <thead><tr><th>Plaka</th><th>Sigortalı</th><th>Branş</th><th>Şirket</th><th>Prim</th><th>Durum</th></tr></thead>
          <tbody>
            ${filtered.map((p) => `<tr><td class="mono"><strong>${p.plate}</strong></td><td>${p.owner}</td><td>${p.branch}</td><td>${p.insurer}</td><td class="mono">${p.premium}</td><td><span class="status-pill ${p.cls}">${p.status}</span></td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
    inspector.innerHTML = `
      <div>
        <div class="insp-head"><span class="ws-section-label" style="padding:0">Seçili Dönem Özeti</span><span class="mono" style="font-size:0.75rem">Aralık</span></div>
        <div class="insp-cards" style="margin-top:12px">
          <div class="insp-card"><span class="insp-sub">Net Üretim</span><strong class="mono" style="font-size:1.25rem;color:var(--primary)">77.790 ₺</strong></div>
          <div class="insp-card"><span class="insp-sub">PDF'ten Otomatik Kayıt</span><strong>%100 tüm şirketler</strong></div>
        </div>
      </div>
      <button class="btn btn-secondary btn-sm btn-block" type="button" id="ws-csv-btn">Excel dökümü indir (Örnek)</button>
    `;
    const sInput = document.getElementById("ws-policy-search");
    sInput?.addEventListener("input", () => { wsState.policyQuery = sInput.value; renderWorkspace(); document.getElementById("ws-policy-search")?.focus(); });
    document.getElementById("ws-csv-btn")?.addEventListener("click", () => showToast("Aralık 2026 üretim dökümü (.xlsx) hazırlandı"));
  } else if (wsState.view === "tahsilat") {
    const items = [
      { id: "r1", ref: "34 AC 4820 · Ahmet Yılmaz", bank: "Garanti EFT · 11.840 ₺" },
      { id: "r2", ref: "34 DM 904 · Demirtaş Lojistik", bank: "İş Bankası · 20.000 ₺ (Kısmi)" },
      { id: "r3", ref: "16 BR 550 · Burak Yılmazer", bank: "Sanal POS · 21.950 ₺" }
    ];
    const doneCount = Object.values(wsState.reconciled).filter(Boolean).length;
    center.innerHTML = `
      <div class="ws-subbar">
        <strong style="font-size:0.875rem">Banka Gün Sonu Mutabakatı</strong>
        <span class="mono status-pill status-ok">${doneCount}/3 işaretlendi</span>
      </div>
      <div class="ws-body">
        ${items.map((it) => `
          <label class="insp-card" style="cursor:pointer;flex-direction:row;align-items:center;justify-content:space-between">
            <span style="display:flex;align-items:center;gap:10px">
              <input type="checkbox" data-rec="${it.id}" ${wsState.reconciled[it.id] ? "checked" : ""}>
              <span><strong>${it.ref}</strong><span class="insp-sub" style="display:block">${it.bank}</span></span>
            </span>
            <span class="status-pill ${wsState.reconciled[it.id] ? "status-ok" : "status-warn"}">${wsState.reconciled[it.id] ? "Onaylı" : "Bekliyor"}</span>
          </label>
        `).join("")}
      </div>
    `;
    inspector.innerHTML = `
      <div>
        <div class="insp-head"><span class="ws-section-label" style="padding:0">Alacak Yaşlandırma</span></div>
        <div class="insp-cards" style="margin-top:12px">
          <div class="insp-card"><span class="insp-sub">0–7 gün bekleyen</span><strong class="mono">118.400 ₺</strong></div>
          <div class="insp-card"><span class="insp-sub">8–30 gün bekleyen</span><strong class="mono" style="color:var(--warning)">89.200 ₺</strong></div>
          <div class="insp-card"><span class="insp-sub">Mükerrer dekont</span><strong style="color:var(--success)">0 kaçak</strong></div>
        </div>
      </div>
      <div class="insp-footer-status"><span>Banka ekstresi bağlı</span><span class="status-pill status-ok">Eşit</span></div>
    `;
    center.querySelectorAll("[data-rec]").forEach((cb) => {
      cb.addEventListener("change", () => {
        wsState.reconciled[cb.dataset.rec] = cb.checked;
        renderWorkspace();
      });
    });
  } else {
    center.innerHTML = `
      <div class="ws-subbar">
        <strong style="font-size:0.875rem">Gün Sonu WhatsApp Yönetim Özeti</strong>
        <span class="mono" style="font-size:0.75rem;color:var(--outline)">Her gün 18.30 otomatik</span>
      </div>
      <div class="ws-body">
        <div class="insp-card" style="background:var(--surface-lowest);padding:16px;gap:8px">
          <strong class="mono" style="color:var(--primary)">Acente Yönetim Grubu · 26 Aralık 2026</strong>
          <p style="font-size:0.875rem;line-height:1.65">
            • Kesilen poliçe: <strong>62 adet</strong> (38 Trafik, 17 Kasko, 7 DASK)<br>
            • İptal: <strong>4 adet</strong> · Gelen dekont: <strong>21</strong> (2 inceleme)<br>
            • Temsilci üretimi: Defne (24), Murat (21), Selin (17)
          </p>
        </div>
      </div>
    `;
    inspector.innerHTML = `
      <div>
        <div class="insp-head"><span class="ws-section-label" style="padding:0">Muhasebe Çıktısı</span></div>
        <div class="insp-cards" style="margin-top:12px">
          <div class="insp-card"><span class="insp-sub">Üretim Dökümü</span><strong>Excel (.xlsx) hazır</strong></div>
          <div class="insp-card"><span class="insp-sub">Acente Komisyon Özeti</span><strong>Şirket bazlı ayrılmış</strong></div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm btn-block" type="button" id="ws-send-rep">Test raporu gönder</button>
    `;
    document.getElementById("ws-send-rep")?.addEventListener("click", () => showToast("Gün sonu özeti yönetici WhatsApp grubuna iletildi"));
  }
}

/* =========================================================
   4. DAYLIGHT-TO-DUSK "ACENTEDE BİR GÜN" THEATER
   ========================================================= */
const daySteps = [
  {
    code: "0700",
    clock: "07.00",
    ambient: "Sabah gün doğumu",
    title: "Otomatik kademeli yenileme mesajları",
    desc: "15 gün, 5 gün ve son gün hatırlatmaları müşterilere aracının plakası, markası ve acente adınızla zamanında gider. Yenilenmiş poliçeler otomatik atlanır.",
    catImg: "assets/cat_workflow.webp",
    catSay: "Pati nöbette",
    catDetail: "18 poliçe hatırlatması 07.00'de eksiksiz iletildi.",
    deviceHtml: `
      <div class="device-mac">
        <div class="device-mac-bar"><span class="mono">07:00 · Otomatik Yenileme Akışı</span><span class="status-pill status-ok">18/18 gitti</span></div>
        <div class="device-mac-body">
          <div class="insp-card">
            <div class="insp-card-row"><strong class="mono">06 SK 215 · Renault Clio</strong><span class="status-pill status-ok">Gönderildi</span></div>
            <p class="insp-sub">"Sayın Selin Karaca, trafik sigortanız bugün sona eriyor. Yenilemek için yanıt vermeniz yeterli."</p>
          </div>
          <div class="insp-card">
            <div class="insp-card-row"><strong class="mono">34 MR 812 · Toyota Corolla</strong><span class="status-pill status-ok">Gönderildi</span></div>
            <p class="insp-sub">5 gün önce kasko hatırlatması gönderildi · Önceden yenilenen 4 araç atlandı.</p>
          </div>
        </div>
      </div>`
  },
  {
    code: "1020",
    clock: "10.20",
    ambient: "Güneşli ofis sabahı",
    title: "Çevrimiçi temsilciye otomatik WhatsApp atama",
    desc: "Merkez, Kasko ve Şube hatlarından gelen müşteri yanıtları o an müsait temsilciye dengeli dağıtılır; sohbet geçmişi kişisel telefonlarda kaybolmaz.",
    catImg: "assets/cat_hero.webp",
    catSay: "Sohbet yönlendirildi",
    catDetail: "Selin Karaca çevrimiçi temsilci Defne Aydın'a atandı.",
    deviceHtml: `
      <div class="device-mac">
        <div class="device-mac-bar"><span class="mono">10:20 · Çoklu Hat Dağıtımı</span><span class="status-pill status-info">3 temsilci aktif</span></div>
        <div class="device-mac-body">
          <div class="insp-card">
            <div class="insp-card-row"><strong>Selin Karaca</strong><span class="mono" style="color:var(--primary)">→ Defne Aydın</span></div>
            <p class="insp-sub">"Olur, yenileyelim lütfen." · Yan panelde 2 aktif poliçe otomatik açıldı.</p>
          </div>
          <div class="insp-card">
            <div class="insp-card-row"><strong>Ahmet Yılmaz</strong><span class="mono" style="color:var(--primary)">→ Murat Kaya</span></div>
            <p class="insp-sub">Merkez Hattı · Yeni araç ruhsatı bekleniyor.</p>
          </div>
        </div>
      </div>`
  },
  {
    code: "1024",
    clock: "10.24",
    ambient: "Parlak kuşluk vakti",
    title: "Ruhsat QR, poliçe PDF ve sesli mesaj özeti",
    desc: "Müşterinin WhatsApp'tan attığı ruhsat fotoğrafının karekodu saniyede okunur; 1 dakikalık sesli mesaj tek satır görev özetine dönüşür.",
    catImg: "assets/cat_workflow.webp",
    catSay: "Karekod çözüldü",
    catDetail: "34 AC 4820 · EC 741928 · elle yazım 0 saniye.",
    deviceHtml: `
      <div class="device-mac">
        <div class="device-mac-bar"><span class="mono">10:24 · Anlık Belge Tarama</span><span class="status-pill status-ok">0,8 sn</span></div>
        <div class="device-mac-body">
          <div class="ruhsat-scan-wrap is-scanning">
            <img src="assets/ruhsat_photo.webp" alt="Taranan araç ruhsatı">
            <span class="scan-beam" aria-hidden="true"></span>
          </div>
          <div class="insp-card-row" style="font-size:0.84375rem">
            <strong class="mono">34 AC 4820 · EC 741928</strong>
            <span class="status-pill status-info">Teklif kaydına hazır</span>
          </div>
        </div>
      </div>`
  },
  {
    code: "1430",
    clock: "14.30",
    ambient: "Öğleden sonra netliği",
    title: "Dekont eşleştirme ve mükerrer kalkanı",
    desc: "Banka dekontu okunup poliçesinin karşısına düşer. Aynı dekont ikinci kez gelirse sistem ilk gönderim saatini göstererek ekibi uyarır.",
    catImg: "assets/cat_workflow.webp",
    catSay: "Tahsilat kapandı",
    catDetail: "11.840 ₺ EFT dekontu 34 DM 482 poliçesine işlendi.",
    deviceHtml: `
      <div class="device-mac">
        <div class="device-mac-bar"><span class="mono">14:30 · Dekont &amp; Tahsilat</span><span class="status-pill status-ok">Eşleşti</span></div>
        <div class="device-mac-body">
          <div class="insp-card">
            <div class="insp-card-row"><strong>Demirtaş Nakliyat Ltd.</strong><span class="mono" style="color:var(--success);font-weight:600">+11.840 ₺</span></div>
            <p class="insp-sub">Poliçe #900840190 · Trafik · Durum: Ödendi</p>
          </div>
          <div class="insp-card" style="background:var(--tertiary-container);border-color:#EBD1BF">
            <strong style="color:var(--on-tertiary-container)">✓ Mükerrer kontrolü temiz</strong>
            <p class="insp-sub" style="color:var(--on-tertiary-container)">Gün sonu banka ekstresiyle birebir uyumlu.</p>
          </div>
        </div>
      </div>`
  },
  {
    code: "1830",
    clock: "18.30",
    ambient: "Akşam günbatımı",
    title: "Şirket WhatsApp grubuna gün sonu raporu",
    desc: "Mesai biterken kimse Excel toparlamak için geç kalmaz. Kesilen poliçeler, iptaller, bekleyen dekontlar ve temsilci sıralaması gruba düşer.",
    catImg: "assets/cat_cta.webp",
    catSay: "Gün kapandı",
    catDetail: "62 poliçe, 21 dekont ve ekip özeti grupta paylaşıldı.",
    deviceHtml: `
      <div class="device-mac">
        <div class="device-mac-bar"><span class="mono">18:30 · Yönetici WhatsApp Grubu</span><span class="status-pill status-ok">İletildi</span></div>
        <div class="device-mac-body">
          <div class="insp-card">
            <strong>26 Aralık Gün Sonu Özeti</strong>
            <p class="insp-sub" style="line-height:1.65;margin-top:4px">
              • Toplam üretim: <strong>62 poliçe</strong> (418.200 ₺)<br>
              • Gelen dekont: <strong>21</strong> · İnceleme: <strong>2</strong><br>
              • Sıralama: Defne (24) · Murat (21) · Selin (17)
            </p>
          </div>
        </div>
      </div>`
  },
  {
    code: "2115",
    clock: "21.15",
    ambient: "Sakin gece özeti",
    title: "Ofis kapalı, yarının listesi cebinizde",
    desc: "Kurulumsuz mobil web ve uygulama üzerinden yarın aranacak yenilemeleri ve müşteri notlarını telefonunuzdan güvenle inceleyin.",
    catImg: "assets/cat_cta.webp",
    catSay: "İyi akşamlar",
    catDetail: "Yarın 07.00 için 13 yenileme sıraya alındı.",
    deviceHtml: `
      <div class="device-phone">
        <div class="phone-notch" aria-hidden="true"></div>
        <div class="phone-bar"><strong>AcentePro Mobil</strong><span class="mono" style="color:var(--primary)">21:15</span></div>
        <div class="insp-card">
          <div class="insp-card-row"><strong>Yarın aranacaklar</strong><span class="mono status-pill status-info">13 müşteri</span></div>
          <p class="insp-sub">06 BK 914 · Kasko (3 gün kaldı)</p>
        </div>
        <div class="insp-card">
          <div class="insp-card-row"><strong>Markalı Portal</strong><span class="status-pill status-ok">7/24 açık</span></div>
          <p class="insp-sub">2 müşteri akşam poliçe PDF'ini kendi indirdi.</p>
        </div>
      </div>`
  }
];

function initDayTheater() {
  const theater = document.getElementById("gun-akisi");
  const playBtn = document.getElementById("day-play-btn");
  const playIcon = document.getElementById("day-play-icon");
  const playLabel = document.getElementById("day-play-label");
  if (!theater) return;

  let current = 0;
  let timer = null;

  function renderStep(idx) {
    current = idx;
    const s = daySteps[idx];
    theater.dataset.hour = s.code;
    document.getElementById("day-active-clock").textContent = s.clock;
    document.getElementById("day-active-ambient").textContent = s.ambient;
    document.getElementById("day-active-title").textContent = s.title;
    document.getElementById("day-active-desc").textContent = s.desc;
    document.getElementById("day-cat-img").src = s.catImg;
    document.getElementById("day-cat-say").textContent = s.catSay;
    document.getElementById("day-cat-detail").textContent = s.catDetail;
    document.getElementById("day-device-view").innerHTML = s.deviceHtml;

    theater.querySelectorAll(".hour-tab").forEach((tab, i) => {
      const active = i === idx;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function stopAuto() {
    clearInterval(timer);
    timer = null;
    playBtn?.setAttribute("aria-pressed", "false");
    if (playIcon) playIcon.textContent = "▶";
    if (playLabel) playLabel.textContent = "Günü oynat";
  }

  theater.querySelectorAll(".hour-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      stopAuto();
      renderStep(Number(tab.dataset.hourStep));
    });
  });

  playBtn?.addEventListener("click", () => {
    if (timer) {
      stopAuto();
      return;
    }
    playBtn.setAttribute("aria-pressed", "true");
    if (playIcon) playIcon.textContent = "⏸";
    if (playLabel) playLabel.textContent = "Duraklat";
    renderStep((current + 1) % daySteps.length);
    timer = setInterval(() => {
      renderStep((current + 1) % daySteps.length);
    }, 3400);
  });

  renderStep(0);
}

/* =========================================================
   5. BENTO INTERACTIVE WIDGETS
   ========================================================= */
function initBentoWidgets() {
  // A) Quote Comparison Card Builder
  const quoteData = {
    kasko: {
      title: "2023 VW Golf · Kasko Teklifleri",
      plate: "34 AC 4820",
      rows: [
        { co: "Allianz", desc: "Genişletilmiş · İkame 14 gün", price: "18.450 ₺" },
        { co: "Anadolu Sigorta", desc: "Tam Kasko · Yetkili servis", price: "17.920 ₺" },
        { co: "Aksigorta", desc: "İMM 5M Dahil · Önerilen", price: "17.240 ₺" }
      ]
    },
    trafik: {
      title: "2023 VW Golf · Zorunlu Trafik",
      plate: "34 AC 4820",
      rows: [
        { co: "Sompo Sigorta", desc: "4. Basamak · Anında poliçe", price: "11.840 ₺" },
        { co: "Axa Sigorta", desc: "4. Basamak · Çekici dahil", price: "12.190 ₺" },
        { co: "Türkiye Sigorta", desc: "4. Basamak · Standart", price: "11.620 ₺" }
      ]
    }
  };
  let qBranch = "kasko";
  let qPicked = 2;

  function renderQuoteCard() {
    const el = document.getElementById("quote-card-preview");
    if (!el) return;
    const d = quoteData[qBranch];
    el.innerHTML = `
      <div class="qc-header">
        <strong>${d.title}</strong>
        <span class="mono" style="color:var(--primary)">${d.plate}</span>
      </div>
      ${d.rows.map((r, i) => `
        <button type="button" class="qc-row ${i === qPicked ? "is-picked" : ""}" data-qrow="${i}">
          <span class="qc-row-left"><strong>${r.co}</strong><span>${r.desc}</span></span>
          <span class="mono qc-price">${r.price}</span>
        </button>
      `).join("")}
    `;
    el.querySelectorAll("[data-qrow]").forEach((btn) => {
      btn.addEventListener("click", () => {
        qPicked = Number(btn.dataset.qrow);
        renderQuoteCard();
      });
    });
  }

  document.querySelectorAll("[data-quote-branch]").forEach((b) => {
    b.addEventListener("click", () => {
      qBranch = b.dataset.quoteBranch;
      qPicked = 2;
      document.querySelectorAll("[data-quote-branch]").forEach((x) => x.classList.toggle("is-active", x === b));
      renderQuoteCard();
    });
  });

  document.getElementById("copy-quote-btn")?.addEventListener("click", () => {
    const d = quoteData[qBranch];
    const picked = d.rows[qPicked];
    const txt = `${d.title} (${d.plate})\nÖnerilen: ${picked.co} — ${picked.price}`;
    navigator.clipboard?.writeText(txt).catch(() => {});
    showToast(`Teklif kartı kopyalandı: ${picked.co} (${picked.price})`);
  });
  renderQuoteCard();

  // B) Duplicate Receipt Simulator
  const dupCases = [
    "Ref #TR48-9921 daha önce 11.840 ₺ ile 14.12'de eşleşti.",
    "Ref #TR51-4012 daha önce 13.420 ₺ ile dün Selin Karaca sohbetinde işlendi.",
    "Ref #TR19-8804 daha önce 28.400 ₺ ile Demirtaş Lojistik cari hesabına yazıldı."
  ];
  let dupIdx = 0;
  document.getElementById("sim-dup-btn")?.addEventListener("click", () => {
    dupIdx = (dupIdx + 1) % dupCases.length;
    const t = document.getElementById("dup-alert-text");
    if (t) t.textContent = dupCases[dupIdx];
    showToast("Mükerrer dekont anında engellendi");
  });

  // C) Cross-Sell Radar
  const radarData = {
    kasko: [
      ["Ahmet Yılmaz · 34 AC 4820", "Trafiği bizde, kaskosu yok", "Teklif hazırla"],
      ["Mert Çelik · 34 MR 812", "2022 Corolla · Kasko boşta", "Teklif hazırla"]
    ],
    dask: [
      ["Selin Karaca · Kadıköy", "Kaskosu var, DASK kaydı yok", "Hatırlat"],
      ["Burak Yılmazer · Nilüfer", "Konut poliçesi yenilenebilir", "Hatırlat"]
    ],
    imm: [
      ["Demirtaş Lojistik · 4 araç", "İMM limiti 500 bin ₺ altında", "5M İMM öner"],
      ["Kaan Aksoy · 35 KA 409", "Ek İMM çapraz satış uygun", "5M İMM öner"]
    ]
  };
  let radarKey = "kasko";

  function renderRadar() {
    const list = document.getElementById("radar-list");
    if (!list) return;
    list.innerHTML = radarData[radarKey].map(([title, sub, cta]) => `
      <div class="radar-item">
        <div><strong>${title}</strong><span>${sub}</span></div>
        <button class="btn btn-secondary btn-sm" type="button" data-radar-act="${title}">${cta}</button>
      </div>
    `).join("");
    list.querySelectorAll("[data-radar-act]").forEach((b) => {
      b.addEventListener("click", () => {
        b.textContent = "✓ Sıraya alındı";
        b.disabled = true;
        showToast(`${b.dataset.radarAct} için teklif taslağı açıldı`);
      });
    });
  }
  document.querySelectorAll("[data-radar]").forEach((b) => {
    b.addEventListener("click", () => {
      radarKey = b.dataset.radar;
      document.querySelectorAll("[data-radar]").forEach((x) => x.classList.toggle("is-active", x === b));
      renderRadar();
    });
  });
  renderRadar();

  // D) Interactive Customer Portal
  const portalCars = [
    { plate: "34 DR 884", title: "Volvo XC40 · Genişletilmiş Kasko", insurer: "Allianz Sigorta", no: "898168889", left: "18 gün kaldı", price: "31.480 ₺" },
    { plate: "34 DR 102", title: "Renault Clio · Zorunlu Trafik", insurer: "Axa Sigorta", no: "900840190", left: "214 gün kaldı", price: "11.840 ₺" }
  ];
  function renderPortalDetail(i) {
    const el = document.getElementById("portal-side-detail");
    if (!el) return;
    const c = portalCars[i];
    el.innerHTML = `
      <div>
        <span class="mono" style="font-size:0.75rem;color:var(--primary)">Poliçe #${c.no}</span>
        <h4 style="margin-top:4px;font-size:1.03125rem">${c.title}</h4>
        <p style="margin-top:6px;font-size:0.84375rem;color:var(--on-surface-variant)">${c.insurer} · <strong class="mono">${c.price}</strong> · ${c.left}</p>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px">
        <button class="btn btn-primary btn-sm btn-block" type="button" id="portal-pdf-btn">Poliçe PDF indir</button>
        <button class="btn btn-secondary btn-sm btn-block" type="button" id="portal-ren-btn">Tek tık yenileme iste</button>
      </div>
    `;
    document.getElementById("portal-pdf-btn")?.addEventListener("click", () => showToast(`${c.plate} poliçe PDF'i müşteriye indirildi`));
    document.getElementById("portal-ren-btn")?.addEventListener("click", () => showToast(`${c.plate} yenileme talebi acente paneline düştü`));
  }
  document.querySelectorAll("[data-portal-car]").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-portal-car]").forEach((x) => x.classList.toggle("is-active", x === b));
      renderPortalDetail(Number(b.dataset.portalCar));
    });
  });
  renderPortalDetail(0);
}

/* =========================================================
   6. PRICING + ROI + NAVIGATION + MODAL
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initSilkRibbon();
  initLivingCat();
  initDayTheater();
  initBentoWidgets();

  // Workspace rail switching
  renderWorkspace();
  document.querySelectorAll("[data-ws-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wsState.view = btn.dataset.wsView;
      document.querySelectorAll("[data-ws-view]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderWorkspace();
    });
  });

  // Mobile menu
  const toggle = document.querySelector(".nav-toggle");
  const mobileMenu = document.getElementById("mobil-menu");
  toggle?.addEventListener("click", () => {
    const isOpen = !mobileMenu.hidden;
    mobileMenu.hidden = isOpen;
    toggle.setAttribute("aria-expanded", String(!isOpen));
  });
  mobileMenu?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", () => {
      mobileMenu.hidden = true;
      toggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Billing toggle + ROI
  const policiesSlider = document.getElementById("roi-policies");
  const staffSlider = document.getElementById("roi-staff");

  function updateRoi() {
    if (!policiesSlider || !staffSlider) return;
    const pol = Number(policiesSlider.value);
    const staff = Number(staffSlider.value);
    const isAnnual = document.querySelector('[data-billing="annual"]')?.classList.contains("is-active");

    document.getElementById("roi-policies-out").textContent = `${pol} poliçe`;
    document.getElementById("roi-staff-out").textContent = `${staff} kişi`;

    const hours = Math.round((pol * 7) / 60 + staff * 4);
    let plan = "Başlangıç";
    let price = isAnnual ? 790 : 990;
    if (staff > 10 || pol > 700) {
      plan = "Kurumsal";
      price = isAnnual ? 2790 : 3490;
    } else if (staff > 3 || pol > 180) {
      plan = "Profesyonel";
      price = isAnnual ? 1490 : 1890;
    }
    const perPol = (price / pol).toFixed(2).replace(".", ",");
    document.getElementById("roi-hours").textContent = `${hours} saat`;
    document.getElementById("roi-plan").textContent = `${plan} (₺${price.toLocaleString("tr-TR")}/ay)`;
    document.getElementById("roi-unit").textContent = `₺${perPol}`;
  }

  document.querySelectorAll("[data-billing]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.billing;
      document.querySelectorAll("[data-billing]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      document.querySelectorAll("[data-annual]").forEach((el) => {
        el.textContent = mode === "annual" ? el.dataset.annual : el.dataset.monthly;
      });
      document.querySelectorAll("[data-note-annual]").forEach((el) => {
        el.textContent = mode === "annual" ? el.dataset.noteAnnual : el.dataset.noteMonthly;
      });
      updateRoi();
    });
  });

  policiesSlider?.addEventListener("input", updateRoi);
  staffSlider?.addEventListener("input", updateRoi);
  updateRoi();

  // Trial / Demo Modal
  const modal = document.getElementById("lead-modal");
  const form = document.getElementById("lead-form");
  const success = document.getElementById("modal-success");
  const errBox = document.getElementById("form-error");
  const titleEl = document.getElementById("modal-title");
  const subEl = document.getElementById("modal-subtitle");
  const submitBtn = document.getElementById("modal-submit");
  const typeIn = document.getElementById("lead-type");
  const planSel = document.getElementById("f-plan");

  function openModal(mode, plan) {
    if (!modal) return;
    form.hidden = false;
    success.hidden = true;
    errBox.hidden = true;
    typeIn.value = mode;
    if (plan && planSel) planSel.value = plan;
    if (mode === "demo") {
      titleEl.textContent = "15 dakikalık canlı demo planlayın";
      subEl.textContent = "Acentenizin iş akışına uygun örneklerle paneli birlikte açalım.";
      submitBtn.textContent = "Demo randevusu iste";
    } else {
      titleEl.textContent = "14 gün ücretsiz denemeyi başlatın";
      subEl.textContent = "Kredi kartı gerekmez. Acente hesabınız 5 dakika içinde açılır.";
      submitBtn.textContent = "Ücretsiz hesabımı oluştur";
    }
    modal.hidden = false;
    document.getElementById("f-name")?.focus();
  }

  function closeModal() { if (modal) modal.hidden = true; }

  document.querySelectorAll("[data-open-modal]").forEach((b) => {
    b.addEventListener("click", () => openModal(b.dataset.openModal, b.dataset.plan));
  });
  document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", closeModal));
  modal?.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal && !modal.hidden) closeModal(); });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("f-name").value.trim();
    const agency = document.getElementById("f-agency").value.trim();
    const phone = document.getElementById("f-phone").value.trim();
    const plan = planSel.value;
    if (!name || !agency || phone.replace(/\D/g, "").length < 10) {
      errBox.textContent = "Lütfen ad soyad, acente adı ve geçerli bir telefon numarası girin.";
      errBox.hidden = false;
      return;
    }
    errBox.hidden = true;
    form.hidden = true;
    success.hidden = false;
    document.getElementById("success-msg").textContent =
      typeIn.value === "demo"
        ? `${agency} için canlı demo talebiniz alındı (${plan}). Ekibimiz bugün ${phone} numarasından sizinle iletişime geçecek.`
        : `${agency} için 14 günlük ücretsiz ${plan} hesabınız hazırlanıyor. Giriş bağlantısı ${phone} numaranıza iletilecek.`;
    form.reset();
  });
});
