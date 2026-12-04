/* ═══════════════════════════════════════════════
   AYDIN LOJİSTİK — ANİMASYON MOTORU
   GSAP + ScrollTrigger + MotionPath + Lenis + SplitType
   ═══════════════════════════════════════════════ */

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE_POINTER = window.matchMedia("(pointer: fine)").matches;
const isMobile = () => window.innerWidth < 761;

/* ───────────────────────────────
   VERİLER
─────────────────────────────── */

const SERVICES = [
  { t: "Karayolu Taşımacılığı", d: "Şehirler arası güvenli, hızlı ve planlı taşıma. Güüzergâh optimizasyonuyla tam zamanında teslimat.", i: "truck" },
  { t: "Karadeniz Nakliyat", d: "Bölgenin tüm illerine özel planlanmış operasyonlar. Zorlu coğrafyada uzman çözümler.", i: "wave" },
  { t: "Şehir İçi Lojistik", d: "Esnek ve hızlı şehir içi taşıma. Yükünüz gün içinde güvenle yeni adresinde.", i: "city" },
  { t: "Parça Eşya Taşıma", d: "Az sayıda eşyanız mı var? Ekonomik, hızlı ve güvenli parça nakliye hizmeti.", i: "box" },
  { t: "Depolama", d: "İstanbul, İzmir, Ankara, Samsun ve Ordu'da güvenli, temiz, kontrollü depolama alanları.", i: "warehouse" },
  { t: "Ofis Taşımacılığı", d: "Kurumsal taşımada kesintisiz süreç: planlama, ekipman, montaj ve kurulum dahil.", i: "office" },
  { t: "Evden Eve Taşımacılık", d: "Titiz paketleme, sigortalı taşıma ve yeni evinizde yerleştirme. Stres bizde, konfor sizde.", i: "home" },
  { t: "Konteyner Taşımacılığı", d: "Şehir içi ve şehirler arası belgeli konteyner taşıma. Güçlü filo, güçlü çözüm.", i: "container" },
];

const ICONS = {
  truck:   '<svg viewBox="0 0 24 24"><path d="M1 3h13v13H1zM14 8h4l4 4v4h-8z"/><circle cx="6" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/></svg>',
  wave:    '<svg viewBox="0 0 24 24"><path d="M2 12c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0"/><path d="M2 17c2-2.5 4-2.5 6 0s4 2.5 6 0 4-2.5 6 0"/><path d="M8 7l4-4 4 4"/></svg>',
  city:    '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V8l5-4v17M14 21V11l5 3v7"/><path d="M8 9h.01M8 13h.01M8 17h.01"/></svg>',
  box:     '<svg viewBox="0 0 24 24"><path d="M21 8l-9-5-9 5v8l9 5 9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/></svg>',
  warehouse:'<svg viewBox="0 0 24 24"><path d="M2 21V9l10-5 10 5v12"/><path d="M6 21v-8h12v8M6 17h12M10 21v-4"/></svg>',
  office:  '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 9h5M7 12h8"/></svg>',
  home:    '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
  container:'<svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="11" rx="1"/><path d="M6 7v11M10 7v11M14 7v11M18 7v11"/><circle cx="7" cy="21" r="1.4"/><circle cx="17" cy="21" r="1.4"/></svg>',
};

const PROCESS = [
  { e: "📞", t: "Talep & Ücretsiz Keşif", d: "Bize ulaşın; ihtiyacınızı dinleyelim, taşınacak eşyayı yerinde görelim ve size net, sürprizsiz bir fiyat sunalım.", m: "ADIM 01 — KEŞİF" },
  { e: "📦", t: "Paketleme & Yükleme", d: "Deneyimli ekiplerimiz eşyalarınızı özenle paketler, numaralandırır ve sigortalı araçlara güvenle yükler.", m: "ADIM 02 — HAZIRLIK" },
  { e: "🚛", t: "Güvenli Taşıma", d: "Modern filomuz ve güzergâh optimizasyonumuzla yükünüz yolda 7/24 takip edilir; her aşamadan bilgilendirilirsiniz.", m: "ADIM 03 — YOLCULUK" },
  { e: "✅", t: "Teslimat & Yerleşme", d: "Eşyalarınız zamanında teslim edilir, istenirse kurulum ve yerleştirmeyle yeni başlangıcınız tamamlanır.", m: "ADIM 04 — TESLİM" },
];

