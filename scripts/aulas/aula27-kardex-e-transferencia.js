// Aula 27: Kardex e transferência entre fazendas (layout novo, dock). Kardex do Diesel S10 Exemplo de 01/09/2026 até hoje
// (saldo inicial, ajuste de inventário para 4.000 L, abastecimento de 300 L = 3.700 L). Transferência: Fazenda Boa Esperança /
// Barracão de Insumos → Raccolto / DEPOSITO RACCOLTO, CFOP 5152, Semente de Soja Exemplo 1.000 kg a R$ 6,00, salva como rascunho
// (NÃO emite a NF de remessa). Locução audio27/f1..f15 (f2, f3 da Aula 22).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [9.76, 2.77, 1.77, 2.64, 11.63, 18.87, 5.34, 1.48, 2.74, 1.93, 14.40, 7.42, 10.10, 2.61, 13.55];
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
  const dock = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const dockBase = t => V(p.getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const S = i => m().locator('select').nth(i);
  const porTexto = async (sel, re, antes) => { const v = await sel.evaluate((e, r) => { const o = [...e.options].find(o => new RegExp(r).test(o.text)); return o ? o.value : null; }, re.source); await escolher(p, sel, { value: v }, antes); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 7500); await moverPara(p, dockBase('Comercial & Logística')); });
  await fala(2, async () => { await clicar(p, dockBase('Comercial & Logística'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Relatórios$/), 400); });
  await fala(4, async () => { await clicar(p, dock(/Kardex/), 400); });
  await fala(5, async () => {
    await pausa(p, 1200); const bp = V(p.getByPlaceholder('Buscar produto…')); await clicar(p, bp, 800); await bp.pressSequentially('Diesel S10 Ex', { delay: 90 }); await pausa(p, 900);
    await clicar(p, p.getByText('Diesel S10 Exemplo', { exact: true }).filter({ visible: true }).last(), 500);
    const di = p.getByPlaceholder('dd/mm/aaaa').first(); await clicar(p, di, 1200); await p.keyboard.press('Control+A'); await di.pressSequentially('01092026', { delay: 120 });
    await tenta(p.getByPlaceholder('dd/mm/aaaa').nth(1)); await pausa(p, 800);
    await clicar(p, V(p.getByRole('button', { name: /Gerar Kardex/ })), 800);
  });
  await fala(6, async () => { await pausa(p, 1500); for (const t of [/^estoque_inicial$/, /^Ajuste de Inventário$/, /^Abastecimento$/]) { await tenta(p.getByText(t)); await pausa(p, 2200); } await tenta(p.getByText(/TOTAIS DO PERÍODO/)); await pausa(p, 1500); await tenta(p.getByText('3.700').last()); });
  await p.screenshot({ path: `${SAIDA}/aula27-kardex.png` });
  await fala(7, async () => { await pausa(p, 2500); await clicar(p, dockBase('Comercial & Logística'), 500); });
  await fala(8, async () => { await clicar(p, dock('Estoque'), 300); });
  await fala(9, async () => { await clicar(p, dock('Transferência entre Fazendas'), 400); });
  await fala(10, async () => { await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: /Nova Transferência/ })), 300); });
  await fala(11, async () => {
    await escolher(p, S(0), { label: 'Fazenda Boa Esperança' }, 1500); await pausa(p, 600); await porTexto(S(1), /Barracão de Insumos/, 1200);
    await escolher(p, S(2), { label: 'Raccolto' }, 1500); await pausa(p, 600); await porTexto(S(3), /DEPOSITO RACCOLTO/, 1200);
    await tenta(m().getByText(/^CNPJ\/CPF Emitente/)); await pausa(p, 1500); await tenta(m().getByText(/^CNPJ\/CPF Destinatário/));
  });
  await fala(12, async () => { await tenta(m().getByPlaceholder('dd/mm/aaaa')); await pausa(p, 1500); await tenta(S(4)); await pausa(p, 1500); await tenta(m().getByText(/Entrada automática no destino/)); });
  await fala(13, async () => {
    await clicar(p, m().getByText('— Selecione —').last(), 800); await p.keyboard.type('Semente de S', { delay: 80 }); await pausa(p, 900);
    await clicar(p, p.getByText(/^Semente de Soja Exemplo/).filter({ visible: true }).last(), 500);
    const q = V(m().getByPlaceholder('0,000')); await clicar(p, q, 1000); await q.pressSequentially('1000', { delay: 180 }); const cu = V(m().getByPlaceholder('0,0000')); await clicar(p, cu, 800); await p.keyboard.press('Control+A'); await cu.pressSequentially('6,00', { delay: 180 });
    await m().getByText('Itens da Transferência').first().click({ force: true }); await pausa(p, 800); await tenta(m().getByText(/^R\$ ?[\d.]+,\d\d$/).last());
  });
  await p.screenshot({ path: `${SAIDA}/aula27-transf.png` });
  await fala(14, async () => {
    const s = V(m().getByRole('button', { name: 'Salvar Transferência' }));
    if (SALVAR) { await clicar(p, s, 600); await pausa(p, 1500); for (let k = 0; k < 3; k++) { const c = p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true }); if (!await c.count()) break; await moverPara(p, c.first()); await c.first().click({ force: true }); await pausa(p, 2000); } }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  });
  await fala(15, async () => { await pausa(p, 1500); const r = V(p.locator('tbody tr').filter({ hasText: 'Rascunho' })); await tenta(r.getByText('Rascunho')); await pausa(p, 2500); await tenta(r.getByRole('button', { name: 'Emitir NF' })); await pausa(p, 3000); await tenta(V(p.locator('tbody tr').filter({ hasText: 'Cancelada' })).getByText('Cancelada')); });
  await p.screenshot({ path: `${SAIDA}/aula27-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula27-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
