// ===================== 7. HISTORIAS PARA NIÑOS =====================
// Los cuentos están en contenido/ninos.js y los dibujos en contenido/ninos-dibujos.js
{
  // ---- Estrellas: se guardan en el celular. S.nin[id] = [leyó, pregunta 1, pregunta 2, pregunta 3]
  S.nin = S.nin && typeof S.nin === 'object' ? S.nin : {};
  const deH = id => S.nin[id] || [0, 0, 0, 0], cuenta = id => deH(id).reduce((a, b) => a + b, 0), total = () => NINOS.reduce((a, h) => a + cuenta(h.id), 0), MAX = NINOS.length * 4;
  const gana = (id, n) => { if (deH(id)[n]) return false; const v = [...deH(id)]; v[n] = 1; S.nin[id] = v; save(); return true; };
  const NIV = [[0, 'Semillita'], [1, 'Brotecito'], [12, 'Plantita'], [25, 'Arbolito'], [40, 'Árbol con fruto']];
  const nivel = n => NIV.findLast(x => n >= x[0])[1], sigue = n => NIV.find(x => x[0] > n);
  const filas = (id, k = '') => `<div class="nes ${k}" role="img" aria-label="${cuenta(id)} de 4 estrellas">${[0, 1, 2, 3].map(i => DIB.estrella(i < cuenta(id))).join('')}</div>`;
  S.npi = S.npi && typeof S.npi === 'object' ? S.npi : {};   // colores que puso el niño: S.npi[id][número de pieza] = color
  const PZ = 'path,circle,ellipse,rect';
  const pintado = h => { const t = document.createElement('div'); t.innerHTML = DIB.svg(h.id, h.k, 'col', 'Dibujo para colorear: ' + esc(h.t)); const z = t.querySelectorAll(PZ); for (const [n, k] of Object.entries(S.npi[h.id] || {})) if (z[n]) z[n].style.fill = k; return t.innerHTML; };
  let leyendo = '', preg = null, pinc = '#e2574c';
  const COL = [['#e2574c', 'rojo'], ['#f2994a', 'naranja'], ['#f7d154', 'amarillo'], ['#5fb560', 'verde'], ['#2f6b2a', 'verde oscuro'], ['#8fd0f0', 'celeste'], ['#4a7fd0', 'azul'], ['#8a63b8', 'morado'], ['#f28fb1', 'rosa'], ['#d99b6c', 'piel'], ['#8a5a34', 'café'], ['#4a2c1d', 'café oscuro'], ['#9aa7b5', 'gris'], ['#f3e2bd', 'crema'], ['#333333', 'negro'], ['#ffffff', 'blanco, para borrar']];

  // ---- Pantallas
  const vNinos = () => { const n = total(), s = sigue(n); return `<h2>Historias para niños</h2><p style="margin-top:6px">Cuentos de la Biblia para leer juntos o antes de dormir.</p>
    <div class="ntot">${DIB.planta(n)}<div><b>${n}</b> de ${MAX} estrellas<p style="font-weight:700;margin-top:4px">${nivel(n)}</p><div class="ba"><i style="width:${n / MAX * 100}%"></i></div><p style="font-size:15px;margin-top:8px">${s ? `Te ${s[0] - n === 1 ? 'falta 1 estrella' : `faltan ${s[0] - n} estrellas`} para ser ${s[1].toLowerCase()}.` : '¡Juntaste todas las estrellas!'}</p></div></div>
    <div class="ngr">${NINOS.map((h, i) => `<button data-a="ninoAbre" data-i="${i}"><div class="nlam" style="border-radius:0">${DIB.svg(h.id, h.k, 'q')}</div><span>${esc(h.t)}</span><span class="nes" style="padding:0 10px">${filas(h.id)}</span></button>`).join('')}</div>`; };
  const vNino = x => { if (leyendo && leyendo !== x) { leyendo = ''; lee(''); } const [i, n] = x.split(':').map(Number), h = NINOS[i], u = h.x.length - 1; return `<div class="nlam">${DIB.svg(h.id, n, '', esc(h.t))}</div><div class="npun" role="img" aria-label="Página ${n + 1} de ${u + 1}">${h.x.map((_, j) => `<i class="${j === n ? 'a' : ''}"></i>`).join('')}</div>${n ? '' : `<h2 style="margin-top:14px">${esc(h.t)}</h2>`}<p class="ntx">${esc(h.x[n])}</p>
    <div class="fi">${n ? `<button class="b w" data-a="cambia" data-i="nino/${i}:${n - 1}">Atrás</button>` : ''}${n < u ? `<button class="b" data-a="cambia" data-i="nino/${i}:${n + 1}">Seguir</button>` : `<button class="b oro" data-a="ninoFin" data-i="${i}">Terminar el cuento</button>`}</div><div class="fi"><button class="b w pq" data-a="ninoOir" data-i="${x}">Léemelo</button></div>`; };
  const vNinoFin = i => { if (leyendo) { leyendo = ''; lee(''); } const h = NINOS[i], c = cuenta(h.id), s = NINOS[+i + 1]; return `<h2 style="text-align:center">${c === 4 ? '¡Las cuatro estrellas!' : '¡Muy bien!'}</h2>${filas(h.id, 'g nsale')}${c < 4 ? `<p style="text-align:center">Contesta las preguntas y gana ${4 - c === 1 ? 'la estrella que falta' : `las ${4 - c} que faltan`}.</p>` : ''}<div class="fi"><button class="b" data-a="ninoPreg" data-i="${i}">${c < 4 ? 'Contestar preguntas' : 'Contestar otra vez'}</button><button class="b oro" data-a="ir" data-i="colorea/${i}">Colorear el dibujo</button></div>
    <div class="ca"><h3>¿Qué aprendimos?</h3><p style="font-size:19px">${esc(h.e)}</p></div><div class="ca"><h3>Para platicar</h3><p>${esc(h.h)}</p></div><div class="ca"><h3>Oración para hoy</h3><p>${esc(h.o)}</p></div>
    <div class="fi"><button class="b w" data-a="leePasaje" data-i="${esc(h.c)}">Leer ${esc(h.c)} en la Biblia</button></div><div class="fi"><button class="b w" data-a="cambia" data-i="nino/${i}:0">Otra vez</button>${s ? `<button class="b w" data-a="cambia" data-i="nino/${+i + 1}:0">Siguiente: ${esc(s.t)}</button>` : ''}</div>`; };
  const vNinoPreg = i => { if (!preg || preg.i !== +i) return vNinoFin(i); const h = NINOS[i], [q, o] = h.p[preg.n], ok = preg.ok; return `<p class="s">Pregunta ${preg.n + 1} de ${h.p.length}</p>${filas(h.id)}<h2 style="margin-top:16px">${esc(q)}</h2><div class="op" style="font-size:20px">${preg.o.map(x => `<button data-a="ninoResp" data-i="${esc(x)}"${ok || preg.mal.includes(x) ? ' disabled' : ''} class="${ok && x === o[0] ? 'si' : preg.mal.includes(x) ? 'no' : ''}">${esc(x)}</button>`).join('')}</div><p role="status" style="margin-top:14px;font-weight:700;font-size:19px">${ok ? (preg.nueva ? '¡Muy bien! Ganaste una estrella.' : '¡Muy bien!') : preg.mal.length ? 'Casi. Piénsalo otra vez.' : ''}</p>${ok ? `<div class="fi"><button class="b" data-a="ninoSig">${preg.n + 1 < h.p.length ? 'Siguiente pregunta' : 'Ver mis estrellas'}</button></div>` : ''}`; };
  const vColorea = i => { const h = NINOS[i]; return `<h2>${esc(h.t)}</h2><p style="margin:4px 0 12px">Escoge un color y toca el dibujo.</p><div class="nlam" id="ncol" style="border:2px solid var(--line)">${pintado(h)}</div><div class="npal">${COL.map(([k, t]) => `<button data-a="ninoCol" data-i="${k}" style="background:${k}" aria-label="${t}" aria-pressed="${k === pinc}"></button>`).join('')}</div>${T || !window.claude ? `<div class="fi"><button class="b oro" data-a="ninoImprime" data-i="${i}">Imprimir para colorear</button></div>` : ''}<div class="fi"><button class="b" data-a="ninoGuarda" data-i="${i}">Guardar mi dibujo</button><button class="b w" data-a="ninoGuarda" data-i="${i}:b">Guardarlo en blanco</button></div><div class="fi"><button class="b w" data-a="ninoLimpia" data-i="${h.id}">Empezar de nuevo</button></div>`; };
  Object.assign(VISTAS, { ninos: vNinos, nino: vNino, ninofin: vNinoFin, ninopreg: vNinoPreg, colorea: vColorea,
    historias: () => `<button class="nban" data-a="ir" data-i="ninos"><div class="nlam">${DIB.svg('jonas', 3, 'q')}</div><span><b>Historias para niños</b><span>${NINOS.length} cuentos con dibujos, preguntas y estrellas</span></span></button><div style="height:18px"></div>` + vHistorias() });

  // ---- Pasa el dibujo a imagen PNG. Limpio: sin los colores que puso el niño
  const aPNG = (i, limpio) => new Promise((ok, mal) => {
    const h = NINOS[i], caja = document.createElement('div'); caja.innerHTML = limpio ? DIB.svg(h.id, h.k, 'col') : document.querySelector('#ncol svg').outerHTML;
    const s = caja.firstChild; s.setAttribute('width', 1600); s.setAttribute('height', 1200); s.removeAttribute('class');
    s.insertAdjacentHTML('afterbegin', '<style>*{stroke-linejoin:round;stroke-linecap:round}path,circle,ellipse,rect{fill:#fff;stroke:#1c1c1c;stroke-width:2.2}.f{stroke:none}.n{fill:#1c1c1c}.l{fill:none}.x{display:none}.gr{stroke-width:3}</style>');
    const im = new Image(); im.onerror = () => mal(new Error('No se pudo preparar el dibujo.'));
    im.onload = () => { const c = document.createElement('canvas'); c.width = 1700; c.height = 1420; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 1700, 1420); x.fillStyle = '#1c1c1c'; x.textAlign = 'center'; x.font = '700 64px Poppins, sans-serif'; x.fillText(h.t, 850, 100); x.drawImage(im, 50, 150, 1600, 1200); x.lineWidth = 5; x.strokeRect(50, 150, 1600, 1200); x.font = '34px sans-serif'; x.fillText(h.c, 850, 1402); ok(c); };
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(s));
  });
  const baja = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null);

  // En iPhone se abre el menú de compartir, que trae Imprimir y Guardar imagen; en una computadora se descarga
  const enWeb = async (c, nombre) => {
    const b = await (await fetch(c.toDataURL('image/png'))).blob(), f = new File([b], nombre, { type: 'image/png' });
    if (navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(e => { if (e.name !== 'AbortError') toast('No se pudo abrir el menú. Tócalo otra vez.'); });
    const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nombre; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); toast('Listo. Busca el dibujo en tus descargas.');
  };
  // Las apps instaladas antes reciben las pantallas nuevas solas, pero imprimir y guardar necesitan el APK nuevo
  const falta = () => pide('Falta actualizar la app', [['z', 'Para imprimir y guardar dibujos, descarga la app otra vez e instálala encima. No borres la que tienes, para que se queden tus estrellas y todo lo demás.', 'txt']], () => { abreFuera(LINK); }, 'Descargar');
  Object.assign(A, {
    ninoAbre(i) { ir('nino', i + ':0'); },
    ninoOir(x) { leyendo = x; const [i, n] = x.split(':'); lee(NINOS[i].x[n].replace(/[«»]/g, '')); },
    ninoFin(i) { gana(NINOS[i].id, 0); A.cambia('ninofin/' + i); },
    ninoPreg(i) { preg = { i: +i, n: 0, mal: [], ok: 0, o: revuelve(NINOS[i].p[0][1]) }; A.cambia('ninopreg/' + i); },
    ninoResp(x) { const h = NINOS[preg.i]; if (x === h.p[preg.n][1][0]) { preg.ok = 1; preg.nueva = gana(h.id, preg.n + 1); } else preg.mal.push(x); pinta(true); },
    ninoSig() { const h = NINOS[preg.i], n = preg.n + 1; if (n >= h.p.length) return A.cambia('ninofin/' + preg.i); preg = { i: preg.i, n, mal: [], ok: 0, o: revuelve(h.p[n][1]) }; pinta(); },
    ninoCol(k) { pinc = k; document.querySelectorAll('.npal button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i === k)); },
    ninoLimpia(id) { delete S.npi[id]; save(); pinta(true); },
    async ninoGuarda(x) {
      const [i, b] = x.split(':'), nombre = NINOS[i].id + (b ? '-para-colorear' : '-coloreado') + '.png'; if (T && !T.imagen) return falta();
      try {
        const c = await aPNG(i, !!b); if (T) return T.imagen(nombre, c.toDataURL('image/png').split(',')[1]);
        if (!window.claude) return await enWeb(c, nombre);
        const s = await Promise.race([baja, new Promise(r => setTimeout(r, 4000, null))]); if (!s) return toast('Aquí no se puede guardar el dibujo.');
        await s.save({ filename: nombre, data: await new Promise(r => c.toBlob(r, 'image/png')) }); toast('Listo. Busca el dibujo en tus descargas.');
      } catch (e) { toast('No se guardó el dibujo. Inténtalo otra vez.'); }
    },
    async ninoImprime(i) { if (!T) return A.ninoGuarda(i + ':b'); if (!T.imprimir) return falta(); try { T.imprimir(NINOS[i].t, (await aPNG(i, true)).toDataURL('image/png').split(',')[1]); } catch (e) { toast('No se pudo preparar el dibujo. Inténtalo otra vez.'); } }
  });
  document.addEventListener('click', e => { const z = e.target.closest('#ncol :is(path,circle,ellipse,rect)'); if (!z) return; const id = NINOS[vista.i].id; z.style.fill = pinc; (S.npi[id] ||= {})[[...document.querySelectorAll('#ncol :is(' + PZ + ')')].indexOf(z)] = pinc; save(); });
}
