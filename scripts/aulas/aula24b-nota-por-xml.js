// Aula 24b: nota de fornecedor importada por XML (layout novo, dock). XML de exemplo ANONIMIZADO a partir de uma NF-e real
// enviada pelo Gino (emitente "Agro Insumos Exemplo Ltda" CNPJ de teste 11.222.333/0001-81, destinatário "Produtor Exemplo",
// chave recalculada, sem assinatura nem textos com nomes). NF 823: MAP Cristal 500 kg a R$ 12,00 = R$ 6.000,00, venc. 30/04/2027.
// O arquivo fica fora do repositório (XML=caminho). Locução audio24b/f1..f14 (f2-f4, f10, f13 da Aula 24).
const { abrir, pausa, clicar, moverPara, escolher } = require('./aula');
const fs = require('fs');
const SALVAR = process.env.SALVAR === '1';
const SAIDA = process.env.SAIDA || `${__dirname}/videos`;
const XML = process.env.XML;
const DUR = [13.34, 2.21, 2.03, 2.30, 3.25, 8.99, 11.21, 11.50, 16.44, 4.78, 15.76, 7.64, 2.30, 9.76];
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
  const m = () => p.locator('[data-arato-overlay="true"]').last();
  const conf = async () => { await pausa(p, 500); const c = V(p.getByRole('button', { name: 'Confirmar', exact: true })); if (await c.count()) await clicar(p, c, 1200); };
  const sel = t => V(m().locator('select').filter({ hasText: t }));
  const C = r => V(m().getByText(r)).locator('xpath=following::input[1]');

  await p.goto('https://web.arato.agr.br/', { waitUntil: 'networkidle' });
  await pausa(p, 2500);
  const ent = p.getByRole('button', { name: 'Entendi' }); if (await ent.isVisible().catch(() => false)) { await ent.dispatchEvent('click'); await pausa(p, 600); }
  const inicioUtil = (Date.now() - t0) / 1000;

  await fala(1, async () => { await p.mouse.move(800, 420, { steps: 30 }); await pausa(p, 10500); await moverPara(p, dock('Documentos Fiscais')); });
  await fala(2, async () => { await clicar(p, dock('Documentos Fiscais'), 500); });
  await fala(3, async () => { await clicar(p, dock(/^Entradas$/), 500); });
  await fala(4, async () => { await clicar(p, dock('Notas de Fornecedores'), 500); });
  await fala(5, async () => { await pausa(p, 1000); await clicar(p, V(p.getByRole('button', { name: /Nova NF de Produtos/ })), 600); });
  await fala(6, async () => { await clicar(p, V(m().getByRole('button', { name: /XML/ })), 1500); await pausa(p, 800); await tenta(m().getByText('Arquivo XML da NF-e')); await pausa(p, 1500); await m().locator('input[type=file]').first().setInputFiles(XML); await pausa(p, 1500); });
  await fala(7, async () => { for (const r of [/^Número da NF/, /^Data de Emissão/, /^Natureza da Operação/, /^Nome do emitente/, /^CNPJ do Emitente/, /^Valor Produtos/, /^Vencimento da CP/, /^Chave de Acesso/]) { await tenta(C(r)); await pausa(p, 650); } });
  await fala(8, async () => { await tenta(m().getByRole('button', { name: 'Cadastro Fornecedor' })); await pausa(p, 3000); await clicar(p, V(m().getByText('Selecionar do cadastro…')), 1500); await p.keyboard.type('Agro Ins', { delay: 60 }); await pausa(p, 900); await clicar(p, p.getByText('Agro Insumos Exemplo Ltda', { exact: true }).filter({ visible: true }).last(), 800); });
  await fala(9, async () => {
    await escolher(p, sel('A Prazo — Boleto'), { label: 'A Prazo — Boleto' }, 1500);
    await clicar(p, V(m().getByText('— nenhuma —')), 1500); await p.keyboard.type('ADUBOS', { delay: 90 }); await pausa(p, 700); await clicar(p, V(m().getByText('2.01.01.01.004 — COMPRA DE ADUBOS E FERTILIZANTES')), 600);
    await escolher(p, sel('Agropecuária Boa Esperança'), { label: 'Agropecuária Boa Esperança' }, 1800);
    await tenta(sel('Safra 2031/2032')); await pausa(p, 1000);
    await escolher(p, sel('Soja 26/27 Boa Esperança'), { label: 'Soja 26/27 Boa Esperança' }, 1500);
  });
  await p.screenshot({ path: `${SAIDA}/aula24b-cab.png` });
  await fala(10, async () => { const s = V(m().getByRole('button', { name: /Próximo: Itens/ })); if (SALVAR) { await clicar(p, s, 700); await conf(); for (let k = 0; k < 20 && !/Passo 2/.test(await m().innerText().catch(() => '')); k++) await pausa(p, 500); } else { await moverPara(p, s); await pausa(p, 400); await clicar(p, V(m().getByRole('button', { name: 'Cancelar', exact: true })), 500); } });
  if (SALVAR) {
    await fala(11, async () => {
      await pausa(p, 1200); await tenta(V(m().getByPlaceholder('Descrição na NF'))); await pausa(p, 1500); await tenta(m().getByText(/R\$ 12,0/)); await pausa(p, 1200);
      await clicar(p, V(m().getByText('— catálogo —')), 1200); await p.keyboard.type('MAP', { delay: 120 }); await pausa(p, 800); await clicar(p, p.getByText(/^Adubo MAP Exemplo/).filter({ visible: true }).last(), 600);
      await escolher(p, sel('— sem conversão —'), { label: '— sem conversão —' }, 1500);
    });
    await fala(12, async () => { await escolher(p, sel('Barracão de Insumos'), { label: 'Barracão de Insumos — insumo_fazenda' }, 1500); await tenta(m().getByText(/Total itens/)); await pausa(p, 1500); await tenta(m().getByText(/item\(s\) → estoque insumo/)); });
    await p.screenshot({ path: `${SAIDA}/aula24b-itens.png` });
    await fala(13, async () => { await clicar(p, V(m().getByRole('button', { name: /Processar NF/ })), 600); await conf(); for (let k = 0; k < 90 && await m().count(); k++) await pausa(p, 500); });
    await fala(14, async () => { await pausa(p, 1500); const r = V(p.locator('tbody tr').filter({ hasText: '823' })); await tenta(r.getByText('823')); await pausa(p, 1500); await tenta(r.getByText(/Processada/)); });
  }
  await p.screenshot({ path: `${SAIDA}/aula24b-final.png` });
  await pausa(p, 1500);
  const video = p.video(); await ctx.close(); await b.close();
  const caminho = await video.path();
  fs.writeFileSync(`${SAIDA}/aula24b-tempos.json`, JSON.stringify({ video: caminho, inicioUtil, marcas, avisos, fim: (Date.now() - t0) / 1000 }, null, 1));
  console.log(JSON.stringify({ video: caminho, inicioUtil, n: marcas.length, avisos }));
})();
