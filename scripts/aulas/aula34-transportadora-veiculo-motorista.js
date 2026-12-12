// Aula 34: cadastros de transporte. Comercial & Logística → Fretes e Transporte → Transportadoras / Veículos.
// Transportadora "Transportes Exemplo Ltda" (CNPJ 33.444.555/0001-80, IE 13444555007, RNTRC 00012345, Nova Mutum/MT; fictícios);
// motorista "Motorista Exemplo" (CPF de teste 111.444.777-35, CNH 12345678900 cat. E MT, validade 31/12/2030), vinculado à transportadora;
// veículo Cavalo placa EXE1A23 MT, Carreta LS graneleira, tara 15.000 kg, capacidade 30.000 kg, 6 eixos.
// PARTE=B grava só as falas 11 a 15 (veículo), começando na aba Motoristas; a montagem emenda com a parte A.
// Não usa "⟳ Importar de Empresas". Locução audio34 (f2 da Aula 22). SALVAR=0 faz ensaio.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '9.77,2.85,2.53,2.59,4.26,12.12,3.81,4.81,11.18,9.14,5.30,11.44,10.89,4.75,7.58').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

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
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 300); };
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CL = () => V(p.getByText('Comercial & Logística', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const I = i => m().locator('input,select,textarea').filter({ visible: true }).nth(i);
  const digita = async (loc, txt, antes = 350, delay = 80) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };
  const sel = async (loc, v, d = 600) => { await centro(loc); await escolher(p, loc, v, d); };
  const salvar = async () => { const s = V(m().getByRole('button', { name: 'Salvar', exact: true })); await centro(s); if (SALVAR) { await clicar(p, s, 400); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else { await moverPara(p, s); await pausa(p, 500); await V(m().getByRole('button', { name: 'Cancelar', exact: true })).click(); await pausa(p, 800); } };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const B = process.env.PARTE === 'B';
  if (B) { await p.goto('https://web.arato.agr.br/transporte/cadastros', { waitUntil: 'networkidle' }); await pausa(p, 2000); await V(p.getByText(/^Motoristas \(/)).click(); await pausa(p, 1200); await p.mouse.move(900, 500); }
  const inicioUtil = (Date.now() - t0) / 1000;
  if (!B) {
  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CL()); });
  await fala(2, async () => { await clicar(p, CL(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Fretes e Transporte'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Transportadoras / Veículos'), 400); });
  await fala(5, async () => { await pausa(p, 800); await fecha(); await clicar(p, V(p.getByRole('button', { name: '+ Nova Transportadora' })), 500); });
  await fala(6, async () => { await pausa(p, 600); await digita(I(0), 'Transportes Exemplo Ltda', 300, 45); await digita(I(2), '33444555000180', 300, 70); await digita(I(4), '13444555007', 300, 70); await digita(I(5), '00012345', 300, 80); });
  await fala(7, async () => { await digita(I(10), 'Nova Mutum', 300, 50); await sel(I(11), { label: 'MT' }, 600); await salvar(); });
  await fala(8, async () => { await fecha(); await clicar(p, V(p.getByText(/^Motoristas \(/)), 500); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Novo Motorista' })), 500); });
  await fala(9, async () => { await pausa(p, 500); await digita(I(0), 'Motorista Exemplo', 300, 50); await digita(I(1), '11144477735', 300, 60); await digita(I(2), '12345678900', 300, 50); await sel(I(3), { label: 'E' }, 400); await sel(I(4), { label: 'MT' }, 400); await digita(I(5), '31122030', 300, 80); });
  await fala(10, async () => { const t = I(7); const o = await t.evaluate(e => [...e.options].find(x => x.text.startsWith('Transportes Exemplo'))?.value); if (o) await sel(t, o, 1500); else { avisos.push('sem transportadora no motorista'); await tenta(t); } await pausa(p, 1500); await salvar(); });
  }
  await fala(11, async () => { await fecha(); await clicar(p, V(p.getByText(/^Veículos \/ Caminhões \(/)), 500); await pausa(p, 800); await clicar(p, V(p.getByRole('button', { name: '+ Novo Veículo' })), 500); });
  await fala(12, async () => { await pausa(p, 600); await tenta(m().getByText('Implemento', { exact: true })); await pausa(p, 1200); await clicar(p, V(m().getByText('Cavalo (tração)', { exact: true })), 600); await digita(V(m().getByPlaceholder('ABC1D23')), 'EXE1A23', 600, 130); await sel(V(m().locator('select').filter({ hasText: 'TO' })), { label: 'MT' }, 600); });
  await fala(13, async () => { await sel(V(m().locator('select').filter({ hasText: 'Bitruck' })), { label: 'Carreta LS' }, 800); await sel(V(m().locator('select').filter({ hasText: 'Graneleiro' })), { label: 'Graneleiro' }, 800); await digita(V(m().getByPlaceholder('Ex: 14000', { exact: true })), '15000', 400, 110); await digita(V(m().getByPlaceholder('Ex: 30000', { exact: true })), '30000', 400, 110); await digita(V(m().getByPlaceholder('Ex: 3', { exact: true })), '6', 400, 110); });
  await fala(14, async () => {
    const tp = V(m().locator('select').filter({ hasText: 'proprietário autônomo' })); const o1 = await tp.evaluate(e => [...e.options].find(x => x.text.startsWith('Transportes Exemplo'))?.value); if (o1) await sel(tp, o1, 800); else avisos.push('sem transportadora no veículo');
    const mt = V(m().locator('select').filter({ hasText: '— nenhum —' })); const o2 = await mt.evaluate(e => [...e.options].find(x => x.text.startsWith('Motorista Exemplo'))?.value); if (o2) await sel(mt, o2, 800); else avisos.push('sem motorista no veículo');
    await salvar();
  });
  await p.screenshot({ path: `${SAIDA}/aula34-veiculos.png` });
  await fala(15, async () => { await pausa(p, 800); await tenta(p.getByText('EXE1A23').first()); await pausa(p, 1500); await tenta(p.getByText(/^Transportadoras \(/)); await pausa(p, 800); await tenta(p.getByText(/^Motoristas \(/)); });
  await p.screenshot({ path: `${SAIDA}/aula34-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula34${B ? 'b' : ''}-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
