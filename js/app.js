/* ============================================================
   Práctica — Innovación, Cambio y Desarrollo
   Lógica de la aplicación
   ============================================================ */

const app = document.getElementById('app');
const btnHome = document.getElementById('btn-home');
const STORE_KEY = 'practica_innovacion_v1';

/* ---------- Estado ---------- */
let S = {
  vista: 'home',
  temas: Object.keys(TEMAS),   // temas seleccionados
  cola: [],                    // preguntas de la sesión
  i: 0,                        // índice actual
  respondida: false,
  aciertos: 0,
  racha: 0,
  mejorRacha: 0,
  registro: [],                // {pregunta, tuya, ok}
  modo: null,                  // 'practicar' | 'examen'
  conceptoIdx: 0,
  conceptoLista: []
};

/* ---------- Persistencia ---------- */
function cargarStats(){
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }
  catch(e){ return {}; }
}
function guardarStats(st){
  try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch(e){}
}
function registrarRespuesta(tema, ok){
  const st = cargarStats();
  if(!st[tema]) st[tema] = {vistas:0, aciertos:0};
  st[tema].vistas++;
  if(ok) st[tema].aciertos++;
  guardarStats(st);
}
function cargarRacha(){
  const n = parseInt(localStorage.getItem(STORE_KEY+'_racha'), 10);
  return isNaN(n) ? 0 : n;
}
function guardarRacha(n){
  try { localStorage.setItem(STORE_KEY+'_racha', String(n)); } catch(e){}
}
function borrarStats(){
  if(confirm('¿Borrar todo tu progreso guardado? Esto no se puede deshacer.')){
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem(STORE_KEY+'_racha');
    S.mejorRacha = 0;
    render();
  }
}

/* ---------- Utilidades ---------- */
const barajar = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]);
const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

function preguntasDe(temas){
  return PREGUNTAS.filter(q => temas.includes(q.tema));
}

btnHome.addEventListener('click', () => { S.vista='home'; render(); });

/* ============================================================
   RENDER PRINCIPAL
   ============================================================ */
function render(){
  btnHome.classList.toggle('hidden', S.vista === 'home');
  window.scrollTo({top:0, behavior:'instant'});
  if(S.vista === 'home')      app.innerHTML = vistaHome();
  else if(S.vista === 'aprender') app.innerHTML = vistaAprender();
  else if(S.vista === 'quiz')     app.innerHTML = vistaQuiz();
  else if(S.vista === 'resultados') app.innerHTML = vistaResultados();
  conectar();
}

/* ============================================================
   VISTA: INICIO
   ============================================================ */
