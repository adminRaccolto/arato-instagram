// Aula 24c: conversão de unidade na entrada da nota (pedido do Gino: semente cadastrada em kg, nota em BAG).
// XML fictício (derivado do exemplo anonimizado da 24b): NF 824, Semente de Soja Exemplo TSI BAG 40KG, 50 BAG a R$ 240,00 = R$ 12.000,00.
// Associação ao catálogo Semente de Soja Exemplo (kg) → aviso "NF em BAG ≠ cadastro em kg" → Bag → Kg (manual), total 2.000 kg,
// lote LOTE-EX-2026-01 com 2.000 kg, Barracão de Insumos, Processar NF; depois o Kardex mostra +2.000 kg a R$ 6,00/kg.
// O arquivo fica fora do repositório (XML=caminho). Locução audio24c/f1..f13 (f2-f4 e f8 da Aula 24, f5 da 24b).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const XML = process.env.XML;
const DUR = [13.55, 2.21, 2.03, 2.30, 3.25, 12.14, 13.85, 4.78, 10.69, 13.98, 8.23, 5.85, 11.68];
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
  const dock = t => V(t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  const C = r => V(m().getByText(r)).locator('xpath=following::input[1]');
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 11000); await moverPara(p, dock('Documentos Fiscais')); });
  await fala(2, async () => { await clicar(p, dock('Documentos Fiscais'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Entradas$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Notas de Fornecedores'), 500); });
  await fala(5, async () => { await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Nova NF de Produtos/ })), 600); });
  await fala(6, async () => { await clicar(p, V(m().getByRole('button', { name: /XML/ })), 1500); await pausa(p, 1500); await m().locator('input[type=file]').first().setInputFiles(XML); await pausa(p, 2000); await tenta(C(/^Número da NF/)); await pausa(p, 1200); await tenta(C(/^Valor Produtos/)); });
  await fala(7, async () => {
    if (await m().getByText('Selecionar do cadastro…').filter({ visible: true }).count()) { avisos.push('emitente manual'); await clicar(p, V(m().getByText('Selecionar do cadastro…')), 600); await p.keyboard.type('Agro Ins', { delay: 50 }); await pausa(p, 900); await clicar(p, p.getByText('Agro Insumos Exemplo Ltda', { exact: true }).filter({ visible: true }).last(), 500); }
    else { await tenta(m().getByText('Agro Insumos Exemplo Ltda').first()); await pausa(p, 1200); }
    await escolher(p, sel('A Prazo — Boleto'), { label: 'A Prazo — Boleto' }, 1200);
    await clicar(p, V(m().getByText('— nenhuma —')), 1200); await p.keyboard.type('SEMENTES', { delay: 90 }); await pausa(p, 700); await clicar(p, V(m().getByText('2.01.01.01.003 — COMPRA DE SEMENTES')), 500);
    await escolher(p, sel('Agropecuária Boa Esperança'), { label: 'Agropecuária Boa Esperança' }, 1200);
    await escolher(p, sel('Soja 26/27 Boa Esperança'), { label: 'Soja 26/27 Boa Esperança' }, 1200);
  });
  await fala(8, async () => { await clicar(p, V(m().getByRole('button', { name: /Próximo: Itens/ })), 700); await conf(); for (let k = 0; k < 20 && !/Passo 2/.test(await m().innerText().catch(() => '')); k++) await pausa(p, 500); });
  await fala(9, async () => {
    await pausa(p, 1000); await tenta(V(m().getByPlaceholder('Descrição na NF'))); await pausa(p, 1200);
    await clicar(p, V(m().getByText('— catálogo —')), 800); await p.keyboard.type('Semente de S', { delay: 80 }); await pausa(p, 800); await clicar(p, p.getByText(/^Semente de Soja Exemplo/).filter({ visible: true }).last(), 500);
    await pausa(p, 1200); await tenta(m().getByText(/NF em BAG/));
  });
  await p.screenshot({ path: `${SAIDA}/aula24c-aviso.png` });
  await fala(10, async () => { await tenta(sel('Conversão manual')); await pausa(p, 2500); await escolher(p, sel('Conversão manual'), { label: 'Bag → Kg (manual)' }, 1500); await digita(V(m().getByPlaceholder('Total em kg')), '2000', 2500, 200); await pausa(p, 800); });
  await fala(11, async () => { await digita(V(m().getByPlaceholder('Ex: LS2025-001')), 'LOTE-EX-2026-01', 1200, 60); await digita(V(m().getByPlaceholder('kg', { exact: true })), '2000', 1000, 180); });
  await p.screenshot({ path: `${SAIDA}/aula24c-itens.png` });
  await fala(12, async () => { await escolher(p, sel('Barracão de Insumos'), { label: 'Barracão de Insumos — insumo_fazenda' }, 1200); await clicar(p, V(m().getByRole('button', { name: /Processar NF/ })), 1000); await conf(); for (let k = 0; k < 90 && await m().count(); k++) await pausa(p, 500); });
  const fimProc = (Date.now() - t0) / 1000;
  await p.goto('https://web.arato.agr.br/estoque/kardex', { waitUntil: 'networkidle' }); await pausa(p, 1500);
  const bp = V(p.getByPlaceholder('Buscar produto…')); await bp.click(); await bp.pressSequentially('Semente de S', { delay: 40 }); await pausa(p, 900);
  await p.getByText('Semente de Soja Exemplo', { exact: true }).filter({ visible: true }).last().click(); await pausa(p, 400);
  const di = p.getByPlaceholder('dd/mm/aaaa').first(); await di.click(); await p.keyboard.press('Control+A'); await di.pressSequentially('01092026', { delay: 30 });
  await V(p.getByRole('button', { name: /Gerar Kardex/ })).click(); await pausa(p, 2500);
  const iniKardex = (Date.now() - t0) / 1000;
  await fala(13, async () => { await pausa(p, 800); const r = V(p.locator('tr').filter({ hasText: 'NF 824' })); await tenta(r); await pausa(p, 2500); await tenta(r.getByText('2.000').first()); await pausa(p, 2500); await tenta(r.getByText('6,00').first()); });
  await p.screenshot({ path: `${SAIDA}/aula24c-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula24c-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fimProc, iniKardex, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
