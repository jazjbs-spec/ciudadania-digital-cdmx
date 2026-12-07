/* Ciudadanía Digital CDMX — UI, visores interactivos, biblioteca y lightbox */
(function () {
  const { $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])) } = window;
  const CFG = window.SITE_CONFIG || {}, D = window.SITE_DATA || {};

  // 1. Config & Créditos
  $$('[data-cfg]').forEach(el => {
    const v = CFG[el.dataset.cfg];
    if (v) el.textContent = Array.isArray(v) ? v.join(' · ') : v;
  });

  // 2. Nav active link
  const navLinks = $$('#navlist a');
  const setAct = id => navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + id));
  const secs = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  const spy = () => {
    const y = scrollY + 110;
    let cur = secs[0]?.id || 'inicio';
    for (const s of secs) if (s.offsetTop <= y) cur = s.id;
    setAct(cur);
  };
  addEventListener('scroll', spy, { passive: true });
  spy();

  // 3. Lightbox (imágenes y videos)
  const lb = $('#lb'), lbImg = $('#lb-img'), lbVid = $('#lb-vid'), lbCap = $('#lb-cap');
  let lastFocus = null;
  function openLb({ img, vid, poster, cap }) {
    lastFocus = document.activeElement;
    if (vid) {
      lbImg.style.display = 'none';
      lbVid.style.display = 'block';
      if (poster) lbVid.poster = poster;
      lbVid.src = vid;
      lbVid.play().catch(() => {});
    } else {
      lbVid.pause();
      lbVid.removeAttribute('src');
      lbVid.style.display = 'none';
      lbImg.style.display = 'block';
      lbImg.src = img;
      lbImg.alt = cap || '';
    }
    lbCap.textContent = cap || '';
    lb.classList.add('open');
    $('#lb-x').focus();
  }
  function closeLb() {
    lb.classList.remove('open');
    lbVid.pause();
    lbVid.removeAttribute('src');
    lbImg.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) {
      e.preventDefault();
      openLb({ img: z.dataset.zoom, cap: z.dataset.cap || '' });
    }
  });
  $('#lb-x').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && lb.classList.contains('open')) closeLb(); });

  // 4. Visores interactivos de Historietas y Caricaturas
  function bindMediaShowcase({ tabsId, stageId, expandBtnId }) {
    const tabList = $('#' + tabsId);
    const stage = $('#' + stageId);
    if (!tabList || !stage) return;

    const tabs = $$('[role="tab"]', tabList);
    const imgEl = $('img', stage);
    const zoomBtn = $('.zoom', stage);
    const titleEl = $('figcaption b', stage);
    const ctxEl = $('figcaption .ctx-copy', stage);
    const expandBtn = expandBtnId ? $('#' + expandBtnId) : null;

    let current = {
      src: imgEl?.getAttribute('src') || '',
      alt: imgEl?.getAttribute('alt') || '',
      title: titleEl?.textContent || '',
      ctx: ctxEl?.textContent || ''
    };

    function selectTab(tab) {
      tabs.forEach(t => t.setAttribute('aria-selected', String(t === tab)));
      const src = tab.dataset.src || '';
      const alt = tab.dataset.alt || '';
      const title = tab.dataset.t || '';
      const ctx = tab.dataset.ctx || '';

      current = { src, alt, title, ctx };

      if (imgEl) {
        imgEl.classList.remove('fade-swap');
        void imgEl.offsetWidth;
        imgEl.src = src;
        imgEl.alt = alt;
        imgEl.classList.add('fade-swap');
      }
      if (zoomBtn) {
        zoomBtn.dataset.zoom = src;
        zoomBtn.dataset.cap = title;
      }
      if (titleEl) titleEl.textContent = title;
      if (ctxEl) {
        ctxEl.textContent = ctx;
        ctxEl.classList.remove('fade-swap');
        void ctxEl.offsetWidth;
        ctxEl.classList.add('fade-swap');
      }
    }

    tabs.forEach(tab => {
      tab.addEventListener('click', () => selectTab(tab));
    });

    if (expandBtn) {
      expandBtn.addEventListener('click', () => {
        const activeTab = tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0];
        if (activeTab) selectTab(activeTab);
        openLb({
          img: current.src,
          cap: current.ctx ? `${current.title} — ${current.ctx}` : current.title
        });
      });
    }
  }

  bindMediaShowcase({
    tabsId: 'comic-seg-tabs',
    stageId: 'comic-seg-stage',
    expandBtnId: 'expand-comic-seg'
  });
  bindMediaShowcase({
    tabsId: 'cartoon-seg-tabs',
    stageId: 'cartoon-seg-stage',
    expandBtnId: 'expand-cartoon-seg'
  });
  bindMediaShowcase({
    tabsId: 'comic-fut-tabs',
    stageId: 'comic-fut-stage',
    expandBtnId: 'expand-comic-fut'
  });
  bindMediaShowcase({
    tabsId: 'cartoon-fut-tabs',
    stageId: 'cartoon-fut-stage',
    expandBtnId: 'expand-cartoon-fut'
  });

  // 5. Ruta interactiva de certificaciones
  const rTabs = $('#ruta-tabs'), rPanel = $('#ruta-panel');
  if (rTabs && rPanel && Array.isArray(D.RUTA)) {
    rTabs.innerHTML = D.RUTA.map((r, i) =>
      `<button class="rs" role="tab" aria-selected="${i === 0}" data-ri="${i}"><i>${i + 1}</i><span>${esc(r.name)}</span></button>`
    ).join('');
    const showR = i => {
      const r = D.RUTA[i];
      if (!r) return;
      $$('.rs', rTabs).forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      rPanel.innerHTML = `<h3>${esc(r.name)}</h3><div class="lvl"><span class="tag">${esc(r.cert)}</span><span class="tag t">${esc(r.time)}</span></div><p>${esc(r.desc)}</p><p><b>Para empezar:</b> ${esc(r.start)}</p><p><a href="${esc(r.url)}" target="_blank" rel="noopener">Sitio oficial del programa ↗</a></p>`;
    };
    rTabs.addEventListener('click', e => {
      const b = e.target.closest('[data-ri]');
      if (b) showR(+b.dataset.ri);
    });
    showR(0);
  }

  // 6. Mitos vs Realidades (flip cards)
  const mythsEl = $('#myths');
  if (mythsEl && Array.isArray(D.MYTHS)) {
    mythsEl.innerHTML = D.MYTHS.map((m, i) =>
      `<button class="flip" type="button" aria-pressed="false" aria-label="Mito ${i + 1}: ${esc(m[0])}"><div class="flip-in"><div class="f"><small>Mito</small><p>${esc(m[0])}</p></div><div class="b"><small>Realidad</small><p>${esc(m[1])}</p></div></div></button>`
    ).join('');
    mythsEl.addEventListener('click', e => {
      const card = e.target.closest('.flip');
      if (!card) return;
      const on = card.classList.toggle('on');
      card.setAttribute('aria-pressed', String(on));
    });
  }

  // 7. Biblioteca agrupada por secciones (no todo amontonado)
  const libEl = $('#lib'), fEl = $('#lib-filters');
  const CAT_LABELS = {
    all: 'Todas las categorías',
    infografia: '📊 Infografías',
    historieta: '📖 Historietas',
    caricatura: '🎨 Caricaturas',
    mapa: '🗺️ Mapas',
    linea: '⏳ Líneas del tiempo',
    video: '🎥 Videos'
  };

  if (libEl && fEl && Array.isArray(D.LIBRARY)) {
    const cats = ['all', ...new Set(D.LIBRARY.map(x => x.cat))];
    fEl.innerHTML = cats.map((c, i) =>
      `<button class="tab" data-f="${esc(c)}" aria-selected="${i === 0}">${esc(CAT_LABELS[c] || c)}</button>`
    ).join('');

    const renderCard = it =>
      `<button class="it" type="button" data-open-lib="${esc(it.id)}"><img loading="lazy" src="${esc(it.thumb || it.src)}" alt="${esc(it.title)}"><span>${esc(it.title)}</span><em>${esc(CAT_LABELS[it.cat] || it.cat)}</em></button>`;

    const drawLib = cat => {
      const filtered = cat === 'all' ? D.LIBRARY : D.LIBRARY.filter(x => x.cat === cat);
      if (cat === 'all') {
        const order = ['infografia', 'historieta', 'caricatura', 'mapa', 'linea', 'video'];
        libEl.innerHTML = order.map(groupCat => {
          const items = filtered.filter(x => x.cat === groupCat);
          if (!items.length) return '';
          return `<div class="lib-group"><h4>${esc(CAT_LABELS[groupCat] || groupCat)} <span>(${items.length})</span></h4><div class="lib">${items.map(renderCard).join('')}</div></div>`;
        }).join('');
      } else {
        libEl.innerHTML = `<div class="lib-group"><h4>${esc(CAT_LABELS[cat] || cat)} <span>(${filtered.length})</span></h4><div class="lib">${filtered.map(renderCard).join('')}</div></div>`;
      }
    };

    fEl.addEventListener('click', e => {
      const b = e.target.closest('[data-f]');
      if (!b) return;
      $$('[data-f]', fEl).forEach(x => x.setAttribute('aria-selected', String(x === b)));
      drawLib(b.dataset.f);
    });

    libEl.addEventListener('click', e => {
      const card = e.target.closest('[data-open-lib]');
      if (!card) return;
      const it = D.LIBRARY.find(x => x.id === card.dataset.open-lib);
      if (!it) return;
      if (it.cat === 'video') openLb({ vid: it.src, poster: it.thumb, cap: it.title });
      else openLb({ img: it.src, cap: it.title });
    });

    drawLib('all');
  }

  // 8. Directorio de Organizaciones / Aliados
  const orgsEl = $('#orgs');
  if (orgsEl && Array.isArray(D.ORGS)) {
    orgsEl.innerHTML = D.ORGS.map(o =>
      `<article class="card org"><h3>${esc(o.name)}</h3><p>${esc(o.desc)}</p><a class="go" href="${esc(o.url)}" target="_blank" rel="noopener">Visitar sitio ↗</a></article>`
    ).join('');
  }

  // 9. Referencias APA
  const apaEl = $('#apa');
  if (apaEl && Array.isArray(D.APA)) {
    apaEl.innerHTML = D.APA.map(r => `<li>${r}</li>`).join('');
  }
})();