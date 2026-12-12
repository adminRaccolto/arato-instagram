// Aula 29: contrato de venda de grãos (layout novo, dock). Comercial & Logística → Comercialização → Contratos de Grãos →
// + Novo Contrato: Safra 2026/2027, Venda, Confirmado, Agropecuária Boa Esperança → Trading Exemplo S.A. (comprador fictício
// cadastrado antes), entrega 30/04/2027, pagamento 15/05/2027, preço fixo R$, CFOP 5101, sem frete, Soja 10.000 sc a R$ 118,00
// = R$ 1.180.000,00. A lista de compradores (empresas reais) só aparece já filtrada. Locução audio29/f1..f13 (f2 da Aula 22).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [11.98, 2.77, 2.03, 2.92, 10.23, 7.80, 13.81, 8.40, 9.51, 12.91, 15.18, 1.89, 11.04];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  const trig = () => V(m().getByText('— selecione —', { exact: true }));
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1500); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 9500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 500); });
  await fala(3, async () => { await clicar(p, dlg('Comercialização'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Contratos de Grãos'), 400); });
  await fala(5, async () => { await pausa(p, 2000); await tenta(p.getByText(/^Volume$/).first()); await pausa(p, 1200); await tenta(p.getByText(/^Saldo$/).first()); await pausa(p, 1200); await tenta(p.getByText('ARR-SOJ-2027-E0F8').first()); await pausa(p, 1800); await clicar(p, V(p.getByRole('button', { name: /Novo Contrato/ })), 800); });
  await fala(6, async () => { await pausa(p, 1000); await tenta(m().getByRole('button', { name: /Selecionar PDF/ })); });
  await fala(7, async () => { await tenta(sel('Safra 2031/2032')); await pausa(p, 1500); await escolher(p, sel('Barter'), { label: 'Venda' }, 2000); await pausa(p, 1500); await clicar(p, V(m().getByText('Confirmado', { exact: true })), 1500); });
  await fala(8, async () => {
    await clicar(p, trig(), 600); await p.keyboard.type('Agropec', { delay: 60 }); await pausa(p, 600); await clicar(p, p.getByText('Agropecuária Boa Esperança', { exact: true }).filter({ visible: true }).last(), 400);
    await clicar(p, trig(), 900); await p.keyboard.type('Trading', { delay: 40 }); await pausa(p, 700); await clicar(p, p.getByText('Trading Exemplo S.A.', { exact: true }).filter({ visible: true }).last(), 400);
  });
  await fala(9, async () => { const D = m().getByPlaceholder('dd/mm/aaaa'); await digita(D.nth(1), '30042027', 1500, 140); await digita(D.nth(2), '15052027', 1500, 140); });
  await fala(10, async () => { await tenta(sel('A fixar / Basis')); await pausa(p, 1200); await tenta(sel('US$ — Dólar')); await pausa(p, 1000); await escolher(p, sel('selecione a natureza'), { label: 'Venda de Produção — Intraestadual / Produtor Rural PF (CFOP 5101)' }, 1500); await escolher(p, sel('Sem frete'), { label: 'Sem frete' }, 2000); });
  await fala(11, async () => { await tenta(sel('Algodão em Pluma')); await pausa(p, 1500); await digita(V(m().getByPlaceholder('0 sc')), '10000', 1200, 200); await digita(V(m().getByPlaceholder('0,0000')), '1180000', 1500, 180); await m().getByText('Itens do Contrato').first().click({ force: true }); await pausa(p, 1200); await tenta(m().getByText(/Valor Total: R\$ 1\.180\.000,00/).last()); });
  await p.screenshot({ path: `${SAIDA}/aula29-contrato.png` });
  await fala(12, async () => { await clicar(p, V(m().getByRole('button', { name: 'Salvar Contrato' })), 500); await conf(); });
  await fala(13, async () => { await pausa(p, 2000); const r = V(p.locator('tr').filter({ hasText: 'Trading Exemplo' })); await tenta(r.getByText('Trading Exemplo S.A.').first()); await pausa(p, 2000); await tenta(r.getByText(/10\.000 sc/).last()); await pausa(p, 2000); await tenta(r.getByRole('button', { name: 'Faturar' })); await pausa(p, 1200); await tenta(r.getByRole('button', { name: 'Encerrar' })); });
  await p.screenshot({ path: `${SAIDA}/aula29-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula29-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
