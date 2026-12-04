// Aula 03: documentos da fazenda (Matrículas, CAR, NIRF, ITR, CCIR). Locução audio03/f1..f29 (Lucilene, HeyGen), uma fala por clique.
// SALVAR=1 salva de verdade; sem isso, cancela no fim (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.25, 4.81, 2.22, 2.9, 6.5, 3.76, 8.02, 2.19, 9.51, 9.3, 2.27, 2.12, 4.05, 3.79, 2.17, 2.06, 2.93, 2.17, 4.39, 5.41, 10.45, 6.87, 4.18, 2.72, 3.19, 3.84, 3.45, 2.85, 13.82];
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
  const aba = n => p.getByRole('button', { name: new RegExp(`^${n}( \\(\\d+\\))?$`) }).first();
  const escreve = async (loc, txt, antes = 300, delay = 70) => { await clicar(p, loc, antes); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/cadastros?tab=fazendas', { waitUntil: 'networkidle' });
  await pausa(p, 3000);
  const inicioUtil = (Date.now() - t0) / 1000;
  const card = p.getByText('Fazenda Boa Esperança', { exact: true }).locator('xpath=ancestor::div[.//button[normalize-space()="Editar"]][1]');

  await fala(1, async () => { await moverPara(p, p.getByText('Fazenda Boa Esperança', { exact: true }).first()); await pausa(p, 6000); await moverPara(p, card.getByRole('button', { name: 'Editar' })); });
  await fala(2, async () => { await pausa(p, 2200); await clicar(p, card.getByRole('button', { name: 'Editar' }), 800); });
  // Matrícula
  await fala(3, async () => { await pausa(p, 300); await clicar(p, aba('Matrículas'), 500); });
  await fala(4, async () => { await pausa(p, 300); await clicar(p, p.getByRole('button', { name: '+ Adicionar Matrícula' }), 500); });
  await fala(5, async () => { await clicar(p, p.getByPlaceholder('Nº').last(), 3000); await p.getByPlaceholder('Nº').last().pressSequentially('12.345', { delay: 150 }); });
  await fala(6, async () => { await escreve(p.getByPlaceholder('Cartório').last(), 'Cartório do 1º Ofício', 900, 50); });
  await fala(7, async () => { await clicar(p, p.getByPlaceholder('0,0000').last(), 600); await p.getByPlaceholder('0,0000').last().pressSequentially('2400', { delay: 250 }); });
  await fala(8, async () => { await pausa(p, 300); await clicar(p, p.getByText('—', { exact: true }).first(), 400); });
  await fala(9, async () => {
    await pausa(p, 300);
    await clicar(p, p.getByText('Agropecuária Boa Esperança', { exact: true }).last(), 1500);
    await moverPara(p, p.getByText(/Área matriculada/).first());
  });
  await fala(10, async () => { await pausa(p, 1500); await moverPara(p, p.getByText('Em garantia').first()); });
  // CAR
  await fala(11, async () => { await pausa(p, 400); await clicar(p, aba('CAR'), 400); });
  await fala(12, async () => { await pausa(p, 200); await clicar(p, p.getByRole('button', { name: '+ Adicionar CAR' }), 400); });
  await fala(13, async () => { await escreve(campo('Número do CAR'), 'MT-5106240-A1B2C3D4E5F6A7B8C9D0E1F2A3B4C5D6', 300, 30); });
  await fala(14, async () => { await escreve(campo('Área declarada'), '2400', 800, 200); });
  // NIRF
  await fala(15, async () => { await pausa(p, 300); await clicar(p, aba('NIRF'), 300); });
  await fala(16, async () => { await pausa(p, 200); await clicar(p, p.getByRole('button', { name: '+ Adicionar NIRF' }), 300); });
  await fala(17, async () => { await escreve(campo('Número do NIRF'), '1234567', 600, 120); });
  // ITR
  await fala(18, async () => { await pausa(p, 300); await clicar(p, aba('ITR'), 300); });
  await fala(19, async () => { await pausa(p, 200); await clicar(p, p.getByRole('button', { name: '+ Adicionar ITR' }), 900); await moverPara(p, campo('Exercício')); });
  await fala(20, async () => { await escreve(campo('NIRF vinculado'), '1234567', 1500, 120); });
  await fala(21, async () => { await escreve(campo('Vencimento'), '30092026', 1200, 150); await pausa(p, 2000); await moverPara(p, p.getByText('VENCIDO', { exact: true }).first()); });
  await fala(22, async () => { await clicar(p, campo('Valor apurado'), 3500); await campo('Valor apurado').pressSequentially('1850', { delay: 200 }); });
  // CCIR
  await fala(23, async () => { await pausa(p, 300); await clicar(p, aba('CCIR'), 300); });
  await fala(24, async () => { await pausa(p, 200); await clicar(p, p.getByRole('button', { name: '+ Adicionar CCIR' }), 300); });
  await fala(25, async () => { await escreve(campo('Número do CCIR'), '950.000.000.000-0', 300, 60); });
  await fala(26, async () => { await escreve(campo('Área (ha)'), '2400', 1000, 200); });
  await p.screenshot({ path: `${SAIDA}/aula03-preenchido.png` });
  // salvar
  await fala(27, async () => {
    for (const n of ['Matrículas', 'CAR', 'NIRF', 'ITR']) { await moverPara(p, aba(n)); await pausa(p, 150); }
    const salvar = p.getByRole('button', { name: 'Salvar Fazenda' });
    if (SALVAR) await clicar(p, salvar, 400); else await moverPara(p, salvar);
  });
  await fala(28, async () => {
    await pausa(p, 500);
    if (SALVAR) await clicar(p, p.getByRole('button', { name: 'Confirmar' }).last(), 1200);
    else await clicar(p, p.getByRole('button', { name: /Cancelar/ }).last(), 1200);
  });
  await fala(29, async () => {
    await pausa(p, 800);
    const nome = p.getByText('Fazenda Boa Esperança', { exact: true }).first();
    if (await nome.isVisible().catch(() => false)) await moverPara(p, nome);
    await pausa(p, 4000);
    const tm = p.getByRole('button', { name: /Talhões \/ Matrículas/ }).first();
    if (await tm.isVisible().catch(() => false)) await moverPara(p, tm);
  });
  await p.screenshot({ path: `${SAIDA}/aula03-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula03-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length }));
})();
