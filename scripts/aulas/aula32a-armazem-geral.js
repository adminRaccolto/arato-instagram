// Aula 32, parte A: cadastrar armazém geral fictício com depósito vinculado. Cadastros → Cadastros — Entidades →
// Pessoas e Entidades → + Nova Pessoa: "Armazém Geral Exemplo Ltda", CNPJ 55.666.777/0001-30, IE 13765432104 (fictícios),
// Fornecedor + "Criar depósito de armazém vinculado", Rodovia Exemplo, Km 5, Distrito Industrial, Nova Mutum/MT, IBGE 5106224.
// Não usa o botão Buscar (consulta CNPJ). Locução audio32a (f2 e f3 da Aula 31a). SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '8.46,1.88,2.64,2.12,1.72,9.01,8.07,5.98,2.53').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.dismiss());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 400); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CAD = () => V(p.getByText('Cadastros', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').nth(i);
  const digita = async (loc, txt, antes = 400, delay = 90) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CAD()); });
  await fala(2, async () => { await clicar(p, CAD(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Cadastros — Entidades'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Pessoas e Entidades'), 400); });
  await fala(5, async () => { await pausa(p, 1000); await fecha(); await clicar(p, V(p.getByRole('button', { name: /Nova Pessoa/ })), 500); });
  await fala(6, async () => { await pausa(p, 800); await digita(I(0), 'Armazém Geral Exemplo Ltda', 400, 60); await digita(V(m().getByPlaceholder('00.000.000/0001-00')), '55666777000130', 400, 90); await digita(V(m().getByPlaceholder('Preenche automaticamente ao buscar CNPJ')), '13765432104', 400, 80); });
  await fala(7, async () => { await centro(I(6)); await clicar(p, I(6), 500); await pausa(p, 700); await clicar(p, I(7), 800); await pausa(p, 800); await tenta(m().getByText('(para registrar produção guardada neste local)')); });
  await fala(8, async () => { await digita(I(13), 'Rodovia Exemplo, Km 5', 300, 35); await digita(I(14), 'S/N', 200, 50); await digita(I(16), 'Distrito Industrial', 200, 35); await digita(I(17), 'Nova Mutum', 200, 40); await digita(I(18), '5106224', 200, 60); });
  await p.screenshot({ path: `${SAIDA}/aula32a-form.png` });
  await fala(9, async () => { const s = V(m().getByRole('button', { name: 'Salvar', exact: true })); await centro(s); if (SALVAR) { await clicar(p, s, 500); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else await moverPara(p, s); });
  await p.screenshot({ path: `${SAIDA}/aula32a-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula32a-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
