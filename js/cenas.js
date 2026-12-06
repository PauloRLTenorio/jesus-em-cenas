// Jesus em Cenas — motor das cenas (sem build, sem internet). Cada cena: fundo + personagens recortados + uma interação por toque.
import { ligar, desligar, estaLigado, ambiente, sino, serrar, falarArquivo, pararVoz } from './som.js';

// Voz única: a do navegador (mesma escolha do site VJ). Só se o aparelho não tiver voz em português, cai na gravação 'Luciana'.

const LIVRO = 'https://m.egwwritings.org/pt/book/1727';
const L = (pag, id) => `${LIVRO}.${pag}#${id}`;
// S(imagem, x% do centro, y% dos pés, altura % do palco, opções)
const S = (img, x, y, h, o = {}) => ({ img, x, y, h, ...o });

// ---------- as cenas ----------
const CENAS = [
  {
    id: 'inicio', fundo: 'ceu-nuvens', p: 50, amb: 'ceu',
    texto: 'Vamos ver a história de Jesus? Toque na seta para avançar.',
    sprites: [S('jesus-bracos-abertos', 50, 94, 62, { anim: 'respira' })],
  },
  {
    id: 'belem', fundo: 'estrebaria', p: 50, amb: 'noite',
    texto: 'Numa noite calma, em Belém, nasceu o bebê Jesus.',
    ref: ['VJ 10.3', L(2, 52)],
    sprites: [
      S('burro', 13, 92, 28, { anim: 'respira' }), S('boi', 89, 92, 20, { anim: 'respira' }),
      S('maria', 31, 94, 50, { anim: 'respira' }), S('jose', 68, 94, 50, { anim: 'respira' }),
      S('manjedoura', 50, 93, 22, { z: 18 }),
      S('bebe-jesus', 50, 80, 11, { id: 'bebe', z: 19, anim: 'respira' }),
      S('anjo-bracos-abertos', 50, -8, 25, { id: 'anjo', z: 30, anim: 'flutua' }),
    ],
    dica: 'bebe',
    acao(c) {
      c.luz('brilho', { x: 50, y: 76 });
      c.mover('anjo', { y: 40, t: 5 });
      c.sino(740);
      setTimeout(() => c.brilhos(50, 70), 700);
    },
  },
  {
    id: 'nazare', fundo: 'oficina', p: 50, amb: 'oficina',
    texto: 'Em Nazaré, Jesus aprendeu a trabalhar com as próprias mãos.',
    ref: ['VJ 22.17', L(187, 190)],
    sprites: [
      S('jose', 24, 94, 50, { anim: 'respira' }),
      S('jesus-menino', 52, 94, 36, { id: 'menino', anim: 'respira' }),
      S('jesus-menino-serrando-a', 60, 94, 38, { id: 'serra', z: 14, oculto: true }),
    ],
    dica: 'menino',
    acao(c) {
      c.esconder('menino'); c.mostrar('serra');
      c.bater('serra', ['jesus-menino-serrando-a', 'jesus-menino-serrando-b'], 650);
      c.serrar(7); c.sino(494);
      c.brilhos(52, 60, 4);
    },
  },
  {
    id: 'batismo', fundo: 'rio-jordao', p: 40, amb: 'rio',
    texto: 'Jesus foi batizado no rio. O Espírito Santo desceu do céu, como uma pomba.',
    ref: ['VJ 32.3', L(231, 250)],
    sprites: [
      S('joao-batista', 28, 91, 48, { anim: 'respira' }),
      S('jesus-em-pe', 52, 92, 50, { id: 'jesus', anim: 'respira' }),
      S('pomba-meio', 52, -25, 24, { id: 'pomba', z: 30, anim: 'flutua' }),
    ],
    dica: 'jesus',
    acao(c) {
      c.luz('raios', { x: 52, y: 0 });
      c.mover('pomba', { y: 40, t: 5 });
      c.bater('pomba', ['pomba-cima', 'pomba-meio', 'pomba-baixo', 'pomba-meio'], 280);
      c.sino(660);
      setTimeout(() => c.brilhos(52, 30), 1500);
    },
  },
  {
    id: 'pastor', fundo: 'campo', p: 50, amb: 'campo',
    texto: 'O bom Pastor encontra a ovelhinha perdida e a leva no colo.',
    ref: ['VJ 56.9', L(447, 463)],
    sprites: [
      S('cordeiro', 12, 93, 14, { anim: 'respira' }),
      S('jesus-em-pe', 24, 93, 50, { id: 'jesus', z: 12, anim: 'respira' }),
      S('ovelha-nos-espinhos', 64, 90, 22, { id: 'presa', z: 11, anim: 'balanca' }),
      S('ovelha', 84, 92, 17, { anim: 'respira' }), S('ovelha-deitada', 95, 94, 13, { anim: 'respira' }),
    ],
    dica: 'presa',
    acao(c) {
      c.trocar('jesus', 'jesus-andando'); c.classe('jesus', 'a-passo', true);
      c.mover('jesus', { x: 52, t: 4.5 });
      setTimeout(() => {
        c.trocar('jesus', 'jesus-ovelha-no-colo'); c.classe('jesus', 'a-passo', false);
        c.esconder('presa'); c.sino(520); c.brilhos(52, 55); c.brilhos(52, 40);
      }, 4600);
    },
  },
  (() => {
    const gente = [['mulher-laranja', 14, 93, 40], ['jovem-faixa-na-cabeca', 27, 91, 38], ['homem-turbante', 37, 89, 30],
      ['homem-grisalho', 68, 89, 30], ['anciao-branco', 78, 91, 32], ['velho-com-cajado', 90, 94, 42]];
    const sp = [];
    gente.forEach(([img, x, y, h], i) => {
      sp.push(S(img, x, y, h, { anim: 'pula', z: 10 + i }));
      // palma na mão, para o lado de fora (longe do rosto): a haste fica na mão, a folha aponta para cima e para fora
      const dir = x < 50 ? -1 : 1, ph = 13, pw = ph * 0.99 / 1.6;       // pw = largura da palma em % do palco
      sp.push(S(dir < 0 ? 'palma-esq' : 'palma', x + dir * (h * 0.15 + pw * 0.38), y - h * 0.4, ph, { anim: 'acena', z: 40 + i, palma: dir }));
    });
    sp.push(S('palma', 36, 98, 11, { rot: 78, z: 9 }), S('palma', 63, 99, 11, { rot: -80, z: 9 }), S('palma', 50, 99, 10, { rot: 85, z: 9 }));
    sp.push(S('jesus-no-jumentinho', 50, 92, 46, { id: 'asno', z: 20, anim: 'respira' }));
    return {
      id: 'hosana', fundo: 'estrada-jerusalem', p: 50, amb: 'estrada',
      texto: 'Jesus entrou em Jerusalém num jumentinho. O povo ficou muito feliz.',
      ref: ['VJ 61.2', L(494, 496)],
      sprites: sp, dica: 'asno',
      acao(c) {
        c.cena.classList.add('alegria');
        c.bater('asno', ['jesus-no-jumentinho-passo', 'jesus-no-jumentinho'], 500, 6.4);
        c.mover('asno', { x: 56, t: 6 });
        c.sino(784); setTimeout(() => c.brilhos(54, 60), 900);
      },
    };
  })(),
  {
    id: 'criancas', fundo: 'campo', p: 15, amb: 'campo',
    texto: 'Jesus acolhia as crianças com muito carinho.',
    ref: ['VJ 68.9', L(555, 558)],
    sprites: [
      S('jesus-sentado', 52, 94, 42, { id: 'jesus', z: 12, anim: 'respira' }),
      S('menina-sentada', 66, 96, 24, { z: 14, anim: 'respira' }),
      S('menino-correndo', -14, 94, 30, { id: 'c1', z: 15, anim: 'passo' }),
      S('menino', -28, 94, 34, { id: 'c2', z: 13 }),
      S('crianca-acenando', 112, 94, 28, { id: 'c3', z: 13 }),
      S('menina-verde', 124, 94, 34, { id: 'c4', z: 13 }),
      S('menina-trancas', 136, 94, 34, { id: 'c5', z: 13 }),
    ],
    dica: 'jesus',
    acao(c) {
      [['c1', 33], ['c2', 22], ['c3', 76], ['c4', 86], ['c5', 95]].forEach(([id, x], k) => {
        c.classe(id, 'a-passo', true); c.mover(id, { x, t: 6 + k * 0.4 });
        setTimeout(() => c.classe(id, 'a-passo', false), (6 + k * 0.4) * 1000 + 100);
      });
      c.sino(660); setTimeout(() => { c.brilhos(52, 58); c.brilhos(30, 60); c.brilhos(80, 60); }, 6000);
    },
  },
  {
    id: 'ceia', fundo: 'sala-ceia', p: 50, amb: 'noite',
    texto: 'Na última ceia, Jesus partiu o pão e agradeceu a Deus.',
    ref: ['VJ 76.1', L(618, 619)],
    sprites: [
      S('pedro-sentado', 17, 95, 30, { anim: 'respira' }), S('joao-sentado', 31, 95, 30, { anim: 'respira' }),
      S('tiago-sentado', 70, 95, 30, { anim: 'respira' }), S('pedro-sentado', 84, 95, 30, { anim: 'respira', z: 11, flip: true }),
      S('jesus-em-pe', 50, 92, 52, { id: 'jesus', z: 12, anim: 'respira' }),
      S('mesa-ceia', 50, 95, 26, { z: 20 }),
    ],
    dica: 'jesus',
    acao(c) {
      c.trocar('jesus', 'jesus-com-pao');
      c.luz('brilho', { x: 50, y: 52 }); c.sino(523);
      setTimeout(() => { c.brilhos(50, 50); c.brilhos(50, 56); }, 800);
    },
  },
  {
    id: 'getsemani', fundo: 'jardim-oliveiras', p: 50, amb: 'noite',
    texto: 'No jardim, Jesus orou ao Pai, enquanto os amigos dormiam.',
    ref: ['VJ 79.2', L(640, 642)],
    sprites: [
      S('pedro-dormindo', 11, 92, 24, { anim: 'respira' }), S('joao-dormindo', 25, 94, 28, { id: 'dorme', anim: 'respira' }),
      S('tiago-dormindo', 40, 92, 24, { anim: 'respira' }),
      S('jesus-orando', 70, 92, 40, { id: 'jesus', anim: 'respira' }),
    ],
    dica: 'jesus',
    montar(c) { c.zzz(12, 62); c.zzz(27, 66); c.zzz(41, 62); },
    acao(c) {
      c.luz('raios', { x: 68, y: 8 }); c.luz('brilho', { x: 68, y: 14 }); c.sino(440);
      setTimeout(() => c.brilhos(70, 60, 5), 2500);
    },
  },
  {
    id: 'cruz', fundo: 'colina-escura', p: 50, amb: 'nenhum',
    texto: 'Jesus deu a Sua vida por nós, porque nos ama.',
    ref: ['VJ 108.14', L(874, 885)],
    sprites: [S('cruz', 50, 88, 52, { id: 'cruz', anim: 'respira' })],
    dica: 'cruz',
    acao(c) {
      c.luz('brilho', { x: 50, y: 52 }); c.luz('amanhecer', {}); c.sino(392);
      setTimeout(() => c.brilhos(50, 50, 6), 2000);
    },
  },
  {
    id: 'tumulo', fundo: 'jardim-tumulo', p: 62, amb: 'amanhecer',
    texto: 'Jesus ressuscitou! O túmulo está vazio.',
    ref: ['VJ 120.4', L(952, 962)],
    sprites: [
      S('maria-madalena', 20, 93, 38, { anim: 'respira' }),
      S('mulher-laranja', 32, 95, 41, { id: 'mulher', anim: 'respira' }),
      S('anjo-sentado-pedra', 58, 93, 30, { id: 'anjo', z: 30, anim: 'respira', oculto: true }),
    ],
    dica: 'mulher',
    acao(c) {
      c.luz('amanhecer', {}); c.luz('brilho', { x: 68, y: 62 });
      c.mostrar('anjo');
      c.sino(587); setTimeout(() => c.brilhos(58, 62), 1500);
    },
  },
  {
    id: 'paz', fundo: 'sala-ceia', p: 20, amb: 'noite',
    texto: 'Jesus apareceu aos amigos e disse: “Paz seja convosco!”',
    ref: ['VJ 125.5', L(995, 1002)],
    sprites: [
      S('pedro-sentado', 18, 95, 30, { anim: 'respira' }), S('joao-sentado', 32, 95, 30, { id: 'amigo', anim: 'respira' }),
      S('tiago-sentado', 68, 95, 30, { anim: 'respira' }), S('pedro-sentado', 82, 95, 30, { anim: 'respira', flip: true }),
      S('jesus-maos-abertas', 50, 93, 52, { id: 'jesus', z: 20, anim: 'respira', oculto: true }),
    ],
    dica: 'amigo',
    acao(c) {
      c.luz('brilho', { x: 50, y: 62 }); c.mostrar('jesus'); c.sino(587);
      setTimeout(() => c.brilhos(50, 60), 1500);
    },
  },
  {
    id: 'ascensao', fundo: 'ceu-nuvens', p: 50, amb: 'ceu',
    texto: 'Jesus subiu ao céu, abençoando os seus amigos.',
    ref: ['VJ 128.1', L(1015, 1021)],
    sprites: [
      S('velho-com-cajado', 11, 95, 40, { anim: 'respira' }), S('pedro-olhando-alto', 25, 93, 36, { anim: 'respira' }),
      S('joao-olhando-alto', 37, 95, 34, { anim: 'respira' }),
      S('tiago-olhando-alto', 63, 94, 36, { anim: 'respira' }), S('homem-grisalho', 75, 92, 31, { anim: 'respira' }),
      S('anciao-branco', 88, 92, 31, { anim: 'respira' }),
      S('jesus-maos-abertas', 50, 93, 46, { id: 'jesus', z: 20, anim: 'respira' }),
    ],
    dica: 'jesus',
    montar(c) { c.nuvem('n1', 50, 20, 34, 40); c.nuvem('n2', 37, 30, 28, 40); c.nuvem('n3', 63, 31, 28, 40); },
    acao(c) {
      c.luz('raios', { x: 50, y: 10 });
      c.trocar('jesus', 'jesus-subindo');
      c.mover('jesus', { y: 31, h: 16, t: 10 });
      setTimeout(() => ['n1', 'n2', 'n3'].forEach((n) => c.nuvemOn(n)), 5500);
      c.sino(698);
    },
  },
  {
    id: 'lar', fundo: 'lar-florido', p: 50, amb: 'amanhecer',
    texto: 'Um dia, Jesus fará tudo novo, e ninguém mais vai chorar.',
    ref: ['VJ 144.5', L(1120, 1131)],
    sprites: [
      S('menino', 12, 93, 30, { anim: 'respira' }), S('menina-trancas', 25, 95, 30, { anim: 'respira' }),
      S('cordeiro', 36, 96, 13, { anim: 'respira' }),
      S('jesus-bracos-abertos', 50, 96, 50, { id: 'jesus', z: 12, anim: 'respira' }),
      S('ovelha', 68, 96, 14, { anim: 'respira' }),
      S('menina-verde', 80, 95, 30, { anim: 'respira' }), S('crianca-acenando', 92, 94, 26, { anim: 'respira' }),
      S('ave-azul-meio', -10, 30, 20, { id: 'p1', z: 40, anim: 'flutua' }),
      S('ave-vermelha-meio', 110, 20, 20, { id: 'p2', z: 40, anim: 'flutua', flip: true }),
    ],
    dica: 'jesus',
    acao(c) {
      c.flores(16); c.sino(659);
      c.mover('p1', { x: 112, y: 36, t: 14 }); c.mover('p2', { x: -12, y: 26, t: 16 });
      c.bater('p1', ['ave-azul-cima', 'ave-azul-meio', 'ave-azul-baixo', 'ave-azul-meio'], 220);
      c.bater('p2', ['ave-vermelha-cima', 'ave-vermelha-meio', 'ave-vermelha-baixo', 'ave-vermelha-meio'], 240);
      setTimeout(() => c.brilhos(50, 60), 1200);
    },
  },
];