const STATS = [
  { n: 12500, suf: "+",   pre: "",  label: "TAMAMLANAN TESLİMAT" },
  { n: 99,    suf: "",    pre: "",  label: "ZAMANINDA TESLİMAT", pfx: "%" },
  { n: 28,    suf: "+",   pre: "",  label: "KURUMSAL MÜŞTERİ" },
  { n: 5,     suf: "",    pre: "",  label: "DEPO MERKEZİ" },
];

const CITIES = [
  { x: 560, y: 62,  name: "SAMSUN",    hub: true,  tag: "MERKEZ",    ic: "🏢", d: "Merkez ofis & depo" },
  { x: 618, y: 70,  name: "ORDU",      hub: true,  tag: "DEPO",      ic: "🏢", d: "Depo merkezi" },
  { x: 150, y: 100, name: "İSTANBUL",  hub: true,  tag: "2 DEPO",    ic: "🏬", d: "Anadolu + Avrupa" },
  { x: 430, y: 150, name: "ANKARA",    hub: true,  tag: "DEPO",      ic: "🏢", d: "Depo merkezi" },
  { x: 185, y: 205, name: "İZMİR",     hub: true,  tag: "DEPO",      ic: "🏢", d: "Depo merkezi" },
  { x: 700, y: 72,  name: "TRABZON",   hub: false, tag: "HİZMET",    ic: "🚛", d: "Hizmet noktası" },
];

const REFS = [
  "DOĞUŞ", "POLİPA", "ALTAŞ", "MARMARA CAM", "DKC", "DOST FINDIK",
  "DURUCU FINDIK", "AYDIN KONTRPLAK", "AŞMA FINDIK", "KARİMEX", "BKT", "LEGNO",
  "LİDER BENTONİT", "GÜRSOY", "NATURAPAK", "NADİR KİTAP", "PLASTMORE", "YUNUS PLASTİK",
];

const BLOG = [
  { t: "Karadeniz Bölgesinde Parça Eşya Taşımacılığı", d: "Zorlu coğrafyada dikkat edilmesi gerekenler: rota, zamanlama ve paketleme.", date: "23 Mayıs 2025", i: "wave" },
  { t: "Evden Eve Taşımacılıkta Nelere Dikkat Edilmeli?", d: "Doğru planlamayla taşınmak stres değil, konfor olur. İşte kontrol listesi.", date: "05 Ocak 2025", i: "home" },
  { t: "Ofis Taşımacılığı Nasıl Yapılır?", d: "Kurumsal taşımada operasyonel süreklilik: planlama, ekipman, kurulum.", date: "25 Şubat 2025", i: "office" },
  { t: "Eşya Depolama Hizmeti Nedir?", d: "Taşınma, tadilat veya şehir değişikliğinde eşyalarınız için güvenli çözüm.", date: "16 Nisan 2025", i: "warehouse" },
];

const STRIP_ITEMS = ["K1 BELGELİ", "TİO BELGELİ", "SİGORTALI TAŞIMA", "7/24 TAKİP", "ÜCRETSİZ KEŞİF", "MEMNUNİYET TAŞIR"];

/* ───────────────────────────────
   İÇERİK OLUŞTURMA
─────────────────────────────── */

