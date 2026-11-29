// ---------- Habilidades ativas (desde 1.2.0) ----------
// Uma por nave, no único botão do jogo: J1 Espaço · J2 Enter · controle A · celular botão ★ na tela.
// Escolhas do Rafael/Bryan em 25/11/2026. Comportamento em js/naves/habilidades.js; desenho em js/visual/habilidades.js.
// recarga em segundos; dano multiplicado pelo dano do jogador (melhorias de nível).
const HAB = {
  // Falcão (Rafael/Bryan, 29/11/2026; antes: Mergulho de rapina + fúria): solta uma tempestade de penas de aço
  // perseguidoras, cada uma num alvo diferente, e por alguns segundos as penas do tiro normal também perseguem
  falcon:    { nome: 'Tempestade de penas', recarga: 14,
               penas: 16, rajadas: 2, intervalo: .15,      // 2 rajadas de 8 penas
               dano: 12, vel: 520, velMax: 900, giro: 10, vida: 3,
               tempo: 3 },                                 // segundos em que as penas do tiro normal perseguem
  // Bumerangue (Rafael/Bryan, 29/11/2026; antes: Ciclone de lâminas): bumerangues saem da nave em espiral até a borda
  // da tela, cortando inimigos, destruindo tiros inimigos e pegando os cristais de XP pelo caminho
  boomer:    { nome: 'Espiral de bumerangues', recarga: 16, bumerangues: 8, tempo: 3, giro: 5,
               dano: 45, intervalo: .25, tamanho: 26 },     // cada bumerangue acerta o mesmo inimigo a cada 0,25 s
  // Artilheiro: miras em até 8 inimigos e uma chuva de mísseis teleguiados (sobras vão no mais forte / chefão)
  artillery: { nome: 'Bombardeio', recarga: 20, alvos: 8, dano: 14, explosao: 40, vel: 560, mira: .35, intervalo: .05 },
  // Âncora Negra: saraivada de balas de canhão para todos os lados + XP em dobro por 5 s
  pirate:    { nome: 'Saraivada', recarga: 20, rajadas: 3, balas: 16, intervalo: .3, dano: 30, explosao: 30, vel: 470, vida: 1.7,
               xpDobro: 5 },
  // Fênix: baforada em cone de 90° para a frente, até a borda da tela, por 3 s; dano + 3 chamas (fogo máximo)
  phoenix:   { nome: 'Baforada de fogo', recarga: 26, tempo: 3, abertura: Math.PI / 2, dps: 10, tick: .1, chamas: 3 },
  // Hypnos: onda psíquica pela tela toda: os 4 inimigos mais perto viram lacaios (mesmo passando do limite de 4)
  //          e todos ficam tontos (chefão: metade) – assim a habilidade também serve na luta do chefão
  hypnos:    { nome: 'Onda psíquica', recarga: 26, converte: 4, tonto: 1.5, vel: 1500 },
};
