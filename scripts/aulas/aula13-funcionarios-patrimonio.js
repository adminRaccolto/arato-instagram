// Aula 13: funcionários e patrimônio (layout novo, dock). Cria o funcionário fictício "João Exemplo da Silva" (sem documentos,
// CLT, operador, salário base R$ 3.500,00) e a benfeitoria "Casa Sede" (180 m², 2015, 25 anos, R$ 350 mil / R$ 280 mil).
// A tabela de funcionários existentes (nomes e salários reais) é borrada na montagem. Locução audio13/f1..f26 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [12.96, 1.53, 2.08, 1.58, 10.78, 4.82, 11.29, 7.08, 3.68, 5.72, 9.20, 6.10, 3.07, 10.66, 12.23, 2.90, 6.14, 2.15, 1.60, 1.98, 4.48, 10.06, 12.14, 8.02, 1.70, 13.63];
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
  const I = i => m().locator('input,select').nth(i);
  const T = i => m().locator('[data-arato-search-trigger="true"]').nth(i);
  const C = r => V(m().getByText(r)).locator('xpath=following::input[1]');
  const limpa = async (loc, txt, antes = 500, delay = 150) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await p.keyboard.press('Backspace'); await loc.pressSequentially(txt, { delay }); };
  const salvar = async () => {
    const s = V(m().getByRole('button', { name: /^(Salvar|Salvar Funcionário|Cadastrar)$/ }));
    if (SALVAR) { await clicar(p, s, 700); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 9500); await moverPara(p, dock('Cadastros')); });
  await fala(2, async () => { await clicar(p, dock('Cadastros'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Entidades$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Funcionários'), 1000); });
  await fala(5, async () => { await pausa(p, 1000); await tenta(p.getByText('Custo Total Est.', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('Funções', { exact: true })); await pausa(p, 3000); await clicar(p, V(p.getByRole('button', { name: /^\+ ?Novo$/ })), 900); });
  await fala(6, async () => { await digita(I(0), 'João Exemplo da Silva', 1800, 80); });
  await fala(7, async () => { await moverPara(p, I(1)); await pausa(p, 1500); await moverPara(p, I(2)); await pausa(p, 1200); await moverPara(p, I(3)); await pausa(p, 1200); await moverPara(p, I(5)); await pausa(p, 1200); await moverPara(p, I(6)); });
  await fala(8, async () => { await moverPara(p, I(9)); await pausa(p, 4000); await escolher(p, I(9), { value: 'clt' }, 400); });
  await fala(9, async () => { await clicar(p, T(0), 1500); await clicar(p, V(p.getByRole('option', { name: 'Operador', exact: true })), 500); });
  await fala(10, async () => { const te = V(m().getByText(/^Empresa vinculada/)).locator('xpath=following::*[@data-arato-search-trigger="true"][1]'); await clicar(p, te, 2500); await clicar(p, V(p.getByRole('option', { name: /Agropecuária Boa Esperança/ })), 500); });
  await fala(11, async () => { await moverPara(p, I(11)); await pausa(p, 2500); await escolher(p, I(11), { value: 'operacional' }, 400); });
  await fala(12, async () => { await digita(C(/^Data de admissão/), '01022026', 2500, 150); });
  await p.screenshot({ path: `${SAIDA}/aula13-func.png` });
  await fala(13, async () => { await clicar(p, V(m().getByText('Remuneração', { exact: true })), 800); });
  await fala(14, async () => { await digita(C(/^Salário base/), '350000', 3500, 200); await pausa(p, 1500); await tenta(m().getByText(/^Líquido da carteira/)); });
  await fala(15, async () => { await tenta(m().getByText(/^Benefícios mensais/)); await pausa(p, 2500); await tenta(m().getByText(/^FGTS/)); await pausa(p, 2000); await tenta(m().getByText(/^Provisão 13/)); });
  await p.screenshot({ path: `${SAIDA}/aula13-rem.png` });
  await fala(16, salvar);
  await fala(17, async () => { await pausa(p, 900); await tenta(p.getByText('João Exemplo da Silva', { exact: true })); await pausa(p, 2500); await clicar(p, dock('Cadastros'), 400); });
  await fala(18, async () => { await clicar(p, dock(/^Cadastros\s*—\s*Patrimônio$/), 500); });
  await fala(19, async () => { await clicar(p, dock('Benfeitorias'), 1000); });
  await fala(20, async () => { await clicar(p, V(p.getByRole('button', { name: /Nova Benfeitoria/ })), 900); });
  await fala(21, async () => { await clicar(p, T(0), 1200); await clicar(p, V(p.getByText('Fazenda Boa Esperança', { exact: true }).last()), 500); });
  await fala(22, async () => { await digita(I(0), 'Casa Sede', 2500, 110); await moverPara(p, I(1)); await pausa(p, 3500); await escolher(p, I(1), { label: 'Casa / Residência' }, 400); });
  await fala(23, async () => { await limpa(I(3), '180', 2000, 200); await limpa(I(4), '2015', 1800, 200); await limpa(I(5), '25', 1800, 200); });
  await fala(24, async () => { await limpa(I(6), '350000', 2500, 150); await limpa(I(7), '280000', 500, 150); });
  await p.screenshot({ path: `${SAIDA}/aula13-benf.png` });
  await fala(25, salvar);
  await fala(26, async () => { await pausa(p, 1000); await tenta(p.getByText('Casa Sede', { exact: true })); await pausa(p, 4000); await moverPara(p, dock('Cadastros')); });
  await p.screenshot({ path: `${SAIDA}/aula13-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula13-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