function buildContent() {
  // Şerit
  const seq = STRIP_ITEMS.map(s => `<span>${s}</span>`).join("");
  document.getElementById("strip1").innerHTML = seq.repeat(6) + seq.repeat(6);

  // Hizmetler
  document.getElementById("servicesGrid").innerHTML = SERVICES.map((s, i) => `
    <article class="svc-card" data-num="${String(i + 1).padStart(2, "0")}">
      <div class="svc-icon">${ICONS[s.i]}</div>
      <h3>${s.t}</h3>
      <p>${s.d}</p>
      <span class="svc-arrow">DETAYLAR →</span>
    </article>`).join("");

  // Süreç
  document.getElementById("processSteps").innerHTML = PROCESS.map((p, i) => `
    <li class="p-step">
      <div class="p-step-dot">${String(i + 1).padStart(2, "0")}</div>
      <div class="p-step-card">
        <h3><span class="p-emoji">${p.e}</span>${p.t}</h3>
        <p>${p.d}</p>
        <div class="p-step-meta">${p.m}</div>
      </div>
    </li>`).join("");

  // İstatistikler
  document.getElementById("statsGrid").innerHTML = STATS.map(s => `
    <div class="stat-box">
      <div class="stat-num" data-target="${s.n}">${s.pfx || ""}0${s.suf}</div>
      <span class="stat-label">${s.label}</span>
    </div>`).join("");

  // Bölge listesi
  document.getElementById("regionList").innerHTML = CITIES.map(c => `
    <li class="region-item">
      <span class="region-item-ic">${c.ic}</span>
      <div><strong>${c.name}</strong><span>${c.d}</span></div>
      <span class="ri-tag">${c.tag}</span>
    </li>`).join("");

  // Referans marquee
  const chip = REFS.map(r => `<span class="ref-chip"><i></i>${r}</span>`).join("");
  document.getElementById("marqueeA").innerHTML = chip.repeat(3);
  document.getElementById("marqueeB").innerHTML = [...REFS].reverse().map(r => `<span class="ref-chip"><i></i>${r}</span>`).join("").repeat(3);

  // Blog
  document.getElementById("blogGrid").innerHTML = BLOG.map(b => `
    <article class="blog-card">
      <div class="blog-thumb">${ICONS[b.i]}</div>
      <div class="blog-body">
        <span class="blog-meta">${b.date} · AYDIN LOJİSTİK</span>
        <h3>${b.t}</h3>
        <p>${b.d}</p>
        <span class="blog-more">İNCELE</span>
      </div>
    </article>`).join("");

  // Bölge haritası: hub çizgileri, noktalar, etiketler
  const hub = CITIES[0]; // Samsun
  const lines = CITIES.filter(c => c !== hub).map(c =>
    `<path class="region-line" d="M${hub.x} ${hub.y} L${c.x} ${c.y}"/>`).join("");
  document.getElementById("regionLines").innerHTML = lines;
  document.getElementById("regionDots").innerHTML = CITIES.map(c => `
    <circle class="region-dot ${c.hub ? "region-hub" : ""}" cx="${c.x}" cy="${c.y}" r="${c.hub ? 7 : 5}"
      fill="${c.hub ? "#F59E0B" : "#22D3EE"}"/>`).join("");
  document.getElementById("regionLabels").innerHTML = CITIES.map(c => `
    <text x="${c.x + 13}" y="${c.y - 10}">${c.name}</text>`).join("");
}

/* Türkiye silueti içine nokta ızgarası */
function buildTrDots(svgId, dotsId, step = 26) {
  const svg = document.getElementById(svgId);
  const path = svg.querySelector(".tr-outline");
  const g = document.getElementById(dotsId);
  if (!svg || !path || !g) return;
  let html = "";
  try {
    for (let x = 20; x < 990; x += step) {
      for (let y = 16; y < 330; y += step) {
        const p = new DOMPoint(x, y);
        if (path.isPointInFill(p)) {
          html += `<circle cx="${x}" cy="${y}" r="1.6" fill="rgba(231,236,245,.13)"/>`;
        }
      }
    }
  } catch (e) { /* isPointInFill desteklenmiyorsa boş bırak */ }
  g.innerHTML = html;
}

/* Şehir etiketleri (hero) */
function buildHeroLabels() {
  const g = document.getElementById("cityLabels");
  if (!g) return;
  g.innerHTML = CITIES.slice(0, 6).map(c =>
    `<text x="${c.x + 13}" y="${c.y - 10}">${c.name}</text>`).join("");
}