// ---------- motor ----------
const $ = (s) => document.querySelector(s);
const palco = $('#palco'), texto = $('#texto'), ref = $('#ref'), pontos = $('#pontos');
let atual = -1, cenaEl = null, vozOn = false;

// voz do navegador: mesma escolha do site VJ (Google, Luciana, Felipe, Francisca, Microsoft...), costuma ser a menos robótica
function vozDoNavegador() {
  if (!('speechSynthesis' in window)) return null;
  const vs = speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang));
  return vs.find((v) => /pt[-_]BR/i.test(v.lang) && /google|luciana|felipe|francisca|microsoft/i.test(v.name)) || vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs[0] || null;
}
const nomeVoz = () => (vozDoNavegador() ? 'Navegador' : 'Luciana');

const IMG = (n) => `assets/sprites/${n}.webp`;
const FUNDO = (n) => `assets/fundos/${n}.webp`;
const calmoInicial = localStorage.getItem('jec-calmo') ?? (matchMedia('(prefers-reduced-motion: reduce)').matches ? '1' : '0');
document.body.classList.toggle('calmo', calmoInicial === '1');

function el(tag, cls, estilo) { const e = document.createElement(tag); if (cls) e.className = cls; if (estilo) e.style.cssText = estilo; return e; }

function criarCena(i) {
  const d = CENAS[i];
  const cena = el('div', 'cena');
  cena.appendChild(el('div', 'fundo', `background-image:url(${FUNDO(d.fundo)});--p:${d.p}%`));
  const sps = {}; const luzes = {}; const ciclos = [];
  d.sprites.forEach((s, k) => {
    const w = el('div', 'sp' + (s.flip ? ' flip' : '') + (s.oculto ? ' oculto' : '') + (s.palma ? (s.palma < 0 ? ' palma-e' : ' palma-d') : '') + (s.anim ? ' a-' + s.anim : ''), `left:${s.x}%;top:${s.y}%;height:${s.h}%;z-index:${s.z ?? 10 + k};--rot:${s.rot || 0}deg`);
    const im = el('img'); im.src = IMG(s.img); im.alt = ''; im.draggable = false;
    w.appendChild(im); cena.appendChild(w);
    if (s.id) sps[s.id] = w;
  });
  const ctx = {
    cena,
    mover(id, { x, y, h, t = 3 }) {
      const w = sps[id]; w.style.setProperty('--t', t + 's');
      if (x != null) w.style.left = x + '%'; if (y != null) w.style.top = y + '%'; if (h != null) w.style.height = h + '%';
    },
    trocar(id, img) { sps[id].querySelector('img').src = IMG(img); },
    bater(id, frames, ms = 240, seg = 0) {
      frames.forEach((f) => { new Image().src = IMG(f); });
      const im = sps[id].querySelector('img'); let k = 0;
      const t = setInterval(() => { k = (k + 1) % frames.length; im.src = IMG(frames[k]); }, ms);
      ciclos.push(t);
      if (seg) setTimeout(() => { clearInterval(t); im.src = IMG(frames[frames.length - 1]); }, seg * 1000);
    },
    esconder(id) { sps[id].classList.add('oculto'); },
    mostrar(id) { sps[id].classList.remove('oculto'); },
    classe(id, c, on = true) { sps[id].classList.toggle('a-' + c.replace('a-', ''), on); },
    luz(tipo, { x = 50, y = 50 }) {
      let l = luzes[tipo];
      if (!l) { l = el('div', 'luz ' + tipo, `z-index:60;--lx:${x}%;--ly:${y}%`); cena.appendChild(l); luzes[tipo] = l; }
      l.style.setProperty('--lx', x + '%'); l.style.setProperty('--ly', y + '%');
      requestAnimationFrame(() => requestAnimationFrame(() => l.classList.add('on')));
    },
    brilhos(x, y, n = 7) {
      for (let k = 0; k < n; k++) {
        const b = el('span', 'brilho-p', `left:${x + (Math.random() * 14 - 7)}%;top:${y + (Math.random() * 10 - 5)}%;--dx:${Math.round(Math.random() * 60 - 30)}px;animation-delay:${k * 0.18}s;z-index:70`);
        b.textContent = '✦'; cena.appendChild(b); setTimeout(() => b.remove(), 4200 + k * 180);
      }
    },
    sino, serrar,
    nuvem(id, x, y, w, z) {
      const n = el('div', 'nuvem', `left:${x}%;top:${y}%;width:${w}%;z-index:${z}`);
      n.innerHTML = '<svg viewBox="0 0 200 110" width="100%"><g fill="#fff"><circle cx="58" cy="66" r="36"/><circle cx="102" cy="48" r="44"/><circle cx="148" cy="66" r="34"/><ellipse cx="102" cy="78" rx="78" ry="30"/></g><ellipse cx="102" cy="96" rx="70" ry="9" fill="#b8d4ec" opacity=".5"/></svg>';
      cena.appendChild(n); sps['_' + id] = n;
    },
    flores(n) {
      const cores = ['#ff7aa2', '#ffd24a', '#7ab8ff', '#ff9a5a', '#ffffff', '#c58bff'];
      for (let k = 0; k < n; k++) {
        const f = el('div', 'flor', `left:${6 + Math.random() * 88}%;top:${80 + Math.random() * 17}%;width:${3 + Math.random() * 2}%;animation-delay:${k * 0.25}s;z-index:45`);
        const cor = cores[k % cores.length];
        f.innerHTML = `<svg viewBox="0 0 40 60"><path d="M20 28 L20 58" stroke="#4f9a3a" stroke-width="3" fill="none"/><g fill="${cor}" stroke="#0002" stroke-width=".8"><circle cx="20" cy="9" r="8"/><circle cx="31" cy="17" r="8"/><circle cx="27" cy="29" r="8"/><circle cx="13" cy="29" r="8"/><circle cx="9" cy="17" r="8"/></g><circle cx="20" cy="20" r="6" fill="#ffe27a"/></svg>`;
        cena.appendChild(f);
      }
    },
    zzz(x, y) {
      for (let k = 0; k < 3; k++) {
        const z = el('span', 'zzz', `left:${x + k * 2.2}%;top:${y}%;animation-delay:${k * 1.3}s;z-index:50`); z.textContent = 'z'; cena.appendChild(z);
      }
    },
    nuvemOn(id) { sps['_' + id].classList.add('on'); },
  };
  cena._limpar = () => ciclos.forEach(clearInterval);
  if (d.montar) d.montar(ctx);
  let feito = false;
  cena._tocar = () => {
    if (feito || !d.acao) return;
    feito = true;
    dica.remove();
    d.acao(ctx);
  };
  // Dica de toque: mãozinha animada + "Toque na cena" (qualquer ponto da cena responde); some ao tocar.
  const dica = el('div', 'toque');
  dica.innerHTML = '<span class="mao">👆</span><span class="anel"></span><span class="rot">Toque na cena</span>';
  if (d.acao) { cena.appendChild(dica); }
  return cena;
}

