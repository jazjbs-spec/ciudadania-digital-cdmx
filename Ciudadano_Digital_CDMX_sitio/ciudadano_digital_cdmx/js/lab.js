/* Ciudadanía Digital CDMX — Laboratorio digital interactivo */
(function () {
  const { $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m])) } = window;
  const panel = $('#lab-panel'), histEl = $('#history'), tabs = $$('[data-lab-tab]');
  if (!panel) return;

  const STORE_KEY = 'cdmx_lab_history_v1';
  const ALIAS_KEY = 'cdmx_lab_alias_v1';

  const QUIZZES = {
    test: {
      title: 'Test ciudadano digital',
      items: [
        {
          q: '1. Recibes un mensaje urgente diciendo que tu cuenta bancaria será bloqueada en 2 horas si no entras a un enlace. ¿Qué haces?',
          opts: [
            'Entro directo desde el enlace del mensaje para resolverlo rápido.',
            'No abro el enlace; ingreso a la app o sitio oficial por mi cuenta y verifico.',
            'Reenvío el enlace a un amigo para ver si a él le abre.'
          ],
          ok: 1,
          fb: 'La urgencia artificial y los enlaces directos en mensajes son señales clásicas de phishing. Verifica siempre por canales oficiales.'
        },
        {
          q: '2. Vas a compartir una noticia impactante sobre transporte o seguridad en la CDMX. ¿Qué conviene revisar primero?',
          opts: [
            'La fecha, la fuente original y si medios o autoridades confiables lo confirman.',
            'Solo cuántas veces se ha compartido en grupos de chat.',
            'Que el encabezado tenga signos de exclamación o mayúsculas.'
          ],
          ok: 0,
          fb: 'Comprobar fecha, autoría y confirmación en fuentes confiables evita difundir desinformación.'
        },
        {
          q: '3. ¿Cuál es una práctica sólida para proteger tus cuentas principales?',
          opts: [
            'Usar la misma contraseña en correo, redes y banca para no olvidarla.',
            'Guardar contraseñas en un archivo abierto en el escritorio.',
            'Usar contraseñas largas y únicas, y activar la verificación en dos pasos (2FA).'
          ],
          ok: 2,
          fb: 'Una contraseña única y robusta más 2FA reduce drásticamente el riesgo incluso si una clave llega a filtrarse.'
        },
        {
          q: '4. Estás usando una red WiFi pública abierta para revisar información personal.',
          opts: [
            'Evito operaciones sensibles o pagos y priorizo conexiones seguras y cierre de sesión.',
            'Dejo activas todas las sesiones y sincronización automática sin revisar.',
            'Comparto mi ubicación exacta en tiempo real en redes públicas.'
          ],
          ok: 0,
          fb: 'En redes públicas conviene evitar movimientos sensibles, cuidar permisos y cerrar sesión al terminar.'
        },
        {
          q: '5. Usas una herramienta de inteligencia artificial para estudiar un tema de tu carrera.',
          opts: [
            'Copio la respuesta sin leerla porque la IA nunca se equivoca.',
            'La uso como apoyo para entender y contrasto los datos clave antes de concluir.',
            'Le entrego claves o datos privados sensibles de otras personas.'
          ],
          ok: 1,
          fb: 'La IA es útil para explicar y estructurar ideas, pero verificar datos y no exponer información privada es fundamental.'
        }
      ]
    },
    phish: {
      title: 'Phishing o Fake News',
      items: [
        {
          q: 'Analiza este mensaje:',
          msg: 'Soporte Técnico <soporte@seguridad-premio-cdmx-login.xyz>: "Su llave digital caducó hoy. Confirme su NIP y contraseña aquí: http://bit.ly/valida-llave-hoy"',
          opts: [
            'Phishing (intento de robo de credenciales y datos).',
            'Fake news (rumor o noticia falsa sin sustento).',
            'Aviso oficial legítimo.'
          ],
          ok: 0,
          fb: 'Es phishing: combina urgencia, dominio ajeno/sospechoso y solicitud de claves o NIP mediante un enlace acortado.'
        },
        {
          q: 'Analiza esta publicación:',
          msg: 'Cadena viral sin fecha ni fuente: "¡URGENTE! A partir de mañana cerrarán todas las estaciones del Metro por 15 días sin excepción, pásalo a todos tus contactos".',
          opts: [
            'Phishing bancario.',
            'Fake news / bulo alarmista.',
            'Comunicado oficial verificado.'
          ],
          ok: 1,
          fb: 'Es una fake news / cadena alarmista: busca generar pánico y reenvío masivo sin citar fuentes oficiales.'
        },
        {
          q: 'Analiza este mensaje:',
          msg: 'Mensaje de texto con enlace sospechoso: "Tienes un paquete retenido en aduana por falta de pago de $48.00 MXN. Paga en este enlace para liberar".',
          opts: [
            'Phishing (smishing con gancho de cobro menor y enlace).',
            'Fake news de cultura general.',
            'Actualización normal del sistema operativo.'
          ],
          ok: 0,
          fb: 'Es smishing / phishing: usa un cobro pequeño y un enlace externo para capturar datos de tarjeta o información personal.'
        },
        {
          q: 'Analiza esta publicación:',
          msg: 'Imagen editada fuera de contexto de hace varios años presentada como si hubiera ocurrido hoy en una alcaldía de la CDMX.',
          opts: [
            'Fake news (descontextualización / información engañosa).',
            'Phishing de contraseña.',
            'Política de privacidad.'
          ],
          ok: 0,
          fb: 'Sacar fotos o videos viejos de contexto para hacerlos pasar por actuales es una forma común de fake news.'
        }
      ]
    },
    huella: {
      title: 'Huella digital',
      items: [
        {
          q: '1. Publicas una foto con la fachada de tu casa, tu horario fijo y el uniforme de tu escuela o trabajo.',
          opts: [
            'Aumenta tu exposición y da pistas de rutina y ubicación a desconocidos.',
            'No deja ningún rastro porque la cuenta es pública.',
            'Es lo más recomendable para proteger la privacidad.'
          ],
          ok: 0,
          fb: 'Compartir ubicación, horarios y puntos reconocibles amplía tu huella digital y reduce tu privacidad.'
        },
        {
          q: '2. Una aplicación nueva pide acceso a micrófono, contactos y ubicación cuando solo es un juego simple.',
          opts: [
            'Reviso los permisos y concedo solo lo necesario para su función.',
            'Acepto todo sin revisar para avanzar más rápido.',
            'Le doy acceso total a todos mis archivos.'
          ],
          ok: 0,
          fb: 'Aplicar el principio de mínimo privilegio ayuda a evitar recolección innecesaria de datos personales.'
        },
        {
          q: '3. Borras un comentario o foto que subiste hace tiempo a una red social.',
          opts: [
            'Al borrarlo desaparece del perfil, pero terceros pudieron guardarlo o copiarlo antes.',
            'Se borra automáticamente de todos los dispositivos del mundo.',
            'Implica que nunca existió en internet.'
          ],
          ok: 0,
          fb: 'Aunque lo retires de tu perfil, capturas o copias previas pueden seguir circulando; por eso importa pensar antes de publicar.'
        },
        {
          q: '4. ¿Qué hábito ayuda a mantener sana tu huella y bienestar digital?',
          opts: [
            'Revisar periódicamente privacidad, sesiones activas y apps instaladas.',
            'Nunca cerrar sesión ni revisar qué aplicaciones tienen acceso.',
            'Aceptar todas las cookies y términos sin leer.'
          ],
          ok: 0,
          fb: 'Auditar permisos, sesiones y cuentas con regularidad mantiene tu huella digital bajo control.'
        }
      ]
    }
  };

  let curTab = 'test';
  let qIdx = 0;
  let score = 0;
  let answered = false;

  function loadHist() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '[]'); }
    catch { return []; }
  }
  function saveHist(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); }
    catch {}
  }
  function getAlias() {
    try { return localStorage.getItem(ALIAS_KEY) || ''; }
    catch { return ''; }
  }
  function setAlias(v) {
    try { localStorage.setItem(ALIAS_KEY, v); }
    catch {}
  }

  function recordResult(toolName, pts, total) {
    const list = loadHist();
    list.unshift({
      fecha: new Date().toLocaleString('es-MX'),
      alias: getAlias() || 'Invitado/a',
      herramienta: toolName,
      puntaje: `${pts}/${total}`,
      pct: Math.round((pts / total) * 100)
    });
    saveHist(list.slice(0, 30));
    renderHistory();
  }

  function renderHistory() {
    if (!histEl) return;
    const list = loadHist();
    if (!list.length) {
      histEl.innerHTML = '';
      return;
    }
    histEl.innerHTML = `
      <div class="card">
        <h4>
          <span>📋 Mis resultados guardados en este navegador</span>
          <span style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn sm" id="csv-btn">⬇️ Descargar mis resultados (CSV)</button>
            <button type="button" class="btn sm ghost" id="clear-hist-btn">🗑️ Limpiar historial</button>
          </span>
        </h4>
        <div class="tbl" style="margin-top:12px">
          <table>
            <thead><tr><th>Fecha</th><th>Alias</th><th>Actividad</th><th>Puntaje</th><th>Porcentaje</th></tr></thead>
            <tbody>
              ${list.map(r => `<tr><td>${esc(r.fecha)}</td><td>${esc(r.alias)}</td><td>${esc(r.herramienta)}</td><td>${esc(r.puntaje)}</td><td>${esc(r.pct)}%</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;

    $('#csv-btn', histEl)?.addEventListener('click', () => {
      const rows = [['Fecha', 'Alias', 'Actividad', 'Puntaje', 'Porcentaje'], ...list.map(r => [r.fecha, r.alias, r.herramienta, r.puntaje, `${r.pct}%`])];
      const csv = rows.map(cols => cols.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'resultados_laboratorio_ciudadania_digital_cdmx.csv';
      a.click();
      URL.revokeObjectURL(url);
    });

    $('#clear-hist-btn', histEl)?.addEventListener('click', () => {
      saveHist([]);
      renderHistory();
    });
  }

  function aliasBoxHtml() {
    return `
      <div class="alias">
        <label for="lab-alias"><b>Alias o nombre (opcional):</b></label>
        <input type="text" id="lab-alias" value="${esc(getAlias())}" placeholder="Ej. Ciudadano CDMX">
      </div>`;
  }

  function bindAliasInput() {
    const inp = $('#lab-alias', panel);
    inp?.addEventListener('input', () => setAlias(inp.value.trim()));
  }

  function renderQuiz(key) {
    const quiz = QUIZZES[key];
    if (!quiz) return;
    const total = quiz.items.length;

    if (qIdx >= total) {
      const pct = Math.round((score / total) * 100);
      const msg = pct >= 80
        ? '¡Excelente criterio digital! Tienes hábitos muy sólidos para protegerte y participar.'
        : pct >= 50
          ? '¡Buen avance! Vas por buen camino; revisa las recomendaciones para afinar detalles.'
          : 'Buen inicio: cada práctica te ayuda a detectar riesgos antes de actuar en línea.';

      panel.innerHTML = `
        <div class="result">
          <div class="score">${score}/${total}</div>
          <h3>${esc(quiz.title)} · ${pct}%</h3>
          <p>${esc(msg)}</p>
          <span class="saved">✓ Resultado guardado en este navegador</span>
          <div class="btns" style="justify-content:center;margin-top:20px">
            <button type="button" class="btn" id="retry-quiz">🔄 Intentar de nuevo</button>
          </div>
        </div>`;

      $('#retry-quiz', panel)?.addEventListener('click', () => {
        qIdx = 0;
        score = 0;
        answered = false;
        renderQuiz(key);
      });
      return;
    }

    const item = quiz.items[qIdx];
    const pctProg = Math.round((qIdx / total) * 100);
    answered = false;

    panel.innerHTML = `
      ${qIdx === 0 ? aliasBoxHtml() : ''}
      <div class="q-prog"><i style="width:${pctProg}%"></i></div>
      <div class="q-meta"><span>${esc(quiz.title)}</span><span>Pregunta ${qIdx + 1} de ${total}</span></div>
      <div class="q-text">${esc(item.q)}</div>
      ${item.msg ? `<div class="msg"><small>Mensaje / publicación a analizar:</small>${esc(item.msg)}</div>` : ''}
      <div class="opts">
        ${item.opts.map((o, idx) => `<button type="button" class="opt" data-opt="${idx}">${esc(o)}</button>`).join('')}
      </div>
      <div id="q-feedback"></div>`;

    bindAliasInput();

    $$('[data-opt]', panel).forEach(btn => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const chosen = +btn.dataset.opt;
        const isRight = chosen === item.ok;
        if (isRight) score++;

        $$('[data-opt]', panel).forEach((b, k) => {
          b.disabled = true;
          if (k === item.ok) b.classList.add('ok');
          else if (k === chosen && !isRight) b.classList.add('bad');
        });

        const isLast = qIdx + 1 === total;
        if (isLast) recordResult(quiz.title, score, total);

        $('#q-feedback', panel).innerHTML = `
          <div class="fb">
            <b>${isRight ? '✅ ¡Correcto!' : '💡 Revisa este punto:'}</b> ${esc(item.fb)}
          </div>
          <div class="btns" style="margin-top:14px">
            <button type="button" class="btn sm" id="next-q">${isLast ? 'Ver resultado final' : 'Siguiente pregunta →'}</button>
          </div>`;

        $('#next-q', panel)?.addEventListener('click', () => {
          qIdx++;
          renderQuiz(key);
        });
      });
    });
  }

  function genPassword(len, opts) {
    const upper = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    const lower = 'abcdefghijkmnopqrstuvwxyz';
    const nums = '23456789';
    const syms = '!@#$%&*+-=?';
    let pool = '';
    const required = [];

    if (opts.upper) { pool += upper; required.push(upper[Math.floor(Math.random() * upper.length)]); }
    if (opts.lower) { pool += lower; required.push(lower[Math.floor(Math.random() * lower.length)]); }
    if (opts.nums) { pool += nums; required.push(nums[Math.floor(Math.random() * nums.length)]); }
    if (opts.syms) { pool += syms; required.push(syms[Math.floor(Math.random() * syms.length)]); }
    if (!pool) { pool = lower + nums; required.push('a', '7'); }

    const arr = [...required];
    while (arr.length < len) {
      arr.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr.join('');
  }

  function renderPasswordTool() {
    panel.innerHTML = `
      <h3>🔑 Generador de contraseñas seguras</h3>
      <p>Crea claves largas y únicas para cada cuenta. Todo se genera localmente en tu navegador.</p>
      <div class="pw-opts">
        <label>Longitud: <input type="number" id="pw-len" min="8" max="40" value="16" style="min-width:85px"></label>
        <label><input type="checkbox" id="pw-up" checked> Mayúsculas</label>
        <label><input type="checkbox" id="pw-lo" checked> Minúsculas</label>
        <label><input type="checkbox" id="pw-nu" checked> Números</label>
        <label><input type="checkbox" id="pw-sy" checked> Símbolos</label>
      </div>
      <div class="pw-out">
        <input type="text" id="pw-field" readonly aria-label="Contraseña generada">
        <button type="button" class="btn sm" id="pw-gen">🔄 Nueva</button>
        <button type="button" class="btn sm ghost" id="pw-copy">📋 Copiar</button>
      </div>
      <div class="meter" aria-hidden="true"><i id="pw-bar"></i></div>
      <p class="source" id="pw-strength"></p>`;

    const field = $('#pw-field', panel);
    const bar = $('#pw-bar', panel);
    const strength = $('#pw-strength', panel);

    const update = () => {
      const len = Math.max(8, Math.min(40, parseInt($('#pw-len', panel).value, 10) || 16));
      $('#pw-len', panel).value = len;
      const opts = {
        upper: $('#pw-up', panel).checked,
        lower: $('#pw-lo', panel).checked,
        nums: $('#pw-nu', panel).checked,
        syms: $('#pw-sy', panel).checked
      };
      const pw = genPassword(len, opts);
      field.value = pw;

      const varieties = Object.values(opts).filter(Boolean).length;
      const scorePw = Math.min(100, len * 4 + varieties * 10);
      bar.style.width = `${scorePw}%`;
      bar.style.background = scorePw >= 80 ? 'var(--ok)' : scorePw >= 55 ? 'var(--amber)' : 'var(--bad)';
      strength.textContent = scorePw >= 80
        ? 'Fortaleza: Alta — ideal para cuentas importantes junto con verificación en 2 pasos.'
        : scorePw >= 55
          ? 'Fortaleza: Media — aumenta la longitud o combina más tipos de caracteres.'
          : 'Fortaleza: Baja — usa al menos 12–16 caracteres variados.';
    };

    $('#pw-gen', panel)?.addEventListener('click', update);
    $('#pw-copy', panel)?.addEventListener('click', () => {
      if (!field.value) return;
      navigator.clipboard?.writeText(field.value).catch(() => {});
      const btn = $('#pw-copy', panel);
      const prev = btn.textContent;
      btn.textContent = '✓ Copiada';
      setTimeout(() => { btn.textContent = prev; }, 1400);
    });
    ['#pw-len', '#pw-up', '#pw-lo', '#pw-nu', '#pw-sy'].forEach(sel => {
      $(sel, panel)?.addEventListener('change', update);
    });

    update();
  }

  function selectLab(tabName) {
    curTab = tabName;
    tabs.forEach(t => t.setAttribute('aria-selected', String(t.dataset.labTab === tabName)));
    if (tabName === 'pass') {
      renderPasswordTool();
    } else {
      qIdx = 0;
      score = 0;
      answered = false;
      renderQuiz(tabName);
    }
  }

  tabs.forEach(t => {
    t.addEventListener('click', () => selectLab(t.dataset.labTab));
  });

  document.addEventListener('click', e => {
    const link = e.target.closest('[data-lab]');
    if (link) {
      selectLab(link.dataset.lab);
    }
  });

  selectLab('test');
  renderHistory();
})();