function vistaHome(){
  const st = cargarStats();
  let totVistas = 0, totAciertos = 0;
  Object.values(st).forEach(v => { totVistas += v.vistas; totAciertos += v.aciertos; });
  const pct = totVistas ? Math.round(totAciertos/totVistas*100) : 0;

  const barras = Object.keys(TEMAS).map(k => {
    const t = TEMAS[k];
    const d = st[k] || {vistas:0, aciertos:0};
    const p = d.vistas ? Math.round(d.aciertos/d.vistas*100) : 0;
    return `
      <div class="tbar">
        <div class="tbar-name"><span>${t.icono}</span> ${t.nombre}</div>
        <div class="tbar-val">${d.vistas ? p+'% · '+d.aciertos+'/'+d.vistas : 'sin practicar'}</div>
        <div class="tbar-track">
          <div class="tbar-fill" style="width:${d.vistas?p:0}%;background:${t.color}"></div>
        </div>
      </div>`;
  }).join('');

  const chips = Object.keys(TEMAS).map(k =>
    `<button class="chip ${S.temas.includes(k)?'on':''}" data-chip="${k}">
       ${TEMAS[k].icono} ${TEMAS[k].nombre}
     </button>`).join('');

  const nPreg = preguntasDe(S.temas).length;

  return `
  <section class="hero">
    <h2>Practica hasta que los conceptos se te queden</h2>
    <p>Tres modos: primero <b>entiende</b> las definiciones en lenguaje simple, luego <b>practica</b> con corrección inmediata, y al final ponte a prueba con un <b>examen</b> puntuado.</p>
  </section>

  <div class="mode-grid">
    <button class="mode-card" data-modo="aprender">
      <span class="mc-icon">📖</span>
      <h3>Aprender</h3>
      <p>${CONCEPTOS.length} tarjetas de concepto. Cada una traducida a lenguaje simple, con ejemplo y con el error que hay que evitar.</p>
      <span class="mc-tag">Empieza aquí si no entiendes nada</span>
    </button>
    <button class="mode-card" data-modo="practicar">
      <span class="mc-icon">🎯</span>
      <h3>Practicar</h3>
      <p>Preguntas con explicación inmediata después de cada respuesta. Sin límite: puedes pedir pista y equivocarte sin costo.</p>
      <span class="mc-tag">${nPreg} preguntas disponibles</span>
    </button>
    <button class="mode-card" data-modo="examen">
      <span class="mc-icon">📝</span>
      <h3>Examen</h3>
      <p>20 preguntas al azar, sin ayuda y sin corrección hasta el final. Puntaje, nota por tema y repaso de tus errores.</p>
      <span class="mc-tag">Modo evaluado</span>
    </button>
  </div>

  <div class="panel">
    <h3>Elige los temas</h3>
    <p class="sub">Se aplican a los tres modos. Toca para activar o desactivar.</p>
    <div class="chips">${chips}</div>
    <div class="btn-row" style="margin-top:12px">
      <button class="btn-ghost" data-sel="all">Seleccionar todos</button>
      <button class="btn-ghost" data-sel="none">Ninguno</button>
    </div>
  </div>

  <div class="panel">
    <h3>Tu progreso</h3>
    <p class="sub">Se guarda automáticamente en este navegador.</p>
    <div class="stats-row">
      <div class="stat"><div class="s-val">${totVistas}</div><div class="s-lab">respondidas</div></div>
      <div class="stat"><div class="s-val">${pct}%</div><div class="s-lab">aciertos</div></div>
      <div class="stat"><div class="s-val">${S.mejorRacha}</div><div class="s-lab">mejor racha</div></div>
    </div>
    <div class="topic-bars">${barras}</div>
    <div class="btn-row">
      <button class="btn-ghost" data-act="reset">Borrar progreso</button>
    </div>
  </div>`;
}

/* ============================================================
   VISTA: APRENDER (tarjetas de concepto)
   ============================================================ */
function vistaAprender(){
  const lista = S.conceptoLista;
  if(!lista.length){
    return `<div class="panel"><div class="empty">No hay tarjetas para los temas elegidos.<br>Vuelve al inicio y activa al menos un tema.</div></div>`;
  }
  const c = lista[S.conceptoIdx];
  const t = TEMAS[c.tema];

  return `
  <div class="card-nav">
    <button class="btn-ghost" data-nav="prev" ${S.conceptoIdx===0?'disabled':''}>← Anterior</button>
    <span class="card-count">${S.conceptoIdx+1} de ${lista.length}</span>
    <button class="btn-ghost" data-nav="next" ${S.conceptoIdx===lista.length-1?'disabled':''}>Siguiente →</button>
  </div>

  <div class="panel concept">
    <div class="q-topic"><span>${t.icono}</span> ${t.nombre}</div>
    <h3>${c.titulo}</h3>

    <div class="cblock simple">
      <div class="cblock-lab">En simple</div>
      <div class="cblock-body">${c.simple}</div>
    </div>

    <div class="cblock ej">
      <div class="cblock-lab">Ejemplo</div>
      <div class="cblock-body">${c.ejemplo}</div>
    </div>

    <div class="cblock ojo">
      <div class="cblock-lab">Ojo con esto</div>
      <div class="cblock-body">${c.ojo}</div>
    </div>

    <div class="cblock curso">
      <div class="cblock-lab">Como lo dice el curso</div>
      <div class="cblock-body">${c.curso}</div>
    </div>
  </div>

  <div class="btn-row">
    <button class="btn" data-nav="next" ${S.conceptoIdx===lista.length-1?'disabled':''}>Siguiente tarjeta</button>
    <button class="btn-alt" data-modo="practicar">Ya entendí, quiero practicar</button>
  </div>`;
}

/* ============================================================
   VISTA: QUIZ (practicar / examen)
   ============================================================ */
