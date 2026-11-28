// ---------- Rota da campanha: escolha do caminho, Oficina e Loja da Ilha ----------
// Números em ROTA (js/dados/rota.js); desenho em js/visual/rota.js.
// Fluxo: chefão cai → recompensa → (Rota do Perigo: prêmio extra) → openRota → iniciarFase → (Oficina/Loja) → jogo.
function rotaTipo() { return ROTA.tipos[S.rota] || ROTA.tipos.normal; }
function faseLen() { return rotaTipo().tempo || PHASE_LEN; }
function eliteTempos() { return rotaTipo().elites; }
function rotaVida() { return rotaTipo().vida || 1; }
function rotaOndas() { return rotaTipo().ondas || 1; }

function openRota() {
  const cenas = pick(SCENE_KEYS.filter(k => k !== S.scene), ROTA.caminhos);
  // um caminho normal + especiais sorteados pelo peso, sem repetir
  const tipos = ['normal'], bolsa = Object.keys(ROTA.sorteio);
  while (tipos.length < cenas.length && bolsa.length) {
    let tot = 0; for (const k of bolsa) tot += ROTA.sorteio[k];
    let r = Math.random() * tot, i = 0;
    for (; i < bolsa.length - 1; i++) { r -= ROTA.sorteio[bolsa[i]]; if (r < 0) break; }
    tipos.push(bolsa.splice(i, 1)[0]);
  }
  const ordem = pick(tipos, tipos.length);
  S.mode = 'rota';
  S.rotaSel = { opts: cenas.map((c, k) => ({ cena: c, tipo: ordem[k] })), cur: [0, 0], voto: S.players.map(() => null), lock: .6, t: 0 };
  som('nova_fase', W / 2);
}
function rotaVota(pi, j) {
  const r = S.rotaSel;
  if (!r || r.lock > 0 || r.fim || j < 0 || j >= r.opts.length || r.voto[pi] !== null) return;
  r.cur[pi] = j; r.voto[pi] = j; som('menu_ok', W / 2);
  if (r.voto.every(v => v !== null)) {
    if (r.voto.every(v => v === r.voto[0])) r.fim = { j: r.voto[0], t: .6 };
    else r.fim = { j: r.voto[Math.floor(Math.random() * r.voto.length)], t: ROTA.votoSorteio + .6, roleta: true };
  }
}
function stepRota(dt) {
  const r = S.rotaSel; r.t += dt;
  if (r.lock > 0) r.lock -= dt;
  if (r.fim) { r.fim.t -= dt; if (r.fim.t <= 0) { const o = r.opts[r.fim.j]; S.rotaSel = null; iniciarFase(o.tipo, o.cena); } }
}
function rotaKey(code) {
  const r = S.rotaSel; if (!r || r.lock > 0 || r.fim) return;
  const one = S.np === 1, n = r.opts.length;
  const maps = [
    { l: ['KeyA'].concat(one ? ['ArrowLeft'] : []), r: ['KeyD'].concat(one ? ['ArrowRight'] : []), ok: ['Space'].concat(one ? ['Enter', 'NumpadEnter'] : []), d: ['Digit1', 'Digit2', 'Digit3'].concat(one ? ['Numpad1', 'Numpad2', 'Numpad3'] : []) },
    { l: ['ArrowLeft'], r: ['ArrowRight'], ok: ['Enter', 'NumpadEnter'], d: ['Numpad1', 'Numpad2', 'Numpad3'] },
  ];
  for (let pi = 0; pi < S.np; pi++) {
    const m = maps[pi]; if (r.voto[pi] !== null) continue;
    if (m.l.includes(code)) { r.cur[pi] = (r.cur[pi] + n - 1) % n; som('menu_mover', W / 2); }
    if (m.r.includes(code)) { r.cur[pi] = (r.cur[pi] + 1) % n; som('menu_mover', W / 2); }
    if (m.ok.includes(code)) rotaVota(pi, r.cur[pi]);
    const di = m.d.indexOf(code) % 3; if (m.d.includes(code) && di < n) rotaVota(pi, di);
  }
}
function rotaClick(g) {
  const r = S.rotaSel; if (!r) return;
  for (const c of rotaLayout().cards) if (g.x > c.x && g.x < c.x + c.w && g.y > c.y && g.y < c.y + c.h) {
    const pi = r.voto.findIndex(v => v === null); // toque/clique vota pelo primeiro jogador que ainda não votou
    if (pi >= 0) rotaVota(pi, c.j);
  }
}
// começa a fase seguinte no caminho escolhido
function iniciarFase(tipo, cena) {
  S.phase++; skinOnPhase(S.phase); S.phaseT = 0; S.bossSpawned = false; S.spawnT = 1.5;
  S.eliteFeito = false; S.elitesFeitos = 0; S.elite = null; S.baus = [];
  S.rota = tipo; S.scene = cena; S.bausRota = 0;
  S.enemies = []; S.ebullets = []; S.hazards = [];
  S.mode = 'play';
  S.banner = { t: 2.5, text: 'Fase ' + S.phase + ' · ' + SCENES[S.scene].name + (tipo !== 'normal' ? ' · ' + ROTA.tipos[tipo].nome : '') };
  impEntrada(); // naves descem do céu
  if (!eliteTempos().length) S.eliteFeito = true;
  if (tipo === 'oficina') openOficina();
  else if (tipo === 'loja') openLoja();
}
// elites e baús da fase conforme o caminho (chamado no step)
function rotaPasso() {
  const ts = eliteTempos(), L = faseLen();
  const n = S.elitesFeitos || 0;
  if (n < ts.length && S.phaseT >= L * ts[n] && !eliteVivo()) spawnElite();
  const baus = rotaTipo().baus || [];
  const b = S.bausRota || 0;
  if (b < baus.length && S.phaseT >= L * baus[b]) {
    S.bausRota = b + 1;
    (S.baus = S.baus || []).push({ x: W * (.25 + .5 * Math.random()), y: -20, t: 0 });
    S.banner = { t: 2, text: 'Um baú caiu do céu!' }; som('conquista', W / 2);
  }
}
// prêmio extra (Rota do Perigo) ou compra da Loja: escolha de chefão sem passar de fase
function openRewardExtra(motivo) {
  S.mode = 'reward';
  S.sel = { kind: 'boss', extra: motivo, lock: .6, cur: [0, 0], opts: S.players.map(p => p.alive ? bossOpts(p) : null), done: S.players.map(p => !p.alive) };
}

