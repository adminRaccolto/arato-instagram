// Aula 24: nota de fornecedor lançada à mão (layout novo, dock). NF 1234 série 1 da Agro Insumos Exemplo Ltda, vinculada ao
// pedido 645, R$ 6.500,00, boleto 10/01/2027, Compra de Defensivos, Agropecuária Boa Esperança, Safra 2026/2027, Soja 26/27
// Boa Esperança; item Herbicida Exemplo 480, 200 L a R$ 32,50, Barracão de Insumos; Processar NF. Dados fiscais fictícios
// (autorizados: a Raccolto é base local). A lista "Consumir previsão" (salários com nomes) não é aberta. Locução audio24/f1..f15.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [10.56, 2.21, 2.03, 2.30, 9.08, 12.83, 11.85, 9.59, 10.40, 23.23, 4.78, 17.78, 9.71, 2.30, 6.14, 8.18];
const PARTE = process.env.PARTE || 'A';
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
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  let valores = {};

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil0 = (Date.now() - t0) / 1000;

  if (PARTE === 'B') {
    await p.goto('https://web.arato.agr.br/fiscal/documentos', { waitUntil: 'networkidle' }); await pausa(p, 2500);
  }
  const inicioB = (Date.now() - t0) / 1000;
  if (PARTE === 'B') {
    await fala(15, async () => { await pausa(p, 800); await tenta(p.getByText('Agro Insumos Exemplo Ltda')); await pausa(p, 1500); await tenta(p.getByText('Processada').first()); await pausa(p, 1500); await clicar(p, dock('Comercial & Logística'), 300); await clicar(p, dock(/^Relatórios$/), 400); await clicar(p, dock(/^Posição de Insumos$/), 400); });
    await fala(16, async () => { await pausa(p, 1200); const fz = V(p.locator('select').filter({ has: p.locator('option', { hasText: 'Fazenda Boa Esperança' }) })); await escolher(p, fz, { label: 'Fazenda Boa Esperança' }, 800); await pausa(p, 1500); await tenta(p.getByText('Herbicida Exemplo 480')); await pausa(p, 1500); await tenta(p.locator('tr').filter({ hasText: 'Herbicida Exemplo 480' }).getByText(/200/).first()); });
  } else {
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 8000); await moverPara(p, dock('Documentos Fiscais')); });
  await fala(2, async () => { await clicar(p, dock('Documentos Fiscais'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Entradas$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Notas de Fornecedores'), 500); });
  await fala(5, async () => { await pausa(p, 2000); await tenta(p.getByRole('button', { name: /Sincronizar SIEG/ })); await pausa(p, 2000); await clicar(p, V(p.getByRole('button', { name: /Nova NF de Produtos/ })), 1200); });
  await fala(6, async () => { for (const t of ['XML', 'Chave / Leitor', 'Sieg / API']) { await tenta(m().getByRole('button', { name: new RegExp(t.replace('/', '\\/')) })); await pausa(p, 700); } await clicar(p, V(m().getByRole('button', { name: /Manual/ })), 1200); await tenta(m().locator('select').first()); });
  await fala(7, async () => { await clicar(p, V(m().getByText('— Sem pedido vinculado —')), 2500); await pausa(p, 800); await clicar(p, V(m().getByText(/PC 645/)), 1200); for (let k = 0; k < 20 && !(await m().getByText(/Vencimento: 10\/01\/2027/).count()); k++) await pausa(p, 500); await tenta(m().getByText(/Vencimento: 10\/01\/2027/)); });
  await fala(8, async () => { await digita(V(m().locator('input').nth(0)), '1234', 1500, 200); await tenta(m().getByPlaceholder('dd/mm/aaaa').first()); await pausa(p, 1200); await tenta(m().getByPlaceholder('dd/mm/aaaa').nth(1)); });
  await fala(9, async () => {
    const nome = V(m().getByText(/^Nome do emitente/)).locator('xpath=following::input[1]');
    for (let k = 0; k < 30 && !(await nome.inputValue().catch(() => '')); k++) await pausa(p, 500);
    if (await nome.inputValue().catch(() => '')) { await tenta(m().getByText('Agro Insumos Exemplo Ltda', { exact: true })); await pausa(p, 1500); }
    else { avisos.push('emitente escolhido no cadastro'); await clicar(p, V(m().getByText('Selecionar do cadastro…')), 1500); await p.keyboard.type('Agro Ins', { delay: 40 }); await pausa(p, 900); await p.getByText('Agro Insumos Exemplo Ltda', { exact: true }).filter({ visible: true }).last().click(); await pausa(p, 800); }
    await digita(V(m().getByText(/^Valor Produtos/)).locator('xpath=following::input[1]'), '6500,00', 1500, 160);
  });
  await fala(10, async () => {
    await escolher(p, sel('A Prazo — Boleto'), { label: 'A Prazo — Boleto' }, 2500);
    const vc = m().getByPlaceholder('dd/mm/aaaa').nth(2); await clicar(p, vc, 800); await p.keyboard.press('Control+A'); await vc.pressSequentially('10012027', { delay: 120 });
    await clicar(p, V(m().getByText('— nenhuma —')), 1500); await p.keyboard.type('DEFENS', { delay: 90 }); await pausa(p, 700); await clicar(p, V(m().getByText('2.01.01.01.001 — COMPRA DE DEFENSIVOS')), 600);
    await escolher(p, sel('Agropecuária Boa Esperança'), { label: 'Agropecuária Boa Esperança' }, 2000);
    await tenta(sel('Safra 2031/2032')); await pausa(p, 1200);
    await escolher(p, sel('Soja 26/27 Boa Esperança'), { label: 'Soja 26/27 Boa Esperança' }, 1500);
  });
  await p.screenshot({ path: `${SAIDA}/aula24-cab.png` });
  await fala(11, async () => { const s = V(m().getByRole('button', { name: /Próximo: Itens/ })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  if (SALVAR) {
    await fala(12, async () => {
      await pausa(p, 1500);
      if (await m().getByText(/Total itens: R\$ 6\.500,00/).count()) { avisos.push('itens vieram do pedido'); await tenta(m().getByText(/Herbicida Exemplo 480/)); await pausa(p, 3000); await tenta(m().getByText(/Total itens/)); valores = { veio: 'pedido' }; return; }
      const DS = V(m().getByPlaceholder('Descrição na NF')); await clicar(p, DS, 500); await p.keyboard.press('Control+A'); await DS.pressSequentially('HERBICIDA EXEMPLO 480', { delay: 60 });
      await clicar(p, V(m().getByText('— catálogo —')), 800); await p.keyboard.type('Herb', { delay: 100 }); await pausa(p, 800); await clicar(p, p.getByText(/^Herbicida Exemplo 480/).filter({ visible: true }).last(), 600);
      const U = V(m().getByPlaceholder('UN')); await clicar(p, U, 600); await p.keyboard.press('Control+A'); await U.pressSequentially('L', { delay: 100 });
      const Q = V(m().getByPlaceholder('0,000')); await clicar(p, Q, 800); await p.keyboard.press('Control+A'); await Q.pressSequentially('200', { delay: 160 });
      const VU = V(m().getByPlaceholder('0,00')); await clicar(p, VU, 800); await p.keyboard.press('Control+A'); await VU.pressSequentially('32,50', { delay: 160 });
      await m().getByText('Associação de produtos').first().click({ force: true }); await pausa(p, 500);
      valores = { q: await Q.inputValue(), vu: await VU.inputValue() };
    });
    await fala(13, async () => { await escolher(p, sel('Barracão de Insumos'), { label: 'Barracão de Insumos — insumo_fazenda' }, 2500); await tenta(m().getByText(/Total itens/)); await pausa(p, 2500); await tenta(m().getByText(/item\(s\) → estoque insumo/)); });
    await p.screenshot({ path: `${SAIDA}/aula24-itens.png` });
    await fala(14, async () => { await clicar(p, V(m().getByRole('button', { name: /Processar NF/ })), 600); await conf(); });
    await fala(15, async () => { await pausa(p, 2000); await tenta(p.getByText('Agro Insumos Exemplo Ltda')); await pausa(p, 1500); await tenta(p.getByText('Processada').first()); });
  }
  }
  await p.screenshot({ path: `${SAIDA}/aula24${PARTE}-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula24${PARTE}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil: PARTE === 'B' ? inicioB : inicioUtil0, marcas, avisos, valores, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil: PARTE === 'B' ? inicioB : inicioUtil0, n: marcas.length, avisos, valores }));
})();