function vistaQuiz(){
  if(!S.cola.length){
    return `<div class="panel"><div class="empty">No hay preguntas para los temas elegidos.<br>Vuelve al inicio y activa al menos un tema.</div></div>`;
  }
  const q = S.cola[S.i];
  const t = TEMAS[q.tema];
  const esExamen = S.modo === 'examen';
  const total = S.cola.length;
  const pct = Math.round((S.i / total) * 100);

  // Opciones
  let opciones = '';
  if(q.tipo === 'vf'){
    opciones = `
      <div class="vf-row">
        <button class="vf-btn" data-resp="true" ${S.respondida?'disabled':''}>
          De acuerdo <small>la afirmación es correcta</small>
        </button>
        <button class="vf-btn" data-resp="false" ${S.respondida?'disabled':''}>
          En desacuerdo <small>la afirmación es incorrecta</small>
        </button>
      </div>`;
  } else {
    const letras = ['A','B','C','D','E'];
    opciones = `<div class="opts">` + q.opciones.map((o,idx)=>`
      <button class="opt" data-resp="${idx}" ${S.respondida?'disabled':''}>
        <span class="opt-key">${letras[idx]}</span><span>${o}</span>
      </button>`).join('') + `</div>`;
  }

  const rachaPill = S.racha >= 3
    ? `<span class="pill fire">🔥 racha ${S.racha}</span>` : '';

  return `
  <div class="runbar">
    <div class="runbar-meta">
      ${esExamen ? 'Examen' : 'Práctica'} · pregunta ${S.i+1} de ${total}
    </div>
    <div class="runbar-score">
      ${rachaPill}
      <span class="pill ${S.aciertos && !esExamen ? 'good':''}">
        ${esExamen ? 'sin corrección hasta el final' : S.aciertos+' / '+(S.i + (S.respondida?1:0))}
      </span>
    </div>
  </div>
  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>

  <div class="panel">
    <div class="q-topic"><span>${t.icono}</span> ${t.nombre}</div>
    <p class="q-text">${q.texto}</p>
    ${opciones}
    <div id="zona-feedback"></div>
  </div>

  ${!esExamen && !S.respondida ? `
    <div class="btn-row">
      <button class="btn-ghost" data-act="pista">💡 Dame una pista</button>
      <button class="btn-ghost" data-act="salir">Terminar sesión</button>
    </div>` : ''}

  ${esExamen && !S.respondida ? `
    <div class="btn-row"><button class="btn-ghost" data-act="salir">Abandonar examen</button></div>` : ''}
  `;
}

function pintarFeedback(ok, q){
  const zona = document.getElementById('zona-feedback');
  if(!zona) return;
  const ultima = S.i === S.cola.length - 1;
  zona.innerHTML = `
    <div class="feedback ${ok?'ok':'bad'}">
      <div class="fb-head">${ok ? '✓ Correcto' : '✗ Incorrecto'}</div>
      <div class="fb-body">${q.explica}</div>
    </div>
    <div class="btn-row">
      <button class="btn" data-act="siguiente">${ultima ? 'Ver resultados' : 'Siguiente pregunta'}</button>
      <button class="btn-alt" data-act="salir">Terminar ahora</button>
    </div>`;
}

/* ============================================================
   VISTA: RESULTADOS
   ============================================================ */
