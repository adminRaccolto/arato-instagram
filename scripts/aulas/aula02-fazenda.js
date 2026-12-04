// Aula 02: cadastrando a fazenda. Grava a tela sincronizada com a locução (audio02/f1..f13, voz Lucilene na HeyGen).
// Cada clique tem a sua fala. SALVAR=1 salva de verdade; sem isso, cancela no fim (ensaio).
// SESSAO = storageState do login (fora do repositório); SAIDA = pasta para vídeo, tempos e capturas.
const { abrir, pausa, clicar, digitar, moverPara } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const SESSAO = process.env.SESSAO;
const DUR = [9.59, 2.77, 4.81, 4.65, 5.02, 6.48, 9.59, 11.21, 3.34, 5.88, 3.21, 5.67, 17.97];

// selo fixo: os dados da gravação são fictícios
const SELO = `(() => { const add = () => { if (document.getElementById('__selo')) return; const s = document.createElement('div'); s.id = '__selo';
  s.textContent = 'EXEMPLO · dados fictícios';
  s.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483640;background:#C9921B;color:#fff;font:700 18px Inter,sans-serif;letter-spacing:2px;padding:8px 18px;border-radius:8px;pointer-events:none';
  document.body.appendChild(s); }; if (document.body) add(); else document.addEventListener('DOMContentLoaded', add); })();`;

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, SESSAO);
  await ctx.addInitScript(SELO);
  const t0 = Date.now();
  const marcas = [];
  const fala = async (i, acao) => {
    const ini = Date.now();
    marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) await acao();
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto);
  };
  const campo = r => p.locator(`xpath=//*[starts-with(normalize-space(text()),'${r}')]`).last().locator('xpath=following::input[1]');

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 3000);
  const inicioUtil = (Date.now() - t0) / 1000;

  // 1. abertura: a fazenda é a base da informação
  await fala(1, async () => {
    await p.mouse.move(700, 400, { steps: 30 }); await pausa(p, 2500);
    await p.mouse.move(300, 160, { steps: 30 });
  });
  // 2. clique em Cadastros
  await fala(2, async () => { await pausa(p, 600); await clicar(p, p.getByRole('button', { name: /Cadastros/ }).first(), 600); });
  // 3. Cadastros — Entidades → (para a direita, sem cruzar os outros grupos) → Fazendas e Talhões
  await fala(3, async () => {
    const grupo = p.getByText(/Cadastros — Entidades/).first();
    await moverPara(p, grupo); await pausa(p, 900);
    const link = p.getByRole('link', { name: 'Fazendas e Talhões' }).first();
    const g = await grupo.boundingBox(), l = await link.boundingBox();
    await p.mouse.move(l.x + 30, g.y + g.height / 2, { steps: 20 }); await pausa(p, 300);
    await clicar(p, link, 1200);
  });
  // 4. clique em + Nova Fazenda
  await fala(4, async () => { await pausa(p, 300); await clicar(p, p.getByRole('button', { name: /Nova Fazenda/ }).first(), 1000); });
  // 5. Nome da fazenda
  await fala(5, async () => {
    await clicar(p, campo('Nome da fazenda'), 1200);
    await campo('Nome da fazenda').pressSequentially('Fazenda Boa Esperança', { delay: 60 });
  });
  // 6. abre Produtor / Empresa responsável
  await fala(6, async () => { await pausa(p, 300); await clicar(p, p.getByText('Selecione…').first(), 800); });
  // 7. escolhe o produtor; a entidade contábil vira PJ sozinha
  await fala(7, async () => {
    await pausa(p, 400);
    await clicar(p, p.getByText('Agropecuária Boa Esperança', { exact: true }).last(), 2500);
    await moverPara(p, p.locator('select').filter({ hasText: 'PJ — Empresa' }).first());
  });
  // 8. Área total: 240000 = 2.400,00 ha
  await fala(8, async () => {
    await clicar(p, campo('Área total'), 300);
    await pausa(p, 5200);
    await campo('Área total').pressSequentially('240000', { delay: 380 });
  });
  // 9. Município
  await fala(9, async () => {
    await clicar(p, campo('Município'), 900);
    await campo('Município').pressSequentially('Nova Mutum', { delay: 60 });
  });
  // 10. UF já em MT
  await fala(10, async () => { await pausa(p, 400); await moverPara(p, p.locator('select:visible').filter({ hasText: 'MT' }).last()); });
  await p.screenshot({ path: `${SAIDA}/aula02-preenchido.png` });
  // 11. Salvar Fazenda
  await fala(11, async () => {
    const salvar = p.getByRole('button', { name: 'Salvar Fazenda' });
    await pausa(p, 900);
    if (SALVAR) await clicar(p, salvar, 600); else await moverPara(p, salvar);
  });
  // 12. Confirmar
  await fala(12, async () => {
    await pausa(p, 1600);
    if (SALVAR) await clicar(p, p.getByRole('button', { name: 'Confirmar' }).last(), 1500);
    else await clicar(p, p.getByRole('button', { name: /Cancelar/ }).last(), 1500);
  });
  // 13. fazenda na lista
  await fala(13, async () => {
    await pausa(p, 800);
    const nova = p.getByText('Fazenda Boa Esperança', { exact: true }).first();
    if (await nova.isVisible().catch(() => false)) await moverPara(p, nova);
    await pausa(p, 4000);
    const ab = p.getByRole('button', { name: /Talhões \/ Matrículas/ }).last();
    if (await ab.isVisible().catch(() => false)) await moverPara(p, ab);
  });
  await p.screenshot({ path: `${SAIDA}/aula02-final.png` });
  await pausa(p, 800);
  const video = p.video();
  await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula02-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, marcas }));
})();
