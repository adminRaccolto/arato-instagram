// Aula 31b: Parâmetros Fiscais do emitente (NF-e). Configurações → Sistema → Parâmetros Fiscais (NF-e) → aba Fiscal — NF-e
// → emitente PJ "Agropecuária Boa Esperança": ambiente HOMOLOGAÇÃO, série 1, próximo nº 1, IE fictícia 13123456780,
// CRT 3 (Regime Normal), endereço fictício, IBGE 5106224, IBS/CBS "Não", padrões MT → Salvar Configuração.
// Não envia certificado e não muda o ambiente geral. SALVAR=0 faz ensaio sem salvar.
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const DUR = (process.env.DUR || '12.98,2.01,1.78,2.85,7.31,4.73,8.20,7.92,9.61,6.77,7.58,12.64,8.93,2.64,7.60').split(',').map(Number);
const SELO = fs.readFileSync(`${__dirname}/selo-exemplo.js`, 'utf8');
const SALVAR = process.env.SALVAR !== '0';

(async () => {
  fs.mkdirSync(SAIDA, { recursive: true });
  const { b, ctx, p } = await abrir(SAIDA, process.env.SESSAO);
  await ctx.addInitScript(SELO);
  p.on('dialog', d => d.accept());
  const t0 = Date.now(); const marcas = []; const avisos = [];
  const fala = async (i, acao) => {
    const ini = Date.now(); marcas.push({ i, t: (ini - t0) / 1000 });
    if (acao) { try { await acao(); } catch (e) { avisos.push(`fala ${i}: ${e.message.split('\n')[0].slice(0, 120)}`); } }
    const resto = DUR[i - 1] * 1000 + 500 - (Date.now() - ini);
    if (resto > 0) await pausa(p, resto); else if (resto < -300) avisos.push(`fala ${i} estourou ${(-resto / 1000).toFixed(1)} s`);
  };
  const V = loc => loc.filter({ visible: true }).first();
  const tenta = async loc => { if (await V(loc).count()) { await centro(V(loc)); await moverPara(p, V(loc)); } else avisos.push('não achei ' + loc); };
  const CONF = () => V(p.getByText('Configurações', { exact: true }));
  const dlg = t => V(p.locator('dialog[open]').getByText(t, { exact: true }));
  const L = re => V(p.locator('label').filter({ hasText: re })).locator('xpath=following-sibling::*[1]');
  const fecha = () => p.evaluate(() => document.querySelectorAll('dialog[open]').forEach(d => d.close()));
  const centro = async loc => { await loc.evaluate(e => e.scrollIntoView({ block: 'center', behavior: 'smooth' })).catch(() => {}); await pausa(p, 500); await fecha(); };
  const digita = async (loc, txt, antes = 500, delay = 110) => { await centro(loc); await clicar(p, loc, antes); await p.keyboard.press('Control+A'); await loc.pressSequentially(txt, { delay }); };

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, DUR[0] * 1000 - 2500); await moverPara(p, CONF()); });
  await fala(2, async () => { await clicar(p, CONF(), 400); });
  await fala(3, async () => { await clicar(p, dlg('Sistema'), 400); });
  await fala(4, async () => { await clicar(p, dlg('Parâmetros Fiscais (NF-e)'), 400); });
  await fala(5, async () => { await pausa(p, 1500); await fecha(); await clicar(p, V(p.getByText('Fiscal — NF-e', { exact: true })), 500); await pausa(p, 1500); await clicar(p, V(p.getByText('PJ — e-CNPJ', { exact: true })), 800); });
  await fala(6, async () => { await pausa(p, 800); await tenta(L(/^CPF \/ CNPJ Emitente$/i)); await pausa(p, 1200); await tenta(L(/^Razão Social \/ Nome$/i)); });
  await fala(7, async () => { await centro(L(/^Ambiente$/i).locator('select')); await escolher(p, L(/^Ambiente$/i).locator('select'), { label: 'Homologação' }, 1500); });
  await fala(8, async () => { await digita(L(/^Série NF-e$/i), '1', 1200, 200); await digita(L(/^Próx\. Número NF-e$/i), '1', 1500, 200); });
  await fala(9, async () => { await centro(L(/^CRT/i).locator('select')); await escolher(p, L(/^CRT/i).locator('select'), { label: '3 – Regime Normal' }, 800); await digita(L(/^Inscrição Estadual$/i), '13123456780', 600, 120); avisos.push('IE após 9: ' + await L(/^Inscrição Estadual$/i).inputValue()); });
  await fala(10, async () => { await digita(L(/^CEP$/i), '78450-000', 200, 40); await digita(L(/^Logradouro$/i), 'Estrada Exemplo, Km 10', 150, 25); await digita(L(/^Bairro/i), 'Zona Rural', 150, 30); await digita(L(/^Município$/i), 'Nova Mutum', 150, 30); await digita(L(/^Código IBGE$/i), '5106224', 150, 40); });
  await fala(11, async () => { await tenta(L(/^CFOP Venda \(Mesmo Estado\)$/i)); await pausa(p, 1500); await tenta(L(/^CFOP Venda \(Outro Estado\)$/i)); await pausa(p, 1500); await tenta(L(/^CFOP Remessa Depósito$/i)); });
  await fala(12, async () => { await tenta(p.getByText(/Certificado não configurado/)); await pausa(p, 1500); await tenta(p.getByText('Enviar certificado A1 (.pfx)')); await pausa(p, 1500); await centro(L(/^Contribuinte de IBS/i).locator('select')); await escolher(p, L(/^Contribuinte de IBS/i).locator('select'), { index: 1 }, 1500); });
  await fala(13, async () => { await centro(V(p.getByText('Pré-preencher padrões MT (Mato Grosso)'))); await clicar(p, V(p.getByText('Pré-preencher padrões MT (Mato Grosso)')), 600); await pausa(p, 1200); const ck = V(p.locator('label,div').filter({ hasText: /^ICMS diferido em operações internas/ }).locator('input[type=checkbox]')); if (await ck.count() && !(await ck.isChecked())) await clicar(p, ck, 600); await pausa(p, 800); avisos.push('IE após 13: ' + await L(/^Inscrição Estadual$/i).inputValue()); });
  await p.screenshot({ path: `${SAIDA}/aula31b-form.png`, fullPage: true });
  await fala(14, async () => { const s = V(p.getByRole('button', { name: 'Salvar Configuração' })); await centro(s); if (SALVAR) { await clicar(p, s, 600); await pausa(p, 600); const c = V(p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Confirmar ação' }).getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) { await moverPara(p, c); await c.click({ force: true }); } } else await moverPara(p, s); });
  await fala(15, async () => { await pausa(p, 1500); await tenta(p.getByText('PJ — e-CNPJ', { exact: true })); });
  await p.screenshot({ path: `${SAIDA}/aula31b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula31b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