function vistaResultados(){
  const total = S.registro.length;
  const ok = S.registro.filter(r=>r.ok).length;
  const pct = total ? Math.round(ok/total*100) : 0;

  let msg, sub, color;
  if(pct >= 85){ msg='Excelente — estás listo'; sub='Dominas los conceptos. Repasa solo los temas en rojo y entra tranquilo al examen.'; color='var(--ok)'; }
  else if(pct >= 70){ msg='Bien, pero falta afinar'; sub='Vas por buen camino. Revisa las tarjetas de los temas donde fallaste y vuelve a intentarlo.'; color='var(--accent)'; }
  else if(pct >= 50){ msg='Vas a medias'; sub='Los conceptos base están, pero se te mezclan. Pasa por el modo Aprender antes de volver a practicar.'; color='var(--warn)'; }
  else { msg='Toca volver a la base'; sub='No te preocupes: ve al modo Aprender, lee las tarjetas de los temas fallados y recién después practica.'; color='var(--bad)'; }

  // Desglose por tema de esta sesión
  const porTema = {};
  S.registro.forEach(r => {
    const k = r.pregunta.tema;
    if(!porTema[k]) porTema[k] = {n:0, ok:0};
    porTema[k].n++;
    if(r.ok) porTema[k].ok++;
  });
  const barras = Object.keys(porTema).map(k=>{
    const t = TEMAS[k], d = porTema[k];
    const p = Math.round(d.ok/d.n*100);
    return `
      <div class="tbar">
        <div class="tbar-name"><span>${t.icono}</span> ${t.nombre}</div>
        <div class="tbar-val">${d.ok}/${d.n}</div>
        <div class="tbar-track"><div class="tbar-fill" style="width:${p}%;background:${p>=70?t.color:'var(--bad)'}"></div></div>
      </div>`;
  }).join('');

  // Repaso de errores
  const fallos = S.registro.filter(r=>!r.ok);
  const repaso = fallos.length ? fallos.map(r=>{
    const q = r.pregunta;
    const t = TEMAS[q.tema];
    let tuya, correcta;
    if(q.tipo === 'vf'){
      tuya = r.tuya ? 'De acuerdo' : 'En desacuerdo';
      correcta = q.correcta ? 'De acuerdo' : 'En desacuerdo';
    } else {
      tuya = q.opciones[r.tuya];
      correcta = q.opciones[q.correcta];
    }
    return `
      <div class="review-item">
        <div class="ri-topic">${t.icono} ${t.nombre}</div>
        <div class="ri-q">${q.texto}</div>
        <div class="ri-ans">
          Tu respuesta: <span class="yours">${tuya}</span> · Correcta: <span class="right">${correcta}</span>
        </div>
        <div class="ri-exp">${q.explica}</div>
      </div>`;
  }).join('') : `<div class="empty">🎉 No fallaste ninguna. Nada que repasar.</div>`;

  return `
  <div class="panel">
    <div class="score-hero">
      <div class="score-ring" style="background:conic-gradient(${color} ${pct*3.6}deg, var(--border) 0deg)">
        <div class="sr-inner">
          <div>
            <div class="sr-num">${pct}%</div>
            <div class="sr-lab">${ok} de ${total}</div>
          </div>
        </div>
      </div>
      <p class="score-msg">${msg}</p>
      <p class="score-sub">${sub}</p>
    </div>
    <hr class="divider">
    <h3>Cómo te fue por tema</h3>
    <p class="sub">Los temas en rojo están por debajo del 70%.</p>
    <div class="topic-bars">${barras}</div>
  </div>

  <div class="panel">
    <h3>Repaso de tus errores${fallos.length?' ('+fallos.length+')':''}</h3>
    <p class="sub">Lee estas explicaciones: son justo lo que se te está mezclando.</p>
    ${repaso}
  </div>

  <div class="btn-row">
    <button class="btn" data-modo="${S.modo}">Repetir ${S.modo === 'examen' ? 'examen' : 'práctica'}</button>
    <button class="btn-alt" data-modo="aprender">Repasar conceptos</button>
    <button class="btn-alt" data-act="inicio">Volver al inicio</button>
  </div>`;
}

/* ============================================================
   ARRANQUE DE MODOS
   ============================================================ */
function iniciarModo(modo){
  if(S.temas.length === 0){
    alert('Primero activa al menos un tema en la sección "Elige los temas".');
    return;
  }
  if(modo === 'aprender'){
    S.conceptoLista = CONCEPTOS.filter(c => S.temas.includes(c.tema));
    S.conceptoIdx = 0;
    S.vista = 'aprender';
    render();
    return;
  }

  const pool = preguntasDe(S.temas);
  if(!pool.length){ alert('No hay preguntas para esos temas.'); return; }

  S.modo = modo;
  S.cola = modo === 'examen'
    ? barajar(pool).slice(0, Math.min(20, pool.length))
    : barajar(pool);
  S.i = 0; S.aciertos = 0; S.racha = 0; S.registro = []; S.respondida = false;
  S.vista = 'quiz';
  render();
}

function responder(valor){
  if(S.respondida) return;
  const q = S.cola[S.i];
  const ok = (q.tipo === 'vf')
    ? (valor === String(q.correcta))
    : (Number(valor) === q.correcta);

  S.respondida = true;
  if(ok){
    S.aciertos++;
    S.racha++;
    if(S.racha > S.mejorRacha){ S.mejorRacha = S.racha; guardarRacha(S.mejorRacha); }
  } else {
    S.racha = 0;
  }
  S.registro.push({
    pregunta: q,
    tuya: q.tipo === 'vf' ? (valor === 'true') : Number(valor),
    ok
  });
  registrarRespuesta(q.tema, ok);

  // Marcar visualmente
  if(q.tipo === 'vf'){
    document.querySelectorAll('.vf-btn').forEach(b=>{
      const v = b.dataset.resp === 'true';
      b.disabled = true;
      if(v === q.correcta) b.classList.add('correct');
      else if(b.dataset.resp === valor) b.classList.add('wrong');
      else b.classList.add('dim');
    });
  } else {
    document.querySelectorAll('.opt').forEach(b=>{
      const idx = Number(b.dataset.resp);
      b.disabled = true;
      if(idx === q.correcta) b.classList.add('correct');
      else if(idx === Number(valor)) b.classList.add('wrong');
      else b.classList.add('dim');
    });
  }

  if(S.modo === 'examen'){
    // Sin corrección: avanzar directo
    setTimeout(()=>{ avanzar(); }, 260);
  } else {
    pintarFeedback(ok, q);
    document.querySelectorAll('.btn-row').forEach(r=>{
      if(r.querySelector('[data-act="pista"]')) r.remove();
    });
    conectar();
  }
}

