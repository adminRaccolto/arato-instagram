// Aula 25: regras de classificação automática de notas (layout novo, dock). Documentos Fiscais → Classificação → Regras:
// lista vazia → Padrões Arato (28 regras por NCM) → + Nova Regra "Herbicidas da Agro Insumos Exemplo" (NF Produto, NCM 3808.93,
// CNPJ de teste 11.222.333/0001-81, categoria Defensivos, operação 2.01.01.01.001 Compra de Defensivos) → Criar Regra.
// Locução audio25/f1..f12 (f2 da Aula 24).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [13.96, 2.21, 2.60, 2.86, 9.38, 10.66, 3.58, 13.40, 16.91, 9.46, 2.00, 12.19];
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
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const digita = async (loc, txt, antes = 500, delay = 110) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };
  const conf = async () => { await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); await pausa(p, 1200); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 11500); await moverPara(p, V(p.getByText('Documentos Fiscais', { exact: true }))); });
  await fala(2, async () => { await clicar(p, V(p.getByText('Documentos Fiscais', { exact: true })), 500); });
  await fala(3, async () => { await clicar(p, dlg(/^Classificação$/), 500); });
  await fala(4, async () => { await clicar(p, dlg('Regras de Classificação Automática'), 500); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.getByText('Nenhuma regra criada ainda')); await pausa(p, 3500); await clicar(p, V(p.getByRole('button', { name: /Carregar Padrões Arato/ })), 1000); await conf(); });
  await fala(6, async () => { await pausa(p, 1500); for (const t of ['Herbicidas', 'MAP — Monoamônio Fosfato', 'Calcário Agrícola', 'Sementes de Soja']) { await tenta(p.locator('tbody tr').filter({ hasText: t }).getByText(t, { exact: true })); await pausa(p, 1300); } await tenta(p.locator('tbody tr').first().getByRole('button', { name: 'Editar' })); });
  await fala(7, async () => { await p.mouse.wheel(0, -3000); await pausa(p, 500); await clicar(p, V(p.getByRole('button', { name: /Nova Regra/ })), 600); });
  await fala(8, async () => { await pausa(p, 800); await tenta(m().getByRole('button', { name: 'NFS Serviço' })); await pausa(p, 1500); await clicar(p, V(m().getByRole('button', { name: 'NF Produto' })), 800); await tenta(m().getByText(/Produto: o sistema gera o CP/)); });
  await fala(9, async () => {
    await digita(V(m().getByPlaceholder('Ex: Herbicidas — 3808.93')), 'Herbicidas da Agro Insumos Exemplo', 1200, 60);
    await digita(V(m().getByPlaceholder('3808.93', { exact: true })), '3808.93', 2000, 160);
    await digita(V(m().getByPlaceholder('00.000.000/0000-00')), '11222333000181', 1500, 110);
    await tenta(m().getByPlaceholder('Ex: GLIFOSATO, UREIA, NPK'));
  });
  await fala(10, async () => { const S = i => m().locator('select').nth(i); await escolher(p, S(0), { label: 'Defensivos' }, 1500); await pausa(p, 600); const v = await S(1).evaluate(e => [...e.options].find(o => o.text.startsWith('2.01.01.01.001')).value); await escolher(p, S(1), { value: v }, 1500); await tenta(m().getByText('Regra ativa')); });
  await p.screenshot({ path: `${SAIDA}/aula25-regra.png` });
  await fala(11, async () => { await clicar(p, V(m().getByRole('button', { name: 'Criar Regra' })), 600); await conf(); });
  await fala(12, async () => { await pausa(p, 1500); const r = V(p.locator('tbody tr').filter({ hasText: 'Herbicidas da Agro Insumos Exemplo' })); await tenta(r.getByText('Herbicidas da Agro Insumos Exemplo')); await pausa(p, 2500); await tenta(r.getByText(/^0$/).first()); await pausa(p, 2500); await p.mouse.wheel(0, -3000); await moverPara(p, V(p.getByText('Documentos Fiscais', { exact: true }))); });
  await p.screenshot({ path: `${SAIDA}/aula25-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula25-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
