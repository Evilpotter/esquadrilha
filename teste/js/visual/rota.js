// ---------- Desenho da Rota da campanha, da Loja da Ilha e das moedas ----------
const ROTA_CENA_COR = { sea: ['#3d9ad8', '#1d5f94'], desert: ['#f0c26a', '#c08a3a'], space: ['#4a3a8a', '#1a1438'], piratas: ['#2fa8a0', '#17605c'], reino: ['#6cc45a', '#357a2c'] };
function moeda(x, y, r) {
  cx.fillStyle = '#ffd34a'; cx.strokeStyle = '#7a4a10'; cx.lineWidth = Math.max(1.2, r * .22);
  cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); cx.stroke();
  cx.strokeStyle = '#e0a020'; cx.lineWidth = Math.max(1, r * .15); cx.beginPath(); cx.arc(x, y, r * .6, 0, TAU); cx.stroke();
  cx.fillStyle = 'rgba(255,255,255,.6)'; cx.beginPath(); cx.arc(x - r * .35, y - r * .35, r * .22, 0, TAU); cx.fill();
}
function drawMoedasHud() {
  const x = W / 2 + 62;
  moeda(x, 19, 7);
  txt(String(S.moedas || 0), x + 11, 24, 14, '#ffe08a', 'left', 700);
}
// desenhinho do cenário no topo do cartão (cx já transladado para o centro da faixa)
function rotaCenaIcone(cena, w, h) {
  const c = ROTA_CENA_COR[cena] || ['#888', '#444'];
  const g = cx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]);
  cx.fillStyle = g; cx.fillRect(-w / 2, -h / 2, w, h);
  cx.lineWidth = 2.5; cx.lineCap = 'round';
  if (cena === 'sea' || cena === 'piratas') {
    cx.strokeStyle = 'rgba(255,255,255,.55)';
    for (let k = 0; k < 3; k++) { const y = -h * .15 + k * h * .2, x0 = -w * .4 + (k % 2) * w * .15; cx.beginPath(); cx.arc(x0, y, 8, Math.PI * 1.1, Math.PI * 1.9); cx.arc(x0 + 16, y, 8, Math.PI * 1.1, Math.PI * 1.9); cx.stroke(); }
    cx.fillStyle = '#e8d08a'; cx.beginPath(); cx.ellipse(w * .2, h * .12, 22, 9, 0, 0, TAU); cx.fill();
    if (cena === 'sea') { cx.fillStyle = '#3a8a3a'; cx.beginPath(); cx.arc(w * .2, h * .05, 9, 0, TAU); cx.fill(); }
    else { cx.fillStyle = '#f4f0e0'; cx.beginPath(); cx.arc(w * .2, h * .0, 9, 0, TAU); cx.fill(); cx.fillStyle = '#24160c'; cx.fillRect(w * .2 - 5, -3, 3, 3); cx.fillRect(w * .2 + 2, -3, 3, 3); }
  } else if (cena === 'desert') {
    cx.fillStyle = '#fff2b0'; cx.beginPath(); cx.arc(w * .28, -h * .18, 11, 0, TAU); cx.fill();
    cx.fillStyle = 'rgba(160,100,40,.55)'; cx.beginPath(); cx.moveTo(-w / 2, h / 2); cx.quadraticCurveTo(-w * .15, -h * .1, w * .15, h / 2); cx.fill();
    cx.beginPath(); cx.moveTo(-w * .05, h / 2); cx.quadraticCurveTo(w * .25, h * .02, w / 2, h / 2); cx.fill();
  } else if (cena === 'space') {
    cx.fillStyle = '#fff'; for (let k = 0; k < 9; k++) { cx.fillRect(-w / 2 + ((k * 53) % w), -h / 2 + ((k * 37) % h), 2, 2); }
    cx.fillStyle = '#e08a5a'; cx.beginPath(); cx.arc(w * .15, 2, 13, 0, TAU); cx.fill();
    cx.strokeStyle = '#ffd09a'; cx.beginPath(); cx.ellipse(w * .15, 2, 22, 6, -.3, 0, TAU); cx.stroke();
  } else if (cena === 'reino') {
    cx.fillStyle = '#d8d0c0'; cx.strokeStyle = '#24160c'; cx.lineWidth = 1.5;
    const bx = -10, by = -h * .08;
    cx.fillRect(bx - 14, by, 48, 22); cx.strokeRect(bx - 14, by, 48, 22);
    for (const tx of [bx - 18, bx + 30]) { cx.fillRect(tx, by - 12, 12, 34); cx.strokeRect(tx, by - 12, 12, 34); cx.fillStyle = '#3a6ad0'; cx.beginPath(); cx.moveTo(tx - 2, by - 12); cx.lineTo(tx + 6, by - 24); cx.lineTo(tx + 14, by - 12); cx.fill(); cx.fillStyle = '#d8d0c0'; }
  }
  cx.lineCap = 'butt';
}
function rotaTipoIcone(tipo, x, y, r) {
  const T = ROTA.tipos[tipo];
  cx.fillStyle = 'rgba(0,0,0,.35)'; cx.beginPath(); cx.arc(x, y + 2, r + 2, 0, TAU); cx.fill();
  cx.fillStyle = T.cor; cx.strokeStyle = '#24160c'; cx.lineWidth = 2.5; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); cx.stroke();
  cx.save(); cx.translate(x, y); cx.fillStyle = '#24160c'; cx.strokeStyle = '#24160c'; cx.lineWidth = 2.5; cx.lineJoin = 'round';
  const k = r / 22;
  cx.scale(k, k);
  if (tipo === 'normal') { cx.beginPath(); cx.moveTo(0, -12); cx.lineTo(11, 10); cx.lineTo(0, 5); cx.lineTo(-11, 10); cx.closePath(); cx.fill(); }
  else if (tipo === 'tesouro') {
    cx.fillStyle = '#9a5a2a'; cx.fillRect(-11, -2, 22, 12); cx.strokeRect(-11, -2, 22, 12);
    cx.fillStyle = '#b8743a'; cx.beginPath(); cx.moveTo(-11, -2); cx.quadraticCurveTo(0, -14, 11, -2); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle = '#ffd34a'; cx.fillRect(-2.5, -4, 5, 6);
  } else if (tipo === 'perigo') {
    cx.fillStyle = '#f4f0e0'; cx.beginPath(); cx.arc(0, -2, 10, 0, TAU); cx.fill(); cx.stroke(); cx.fillRect(-6, 4, 12, 7); cx.strokeRect(-6, 4, 12, 7);
    cx.fillStyle = '#24160c'; cx.beginPath(); cx.arc(-4, -2, 3, 0, TAU); cx.arc(4, -2, 3, 0, TAU); cx.fill();
  } else if (tipo === 'oficina') {
    cx.fillStyle = '#5a6a7a';
    for (let a = 0; a < 8; a++) { cx.save(); cx.rotate(a * TAU / 8); cx.fillRect(-2.5, -13, 5, 6); cx.restore(); }
    cx.beginPath(); cx.arc(0, 0, 9, 0, TAU); cx.fill(); cx.stroke();
    cx.fillStyle = ROTA.tipos.oficina.cor; cx.beginPath(); cx.arc(0, 0, 3.5, 0, TAU); cx.fill();
  } else if (tipo === 'loja') {
    cx.restore(); cx.save(); cx.translate(x, y);
    moeda(-5 * k, 4 * k, 7 * k); moeda(5 * k, 1 * k, 7 * k); moeda(0, -6 * k, 7 * k);
  }
  cx.restore(); cx.lineJoin = 'miter';
}
function rotaLayout() {
  const r = S.rotaSel, n = r ? r.opts.length : 3, gap = W < 700 ? 10 : 22;
  const cw = Math.min(300, (W - 30 - (n - 1) * gap) / n), ch = W < 700 ? 360 : 330;
  const x0 = (W - (n * cw + (n - 1) * gap)) / 2, y = 150;
  const cards = []; for (let j = 0; j < n; j++) cards.push({ j, x: x0 + j * (cw + gap), y, w: cw, h: ch });
  return { cards, origem: { x: W / 2, y: H - 110 } };
}
function drawRota() {
  const r = S.rotaSel; if (!r) return;
  // pergaminho por cima do jogo parado
  cx.fillStyle = 'rgba(5,12,22,.6)'; cx.fillRect(0, 0, W, H);
  const pw = Math.min(W - 16, 1100), px = (W - pw) / 2;
  const g = cx.createLinearGradient(0, 40, 0, H - 30); g.addColorStop(0, '#f3e2b8'); g.addColorStop(1, '#dcc28c');
  cx.fillStyle = g; roundRect(px, 40, pw, H - 70, 18); cx.fill();
  cx.strokeStyle = '#7a5a2a'; cx.lineWidth = 4; roundRect(px, 40, pw, H - 70, 18); cx.stroke();
  txt('Escolha o caminho!', W / 2, 92, W < 700 ? 26 : 32, '#4a2a0a', 'center', 900);
  txt('Rumo à fase ' + (S.phase + 1), W / 2, 120, 15, '#7a5a2a', 'center', 600);
  moeda(px + pw - 92, 82, 9); txt(String(S.moedas || 0), px + pw - 78, 88, 17, '#7a4a10', 'left', 800);
  const L = rotaLayout(), o0 = L.origem, mob = W < 700;
  // trilhas tracejadas do ponto de partida até cada caminho
  cx.setLineDash([10, 9]); cx.lineWidth = 4; cx.strokeStyle = 'rgba(122,74,16,.6)';
  for (const c of L.cards) { cx.beginPath(); cx.moveTo(o0.x, o0.y - 18); cx.quadraticCurveTo((o0.x + c.x + c.w / 2) / 2, c.y + c.h + 70, c.x + c.w / 2, c.y + c.h + 6); cx.stroke(); }
  cx.setLineDash([]);
  // a esquadrilha no ponto de partida
  S.players.forEach((p, i) => { const c = PCOL[i]; drawShip(p.ship, o0.x + (S.np === 2 ? (i ? 26 : -26) : 0), o0.y + Math.sin(r.t * 3 + i) * 3, .75, c.body, c.dark, 0, false, p.skin); });
  // cartões
  let destaque = -1;
  if (r.fim) destaque = r.fim.roleta && r.fim.t > .6 ? Math.floor(r.t * 9) % L.cards.length : r.fim.j;
  for (const c of L.cards) {
    const o = r.opts[c.j], T = ROTA.tipos[o.tipo], band = mob ? 76 : 90;
    const brilho = destaque === c.j;
    if (brilho) { cx.fillStyle = 'rgba(255,220,90,' + (.45 + .25 * Math.sin(r.t * 12)) + ')'; roundRect(c.x - 8, c.y - 8, c.w + 16, c.h + 16, 18); cx.fill(); }
    cx.fillStyle = '#fff8e6'; roundRect(c.x, c.y, c.w, c.h, 14); cx.fill();
    cx.save(); roundRect(c.x, c.y, c.w, c.h, 14); cx.clip();
    cx.save(); cx.translate(c.x + c.w / 2, c.y + band / 2); rotaCenaIcone(o.cena, c.w, band); cx.restore();
    cx.fillStyle = 'rgba(0,0,0,.35)'; cx.fillRect(c.x, c.y + band - 24, c.w, 24);
    txt(SCENES[o.cena].name, c.x + c.w / 2, c.y + band - 7, mob ? 12 : 14, '#fff', 'center', 700);
    cx.restore();
    cx.strokeStyle = '#7a5a2a'; cx.lineWidth = 2.5; roundRect(c.x, c.y, c.w, c.h, 14); cx.stroke();
    // cursor dos jogadores (contorno) e votos
    S.players.forEach((p, i) => {
      if (r.cur[i] !== c.j && r.voto[i] !== c.j) return;
      cx.strokeStyle = PCOL[i].body; cx.lineWidth = r.voto[i] === c.j ? 6 : 3.5;
      const k = i * 7; roundRect(c.x - 3 - k, c.y - 3 - k, c.w + 6 + 2 * k, c.h + 6 + 2 * k, 16 + k); cx.stroke();
    });
    const iy = c.y + band + (mob ? 30 : 38);
    rotaTipoIcone(o.tipo, c.x + c.w / 2, iy, mob ? 19 : 24);
    cx.font = '800 ' + (mob ? 15 : 19) + 'px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.fillStyle = '#4a2a0a'; cx.textAlign = 'center';
    let y = wrapCentro(T.nome, c.x + c.w / 2, iy + (mob ? 44 : 54), c.w - 16, mob ? 18 : 22);
    cx.font = '500 ' + (mob ? 12 : 14) + 'px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.fillStyle = '#5a4020';
    wrapCentro(T.desc, c.x + c.w / 2, y + 6, c.w - 18, mob ? 15 : 18);
    txt(String(c.j + 1), c.x + c.w - 12, c.y + c.h - 12, 13, '#a08a60', 'right', 700);
    // selos de voto
    const votos = S.players.filter((p, i) => r.voto[i] === c.j).map(p => p.i);
    votos.forEach((i, k) => {
      const bx = c.x + c.w / 2 + (votos.length === 2 ? (k ? 22 : -22) : 0), by = c.y + c.h - 22;
      cx.fillStyle = PCOL[i].body; cx.beginPath(); cx.arc(bx, by, 15, 0, TAU); cx.fill();
      cx.strokeStyle = '#24160c'; cx.lineWidth = 2; cx.stroke();
      txt('J' + (i + 1), bx, by + 5, 13, '#fff', 'center', 800);
    });
  }
  // dicas / estado da votação
  let msg;
  if (r.fim) msg = r.fim.roleta && r.fim.t > .6 ? 'Votos diferentes: sorteando!' : 'Caminho escolhido: ' + ROTA.tipos[r.opts[r.fim.j].tipo].nome + '!';
  else if (S.np === 1) msg = '←/→ ou A/D e Enter/Espaço · ou 1, 2, 3 · ou toque no caminho';
  else msg = 'Votem! J1: A/D + Espaço · J2: ←/→ + Enter (votos diferentes = sorteio)';
  txt(msg, W / 2, H - 52, mob ? 12 : 15, r.fim ? '#a0400a' : '#6a4a1a', 'center', 700);
}
function wrapCentro(s, x, y, mw, lh) {
  const words = String(s).split(' '); let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (cx.measureText(t).width > mw && line) { cx.fillText(line, x, y); y += lh; line = w; } else line = t; }
  if (line) cx.fillText(line, x, y);
  return y + lh;
}
// ---------- Loja da Ilha ----------
function lojaLayout() {
  const n = ROTA.loja.length + 1, cols = W >= 1000 ? n : 3, gap = 14;
  const cw = Math.min(200, (W - 40 - (cols - 1) * gap) / cols), ch = 190, rows = Math.ceil(n / cols);
  const cards = [];
  for (let j = 0; j < n; j++) {
    const row = Math.floor(j / cols), col = j % cols, nRow = Math.min(cols, n - row * cols);
    const x0 = (W - (nRow * cw + (nRow - 1) * gap)) / 2;
    cards.push({ j, x: x0 + col * (cw + gap), y: (rows > 1 ? 190 : 270) + row * (ch + gap), w: cw, h: ch });
  }
  return { cards };
}
function drawLoja() {
  const Lj = S.loja; if (!Lj) return;
  cx.fillStyle = 'rgba(5,12,22,.6)'; cx.fillRect(0, 0, W, H);
  const pw = Math.min(W - 16, 1160), px = (W - pw) / 2;
  const g = cx.createLinearGradient(0, 40, 0, H - 30); g.addColorStop(0, '#3a2a4a'); g.addColorStop(1, '#1e1428');
  cx.fillStyle = g; roundRect(px, 40, pw, H - 70, 18); cx.fill();
  cx.strokeStyle = '#c79aff'; cx.lineWidth = 3; roundRect(px, 40, pw, H - 70, 18); cx.stroke();
  txt('Loja da Ilha', W / 2, 98, 32, '#f0dcff', 'center', 900);
  moeda(W / 2 - 40, 134, 11); txt(String(S.moedas || 0) + ' moedas', W / 2 - 24, 140, 18, '#ffe08a', 'left', 800);
  for (const c of lojaLayout().cards) {
    const sair = c.j >= ROTA.loja.length, it = ROTA.loja[c.j], preco = sair ? 0 : lojaPreco(it), pode = sair || (S.moedas || 0) >= preco;
    const sel = Lj.cur === c.j;
    cx.globalAlpha = pode ? 1 : .55;
    cx.fillStyle = sair ? '#1f4a2a' : '#2a1e38'; roundRect(c.x, c.y, c.w, c.h, 12); cx.fill();
    cx.strokeStyle = sel ? '#ffe08a' : '#6a4a8a'; cx.lineWidth = sel ? 4 : 1.5; roundRect(c.x, c.y, c.w, c.h, 12); cx.stroke();
    cx.textAlign = 'center';
    if (sair) {
      txt('Voar!', c.x + c.w / 2, c.y + 80, 26, '#9affb0', 'center', 900);
      cx.font = '500 12px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.fillStyle = '#cfe8d4'; cx.textAlign = 'center';
      wrapCentro('Sair da loja e começar a fase', c.x + c.w / 2, c.y + 112, c.w - 16, 15);
    } else {
      cx.font = '800 16px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.fillStyle = '#fff';
      let y = wrapCentro(it.nome, c.x + c.w / 2, c.y + 34, c.w - 16, 19);
      cx.font = '500 12px system-ui,-apple-system,"Segoe UI",sans-serif'; cx.fillStyle = '#d8c8e8';
      wrapCentro(it.desc, c.x + c.w / 2, y + 4, c.w - 18, 15);
      moeda(c.x + c.w / 2 - 22, c.y + c.h - 26, 9);
      txt(String(preco), c.x + c.w / 2 - 8, c.y + c.h - 20, 18, pode ? '#ffe08a' : '#a08a6a', 'left', 800);
      if (Lj.compras[it.id]) txt('comprado ×' + Lj.compras[it.id], c.x + c.w / 2, c.y + c.h - 46, 11, '#9affb0', 'center', 600);
    }
    txt(String(c.j + 1), c.x + c.w - 10, c.y + 18, 12, '#9a80b8', 'right', 700);
    cx.globalAlpha = 1;
  }
  if (Lj.msg) txt(Lj.msg.text, W / 2, H - 92, 17, '#ffe08a', 'center', 800);
  txt('←/→ escolher · Espaço/Enter comprar · 1 a 5 · Esc sair · ou toque', W / 2, H - 52, 13, '#b8a0d0', 'center', 600);
}