function ir(i) {
  if (i < 0 || i >= CENAS.length || i === atual) return;
  const velha = cenaEl;
  atual = i;
  const d = CENAS[i];
  cenaEl = criarCena(i);
  palco.appendChild(cenaEl);
  requestAnimationFrame(() => requestAnimationFrame(() => cenaEl.classList.add('ativa')));
  if (velha) { velha.classList.remove('ativa'); setTimeout(() => { velha._limpar && velha._limpar(); velha.remove(); }, 1100); }
  texto.textContent = d.texto;
  if (d.ref) { ref.hidden = false; ref.textContent = '📖 Ver no livro: ' + d.ref[0]; ref.href = d.ref[1]; } else { ref.hidden = true; }
  palco.setAttribute('aria-label', d.texto);
  $('#ant').disabled = i === 0; $('#prox').disabled = i === CENAS.length - 1;
  [...pontos.children].forEach((p, k) => p.classList.toggle('on', k === i));
  if (estaLigado()) ambiente(d.amb);
  falar();
  // pré-carrega a próxima
  const prox = CENAS[i + 1]; if (prox) { new Image().src = FUNDO(prox.fundo); prox.sprites.forEach((s) => { new Image().src = IMG(s.img); }); }
}

// ---------- voz (arquivos gravados; só toca se o botão estiver ligado) ----------
function falar() {
  pararVoz();
  try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  if (!vozOn) return;
  const v = nomeVoz();
  if (v === 'Navegador') {
    const voz = vozDoNavegador(), u = new SpeechSynthesisUtterance(CENAS[atual].texto.replace(/[“”]/g, ''));
    u.lang = voz.lang; u.voice = voz; u.rate = 0.92;
    try { speechSynthesis.speak(u); } catch (e) {}
  } else {
    falarArquivo(`audio/voz/${v}/${CENAS[atual].id}.m4a`).catch((e) => console.warn('voz:', e));
  }
}

