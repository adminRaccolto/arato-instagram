// Aula 23: pedido de compra (layout novo, dock). Fazenda Boa Esperança, operação 2.01.01.01.001 Compra de Defensivos,
// Safra 2026/2027, vencimento 10/01/2027, Aprovado, fornecedor novo "Agro Insumos Exemplo Ltda" (+ Cadastrar novo, sem CNPJ),
// boleto, Herbicida Exemplo 480, 200 L a R$ 32,50 (R$ 6.500,00). A lista de fornecedores (empresas reais) nunca é aberta.
// Locução audio23/f1..f14 (f2 da Aula 22).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [14.24, 2.77, 1.77, 6.27, 9.46, 14.44, 8.23, 5.98, 10.48, 3.84, 14.84, 7.33, 3.12, 6.99];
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
  const m = () => p.locator('[data-arato-overlay="true"]').first();
  const sub = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').nth(i);
  const fora = async () => { await m().getByText('Novo Pedido de Compra').first().click({ force: true }); await pausa(p, 400); };
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 11500); await moverPara(p, dock('Comercial & Logística')); });
  await fala(2, async () => { await clicar(p, dock('Comercial & Logística'), 500); });
  await fala(3, async () => { await clicar(p, dock('Pedido de Compras'), 400); });
  await fala(4, async () => { await pausa(p, 1500); await tenta(p.locator('select').filter({ hasText: 'Todas as safras' })); await pausa(p, 800); await tenta(p.locator('select').filter({ hasText: 'Todos os status' })); await pausa(p, 800); await tenta(p.locator('select').filter({ hasText: 'Todas as moedas' })); await clicar(p, V(p.getByRole('button', { name: /Novo Pedido/ })), 800); });
  await fala(5, async () => { await escolher(p, I(0), { label: 'Fazenda Boa Esperança' }, 2500); await digita(I(1), 'DEFENS', 1500, 120); await pausa(p, 800); await clicar(p, V(m().getByText('2.01.01.01.001 — COMPRA DE DEFENSIVOS', { exact: true })), 800); });
  await fala(6, async () => { await escolher(p, I(2), { label: 'Safra 2026/2027' }, 1500); await tenta(I(4)); await pausa(p, 2500); await digita(I(6), '10012027', 2500, 150); await fora(); });
  await fala(7, async () => { await escolher(p, I(10), { label: 'Aprovado' }, 3000); });
  await fala(8, async () => { await clicar(p, V(m().getByText('+ Cadastrar novo')), 3000); });
  await fala(9, async () => {
    await digita(V(sub().locator('input').first()), 'Agro Insumos Exemplo Ltda', 1500, 70); await pausa(p, 1500);
    const s = V(sub().getByRole('button', { name: /Salvar e Usar/ }));
    if (SALVAR) { await clicar(p, s, 1500); await conf(); } else { await moverPara(p, s); await pausa(p, 600); await clicar(p, V(sub().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  });
  await fala(10, async () => { await clicar(p, V(m().getByText('Boleto', { exact: true })), 1500); });
  await fala(11, async () => { await digita(V(m().getByPlaceholder('— Selecionar insumo —')), 'Herb', 1500, 150); await pausa(p, 800); await clicar(p, V(m().getByText('Herbicida Exemplo 480 (L)', { exact: true })), 800); await digita(V(m().getByPlaceholder('0', { exact: true })), '200', 1500, 200); await digita(m().getByPlaceholder('0,00', { exact: true }).first(), '32,50', 1200, 200); await fora(); await pausa(p, 600); await tenta(m().getByText(/Total Produtos/)); });
  await p.screenshot({ path: `${SAIDA}/aula23-pedido.png` });
  await fala(12, async () => { for (const t of ['Desconto / Juros', 'Entrega', 'Cobrança', 'Observação']) { await tenta(m().getByText(t, { exact: true })); await pausa(p, 900); } await clicar(p, V(m().getByText('Principal', { exact: true })), 400); });
  await fala(13, async () => { const s = V(m().getByRole('button', { name: 'Criar Pedido' })); if (SALVAR) { await clicar(p, s, 700); await conf(); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  await fala(14, async () => { await pausa(p, 1500); await tenta(p.getByText(/Agro Insumos Exemplo/)); await pausa(p, 2000); await tenta(p.getByText(/Aprovado/).last()); });
  await p.screenshot({ path: `${SAIDA}/aula23-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula23-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
