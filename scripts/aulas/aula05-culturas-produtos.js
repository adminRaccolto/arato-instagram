// Aula 05: culturas e produtos agrícolas. Cria a cultura Crotalária (Cobertura de Solo) e liga os produtos Sorgo e Trigo
// às suas culturas. Locução audio05/f1..f22 (Lucilene, HeyGen), uma fala por clique.
// SALVAR=1 salva de verdade; sem isso, cancela (ensaio). SESSAO = login salvo (fora do repo); SAIDA = pasta de saída.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [16.27, 2.4, 4.13, 12.23, 4.81, 6.22, 9.98, 2.82, 4.78, 2.43, 3.92, 3.37, 15.52, 4.81, 6.01, 9.46, 4.52, 3.76, 6.22, 2.38, 3.29, 15.41];
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) await acao();
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const campo = r => p.locator(`xpath=//label[starts-with(normalize-space(.),'${r}')]`).last().locator('xpath=following::input[1]');
  // abre Cadastros → grupo → item, sem cruzar outros grupos
  const menu = async (grupo, item) => {
    const g = p.getByText(grupo, { exact: true }).first();
    await moverPara(p, g); await pausa(p, 700);
    const l = p.getByRole('link', { name: item, exact: true }).first();
    const gb = await g.boundingBox(), lb = await l.boundingBox();
    await p.mouse.move(lb.x + 30, gb.y + gb.height / 2, { steps: 20 }); await pausa(p, 250);
    await clicar(p, l, 1200);
  };
  // salvar: se o Arato abrir "Confirmar ação", registra (a fala seguinte cobre o Confirmar)
  const salvar = async (nome) => {
    const s = p.getByRole('button', { name: nome, exact: true }).last();
    if (!SALVAR) { await moverPara(p, s); return; }
    await clicar(p, s, 1000);
    const c = p.getByRole('button', { name: 'Confirmar', exact: true }).last();
    await pausa(p, 600); if (await c.isVisible().catch(() => false)) await clicar(p, c, 1000); else avisos.push(`sem confirmação após ${nome}`);
  };
  const cancelaSeEnsaio = async () => { if (!SALVAR) await clicar(p, p.getByRole('button', { name: /Cancelar/ }).last(), 600); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 3000);
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 6000); await p.mouse.move(150, 150, { steps: 30 }); });
  await fala(2, async () => { await pausa(p, 500); await clicar(p, p.getByRole('button', { name: /^Cadastros/ }).first(), 500); });
  await fala(3, async () => { await menu('Cadastros — Agrícola', 'Culturas'); });
  await fala(4, async () => {
    await pausa(p, 500); await moverPara(p, p.getByText('Soja', { exact: true }).first()); await pausa(p, 4500);
    await moverPara(p, p.getByText('Inativa', { exact: true }).first()); await pausa(p, 2500);
    await moverPara(p, p.getByRole('button', { name: '+ Nova Cultura' }));
  });
  await fala(5, async () => { await pausa(p, 2500); await clicar(p, p.getByRole('button', { name: '+ Nova Cultura' }), 600); });
  await fala(6, async () => {
    const nome = p.getByPlaceholder('Ex: Soja, Milho 2ª, Algodão…');
    await clicar(p, nome, 3200); await nome.pressSequentially('Crotalária', { delay: 90 });
  });
  await fala(7, async () => { await pausa(p, 1500); await escolher(p, p.locator('select').filter({ hasText: 'Cobertura de Solo' }).first(), { label: 'Cobertura de Solo' }, 800); });
  await fala(8, async () => { await moverPara(p, p.getByText(/Cultura ativa/).first()); });
  await p.screenshot({ path: `${SAIDA}/aula05-cultura.png` });
  await fala(9, async () => { await salvar('Criar cultura'); });
  await fala(10, async () => { await cancelaSeEnsaio(); const c = p.getByText('Crotalária', { exact: true }).first(); if (await c.isVisible().catch(() => false)) await moverPara(p, c); });
  await fala(11, async () => { await pausa(p, 1200); await clicar(p, p.getByRole('button', { name: /^Cadastros/ }).first(), 500); });
  await fala(12, async () => { await menu('Cadastros — Agrícola', 'Produtos Agrícolas'); });
  await fala(13, async () => {
    await pausa(p, 1500); const cp = p.getByRole('button', { name: /Carregar Padrões/ }); if (await cp.isVisible().catch(() => false)) await moverPara(p, cp);
    await pausa(p, 4500); await moverPara(p, p.getByText('Outros', { exact: true }).nth(3)); await pausa(p, 2500);
    await moverPara(p, p.getByText('Outros', { exact: true }).nth(0));
  });
  const linha = re => p.locator('tr').filter({ hasText: re }).first();
  await fala(14, async () => { await clicar(p, linha(/^\s*Sorgo/).getByText('Editar', { exact: true }), 800); });
  await fala(15, async () => { await pausa(p, 2500); await escolher(p, p.locator('select').filter({ hasText: 'Selecione' }).first(), { label: 'Sorgo' }, 600); });
  await fala(16, async () => { await pausa(p, 500); await moverPara(p, campo('NCM')); });
  await p.screenshot({ path: `${SAIDA}/aula05-soja.png` });
  await fala(17, async () => { await salvar('Salvar'); });
  await fala(18, async () => { await cancelaSeEnsaio(); await pausa(p, 600); await moverPara(p, linha(/^\s*Sorgo/)); });
  await fala(19, async () => { await pausa(p, 3600); await clicar(p, linha(/^\s*Trigo/).getByText('Editar', { exact: true }), 800); });
  await fala(20, async () => { await pausa(p, 600); await escolher(p, p.locator('select').filter({ hasText: 'Selecione' }).first(), { label: 'Trigo' }, 600); });
  await fala(21, async () => { await salvar('Salvar'); });
  await fala(22, async () => {
    await cancelaSeEnsaio(); await pausa(p, 800);
    await moverPara(p, linha(/^\s*Sorgo/)); await pausa(p, 3000); await moverPara(p, linha(/^\s*Trigo/));
  });
  await p.screenshot({ path: `${SAIDA}/aula05-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula05-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
