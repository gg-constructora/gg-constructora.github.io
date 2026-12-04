/* ============================================================
   GG CONSTRUCTORA — Lógica del sitio
   Carga el contenido desde assets/data/*.json (generado por el
   build) y renderiza las secciones dinámicas.
   ============================================================ */
(() => {
  "use strict";

  /* ---------- Utilidades ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* Íconos por nombre (select cerrado del CMS) */
  const ICONS = {
    edificio: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/></svg>',
    martillo: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9"/><path d="m18 15 4-4"/><path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5"/></svg>',
    rodillo: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="6" x="2" y="2" rx="2"/><path d="M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="4" height="6" x="8" y="16" rx="1"/></svg>',
    pared: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
    piso: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5 3l14 18M19 3 5 21"/></svg>',
    rayo: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
    escoba: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m13 11 9-9"/><path d="M14.5 10.5 13 12M16 9l-1.5 1.5M17.5 7.5 16 9"/><path d="M13 16 9 20l-2 1-1-1-1-1 1-2 4-4"/><path d="m9 20-6 2 2-6"/></svg>',
    planta: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    llave: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 2a9.94 9.94 0 0 0-11.9 12.5L2 21.5 4.5 24l7.1-7.1A9.94 9.94 0 1 0 21 2z"/><path d="m15.5 8.5.01.01M18.5 5.5l.01.01"/></svg>'
  };
  const icon = (name) => ICONS[name] || ICONS.llave;

  const PILLAR_ICONS = [
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/></svg>',
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
    '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1z"/><path d="M16 8h-2a2 2 0 0 0-2 2v6M8 8h2v8"/></svg>'
  ];

  /* ---------- Carga de datos ---------- */
  async function loadJSON(url) {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`No se pudo cargar ${url}`);
    return res.json();
  }

  let SITIO = null, CONTACTO = null, SERVICIOS = [], PROYECTOS = [];

  /* ---------- Render: textos ---------- */
  function renderTextos(s) {
    if (s.claim) {
      // dividir el claim en 2 líneas balanceadas si no trae saltos propios
      const claim = s.claim.trim();
      const el = $(".hero-claim");
      if (claim.includes("\n")) el.innerHTML = claim.split("\n").map(esc).join("<br>");
      else {
        const words = claim.split(" ");
        const mid = Math.ceil(words.length / 2);
        el.innerHTML = esc(words.slice(0, mid).join(" ")) + "<br>" + esc(words.slice(mid).join(" "));
      }
    }
    if (s.slogan) $(".hero-slogan").textContent = s.slogan;
    if (s.heroImagen) {
      const img = document.createElement("img");
      img.className = "hero-photo";
      img.src = s.heroImagen;
      img.alt = s.heroAlt || "";
      img.loading = "eager";
      const overlay = document.createElement("div");
      overlay.className = "hero-photo-overlay";
      const media = $("#heroMedia");
      media.prepend(img);
      media.append(overlay);
    }
    if (s.porQueTitulo) $("#porQueTitulo").textContent = s.porQueTitulo;
    if (Array.isArray(s.porQue) && s.porQue.length) {
      $("#porQueGrid").innerHTML = s.porQue.map((it, i) => `
        <article class="card-check reveal">
          <span class="check"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span>
          <h3>${esc(it.titulo)}</h3><p>${esc(it.texto)}</p>
        </article>`).join("");
    }
    if (s.experienciaIntro) $("#experienciaIntro").textContent = s.experienciaIntro;
    if (Array.isArray(s.experiencia) && s.experiencia.length) {
      $("#experienciaGrid").innerHTML = s.experiencia.map((it, i) => `
        <article class="card-number reveal">
          <span class="num">${i + 1}</span>
          <h3>${esc(it.titulo)}</h3><p>${esc(it.texto)}</p>
        </article>`).join("");
    }
    if (s.quienesSomos) $("#quienesSomosText").textContent = s.quienesSomos;
    if (s.tagline) $("#tagline").textContent = s.tagline;
    if (s.quienesSomosImagen) {
      $("#quienesSomosImg").src = s.quienesSomosImagen;
      $("#quienesSomosImg").hidden = false;
      $("#quienesSomosPlaceholder").hidden = true;
    }
    if (s.misionTitulo) $("#misionTitulo").textContent = s.misionTitulo;
    if (s.visionTitulo) $("#visionTitulo").textContent = s.visionTitulo;
    if (Array.isArray(s.mision) && s.mision.length) {
      $("#misionList").innerHTML = s.mision.map((t) => `<li>${esc(t)}</li>`).join("");
    }
    if (s.vision) $("#visionText").textContent = s.vision;
    if (s.procesoTexto) $("#procesoTexto").textContent = s.procesoTexto;
    if (s.propuestaIntro) $("#propuestaIntro").textContent = s.propuestaIntro;
    if (Array.isArray(s.propuesta) && s.propuesta.length) {
      $("#propuestaGrid").innerHTML = s.propuesta.map((it, i) => `
        <article class="pillar-card reveal">
          <span class="pillar-ic">${PILLAR_ICONS[i % PILLAR_ICONS.length]}</span>
          <h3>${esc(it.titulo)}</h3><p>${esc(it.texto)}</p>
        </article>`).join("");
    }
    if (s.proyectosIntro) $("#proyectosIntro").textContent = s.proyectosIntro;
    if (s.ctaTitulo) $("#ctaTitulo").textContent = s.ctaTitulo;
    if (s.ctaTexto) $("#ctaTexto").textContent = s.ctaTexto;
  }

  function renderServicios(list) {
    if (!list.length) return;
    $("#serviciosGrid").innerHTML = list.map((s) => `
      <article class="service-card reveal">
        <span class="service-ic">${icon(s.icono)}</span>
        <h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p>
      </article>`).join("");
    $("#footerServicios").innerHTML = list.slice(0, 5)
      .map((s) => `<li>${esc(s.titulo)}</li>`).join("");
  }

  function renderContacto(c) {
    const set = (id, val) => { if (val) $(id).textContent = val; };
    const setHref = (id, val) => { if (val) $(id).href = val; };
    setHref("#navPhone", c.telefonoPrincipalHref);
    set("#navPhoneText", c.telefonoPrincipal);
    setHref("#cTelPrincipal", c.telefonoPrincipalHref);
    set("#cTelPrincipalText", c.telefonoPrincipal);
    setHref("#cTelAdicional", c.telefonoAdicionalHref);
    set("#cTelAdicionalText", c.telefonoAdicional);
    setHref("#cWhatsapp", c.whatsappHref);
    set("#cWhatsappText", c.whatsapp);
    setHref("#ctaWhatsapp", c.whatsappHref);
    setHref("#cEmail", "mailto:" + c.email);
    set("#cEmailText", c.email);
    setHref("#ctaEmail", "mailto:" + c.email);
    set("#cDireccion", c.direccion);
    if (c.horario) {
      set("#cHorario", c.horario);
    } else {
      $("#cHorarioCard").hidden = true;
    }
    if (c.mapaUrl) $("#mapaIframe").src = c.mapaUrl;
    setHref("#fTel", c.telefonoPrincipalHref);
    set("#fTel", c.telefonoPrincipal);
    setHref("#fEmail", "mailto:" + c.email);
    set("#fEmail", c.email);
    set("#fDireccion", c.direccion);
  }

  /* ---------- Render: proyectos ---------- */
  const CATEGORIAS = ["Obra nueva", "Refacciones", "Pintura", "Durlock y cielorrasos", "Pisos y revestimientos", "Electricidad", "Paisajismo", "Otros"];
  let categoriaActiva = "Todas";
  let fotosLightbox = [];

  function fotoPortada(p) {
    if (p.portada) return p.portada;
    if (p.galeria && p.galeria.length && p.galeria[0].imagen) return p.galeria[0].imagen;
    return null;
  }

  function renderProyectos() {
    const filtros = $("#filters");
    const grid = $("#proyectosGrid");
    const empty = $("#emptyState");

    if (!PROYECTOS.length) {
      filtros.innerHTML = "";
      grid.innerHTML = "";
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    const cats = ["Todas", ...new Set(PROYECTOS.map((p) => p.categoria).filter((c) => CATEGORIAS.includes(c)))];
    filtros.innerHTML = cats.map((c) =>
      `<button class="filter-chip${c === categoriaActiva ? " active" : ""}" data-cat="${esc(c)}" role="tab" aria-selected="${c === categoriaActiva}">${esc(c)}</button>`
    ).join("");

    const visibles = PROYECTOS.filter((p) => categoriaActiva === "Todas" || p.categoria === categoriaActiva);

    grid.innerHTML = visibles.map((p) => {
      const foto = fotoPortada(p);
      const fecha = p.fecha ? `<p>${esc(p.ubicacion ? p.ubicacion + " · " : "")}${esc(p.fecha)}</p>` : (p.ubicacion ? `<p>${esc(p.ubicacion)}</p>` : "");
      const inner = foto
        ? `<img src="${esc(foto)}" alt="${esc(p.titulo)}" loading="lazy">`
        : `<img src="/assets/img/gg-logo-white.png" alt="" loading="lazy" style="object-fit:contain;background:linear-gradient(150deg,var(--teal-deep),var(--petroleo));padding:22%">`;
      return `
        <article class="proyecto-card reveal" data-idx="${PROYECTOS.indexOf(p)}" tabindex="0" role="button" aria-label="Ver ${esc(p.titulo)}">
          ${inner}
          <div class="proyecto-overlay">
            <span class="proyecto-tag">${esc(p.categoria)}</span>
            <h3>${esc(p.titulo)}</h3>
            ${fecha}
          </div>
        </article>`;
    }).join("");
    if (!visibles.length) {
      grid.innerHTML = `<p class="section-intro">Todavía no hay proyectos en esta categoría.</p>`;
    }
  }

  /* ---------- Lightbox ---------- */
  function abrirLightbox(idx) {
    const p = PROYECTOS[idx];
    const imgs = [];
    if (p.portada) imgs.push(p.portada);
    if (p.galeria) p.galeria.forEach((g) => g.imagen && imgs.push(g.imagen));
    if (!imgs.length) return;
    fotosLightbox = imgs.map((src) => ({ src, cap: `${p.titulo}${p.ubicacion ? " — " + p.ubicacion : ""}` }));
    let i = 0;
    const lb = $("#lightbox");
    const show = () => {
      $("#lbImg").src = fotosLightbox[i].src;
      $("#lbCap").textContent = `${fotosLightbox[i].cap} (${i + 1}/${fotosLightbox.length})`;
    };
    show();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("#lbNext").onclick = () => { i = (i + 1) % fotosLightbox.length; show(); };
    $("#lbPrev").onclick = () => { i = (i - 1 + fotosLightbox.length) % fotosLightbox.length; show(); };
  }
  function cerrarLightbox() {
    $("#lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------- Interacción ---------- */
  function initUI() {
    // header
    const header = $("#header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // menú móvil
    const toggle = $("#navToggle");
    const nav = $("#nav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$("#nav a").forEach((a) => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
      document.body.style.overflow = "";
    }));

    // filtros
    $("#filters").addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      categoriaActiva = chip.dataset.cat;
      renderProyectos();
    });

    // proyectos → lightbox
    $("#proyectosGrid").addEventListener("click", (e) => {
      const card = e.target.closest(".proyecto-card");
      if (card) abrirLightbox(Number(card.dataset.idx));
    });
    $("#proyectosGrid").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest(".proyecto-card");
      if (card) { e.preventDefault(); abrirLightbox(Number(card.dataset.idx)); }
    });

    // lightbox
    $("#lbClose").addEventListener("click", cerrarLightbox);
    $("#lightbox").addEventListener("click", (e) => { if (e.target === e.currentTarget) cerrarLightbox(); });
    document.addEventListener("keydown", (e) => {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") cerrarLightbox();
      if (e.key === "ArrowRight") $("#lbNext").click();
      if (e.key === "ArrowLeft") $("#lbPrev").click();
    });

    // reveal on scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function observaNuevosReveals() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    $$(".reveal:not(.visible)").forEach((el) => io.observe(el));
  }

  /* ---------- Inicio ---------- */
  async function init() {
    initUI();
    try {
      [SITIO, CONTACTO] = await Promise.all([
        loadJSON("/assets/data/sitio.json"),
        loadJSON("/assets/data/contacto.json"),
      ]);
      SERVICIOS = (await loadJSON("/assets/data/servicios.json")).servicios || [];
      PROYECTOS = (await loadJSON("/assets/data/proyectos.json")) || [];

      renderTextos(SITIO);
      renderServicios(SERVICIOS);
      renderContacto(CONTACTO);
      renderProyectos();
      observaNuevosReveals();
    } catch (err) {
      // Sin datos generados: el HTML ya trae el contenido por defecto.
      console.warn("Contenido por defecto:", err.message);
      observaNuevosReveals();
    }
  }

  $("#year").textContent = new Date().getFullYear();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
