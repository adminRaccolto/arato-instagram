// Aula 31a: preparar o produtor para emitir NF-e. Cadastros → Cadastros — Entidades → Produtores → Editar
// "Agropecuária Boa Esperança": CNPJ fictício 98.765.432/0001-98, regime Produtor Rural PJ, endereço fictício;
// aba Inscrições Estaduais: IE fictícia 13123456780 (MT), Nova Mutum, vínculo à Fazenda Boa Esperança, IBGE 5106224 → Salvar.
// Não usa a lupa de consulta da IE. SALVAR=0 faz ensaio sem salvar.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '11.05,1.88,2.64,1.54,4.28,10.68,4.94,9.06,9.20,6.79,3.13,1.59,8.83').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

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
  const CAD = () => V(p.getByText('Cadastros', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const campo = n => V(m().getByRole('textbox', { name: n, exact: true }));
  const digita = async (loc, txt, antes = 500, delay = 110) => { await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CAD()); });
  await fala(2, async () => { await clicar(p, CAD(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Cadastros — Entidades'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Produtores'), 400); });
  await fala(5, async () => { await pausa(p, 1500); const r = V(p.locator('tr').filter({ hasText: 'Agropecuária Boa Esperança' })); await tenta(r.getByText('Agropecuária Boa Esperança')); await pausa(p, 1200); const ed = r.getByText('Editar', { exact: true }).first(); await moverPara(p, r.locator('td').last()); await pausa(p, 500); await ed.dispatchEvent('click'); });
  await fala(6, async () => { await pausa(p, 1200); await digita(campo('CNPJ'), '98765432000198', 600, 130); await pausa(p, 800); await escolher(p, V(m().locator('select').filter({ hasText: 'Produtor Rural PJ' })), { label: 'Produtor Rural PJ' }, 1200); });
  await fala(7, async () => { await digita(campo('CEP'), '78450000', 400, 60); await digita(campo('Logradouro'), 'Estrada Exemplo, Km 10', 300, 40); await digita(campo('Número'), 'S/N', 300, 60); await digita(campo('Bairro'), 'Zona Rural', 300, 50); });
  await fala(8, async () => { await clicar(p, V(m().getByText('Inscrições Estaduais', { exact: true })), 500); await pausa(p, 1200); await tenta(m().getByText(/Nenhuma inscrição estadual cadastrada/)); });
  await fala(9, async () => { await digita(campo('IE *'), '13123456780', 600, 140); await digita(campo('Município'), 'Nova Mutum', 600, 90); });
  await fala(10, async () => { await digita(campo('Código IBGE'), '5106224', 600, 150); });
  await fala(11, async () => { await clicar(p, V(m().getByText('Nenhuma', { exact: true })), 500); await pausa(p, 800); await clicar(p, p.getByText('Fazenda Boa Esperança', { exact: true }).filter({ visible: true }).last(), 600); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: /Adicionar$/ })), 400); await pausa(p, 500); await tenta(m().getByText('13123456780').first()); });
  await p.screenshot({ path: `${SAIDA}/aula31a-ie.png` });
  await fala(12, async () => { if (SALVAR) { await clicar(p, V(m().getByRole('button', { name: 'Salvar', exact: true })), 600); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } await pausa(p, 1500); } else await moverPara(p, V(m().getByRole('button', { name: 'Salvar', exact: true }))); });
  await fala(13, async () => { await pausa(p, 1000); const r = V(p.locator('tr').filter({ hasText: 'Agropecuária Boa Esperança' })); await tenta(r.getByText(/98\.765\.432/)); });
  await p.screenshot({ path: `${SAIDA}/aula31a-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula31a-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
