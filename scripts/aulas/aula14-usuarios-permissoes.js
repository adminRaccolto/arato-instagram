// Aula 14: usuários e permissões (layout novo, dock). Cria o grupo de acesso "Equipe Financeira" pelo perfil predefinido;
// nenhum usuário é criado (envolve e-mail real). Lista de usuários e nomes nos cartões de grupo são borrados na montagem.
// Locução audio14/f1..f19 (Lucilene). SALVAR=1 grava de verdade; sem isso, cancela (ensaio).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = [14.36, 1.95, 2.11, 2.12, 10.82, 4.32, 6.78, 7.72, 11.34, 6.01, 2.04, 4.65, 10.19, 5.42, 3.46, 2.13, 1.42, 11.76, 14.58];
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
    const s = V(m().getByRole('button', { name: /^(Salvar|Salvar Grupo|Criar Grupo|Criar)$/ }));
    if (SALVAR) { await clicar(p, s, 700); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1000); }
    else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); }
  };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 11000); await moverPara(p, dock('Configurações')); });
  await fala(2, async () => { await clicar(p, dock('Configurações'), 500); });
  await fala(3, async () => { await clicar(p, dock(/Usuários$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Usuários e Permissões'), 1200); });
  await fala(5, async () => { await pausa(p, 800); await tenta(p.getByText('Gerente Geral', { exact: true })); await pausa(p, 2500); await tenta(p.getByText(/módulos com acesso/)); await pausa(p, 2500); await clicar(p, V(p.getByRole('button', { name: /Novo Grupo/ })), 900); });
  await fala(6, async () => { await digita(I(0), 'Equipe Financeira', 1500, 90); });
  await fala(7, async () => { await digita(I(1), 'Contas a pagar, contas a receber e tesouraria', 1200, 45); });
  await fala(8, async () => { await pausa(p, 1500); await tenta(m().getByText(/^Perfil predefinido/)); await pausa(p, 2500); await clicar(p, V(m().getByRole('button', { name: 'Equipe Financeira', exact: true })), 600); });
  await fala(9, async () => { await tenta(m().getByText('Matriz de Permissões', { exact: true })); await pausa(p, 2500); await tenta(m().getByText('Ver', { exact: true })); await pausa(p, 1500); await tenta(m().getByText('Reprocessar', { exact: true })); });
  await fala(10, async () => { await tenta(m().getByText('Contas a Pagar', { exact: true })); await pausa(p, 2500); await tenta(m().getByText('Lavoura — Plantio', { exact: true })); });
  await p.screenshot({ path: `${SAIDA}/aula14-grupo.png` });
  await fala(11, salvar);
  await fala(12, async () => { await pausa(p, 800); await tenta(p.getByText('Equipe Financeira', { exact: true })); await pausa(p, 1500); await clicar(p, V(p.getByText(/^Usuários \(\d+\)$/)), 800); });
  await fala(13, async () => { await pausa(p, 800); await tenta(p.getByText('Grupo de Acesso', { exact: true })); await pausa(p, 3500); await tenta(p.getByRole('button', { name: /Novo Usuário/ })); });
  await fala(14, async () => { await tenta(p.getByText('Acesso Raccolto', { exact: true })); await pausa(p, 2500); await tenta(p.getByRole('button', { name: 'Desativar Acesso' })); });
  await fala(15, async () => { await pausa(p, 1500); await clicar(p, dock('Configurações'), 400); });
  await fala(16, async () => { await clicar(p, dock(/Usuários$/), 500); });
  await fala(17, async () => { await clicar(p, dock('Auditoria'), 1000); });
  await fala(18, async () => { await pausa(p, 600); await tenta(p.getByText('DE', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('TABELA', { exact: true })); await pausa(p, 2500); await tenta(p.getByText('AÇÃO', { exact: true })); await pausa(p, 2000); await tenta(p.getByText('O QUE ACONTECEU', { exact: true })); });
  await fala(19, async () => { await pausa(p, 2000); await moverPara(p, dock('Configurações')); });
  await p.screenshot({ path: `${SAIDA}/aula14-final.png` });
  await pausa(p, 800);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula14-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
