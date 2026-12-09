const { chromium } = require('playwright');
const OUT = __dirname; const BASE = 'https://web.arato.agr.br';
const fechar = async p => { for (let k = 0; k < 3; k++) { const m = p.locator('[data-arato-overlay="true"]').filter({ hasText: 'Olívia · suporte' }).last(); if (!(await m.isVisible().catch(() => false))) break; const a = m.getByRole('button', { name: /Entendi|Ok|Fechar|Ciente/i }).last(); if (await a.count()) await a.click(); else await p.keyboard.press('Escape'); await p.waitForTimeout(500); } };
const ir = async (p, u) => { await p.goto(BASE + u, { waitUntil: 'networkidle' }).catch(() => {}); await p.waitForTimeout(2500); await fechar(p); const r = p.getByRole('button', { name: 'Recolher dock' }); if (await r.isVisible().catch(() => false)) { await r.click(); await p.waitForTimeout(700); } };
const dre = async p => { await ir(p, '/custos?aba=dre'); const s = p.locator('select:visible'); for (let i = 0; i < await s.count(); i++) { const o = await s.nth(i).locator('option').allInnerTexts(); if (o.includes('Fazenda Santa Rita')) await s.nth(i).selectOption({ label: 'Fazenda Santa Rita' }); if (o.includes('2025/2026')) await s.nth(i).selectOption({ label: '2025/2026' }); }
  await p.waitForTimeout(1200); const bs = p.locator('select').filter({ has: p.locator('option[value=contratada]') }); if (await bs.count()) await bs.first().selectOption('estimada');
  const t = p.getByRole('button', { name: 'Todos', exact: true }); if (await t.count()) await t.first().click(); await p.getByRole('button', { name: 'Gerar relatório' }).click(); await p.waitForTimeout(5000); };
const telas = {
  'painel': async p => { await ir(p, '/'); },
  'endividamento': async p => { await ir(p, '/financeiro/endividamento'); await p.getByText(/Apenas em aberto/).first().click(); await p.waitForTimeout(2500); },
  'contratos-financeiros': async p => { await ir(p, '/financeiro/contratos'); },
  'resultado-safra': async p => { await dre(p); const d = p.getByText(/^Receita R\$/).first(); await d.evaluate(e => e.scrollIntoView({ block: 'start' })).catch(() => {}); await p.evaluate(() => { const el = document.scrollingElement; el.scrollBy(0, -80); document.querySelectorAll('*').forEach(x => { if (x.scrollHeight > x.clientHeight + 50 && getComputedStyle(x).overflowY.match(/auto|scroll/)) {} }); }); await p.waitForTimeout(800); },
  'planejamento-ponto-equilibrio': async p => { await ir(p, '/lavoura/planejamento'); const s = p.locator('select'); await s.nth(0).selectOption({ label: '2025/2026' }); await p.waitForTimeout(1500); const o = await s.nth(1).locator('option').allInnerTexts(); await s.nth(1).selectOption({ label: o.find(x => x.startsWith('Soja 2025/2026')) }); await p.waitForTimeout(3000); },
  'colheita-por-talhao': async p => { await ir(p, '/lavoura/colheita'); },
  'custo-ha': async p => { await ir(p, '/custos?aba=custoha'); const s = p.locator('select:visible'); for (let i = 0; i < await s.count(); i++) { const o = await s.nth(i).locator('option').allInnerTexts(); if (o.includes('Fazenda Santa Rita')) await s.nth(i).selectOption({ label: 'Fazenda Santa Rita' }); if (o.includes('2025/2026')) await s.nth(i).selectOption({ label: '2025/2026' }); } await p.waitForTimeout(1200); const t = p.getByRole('button', { name: 'Todos', exact: true }); if (await t.count()) await t.first().click(); await p.getByRole('button', { name: 'Gerar relatório' }).click(); await p.waitForTimeout(5000); const d = p.getByText(/^Custos realizados/).first(); await d.evaluate(e => e.scrollIntoView({ block: 'start' })).catch(() => {}); await p.waitForTimeout(800); },
};
(async () => {
  const b = await chromium.launch();
  for (const [modo, vp, dsf, lista] of [['desk', { width: 1440, height: 900 }, 2, Object.keys(telas)], ['celular', { width: 390, height: 844 }, 3, ['endividamento', 'resultado-safra']]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: dsf, storageState: __dirname + '/../demo/sessao.json', isMobile: modo === 'celular', hasTouch: modo === 'celular' });
    await ctx.addInitScript(() => { try { localStorage.setItem('arato-layout-choice-v2:brunopalmares@arato.agr.br', 'operational'); } catch (e) {} });
    const p = await ctx.newPage(); p.on('dialog', d => d.accept());
    for (const n of lista) { try { await telas[n](p); await p.mouse.move(-10, -10); await p.screenshot({ path: `${OUT}/${n}${modo === 'celular' ? '-celular' : ''}.png` }); console.log('ok', n, modo); } catch (e) { console.log('ERRO', n, modo, e.message.split('\n')[0]); } }
    await ctx.close();
  }
  await b.close();
})();