/* ───────────────────────────────
   LENIS + SCROLLTRIGGER
─────────────────────────────── */
let lenis = null;
function initSmoothScroll() {
  if (REDUCED || typeof Lenis === "undefined") return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ───────────────────────────────
   PRELOADER
─────────────────────────────── */
function runPreloader(onDone) {
  const pre = document.getElementById("preloader");
  if (REDUCED) { pre.remove(); document.body.classList.remove("is-loading"); onDone(); return; }

  const line = pre.querySelector(".pl-line");
  const len = line.getTotalLength();
  gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
  const counter = { v: 0 };
  const pct = document.getElementById("plPercent");

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove("is-loading");
      gsap.to(pre, {
        yPercent: -100, duration: .8, ease: "power3.inOut",
        onComplete: () => { pre.remove(); ScrollTrigger.refresh(); }
      });
      onDone();
    }
  });
  tl.to(counter, {
      v: 100, duration: 1.7, ease: "power2.inOut",
      onUpdate: () => { pct.textContent = Math.round(counter.v); }
    }, 0)
    .to(line, { strokeDashoffset: 0, duration: 1.7, ease: "power2.inOut" }, 0)
    .to(".pl-dot-b", { opacity: 1, scale: 1.5, transformOrigin: "center", duration: .2 }, 1.55)
    .to(".pl-dot-b", { scale: 1, duration: .25 }, 1.75)
    .to(".pl-word", { opacity: 1, y: 0, duration: .6, stagger: .12, ease: "power3.out" }, .35);
}

/* ───────────────────────────────
   HERO
─────────────────────────────── */
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Başlık harfleri (kelime wrap'i korumak için words+chars)
  if (typeof SplitType !== "undefined" && !isMobile()) {
    new SplitType("#heroTitle [data-split]", { types: "words,chars" });
    tl.from("#heroTitle .char", { yPercent: 110, duration: .9, stagger: .028 }, .1);
  } else {
    tl.from("#heroTitle .hero-line", { yPercent: 110, duration: .8 }, .1);
  }

  tl.from("[data-hero='badge']", { y: 24, opacity: 0, duration: .6 }, .05)
    .from("[data-hero='sub']", { y: 26, opacity: 0, duration: .7 }, .55)
    .from("[data-hero='cta'] .btn", { y: 26, opacity: 0, duration: .6, stagger: .1 }, .7)
    .from("[data-hero='mini'] div", { y: 22, opacity: 0, duration: .6, stagger: .09 }, .85)
    .to(".hero-map", { opacity: 1, duration: .8, onStart: () => startMapAnimation() }, .5)
    .from("[data-hero='hint']", { opacity: 0, duration: .8 }, 1.6);
}

