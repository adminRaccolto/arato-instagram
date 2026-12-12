// Aula 31: venda e faturamento por contrato (layout novo, dock). Documentos Fiscais → Saídas → Venda por Contrato →
// + Nova NF-e por Contrato → CTR-2026/006 (Trading Exemplo S.A., fictícia) → faturar direto 30.000 kg (500 sc) → abas
// Emitente / Destinatário / Itens e tributos / Transporte / Referências → "Salvar e enviar ao painel".
// NÃO clica em "Emitir agora" (nada é transmitido à SEFAZ). Locução audio31/f1..f13 (f2 da Aula 24).
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [11.49, 2.27, 2.12, 1.83, 8.39, 6.64, 11.44, 7.74, 7.03, 16.12, 6.90, 7.71, 6.66];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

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
  const tenta = async loc => { if (await V(loc).count()) await moverPara(p, V(loc)); else avisos.push('não achei ' + loc); };
  const DF = () => V(p.getByText('Documentos Fiscais', { exact: true }));
  const dlg = t => V(t instanceof RegExp ? p.locator('dialog[open]').getByText(t) : p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const aba = t => V(m().getByText(t, { exact: true }));

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 9000); await moverPara(p, DF()); });
  await fala(2, async () => { await clicar(p, DF(), 500); });
  await fala(3, async () => { await clicar(p, dlg(/^Saídas$/), 400); });
  await fala(4, async () => { await clicar(p, dlg('Venda por Contrato'), 400); });
  await fala(5, async () => { await pausa(p, 1500); await tenta(p.getByText('Todas', { exact: true })); await pausa(p, 800); await tenta(p.getByText('Autorizadas', { exact: true })); await pausa(p, 800); await tenta(p.getByText('Emissões em conferência')); await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Nova NF-e por Contrato/ })), 800); });
  await fala(6, async () => { await pausa(p, 1500); await tenta(m().getByText('Trading Exemplo S.A.')); await pausa(p, 1200); await tenta(m().getByText('Saldo: 10.000 sc')); await pausa(p, 800); await clicar(p, V(m().getByText('CTR-2026/006')), 400); });
  await fala(7, async () => {
    await pausa(p, 1500); await tenta(m().getByText(/romaneio/i));
    await pausa(p, 2500); const pk = V(m().locator('input')); await clicar(p, pk, 800); await pk.pressSequentially('30000', { delay: 180 });
    await pausa(p, 2000); await clicar(p, V(m().getByRole('button', { name: /Continuar/ })), 800);
  });
  await fala(8, async () => { await pausa(p, 1500); await clicar(p, aba('Emitente'), 300); await pausa(p, 800); await tenta(m().getByText('98.765.432/0001-98')); await pausa(p, 1200); await tenta(m().locator('select').filter({ hasText: '13123456780' })); await pausa(p, 1200); await tenta(m().locator('select').filter({ hasText: 'Safra 2026/2027' })); await pausa(p, 1000); await tenta(m().getByPlaceholder('dd/mm/aaaa')); });
  await fala(9, async () => { await clicar(p, aba('Destinatário'), 300); await pausa(p, 1000); await tenta(m().locator('input').filter({ visible: true }).nth(1)); await pausa(p, 1500); await tenta(m().getByText('Endereço', { exact: false }).first()); });
  await fala(10, async () => {
    await clicar(p, aba('Itens e tributos'), 300); await pausa(p, 1500);
    await tenta(m().locator('select').filter({ hasText: 'Venda para Industrialização' })); await pausa(p, 2000);
    await tenta(m().locator('select').filter({ hasText: 'Venda de Produção' }).first()); await pausa(p, 1500);
    await tenta(m().getByText('ICMS diferido', { exact: false })); await pausa(p, 2000);
    await tenta(m().locator('input[value="Soja"]')); await pausa(p, 1500);
    await tenta(m().locator('input[value="30000"]')); await pausa(p, 1500);
    await tenta(m().getByText(/^Total: R\$/).first()); await pausa(p, 1000); await tenta(m().getByText('Total da NF-e').first());
  });
  await p.screenshot({ path: `${SAIDA}/aula31-itens.png` });
  await fala(11, async () => { await clicar(p, aba('Transporte'), 300); await pausa(p, 1000); await tenta(m().getByPlaceholder('Razão social da transportadora')); await pausa(p, 1000); await tenta(m().getByPlaceholder('ABC1234')); await pausa(p, 800); await clicar(p, aba('Referências e observações'), 300); });
  await fala(12, async () => { await clicar(p, V(m().getByRole('button', { name: /Salvar e enviar ao painel/ })), 1500); await pausa(p, 2500); });
  await fala(13, async () => { await pausa(p, 1500); const r = V(p.locator('tr').filter({ hasText: 'Trading Exemplo' })); await tenta(r.getByText(/Trading Exemplo/).first()); await pausa(p, 1500); await tenta(r.getByText(/59\.000,00/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula31-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula31-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
