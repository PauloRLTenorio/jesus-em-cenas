// Sons sintetizados no navegador (Web Audio): nada de arquivos, nada de barulho forte. Tudo muito baixo e suave.
let ctx = null, mestre = null, ligado = false, camada = null, timers = [];

function garantir() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  mestre = ctx.createGain();
  mestre.gain.value = 0;
  mestre.connect(ctx.destination);
  return ctx;
}

function ruido(seg = 4) {
  const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0);
  let ult = 0;
  for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; ult = (ult + 0.02 * w) / 1.02; d[i] = ult * 3.5; } // ruído "marrom", macio
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s;
}
function ruidoBranco(seg = 3) {
  const b = ctx.createBuffer(1, ctx.sampleRate * seg, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(); s.buffer = b; s.loop = true; return s;
}
// vento: ruído macio com filtro que sobe e desce devagar
function vento(vol = 0.5, freq = 420) {
  const s = ruido(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = vol;
  lfo.frequency.value = 0.12; lg.gain.value = freq * 0.5; lfo.connect(lg); lg.connect(f.frequency);
  s.connect(f); f.connect(g); g.connect(camada); s.start(); lfo.start();
  return () => { try { s.stop(); lfo.stop(); } catch (e) {} };
}
// água corrente: ruído filtrado com leve gorgolejo
function agua(vol = 0.35) {
  const s = ruidoBranco(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.7; g.gain.value = vol;
  lfo.frequency.value = 0.35; lg.gain.value = 250; lfo.connect(lg); lg.connect(f.frequency);
  s.connect(f); f.connect(g); g.connect(camada); s.start(); lfo.start();
  return () => { try { s.stop(); lfo.stop(); } catch (e) {} };
}
// grilos: "tric-tric" de ruído filtrado, irregular e baixinho (nada de tom contínuo)
function grilos(vol = 0.03) {
  const fontes = [], filtros = [4300, 5100].map((f) => {
    const src = ruidoBranco(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
    bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = 5; g.gain.value = 0;
    src.connect(bp); bp.connect(g); g.connect(camada); src.start(); fontes.push(src);
    return g;
  });
  let vivo = true;
  const trinar = (g) => {
    if (!vivo) return;
    const t = ctx.currentTime, n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const t0 = t + i * 0.09;
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.012); g.gain.linearRampToValueAtTime(0, t0 + 0.05);
    }
    timers.push(setTimeout(() => trinar(g), 900 + Math.random() * 2200));
  };
  filtros.forEach((g, k) => timers.push(setTimeout(() => trinar(g), 300 + k * 700)));
  return () => { vivo = false; fontes.forEach((x) => { try { x.stop(); } catch (e) {} }); };
}
// passarinhos: pios curtos em horas aleatórias
function passaros(vol = 0.06, ritmo = 3500) {
  let vivo = true;
  const pio = () => {
    if (!vivo) return;
    const t = ctx.currentTime, n = 1 + Math.floor(Math.random() * 3), base = 2200 + Math.random() * 1600;
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator(), g = ctx.createGain(), t0 = t + i * 0.16;
      o.type = 'sine'; o.frequency.setValueAtTime(base, t0); o.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.3), t0 + 0.09);
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.14);
      o.connect(g); g.connect(camada); o.start(t0); o.stop(t0 + 0.16);
    }
    timers.push(setTimeout(pio, ritmo * (0.6 + Math.random() * 1.2)));
  };
  timers.push(setTimeout(pio, 600));
  return () => { vivo = false; };
}
// multidão alegre ao longe: murmúrio suave que cresce e diminui
function multidao(vol = 0.25) {
  const s = ruido(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = 550; f.Q.value = 0.6; g.gain.value = vol;
  lfo.frequency.value = 0.18; lg.gain.value = vol * 0.5; lfo.connect(lg); lg.connect(g.gain);
  s.connect(f); f.connect(g); g.connect(camada); s.start(); lfo.start();
  return () => { try { s.stop(); lfo.stop(); } catch (e) {} };
}
// serrote suave (bem baixinho)
function serrote(vol = 0.12) {
  const s = ruidoBranco(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 1.2; g.gain.value = 0;
  lfo.frequency.value = 1.1; lg.gain.value = vol; lfo.connect(lg); lg.connect(g.gain);
  s.connect(f); f.connect(g); g.connect(camada); s.start(); lfo.start();
  return () => { try { s.stop(); lfo.stop(); } catch (e) {} };
}

export const AMBIENTES = {
  nenhum: () => [],
  noite: () => [vento(0.22, 300), grilos(0.03)],
  rio: () => [agua(0.3), passaros(0.03, 3800)],
  campo: () => [vento(0.3, 380), passaros(0.035, 3200)],
  estrada: () => [vento(0.2, 350), multidao(0.22), passaros(0.025, 5000)],
  amanhecer: () => [vento(0.18, 300), passaros(0.04, 2200)],
  ceu: () => [vento(0.3, 500)],
  oficina: () => [vento(0.12, 300)],
};

let paradores = [];
export function ambiente(nome) {
  if (!ctx) return;
  limpar();
  camada = ctx.createGain(); camada.gain.value = 1; camada.connect(mestre);
  paradores = (AMBIENTES[nome] || AMBIENTES.nenhum)();
}
function limpar() {
  timers.forEach(clearTimeout); timers = [];
  paradores.forEach((p) => p && p());
  paradores = [];
  if (camada) { const c = camada; c.gain.setTargetAtTime(0, ctx.currentTime, 0.4); setTimeout(() => c.disconnect(), 1500); camada = null; }
}
export function ligar(nomeAtual) {
  if (!garantir()) return false;
  ctx.resume();
  ligado = true;
  mestre.gain.setTargetAtTime(0.55, ctx.currentTime, 0.5);
  ambiente(nomeAtual || 'nenhum');
  return true;
}
export function desligar() {
  ligado = false;
  if (!ctx) return;
  mestre.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
  setTimeout(() => { if (!ligado) limpar(); }, 900);
}
export function estaLigado() { return ligado; }
// sininho suave para as ações (só soa se o som estiver ligado)
export function sino(nota = 880) {
  if (!ligado || !ctx) return;
  const t = ctx.currentTime;
  [1, 1.5, 2].forEach((m, i) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.value = nota * m;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06 / (i + 1), t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    o.connect(g); g.connect(mestre); o.start(t); o.stop(t + 2.3);
  });
}

// ---------- voz: toca arquivos gravados pelo Web Audio (funciona em qualquer navegador e em servidor local simples) ----------
const bufs = new Map();
let fonteVoz = null, fichaVoz = 0;
export function pararVoz() { fichaVoz++; try { fonteVoz && fonteVoz.stop(); } catch (e) {} fonteVoz = null; }
export async function falarArquivo(url) {
  const ficha = ++fichaVoz;
  try { fonteVoz && fonteVoz.stop(); } catch (e) {}
  fonteVoz = null;
  if (!garantir()) return false;
  try { await ctx.resume(); } catch (e) {}
  let buf = bufs.get(url);
  if (!buf) {
    const r = await fetch(url);
    if (!r.ok) return false;
    buf = await ctx.decodeAudioData(await r.arrayBuffer());
    bufs.set(url, buf);
  }
  if (ficha !== fichaVoz) return false;   // outra cena já pediu outra fala
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = buf; g.gain.value = 1; s.connect(g); g.connect(ctx.destination); s.start();
  fonteVoz = s;
  return true;
}

// serrote por alguns segundos (quando a criança toca no serrote)
export function serrar(seg = 7) {
  if (!ligado || !ctx) return;
  const antes = camada; camada = mestre;
  const parar = serrote(0.16);
  camada = antes;
  setTimeout(parar, seg * 1000);
}
