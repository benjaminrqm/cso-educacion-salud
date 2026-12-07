(function () {
  const A = window.ARTICULOS || [];
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fecha = iso => { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}`; };
  const iniciales = n => n.includes("[") ? "CSO" : (n.replace(/\[|\]/g, "").replace(/^(Dra?\.|Klgo\.|Klga\.)\s*/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join("") || "CSO").toUpperCase();
  const ico = {
    lupa: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    cal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    tel: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    art: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    libro: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
    mic: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
    grupo: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5 5"/></svg>',
    play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
    share: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>',
    flecha: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
  };

  /* ---------- Piezas comunes ---------- */
  function header() {
    return `
    <div class="borrador">Borrador interno para revisión del equipo de Clínica Sol Oriente. No es el sitio oficial.</div>
    <div class="top"><div class="wrap">
      <a href="#">Pacientes</a><a href="#">Profesionales</a><a href="#">Convenios</a>
      <span class="sep"></span><a href="#">Melipilla, Región Metropolitana</a><a href="#">Atendemos Fonasa e Isapre</a>
    </div></div>
    <header class="main"><div class="wrap">
      <a class="logo" href="index.html" aria-label="Clínica Sol Oriente"><img src="assets/logo-cso-blanco.png" alt="Clínica Sol Oriente"></a>
      <div class="buscar">${ico.lupa}<span>¿Qué estás buscando?</span></div>
      <div class="acciones">
        <a href="#" style="display:flex;gap:8px;align-items:center">${ico.tel}<span class="txt">Llámanos</span></a>
        <a href="#" class="btn btn-azul">${ico.cal}Agenda tu hora</a>
      </div>
    </div></header>
    <nav class="menu"><div class="wrap">
      <a href="#">Especialidades</a><a href="#">Exámenes e imágenes</a><a href="#">Kinesiología</a>
      <a href="#">Urgencia</a><a href="#">Convenios</a><a href="index.html" class="activo">Educación en salud</a><a href="#">Nosotros</a>
    </div></nav>`;
  }

  function footer() {
    return `
    <footer class="pie"><div class="wrap">
      <div class="pie-grid">
        <div><img src="assets/logo-cso-blanco.png" alt="Clínica Sol Oriente"><p class="frase">Aquí te conocen por tu nombre, no por tu número de ficha.</p></div>
        <div><h6>Educación en salud</h6><ul><li><a href="index.html">Artículos</a></li><li><a href="#">Banco de enfermedades</a></li><li><a href="#">Podcast</a></li><li><a href="#">Charlas y talleres</a></li><li><a href="#">Videos educativos</a></li></ul></div>
        <div><h6>Pacientes</h6><ul><li><a href="#">Agenda tu hora</a></li><li><a href="#">Resultados de exámenes</a></li><li><a href="#">Convenios</a></li><li><a href="#">Preguntas frecuentes</a></li></ul></div>
        <div><h6>Contacto</h6><ul><li>[Dirección, Melipilla]</li><li>[Teléfono]</li><li>[Correo]</li><li>Atendemos Fonasa e Isapre</li></ul></div>
      </div>
      <div class="pie-base"><span>Clínica Sol Oriente · Melipilla</span><span>La información de esta sección es educativa y no reemplaza la consulta con un profesional de salud.</span></div>
    </div></footer>`;
  }

  const imagen = (a, clase) => `<div class="img ${clase || ""}">${a.imagen ? `<img src="${esc(a.imagen)}" alt="${esc(a.titulo)}" loading="lazy">` : `<div class="ph"><span>${esc(a.categoria)}</span></div>`}</div>`;
  const avatar = (e, size) => `<div class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size / 2.8)}px">${e.foto ? `<img src="${esc(e.foto)}" alt="${esc(e.nombre)}">` : iniciales(e.nombre)}</div>`;
  const meta = a => `<div class="meta"><span>${fecha(a.fecha)}</span><span>${a.lectura} min de lectura</span></div>`;
  const tagEjemplo = a => a.ejemplo ? '<span class="ejemplo-tag">Ejemplo</span>' : "";

  function card(a) {
    return `<a class="card" href="articulo.html?id=${encodeURIComponent(a.id)}">
      ${imagen(a)}
      <div class="info"><span class="cat">${esc(a.categoria)}</span>
        <h3>${esc(a.titulo)}</h3><p>${esc(a.bajada)}</p>
        <div class="autor-mini">${avatar(a.especialista, 34)}<div>${esc(a.especialista.nombre)}<small>${esc(a.especialista.cargo)}</small></div></div>
        ${meta(a)}
      </div></a>`;
  }

  function agendaBox() {
    return `<div class="box box-agenda"><h4>¿Tienes dudas sobre tu salud?</h4>
      <p>Conversa con nuestros especialistas, aquí en Melipilla. Te escuchamos y te explicamos con calma.</p>
      <a href="#" class="btn btn-blanco">${ico.cal}Agenda tu hora</a><small>Atendemos Fonasa e Isapre</small></div>`;
  }

  /* ---------- Página listado ---------- */
  function renderListado() {
    const orden = [...A].sort((x, y) => y.fecha.localeCompare(x.fecha));
    const cats = ["Todos", ...new Set(orden.map(a => a.categoria))];
    const subs = [
      ["art", "Artículos", "Lee lo último de nuestros especialistas", true],
      ["libro", "Banco de enfermedades", "Encuentra lo que necesitas saber", false],
      ["mic", "Podcast Sol Oriente", "Escucha a nuestro equipo", false],
      ["grupo", "Charlas y talleres", "Aprende con nuestros especialistas", false],
      ["play", "Videos educativos", "Mira nuestro contenido", false]
    ];
    document.getElementById("app").innerHTML = `
      ${header()}
      <section class="hero"><div class="wrap">
        <div class="migas"><a href="#">Inicio</a> / <a href="index.html">Educación en salud</a> / Artículos</div>
        <span class="eyebrow">Educación en salud</span>
        <h1>Información clara para cuidar tu salud</h1>
        <p>Nuestros especialistas responden tus dudas con palabras simples, para que tomes decisiones informadas junto a tu médico.</p>
      </div></section>
      <section class="subsecciones"><div class="wrap"><div class="grid">
        ${subs.map(([i, t, d, on]) => `<a href="${on ? "index.html" : "#"}" class="sub ${on ? "activa" : "pronto"}"><div class="ico">${ico[i]}</div><div><b>${t}</b><span>${d}</span>${on ? "" : '<em class="pill-pronto">Próximamente</em>'}</div></a>`).join("")}
      </div></div></section>
      <div class="wrap listado">
        <main>
          <h2 class="titulo-sec">Todos los artículos</h2>
          <div class="filtros">${cats.map((c, i) => `<button class="chip ${i ? "" : "on"}" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}</div>
          <div id="lista"></div>
        </main>
        <aside>
          ${agendaBox()}
          <div class="box box-claro"><h4>Próximas charlas</h4>
            <div class="charla"><div class="fecha-box"><b>--</b><span>ene</span></div><div><p>[Tema de la charla]</p><small>[Especialista] · Presencial</small></div></div>
            <div class="charla"><div class="fecha-box"><b>--</b><span>ene</span></div><div><p>[Tema de la charla]</p><small>[Especialista] · En línea</small></div></div>
          </div>
        </aside>
      </div>
      ${footer()}`;

    const pintar = cat => {
      const items = cat === "Todos" ? orden : orden.filter(a => a.categoria === cat);
      const el = document.getElementById("lista");
      if (!items.length) { el.innerHTML = '<div class="vacio">Pronto publicaremos artículos en esta categoría.</div>'; return; }
      const [d, ...resto] = items;
      el.innerHTML = `
        <a class="destacado" href="articulo.html?id=${encodeURIComponent(d.id)}">
          ${imagen(d)}
          <div class="info"><span class="cat">${esc(d.categoria)}</span>
            <h3>${esc(d.titulo)}${tagEjemplo(d)}</h3><p>${esc(d.bajada)}</p>
            <div class="autor-mini">${avatar(d.especialista, 38)}<div>${esc(d.especialista.nombre)}<small>${esc(d.especialista.cargo)}</small></div></div>
            ${meta(d)}
          </div></a>
        <div class="grid-art">${resto.map(card).join("")}</div>`;
    };
    pintar("Todos");
    document.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      b.classList.add("on"); pintar(b.dataset.cat);
    }));
  }

  /* ---------- Página artículo ---------- */
  function renderArticulo() {
    const id = new URLSearchParams(location.search).get("id");
    const a = A.find(x => x.id === id) || A[0];
    if (!a) { document.getElementById("app").innerHTML = header() + '<div class="wrap" style="padding:80px 24px">Artículo no encontrado.</div>' + footer(); return; }
    document.title = `${a.titulo} · Clínica Sol Oriente`;
    const e = a.especialista;
    const cuerpo = a.cuerpo.map(b => {
      if (b.h) return `<h2>${esc(b.h)}</h2>`;
      const item = i => typeof i === "string" ? esc(i) : `<strong>${esc(i.b)}</strong> ${esc(i.t)}`;
      if (b.lista) return `<ul>${b.lista.map(i => `<li>${item(i)}</li>`).join("")}</ul>`;
      if (b.numerada) return `<ol>${b.numerada.map(i => `<li>${item(i)}</li>`).join("")}</ol>`;
      if (b.destacado) return `<p class="destacado">${esc(b.destacado)}</p>`;
      if (b.cita) return `<blockquote>${esc(b.cita)}<footer>${avatar(e, 40)}<div>${esc(e.nombre)}<small>${esc(e.cargo)} · Clínica Sol Oriente</small></div></footer></blockquote>`;
      return `<p>${esc(b.p)}</p>`;
    }).join("");
    const rel = A.filter(x => x.id !== a.id).slice(0, 3);

    document.getElementById("app").innerHTML = `
      ${header()}
      <div class="wrap art-top"><a class="volver" href="index.html">${ico.flecha}Todos los artículos</a></div>
      <div class="wrap articulo">
        <article>
          <span class="cat">${esc(a.categoria)}</span>${tagEjemplo(a)}
          <h1>${esc(a.titulo)}</h1>
          <div class="art-meta"><span>${fecha(a.fecha)}</span><span>${a.lectura} min de lectura</span>
            <button class="compartir" id="compartir" aria-label="Compartir">${ico.share}</button></div>
          ${imagen(a, "art-img")}
          <p class="validado">Artículo validado por: <b>${esc(e.nombre)}</b>, ${esc(e.cargo.toLowerCase())} de Clínica Sol Oriente.</p>
          <div class="cuerpo">${cuerpo}</div>
          <div class="cta-art"><p>¿Quieres resolver tus dudas con un especialista? Agenda tu hora en Clínica Sol Oriente, aquí en Melipilla.</p><a href="#" class="btn btn-blanco">${ico.cal}Agenda tu hora</a></div>
          <p class="disclaimer">Esta información es educativa y no reemplaza la evaluación de un profesional de salud. Si tienes síntomas o molestias, consulta con tu médico. Algunos contenidos pueden actualizarse después de la fecha de publicación.</p>
        </article>
        <aside><div class="sticky">
          <div class="colab"><h5>Artículo realizado en colaboración con:</h5>
            <div class="especialista">
              <div class="esp-top">${avatar(e, 84)}<div><b>${esc(e.nombre)}</b><small>${esc(e.cargo)}</small><span class="cat">${esc(e.especialidad)}</span></div></div>
              <a href="#" class="btn btn-azul">${ico.cal}Agenda con este especialista</a>
              <a href="#" class="btn btn-borde">Ver perfil</a>
            </div>
          </div>
          <div style="height:22px"></div>
          ${agendaBox()}
        </div></aside>
      </div>
      ${rel.length ? `<section class="relacionados"><div class="wrap"><h2 class="titulo-sec">Te puede interesar</h2><div class="grid-art">${rel.map(card).join("")}</div></div></section>` : ""}
      ${footer()}`;

    document.getElementById("compartir").addEventListener("click", async () => {
      try { if (navigator.share) await navigator.share({ title: a.titulo, url: location.href }); else { await navigator.clipboard.writeText(location.href); alert("Enlace copiado"); } } catch (_) {}
    });
  }

  document.body.dataset.pagina === "articulo" ? renderArticulo() : renderListado();
})();
