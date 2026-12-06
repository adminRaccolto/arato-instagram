// Carrossel com foto em tela cheia (estilo aprovado após feedback de 29/10).
// Uso: node scripts/render-foto.js post02  → gera post02/slide-N.jpg (1080x1350)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const uri = (f, t = 'png') => `data:image/${t};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const LOGO = uri('marca/cores/branco/solido/logo_sem_fundo.png');
const M = '#C9921B';
const W = 1080, H = 1350;

// foto, posição do recorte, título (palavras entre * ficam em mostarda), texto de apoio
const posts = {};
posts.post01 = [
  { foto: '1-produtor-lavoura', pos: '50% 40%', titulo: 'Quanto custou *cada saca* que você colheu?', apoio: 'Se precisou abrir três planilhas pra responder, arraste 👉' },
  { foto: '2-colheitadeira', pos: '45% 50%', titulo: 'Máquina de última geração no campo.<br>*Planilha de 2009* no escritório.' },
  { foto: '3-papeis', pos: '50% 50%', titulo: 'A mesma nota digitada *3 vezes.*', apoio: 'Na NF. No estoque. No financeiro.<br>E quem paga o retrabalho é você.' },
  { foto: '4-caminhao-grao', pos: '55% 50%', titulo: 'Quanto da sua safra *já tem dono?*', apoio: 'Contrato, barter, arrendamento. Se você não sabe em 10 segundos, seu sistema está falhando com você.' },
  { foto: '5-produtor-celular', pos: '50% 35%', titulo: 'Sua dívida em dólar *mudou hoje.*<br>Você já sabe quanto?', apoio: 'No Arato, ela é convertida pela PTAX. Sozinha.' },
  { foto: '6-por-do-sol', pos: '60% 50%', final: true, titulo: 'O sistema que *trabalha pelo produtor.*', apoio: 'Feito por quem vive a fazenda. Para produtores de grãos de todo o Brasil.' },
];

posts.post02 = [
  { foto: 'p2-escritorio-noite', pos: '50% 30%', titulo: 'Você trabalha *para o seu sistema?*', apoio: 'No Arato é o contrário.',
    chips: [['#3B82C4', '<b>Azul:</b> o sistema fez sozinho'], [M, '<b>Mostarda:</b> você fez, com um clique']] },
];

// Semana 07/12: carrossel educativo de quarta (roteiro do Gino).
posts.post05 = [
  { foto: 'dc-clareira', pos: '50% 50%', titulo: 'Lucro por talhão *em 5 passos.*', apoio: 'O passo 3 é onde quase todo mundo erra. Arraste 👉' },
  { foto: '3-papeis', pos: '50% 50%', titulo: '1. Lance tudo *uma vez só.*', apoio: 'Nota, estoque e financeiro no mesmo lugar. Informação digitada três vezes vira três números diferentes.' },
  { foto: 'p2-escritorio-noite', pos: '50% 30%', titulo: '2. Separe custo *direto e indireto.*', apoio: 'Direto: semente, adubo, defensivo de cada talhão. Indireto: máquina, mão de obra, administração.' },
  { foto: '2-colheitadeira', pos: '45% 50%', titulo: '3. *Rateie* o indireto por talhão.', apoio: 'Quem joga tudo na fazenda inteira esconde o talhão que dá prejuízo atrás do que dá lucro.' },
  { foto: '4-caminhao-grao', pos: '55% 50%', titulo: '4. Confronte com a *receita da venda.*', apoio: 'O preço que você realmente vendeu, contrato a contrato, e não a cotação do dia.' },
  { foto: '1-produtor-lavoura', pos: '50% 40%', titulo: '5. Olhe *margem*, não produção.', apoio: 'Colher mais não garante lucro. Margem por talhão mostra onde investir e onde cortar.' },
  { foto: '6-por-do-sol', pos: '60% 50%', final: true, titulo: 'Quer o *custo por talhão* sem planilha?', apoio: 'Comente CUSTO que a gente te mostra como fica no Arato.' },
];

// Extra 08/12/2026: Fethab 2 e o custo por saca (contexto, sem valores; sem citar pessoas).
posts.post04 = [
  { foto: '4-caminhao-grao', pos: '55% 50%', titulo: 'Fethab 2 ia acabar em 31/12. *Quanto ele pesa na sua saca?*', apoio: 'O que está em jogo na Assembleia de MT e o que muda no seu custo. Arraste 👉' },
  { foto: '2-colheitadeira', pos: '45% 50%', titulo: 'O que é o *Fethab 2*', apoio: 'Contribuição adicional cobrada em MT sobre a soja, o milho e o algodão que saem da fazenda. Pela lei atual, ela termina em 31 de dezembro de 2026.' },
  { foto: 'dc-tempestade', pos: '50% 85%', titulo: 'Ia acabar. *Agora querem mais dois anos.*', apoio: 'Um projeto quer prorrogar a cobrança até 2028. A votação foi adiada e há audiência pública em 14/12. As entidades do agro defendem o fim em 2026.' },
  { foto: '3-papeis', pos: '50% 50%', titulo: 'Onde ele *pesa no bolso*', apoio: 'Sai em cada carga vendida e entra no custo por saca, junto com frete, Funrural e armazenagem. Pouco por carga, muito na safra inteira.' },
  { foto: 'dc-produtor-preocupado', pos: '50% 35%', titulo: 'Planejar 2027 *sem saber se a cobrança continua*', apoio: 'Erra o custo por saca, erra o preço mínimo de venda e erra o caixa. A decisão sai no escuro.' },
  { foto: '6-por-do-sol', pos: '60% 50%', final: true, titulo: 'Imposto muda. *Seu custo por saca precisa estar na mão.*', apoio: 'Quem conhece o próprio número reage primeiro. Arato. Clareza para decidir.' },
];

