// ---------- Rota da campanha (desde 1.2.0; Rafael, 28/11/2026) ----------
// Depois de cada chefão a dupla escolhe o caminho da próxima fase. Comportamento em js/telas/rota.js, desenho em js/visual/rota.js.
const ROTA = {
  caminhos: 3,                 // quantos caminhos aparecem (um é sempre o normal)
  tipos: {
    normal:  { nome: 'Caminho normal',  desc: 'Uma fase como sempre, com 1 elite no meio.', elites: [ELITE.quando], cor: '#7fb4e0' },
    tesouro: { nome: 'Ilha do Tesouro', desc: 'Menos inimigos e 2 baús caindo do céu. Sem elite.', elites: [], ondas: .6, baus: [.3, .65], cor: '#f0c040' },
    perigo:  { nome: 'Rota do Perigo',  desc: 'Inimigos 40% mais fortes e 2 elites. Prêmio extra no chefão!', elites: [.35, .7], vida: 1.4, premioExtra: true, cor: '#ff6a5a' },
    oficina: { nome: 'Oficina',         desc: 'Antes de voar, troque ou afine uma arma. Fase curta, sem elite.', elites: [], tempo: 40, cor: '#9ad0a0' },
    loja:    { nome: 'Loja da Ilha',    desc: 'Gaste as moedas da dupla antes de voar. 1 elite no meio.', elites: [ELITE.quando], cor: '#c79aff' },
  },
  sorteio: { tesouro: 1, perigo: 1, oficina: .8, loja: 1 }, // chance de cada caminho especial aparecer
  votoSorteio: 1.2,            // segundos da roleta quando cada jogador vota num caminho diferente
  moedas: { abate: 1, elite: 25, chefao: 40 }, // moedas da dupla (aparecem no topo da tela)
  afina: .25,                  // Oficina: +25% de dano na arma afinada
  // Loja: preço inicial; cada compra do mesmo item deixa o próximo 50% mais caro (na mesma loja)
  loja: [
    { id: 'reparo', nome: 'Reparo total',     desc: 'Vida e escudo cheios para a dupla.', preco: 20 },
    { id: 'ima',    nome: 'Ímã de cristais',  desc: 'Ímã de XP +50% para a dupla.', preco: 30 },
    { id: 'dobro',  nome: 'Melhoria em dobro', desc: 'Cada jogador escolhe 1 melhoria, valendo 2×.', preco: 45 },
    { id: 'forte',  nome: 'Arma ou melhoria forte', desc: 'Cada jogador escolhe uma recompensa de chefão.', preco: 90 },
  ],
  aumento: 1.5,
};