function avanzar(){
  if(S.i >= S.cola.length - 1){
    S.vista = 'resultados';
    render();
    return;
  }
  S.i++;
  S.respondida = false;
  render();
}

function mostrarPista(){
  const q = S.cola[S.i];
  const zona = document.getElementById('zona-feedback');
  if(!zona || zona.querySelector('.hint-box')) return;
  const d = document.createElement('div');
  d.className = 'hint-box';
  d.innerHTML = `<b>Pista:</b> ${q.pista || 'Vuelve a leer la afirmación con calma: fíjate en la palabra clave.'}`;
  zona.appendChild(d);
}

/* ============================================================
   EVENTOS
   ============================================================ */
function conectar(){
  // Modos
  app.querySelectorAll('[data-modo]').forEach(b=>{
    b.onclick = () => iniciarModo(b.dataset.modo);
  });

  // Chips de tema
  app.querySelectorAll('[data-chip]').forEach(b=>{
    b.onclick = () => {
      const k = b.dataset.chip;
      S.temas = S.temas.includes(k) ? S.temas.filter(x=>x!==k) : [...S.temas, k];
      render();
    };
  });

  // Seleccionar todos / ninguno
  app.querySelectorAll('[data-sel]').forEach(b=>{
    b.onclick = () => {
      S.temas = b.dataset.sel === 'all' ? Object.keys(TEMAS) : [];
      render();
    };
  });

  // Navegación de tarjetas
  app.querySelectorAll('[data-nav]').forEach(b=>{
    b.onclick = () => {
      if(b.disabled) return;
      S.conceptoIdx += (b.dataset.nav === 'next' ? 1 : -1);
      S.conceptoIdx = Math.max(0, Math.min(S.conceptoLista.length-1, S.conceptoIdx));
      render();
    };
  });

  // Respuestas
  app.querySelectorAll('[data-resp]').forEach(b=>{
    b.onclick = () => responder(b.dataset.resp);
  });

  // Acciones varias
  app.querySelectorAll('[data-act]').forEach(b=>{
    b.onclick = () => {
      const a = b.dataset.act;
      if(a === 'siguiente') avanzar();
      else if(a === 'pista') mostrarPista();
      else if(a === 'salir'){
        if(S.registro.length === 0){ S.vista='home'; render(); }
        else { S.vista='resultados'; render(); }
      }
      else if(a === 'inicio'){ S.vista='home'; render(); }
      else if(a === 'reset') borrarStats();
    };
  });
}

/* Atajos de teclado */
document.addEventListener('keydown', e=>{
  if(S.vista === 'quiz'){
    if(S.respondida && (e.key === 'Enter' || e.key === ' ')){
      e.preventDefault();
      const b = app.querySelector('[data-act="siguiente"]');
      if(b) b.click();
      return;
    }
    if(!S.respondida){
      const q = S.cola[S.i];
      if(q.tipo === 'vf'){
        if(e.key === '1' || e.key.toLowerCase() === 'v') responder('true');
        if(e.key === '2' || e.key.toLowerCase() === 'f') responder('false');
      } else {
        const map = {'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3};
        const k = map[e.key.toLowerCase()];
        if(k !== undefined && k < q.opciones.length) responder(String(k));
      }
    }
  }
  if(S.vista === 'aprender'){
    if(e.key === 'ArrowRight'){ const b=app.querySelector('[data-nav="next"]'); if(b && !b.disabled) b.click(); }
    if(e.key === 'ArrowLeft'){ const b=app.querySelector('[data-nav="prev"]'); if(b && !b.disabled) b.click(); }
  }
});

/* Inicio */
S.mejorRacha = cargarRacha();
render();