// Série "Dinheiro caro" (pilar Momento do agro). Sem valores explícitos: o custo aparece pelo contexto.
posts.post03 = [
  { foto: 'dc-tempestade', pos: '50% 85%', titulo: 'Dinheiro caro *não perdoa* quem decide no escuro.', apoio: 'Câmbio em alta, juros pressionados. O momento pede clareza. Arraste 👉' },
  { foto: 'dc-produtor-preocupado', pos: '50% 45%', titulo: 'O dólar sobe.<br>*Sua dívida sobe junto.*', apoio: 'Você percebe na hora, ou só quando chega o vencimento?' },
  { foto: 'dc-plantadeira', pos: '50% 50%', titulo: 'Com juro alto, *cada decisão errada* custa mais.', apoio: 'Comprar na hora errada. Vender na pressa. Renegociar sem conhecer o próprio caixa.' },
  { foto: 'dc-celular-lavoura', pos: '30% 50%', titulo: 'Clareza é saber *hoje* o que vence amanhã.', apoio: 'Dívida em dólar atualizada pela PTAX, endividamento ano a ano e fluxo de caixa. Tudo num lugar só.' },
  { foto: 'dc-clareira', pos: '50% 50%', final: true, titulo: 'Falta de clareza *custa caro.*', apoio: 'Arato. Clareza para decidir.' },
];

const html = (s, i, n) => {
  const t = s.titulo.replace(/\*(.+?)\*/g, `<em>$1</em>`);
  return `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:${W}px;height:${H}px;overflow:hidden;font-family:'Inter',sans-serif;color:#fff;background:#0B2D50}
.foto{position:absolute;inset:0;background:url(${uri('fotos/unsplash/' + s.foto + '.jpg', 'jpeg')}) ${s.pos}/cover;filter:saturate(1.18) contrast(1.06)}
.sombra{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,22,40,.55) 0%,rgba(6,22,40,0) 22%,rgba(6,22,40,0) 38%,rgba(6,22,40,.82) 68%,rgba(6,22,40,.96) 100%)}
.topo{position:absolute;top:56px;left:72px;right:72px;display:flex;justify-content:space-between;align-items:center}
.topo img{height:54px}
.pag{font-size:26px;font-weight:700;letter-spacing:1px;background:rgba(255,255,255,.16);backdrop-filter:blur(6px);padding:10px 20px;border-radius:999px}
.texto{position:absolute;left:72px;right:72px;bottom:${s.final ? 300 : 96}px}
h1{font-family:'Inter Display','Inter';font-weight:900;font-size:${s.titulo.length > 60 ? 84 : 96}px;line-height:1.02;letter-spacing:-3px;text-shadow:0 4px 30px rgba(0,0,0,.35)}
em{font-style:normal;color:${M}}
p{margin-top:30px;font-size:38px;line-height:1.35;font-weight:500;color:#E8EEF5;max-width:900px}
.chips{margin-top:34px;display:flex;flex-direction:column;gap:16px}
.chip{display:flex;align-items:center;gap:20px;font-size:34px;background:rgba(255,255,255,.12);backdrop-filter:blur(8px);border-radius:18px;padding:20px 28px;width:fit-content}
.chip i{width:30px;height:30px;border-radius:50%;flex:none}
.cta{position:absolute;left:72px;right:72px;bottom:96px;background:${M};border-radius:24px;padding:36px 44px;display:flex;justify-content:space-between;align-items:center}
.cta b{font-size:44px;font-weight:800;line-height:1.1;color:#fff}
.cta span{font-size:30px;font-weight:700;color:#0B2D50;white-space:nowrap}
</style></head><body>
<div class="foto"></div><div class="sombra"></div>
<div class="topo"><img src="${LOGO}">${n > 1 ? `<div class="pag">${i + 1}/${n}</div>` : ''}</div>
<div class="texto"><h1>${t}</h1>${s.apoio ? `<p>${s.apoio}</p>` : ''}${s.chips ? `<div class="chips">${s.chips.map(([c, t]) => `<div class="chip"><i style="background:${c}"></i><span>${t}</span></div>`).join('')}</div>` : ''}</div>
${s.final ? `<div class="cta"><b>Agende uma<br>demonstração</b><span>link na bio 👆</span></div>` : ''}
</body></html>`;
};

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: W, height: H } });
  const nome = process.argv[2] || 'post01', slides = posts[nome];
  fs.mkdirSync(path.join(ROOT, nome), { recursive: true });
  for (let i = 0; i < slides.length; i++) {
    await p.setContent(html(slides[i], i, slides.length));
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(ROOT, nome, `slide-${i + 1}.jpg`), type: 'jpeg', quality: 90 });
  }
  await b.close();
})();
