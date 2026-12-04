// Aula 04: talhões. Dois talhões fecham a área da fazenda (barra "Área cadastrada em talhões").
// Locução audio04/f1..f21 (Lucilene, HeyGen), uma fala por clique. SALVAR=1 salva de verdade; sem isso, cancela (ensaio).
// SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.54, 5.96, 4.7, 1.78, 5.93, 7.03, 7.89, 2.82, 4.73, 4.78, 1.8, 2.98, 8.57, 4.26, 3.76, 4.86, 1.59, 1.04, 1.83, 1.2, 16.07];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) await acao();
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto);
  };
  const campo = r => p.locator(`xpath=//label[starts-with(normalize-space(.),'${r}')]`).last().locator('xpath=following::input[1]');
  const escreve = async (loc, txt, antes = 300, delay = 70) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/cadastros?tab=fazendas', { waitUntil: 'networkidle' });
  await pausa(p, 3000);
  const inicioUtil = (Date.now() - t0) / 1000;
  const card = p.getByText('Fazenda Boa Esperança', { exact: true }).locator('xpath=ancestor::div[.//button[normalize-space()="Editar"]][1]');

  // talhão: nome, área, matrícula e CAR; depois salvar e confirmar
  const talhao = async (n, nome, area, curto) => {
    await fala(n, async () => { await escreve(campo('Nome'), nome, curto ? 1200 : 3200, 80); });
    await fala(n + 1, async () => { await clicar(p, campo('Área Total'), curto ? 1500 : 4200); await campo('Área Total').pressSequentially(area, { delay: 220 }); });
  };
  const marcaDocs = async (n) => {
    await fala(n, async () => { await pausa(p, 300); await clicar(p, p.getByText('Matrícula 12.345').first(), 300); });
    await fala(n + 1, async () => { await clicar(p, p.getByText(/^MT-5106240/).first(), 300); });
  };
  const salva = async (n) => {
    await fala(n, async () => { const s = p.getByRole('button', { name: 'Salvar Talhão' }); if (SALVAR) await clicar(p, s, 300); else await moverPara(p, s); });
    await fala(n + 1, async () => {
      const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last();
      if (SALVAR) await clicar(p, c, 1500); else await clicar(p, p.getByRole('button', { name: 'Cancelar' }).last(), 800);
    });
  };

  await fala(1, async () => { await moverPara(p, p.getByText('Fazenda Boa Esperança', { exact: true }).first()); await pausa(p, 7000); await moverPara(p, card.getByRole('button', { name: /Talhões \/ Matrículas/ })); });
  await fala(2, async () => { await pausa(p, 3300); await clicar(p, card.getByRole('button', { name: /Talhões \/ Matrículas/ }), 800); });
  await fala(3, async () => { await pausa(p, 300); await moverPara(p, p.getByText(/^Talhões \(0\)/).first()); await pausa(p, 1200); await moverPara(p, p.getByRole('button', { name: '+ Novo Talhão' })); });
  await fala(4, async () => { await clicar(p, p.getByRole('button', { name: '+ Novo Talhão' }), 600); });
  await talhao(5, 'Talhão 01', '1200');
  await fala(7, async () => { await pausa(p, 300); await moverPara(p, p.getByText('Próprio').first()); await pausa(p, 3500); await moverPara(p, p.getByText('Arrendado').first()); });
  await fala(8, async () => { await pausa(p, 300); await clicar(p, p.getByText('Matrícula 12.345').first(), 300); });
  await fala(9, async () => { await clicar(p, p.getByText(/^MT-5106240/).first(), 300); });
  await fala(10, async () => { await moverPara(p, p.locator('select:visible').last()); await pausa(p, 1500); await moverPara(p, campo('Latitude')); });
  await p.screenshot({ path: `${SAIDA}/aula04-t1.png` });
  await salva(11);
  await fala(13, async () => { await pausa(p, 600); const barra = p.getByText('Área cadastrada em talhões').first(); if (await barra.isVisible().catch(() => false)) await moverPara(p, barra); await pausa(p, 3000); const disp = p.getByText(/ha disponível/).first(); if (await disp.isVisible().catch(() => false)) await moverPara(p, disp); });
  await fala(14, async () => { await pausa(p, 2200); await clicar(p, p.getByRole('button', { name: '+ Novo Talhão' }), 600); });
  await talhao(15, 'Talhão 02', '1200', true);
  await marcaDocs(17);
  await salva(19);
  await fala(21, async () => {
    await pausa(p, 800);
    const barra = p.getByText('Área cadastrada em talhões').first();
    if (await barra.isVisible().catch(() => false)) await moverPara(p, barra);
    await pausa(p, 5000);
    const t2 = p.getByText('Talhão 02', { exact: true }).first();
    if (await t2.isVisible().catch(() => false)) await moverPara(p, t2);
  });
  await p.screenshot({ path: `${SAIDA}/aula04-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula04-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length }));
})();