function startMapAnimation() {
  const routeLine = document.getElementById("routeLine");
  const len = routeLine.getTotalLength();
  gsap.set(routeLine, { strokeDasharray: len, strokeDashoffset: len });

  // Şehir noktaları pop
  gsap.to("#cityDots .city", {
    opacity: 1, scale: 1, transformOrigin: "center", duration: .4,
    stagger: .07, ease: "back.out(2.5)", delay: .3
  });
  gsap.to("#cityLabels text", { opacity: 1, duration: .5, stagger: .07, delay: .8 });

  // Rota çizimi + tır yolculuğu
  const tl = gsap.timeline({ delay: .4 });
  tl.to(routeLine, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut" }, 0)
    .set("#heroTruck", { opacity: 1, scaleX: -1 }, .15)
    .to("#heroTruck", {
      motionPath: { path: "#routeLine", align: "#routeLine", alignOrigin: [.5, .5] },
      duration: 2.2, ease: "power2.inOut"
    }, 0)
    .to("#heroTruck circle", { attr: { r: 20 }, opacity: .4, duration: .4, yoyo: true, repeat: -1 }, 2.3);

  // Nokta ızgarası hafif belirme
  gsap.from("#heroMap .tr-dots circle", {
    opacity: 0, duration: .8, stagger: { amount: 1.2, from: "random" }, delay: .2
  });

  // Fare parallax (yalnızca masaüstü)
  if (FINE_POINTER && !REDUCED) {
    const map = document.querySelector(".hero-map");
    document.getElementById("hero").addEventListener("mousemove", e => {
      const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      gsap.to(map, { x: (e.clientX - cx) * .018, y: (e.clientY - cy) * .022, duration: .8, ease: "power2.out" });
    });
  }
}

/* ───────────────────────────────
   SCROLL ANİMASYONLARI
─────────────────────────────── */
function initScrollAnimations() {
  // Bölüm başlıkları: harf harf
  if (typeof SplitType !== "undefined") {
    document.querySelectorAll(".section-title[data-split]").forEach(el => {
      new SplitType(el, { types: "words,chars" });
      gsap.from(el.querySelectorAll(".char"), {
        scrollTrigger: { trigger: el, start: "top 86%" },
        yPercent: 105, duration: .7, stagger: .016, ease: "power3.out"
      });
    });
  }

  // Etiketler & alt metinler
  gsap.utils.toArray("[data-reveal]").forEach(el => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 88%" },
      y: 30, opacity: 0, duration: .8, ease: "power3.out"
    });
  });

  // Hizmet kartları (tek/çift farklı derinlik)
  const cards = gsap.utils.toArray(".svc-card");
  cards.forEach((c, i) => gsap.set(c, { opacity: 0, y: i % 2 ? 88 : 52 }));
  ScrollTrigger.batch(cards, {
    start: "top 88%",
    onEnter: batch => gsap.to(batch, {
      opacity: 1, y: i => 0, duration: .9, stagger: .09, ease: "power3.out", overwrite: true
    })
  });

  // Blog kartları
  const blogCards = gsap.utils.toArray(".blog-card");
  gsap.set(blogCards, { opacity: 0, y: 52 });
  ScrollTrigger.batch(blogCards, {
    start: "top 90%",
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: .8, stagger: .1, ease: "power3.out", overwrite: true })
  });

  // Süreç: rota çizimi + tır
  const road = document.getElementById("processRoad");
  const lineLen = document.getElementById("processLine").getAttribute("stroke-dasharray");
  gsap.to("#processLine", {
    strokeDashoffset: 0, ease: "none",
    scrollTrigger: { trigger: road, start: "top 68%", end: "bottom 60%", scrub: .5 }
  });
  gsap.to("#processTruck", {
    y: () => road.offsetHeight - 70, ease: "none",
    scrollTrigger: { trigger: road, start: "top 68%", end: "bottom 60%", scrub: .5 }
  });

  // Süreç adımları aktifleşme
  document.querySelectorAll(".p-step").forEach(step => {
    ScrollTrigger.create({
      trigger: step, start: "top 62%",
      onEnter: () => step.classList.add("is-active"),
      onLeaveBack: () => step.classList.remove("is-active")
    });
  });

  // İstatistik sayaçları
  document.querySelectorAll(".stat-num").forEach((el, i) => {
    const box = el.closest(".stat-box");
    gsap.set(box, { opacity: 1, y: 0 });
    const target = +el.dataset.target;
    const obj = { v: 0 };
    const prefix = STATS[i].pfx || "";
    ScrollTrigger.create({
      trigger: box, start: "top 85%", once: true,
      onEnter: () => {
        gsap.from(box, { y: 36, opacity: 0, duration: .8, delay: i * .08, ease: "power3.out" });
        gsap.to(obj, {
          v: target, duration: 2, delay: i * .08, ease: "power2.out",
          onUpdate: () => {
            el.textContent = prefix + Math.round(obj.v).toLocaleString("tr-TR") + STATS[i].suf;
          }
        });
      }
    });
  });

  // Bölgeler: harita + çizgiler + liste
  const rMap = document.getElementById("regionsMap");
  gsap.set(rMap, { opacity: 0 });
  ScrollTrigger.create({
    trigger: rMap, start: "top 78%", once: true,
    onEnter: () => {
      gsap.to(rMap, { opacity: 1, duration: .7 });
      gsap.from("#regionsMap .tr-dots--dim circle", { opacity: 0, stagger: { amount: 1, from: "random" }, duration: .6 });
      document.querySelectorAll("#regionLines .region-line").forEach((l, i) => {
        const len = l.getTotalLength();
        gsap.set(l, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(l, { strokeDashoffset: 0, duration: 1.1, delay: .25 + i * .14, ease: "power2.inOut" });
      });
      gsap.to("#regionDots .region-dot", {
        opacity: 1, scale: 1, transformOrigin: "center", duration: .4,
        stagger: .12, delay: .3, ease: "back.out(2.5)"
      });
      gsap.to("#regionLabels text", { opacity: 1, duration: .5, stagger: .1, delay: .8 });
    }
  });
  ScrollTrigger.batch(".region-item", {
    start: "top 88%",
    onEnter: batch => batch.forEach((el, i) => setTimeout(() => el.classList.add("is-in"), i * 90))
  });

  // Footer rota
  const fl = document.getElementById("footerLine");
  const flLen = fl.getTotalLength();
  gsap.set(fl, { strokeDasharray: flLen, strokeDashoffset: flLen });
  gsap.set("#footerDot", { opacity: 0 });
  ScrollTrigger.create({
    trigger: ".footer", start: "top 92%", once: true,
    onEnter: () => {
      gsap.to(fl, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" });
      gsap.to("#footerDot", {
        opacity: 1, duration: .3,
        motionPath: { path: "#footerLine", align: "#footerLine", alignOrigin: [.5, .5] },
        offset: 0, delay: .2
      });
      gsap.to("#footerDot", { motionPath: { path: "#footerLine", align: "#footerLine", alignOrigin: [.5, .5] }, duration: 1.6, ease: "power2.inOut", delay: .2 });
    }
  });

  // Hero'dan çıkarken hafif paralaks
  if (!REDUCED) {
    gsap.to(".hero-inner", {
      yPercent: -8, opacity: .35, ease: "none",
      scrollTrigger: { trigger: ".hero", start: "bottom 90%", end: "bottom 20%", scrub: true }
    });
  }
}

/* ───────────────────────────────
   NAV & MENÜ
─────────────────────────────── */
function initNav() {
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("mobileMenu");
  let lastY = 0;

  const onScroll = (y) => {
    nav.classList.toggle("is-scrolled", y > 40);
    if (y > 500 && y > lastY + 4) nav.classList.add("is-hidden");
    else if (y < lastY - 4) nav.classList.remove("is-hidden");
    lastY = y;
  };
  if (lenis) lenis.on("scroll", e => onScroll(e.scroll));
  else window.addEventListener("scroll", () => onScroll(window.scrollY), { passive: true });

  burger.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    burger.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", open);
    menu.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
    if (open) gsap.fromTo("#mobileMenu nav a", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .5, stagger: .06, ease: "power3.out", delay: .08 });
  });

  // Yumuşak geçiş
  document.querySelectorAll("a[href^='#']").forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (id === "#" || !document.querySelector(id)) return;
      e.preventDefault();
      const target = document.querySelector(id);
      if (menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        burger.classList.remove("is-open");
        document.body.style.overflow = "";
      }
      if (lenis) lenis.scrollTo(target, { offset: -70, duration: 1.4 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });
}