// ---------- Oficina ----------
function oficinaOpts(p) {
  const grupo = SHIPS[p.ship].exclusivas || '';
  const grupoDa = d => d.pirata ? 'pirata' : d.fenix ? 'fenix' : d.hypnos ? 'hypnos' : '';
  const owned = p.weapons.map(w => w.type);
  const livres = Object.keys(WEAPONS).filter(t => !owned.includes(t) && !WEAPONS[t].ship && grupoDa(WEAPONS[t]) === grupo);
  const trocaveis = p.weapons.filter(w => !WEAPONS[w.type].ship);
  const o = [];
  for (const w of pick(trocaveis, 1)) if (livres.length) {
    const nova = pick(livres, 1)[0];
    o.push({ kind: 'troca', w, nova, name: 'Trocar ' + WEAPONS[w.type].name + ' por ' + WEAPONS[nova].name, desc: 'A arma nova mantém o bônus de dano e de cadência da antiga.' });
  }
  const alvo = pick(p.weapons, 1)[0];
  o.push({ kind: 'afina', w: alvo, name: 'Afinar ' + WEAPONS[alvo.type].name, desc: 'Dano da arma +' + Math.round(ROTA.afina * 100) + '%.' });
  o.push({ kind: 'nada', name: 'Deixar como está', desc: 'Voar sem mexer nas armas.' });
  return o;
}
function openOficina() {
  S.mode = 'levelup';
  S.sel = { kind: 'oficina', lock: .45, cur: [0, 0], opts: S.players.map(p => p.alive ? oficinaOpts(p) : null), done: S.players.map(p => !p.alive) };
}
function oficinaAplica(p, o) {
  if (o.kind === 'troca') {
    const i = p.weapons.indexOf(o.w); if (i < 0) return;
    const n = newWeapon(o.nova); n.dmgM = o.w.dmgM; n.cdM = o.w.cdM; n.lvl = o.w.lvl;
    p.weapons[i] = n;
  } else if (o.kind === 'afina') o.w.dmgM *= 1 + ROTA.afina;
}

// ---------- Loja da Ilha ----------
function lojaPreco(it) { return Math.round(it.preco * Math.pow(ROTA.aumento, (S.loja.compras[it.id] || 0))); }
function openLoja() {
  S.mode = 'loja';
  S.loja = { cur: 0, lock: .5, compras: {}, msg: null };
}
function lojaComprar(j) {
  const L = S.loja; if (!L || L.lock > 0) return;
  if (j >= ROTA.loja.length) { lojaSair(); return; }
  const it = ROTA.loja[j], preco = lojaPreco(it);
  if ((S.moedas || 0) < preco) { L.msg = { t: 1.5, text: 'Moedas insuficientes' }; som('menu_voltar', W / 2); return; }
  S.moedas -= preco; L.compras[it.id] = (L.compras[it.id] || 0) + 1;
  const vivos = S.players.filter(p => p.alive);
  if (it.id === 'reparo') for (const p of vivos) { p.hp = p.maxHp; p.sh = p.maxSh; }
  else if (it.id === 'ima') for (const p of vivos) p.mag *= 1.5;
  else if (it.id === 'dobro') S.bauPend = (S.bauPend || 0) + 1;
  else if (it.id === 'forte') S.fortePend = (S.fortePend || 0) + 1;
  L.msg = { t: 1.5, text: it.nome + ' comprado!' + (it.id === 'dobro' || it.id === 'forte' ? ' (escolha ao sair)' : '') };
  som('conquista', W / 2);
}
function lojaSair() { S.loja = null; S.mode = 'play'; som('menu_ok', W / 2); }
function stepLoja(dt) {
  const L = S.loja; if (L.lock > 0) L.lock -= dt;
  if (L.msg) { L.msg.t -= dt; if (L.msg.t <= 0) L.msg = null; }
}
function lojaKey(code) {
  const L = S.loja; if (!L || L.lock > 0) return;
  const n = ROTA.loja.length + 1;
  if (['KeyA', 'ArrowLeft', 'KeyW', 'ArrowUp'].includes(code)) { L.cur = (L.cur + n - 1) % n; som('menu_mover', W / 2); }
  if (['KeyD', 'ArrowRight', 'KeyS', 'ArrowDown'].includes(code)) { L.cur = (L.cur + 1) % n; som('menu_mover', W / 2); }
  if (['Space', 'Enter', 'NumpadEnter'].includes(code)) lojaComprar(L.cur);
  if (code === 'Escape') lojaSair();
  const d = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'].indexOf(code); if (d >= 0) { L.cur = d; lojaComprar(d); }
}
function lojaClick(g) {
  for (const c of lojaLayout().cards) if (g.x > c.x && g.x < c.x + c.w && g.y > c.y && g.y < c.y + c.h) { S.loja.cur = c.j; lojaComprar(c.j); }
}