// ---------- controles ----------
function marcar(btn, on, ic, rot) { btn.setAttribute('aria-pressed', on); btn.querySelector('.ic').textContent = ic; btn.querySelector('.rot').textContent = rot; }
$('#btn-som').addEventListener('click', (e) => {
  const on = !estaLigado();
  if (on) ligar(CENAS[atual].amb); else desligar();
  marcar(e.currentTarget, on, on ? '🔊' : '🔇', on ? 'Som: ligado' : 'Som: desligado');
});
function dicaVoz() { const v = vozDoNavegador(); $('#btn-voz').title = v ? 'Voz: ' + v.name : 'Voz gravada'; }
dicaVoz();
if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', dicaVoz);
$('#btn-voz').addEventListener('click', (e) => {
  vozOn = !vozOn;
  marcar(e.currentTarget, vozOn, vozOn ? '🗣️' : '🤫', vozOn ? 'Voz: ligada' : 'Voz: desligada');
  falar();
});
$('#btn-calmo').addEventListener('click', (e) => {
  const on = !document.body.classList.contains('calmo');
  document.body.classList.toggle('calmo', on); localStorage.setItem('jec-calmo', on ? '1' : '0');
  marcar(e.currentTarget, on, '🐢', 'Movimento calmo: ' + (on ? 'sim' : 'não'));
});
marcar($('#btn-calmo'), calmoInicial === '1', '🐢', 'Movimento calmo: ' + (calmoInicial === '1' ? 'sim' : 'não'));
texto.addEventListener('click', falar);

$('#ant').addEventListener('click', () => ir(atual - 1));
$('#prox').addEventListener('click', () => ir(atual + 1));
CENAS.forEach((c, k) => {
  const b = el('button', 'ponto'); b.setAttribute('aria-label', `Cena ${k + 1}`); b.addEventListener('click', () => ir(k)); pontos.appendChild(b);
});
palco.addEventListener('click', () => cenaEl && cenaEl._tocar && cenaEl._tocar());
palco.tabIndex = 0;
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') ir(atual + 1);
  else if (e.key === 'ArrowLeft') ir(atual - 1);
  else if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === palco) { e.preventDefault(); cenaEl._tocar && cenaEl._tocar(); }
});

ir(0);