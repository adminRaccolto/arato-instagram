// Aula 01: cadastrando o produtor. Grava a tela sincronizada com a locução (audio01/f1..f8).
// SALVAR=1 salva de verdade; sem isso, cancela no fim (ensaio).
const { abrir, pausa, clicar, digitar, escolher, moverPara } = require('./aula');
const fs = require('fs');
const S = __dirname;
const SALVAR = process.env.SALVAR === '1';
const DUR = [7.54, 2.29, 3.50, 6.52, 8.05, 4.43, 6.10, 5.93];

(async () => {
  const { b, ctx, p } = await abrir(`${S}/videos`, `${S}/sessao-hotmail.json`);
  const t0 = Date.now();
  const marcas = [];
  // executa a ação da fala i e espera a fala terminar
  const fala = async (i, acao) => {
    const ini = Date.now();
    marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) await acao();
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto);
  };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 3000);
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => {
    await p.mouse.move(700, 300, { steps: 30 }); await pausa(p, 1500);
    await p.mouse.move(1100, 420, { steps: 30 });
  });
  await fala(2, async () => {
    await clicar(p, p.getByRole('button', { name: /Cadastros/ }).first(), 1200);
    const item = p.getByRole('link', { name: /Produtor/ }).first();
    if (await item.isVisible().catch(() => false)) await clicar(p, item, 1500);
    else await p.goto('https://web.arato.agr.br/cadastros', { waitUntil: 'networkidle' });
  });
  await fala(3, async () => { await clicar(p, p.getByRole('button', { name: /Novo Produtor/ }).first(), 1200); });
  const campo = rotulo => p.locator(`xpath=//*[starts-with(normalize-space(text()),'${rotulo}')]`).last().locator('xpath=following::input[1]');
  await fala(4, async () => { await digitar(p, campo('Nome completo'), 'Agropecuária Boa Esperança'); });
  await fala(5, async () => {
    const tipo = p.locator('select').filter({ hasText: 'Pessoa Jurídica' }).first();
    await escolher(p, tipo, { label: 'Pessoa Jurídica (CNPJ)' }, 1500);
  });
  await fala(6, async () => {
    await digitar(p, campo('Município'), 'Nova Mutum', 300);
    const uf = p.locator('select:visible').filter({ hasText: 'MT' }).last();
    await escolher(p, uf, 'MT', 800);
  });
  await p.screenshot({ path: `${S}/aula01p-preenchido.png` });
  await fala(7, async () => {
    const salvar = p.getByRole('button', { name: /^Salvar/ }).first();
    if (SALVAR) { await clicar(p, salvar, 1200); await clicar(p, p.getByRole('button', { name: 'Confirmar' }).last(), 2000); }
    else { await moverPara(p, salvar); await clicar(p, p.getByRole('button', { name: /Cancelar/ }).first(), 1500); }
  });
  await fala(8, async () => {
    const novo = p.getByText('Agropecuária Boa Esperança').first();
    if (await novo.isVisible().catch(() => false)) await moverPara(p, novo);
  });
  await p.screenshot({ path: `${S}/aula01p-final.png` });
  await pausa(p, 800);
  const video = p.video();
  await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${S}/aula01p-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, marcas }));
})();
