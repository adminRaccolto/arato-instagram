// Aula 09: contas bancárias e formas de pagamento (layout novo, dock). Cria a conta fictícia "Sicredi Conta Movimento"
// (748, ag. 0101, conta 12345-6, saldo inicial R$ 50.000,00) e a forma "30/60/90 dias". Locução audio09/f1..f24 (Lucilene).
// SALVAR=1 grava de verdade; sem isso, cancela (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
// A coluna Banco da lista de contas mostra contas já existentes: é borrada na montagem.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.70, 1.56, 2.26, 1.72, 8.27, 5.34, 5.34, 9.71, 5.34, 8.77, 11.80, 6.82, 13.34, 1.48, 1.10, 5.98, 2.26, 2.04, 1.69, 5.88, 9.30, 2.52, 2.29, 11.25];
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
  const dock = t => V(t instanceof RegExp ? p.getByText(t) : p.getByText(t, { exact: true }));
  const digita = async (loc, txt, antes = 500, delay = 130) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select').nth(i);
  const T = i => m().locator('[data-arato-search-trigger="true"]').nth(i);
  const confirma = async () => { const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); else avisos.push('sem Confirmar'); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 12000); await moverPara(p, dock('Cadastros')); });
  await fala(2, async () => { await clicar(p, dock('Cadastros'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Financeiro$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Contas Bancárias'), 1000); });
  await fala(5, async () => { await pausa(p, 800); await moverPara(p, V(p.getByText('Tipo', { exact: true }))); await pausa(p, 3500); await clicar(p, V(p.getByRole('button', { name: /Nova Conta/ })), 1000); });
  await fala(6, async () => { await clicar(p, T(0), 1500); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true })), 500); });
  await fala(7, async () => { await digita(I(0), 'Sicredi Conta Movimento', 1800, 80); });
  await fala(8, async () => { await clicar(p, T(1), 2000); await clicar(p, V(p.getByText('Agropecuária Boa Esperança', { exact: true })), 1500); await moverPara(p, V(m().getByText(/Conta conjunta/))); });
  await fala(9, async () => { await clicar(p, T(2), 1200); await p.keyboard.type('Sicredi', { delay: 120 }); await pausa(p, 900); await clicar(p, V(p.getByText(/748 · Sicredi/)), 500); });
  await fala(10, async () => { await pausa(p, 600); await moverPara(p, I(2)); await pausa(p, 1800); await moverPara(p, I(3)); });
  await fala(11, async () => { await digita(I(4), '0101', 3500, 180); await digita(I(6), '12345', 600, 180); await digita(I(7), '6', 300, 180); });
  await fala(12, async () => { await moverPara(p, I(8)); await pausa(p, 1500); await escolher(p, I(8), { value: 'corrente' }, 400); });
  await fala(13, async () => { await digita(I(9), '5000000', 7500, 200); });
  await p.screenshot({ path: `${SAIDA}/aula09-conta.png` });
  await fala(14, async () => { const s = V(m().getByRole('button', { name: 'Salvar', exact: true })); if (SALVAR) await clicar(p, s, 600); else await moverPara(p, s); });
  await fala(15, async () => { if (SALVAR) await confirma(); else await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 600); });
  await fala(16, async () => { await pausa(p, 900); const l = V(p.getByText('Sicredi Conta Movimento')); if (await l.count()) await moverPara(p, l); await pausa(p, 2200); await clicar(p, dock('Cadastros'), 400); });
  await fala(17, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Financeiro$/), 500); });
  await fala(18, async () => { await clicar(p, dock('Formas de Pagamento'), 1000); });
  await fala(19, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Forma/ })), 1000); });
  await fala(20, async () => { await digita(I(0), '30/60/90 dias', 2000, 120); });
  await fala(21, async () => { await digita(I(1), '3', 2500, 150); await digita(I(2), '30/60/90', 1500, 150); });
  await fala(22, async () => { await digita(I(3), 'Três parcelas mensais', 200, 60); });
  await p.screenshot({ path: `${SAIDA}/aula09-forma.png` });
  await fala(23, async () => { const s = V(m().getByRole('button', { name: 'Salvar', exact: true })); if (SALVAR) { await clicar(p, s, 600); await confirma(); } else { await moverPara(p, s); await pausa(p, 500); await p.keyboard.press('Escape'); } });
  await fala(24, async () => { await pausa(p, 1000); const l = V(p.getByText('30/60/90 dias', { exact: true })); if (await l.count()) await moverPara(p, l); await pausa(p, 3000); const pz = V(p.getByText('30/60/90', { exact: true })); if (await pz.count()) await moverPara(p, pz); });
  await p.screenshot({ path: `${SAIDA}/aula09-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula09-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