/* ───────────────────────────────
   MİKRO-ETKİLEŞİMLER
─────────────────────────────── */
function initMicro() {
  // Manyetik butonlar
  if (FINE_POINTER && !REDUCED) {
    document.querySelectorAll("[data-magnetic]").forEach(btn => {
      btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .3, duration: .4 });
      });
      btn.addEventListener("mouseleave", () => gsap.to(btn, { x: 0, y: 0, duration: .5, ease: "elastic.out(1,.5)" }));
    });
  }

  // Form
  const form = document.getElementById("contactForm");
  const ok = document.getElementById("formOk");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const btn = form.querySelector("button[type=submit]");
    if (!form.checkValidity()) { form.reportValidity(); return; }
    btn.classList.add("is-loading");
    setTimeout(() => {
      btn.classList.remove("is-loading");
      ok.hidden = false;
      toast("✓ Talebiniz alındı! En kısa sürede sizi arayacağız.");
      form.reset();
      gsap.from(ok, { y: 10, opacity: 0, duration: .5 });
    }, 1400);
  });
}

let toastTimer;
function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  requestAnimationFrame(() => el.classList.add("is-show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-show"), 4000);
}

/* ───────────────────────────────
   BAŞLAT
─────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  buildContent();
  buildTrDots("heroMap", "trDots");
  buildTrDots("regionsMap", "trDots2", 30);
  buildHeroLabels();
  initSmoothScroll();
  initNav();
  initMicro();

  document.body.classList.add("is-loading");
  runPreloader(() => {
    heroIntro();
    initScrollAnimations();
    if (!REDUCED && lenis) lenis.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();
  });
});
