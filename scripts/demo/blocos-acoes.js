// Ações de tela por bloco da demonstração: [índice da frase, ação]. Frases em cues.json.
const T = (p, re) => p.getByText(re).first();
const linha = (p, txt) => p.locator('tr').filter({ hasText: txt }).first();

module.exports = {
  1: { // Início
    setup: async h => { await h.mover(900, 600); },
    passos: [
      [0, async h => { await h.hover('Início', 600); await h.hover(T(h.p, /^Bom dia|^Boa tarde|^Boa noite/)); }],
      [1, async h => { await h.hover('Contexto de trabalho', 1200); await h.hover(T(h.p, /^Fazenda:/), 900); await h.hover(T(h.p, /^Ano-safra:/)); }],
      [2, async h => { await h.mover(560, 990); await h.mover(1440, 990); }],
      [3, async h => { await h.hover(T(h.p, /^Soja CBOT/i), 1500); await h.hover(T(h.p, /^Milho CBOT/i), 1500); await h.hover(T(h.p, /^PTAX/i)); }],
      [4, async h => { await h.hover('Alertas & Pendências'); }],
      [6, async h => { await h.hover(T(h.p, /CP vence amanhã/)); }],
      [7, async h => { await h.hover(T(h.p, /insumos com estoque negativo/)); }],
      [8, async h => { await h.rolar(380); await h.hover(T(h.p, /CND Federal/)); }],
      [9, async h => { await h.rolar(-380); await h.mover(900, 500); }],
    ],
  },
  2: { // Automações e Olívia
    setup: async h => { await h.mover(900, 600); },
    passos: [
      [0, async h => { await h.menu('Configurações'); }],
      [1, async h => { await h.menu('Sistema'); await h.ir('/configuracoes/automacoes'); await h.hover('Alertas de Vencimento', 1500); await h.hover(T(h.p, /^Ativa$/)); }],
      [2, async h => { await h.hover('Relatório Semanal', 1200); }],
      [3, async h => { await h.hover('Atualização de Preços', 1200); }],
      [4, async h => { await h.click(h.p.locator('img[alt="Olívia"]').last(), 1200); await h.click(h.p.getByTitle('Nova conversa'), 800); }],
      [5, async h => { const i = h.p.getByPlaceholder('Digite sua dúvida...'); await h.click(i, 300); await i.pressSequentially('Onde eu vejo o custo por hectare da minha safra?', { delay: 35 }); await h.p.keyboard.press('Enter'); }],
      [6, async h => { await h.pausa(1500); await h.hover(T(h.p, /Resultados → Custos → Custo \/ ha/)); }],
    ],
  },
  3: { // Base
    setup: async h => { await h.mover(900, 600); },
    passos: [
      [0, async h => { await h.menu('Cadastros', 'Cadastros — Entidades', 'Fazendas e Talhões'); }],
      [1, async h => { await h.hover('Fazenda Santa Rita', 1200); for (const d of ['CAR', 'ITR', 'NIRF', 'CCIR']) await h.hover(h.p.getByText(d, { exact: true }).first(), 500); }],
      [2, async h => { await h.click(h.p.getByRole('button', { name: /Talhões \/ Matrículas/ }).first(), 1200); await h.hover(T(h.p, /^Talhão 01/)); }],
      [3, async h => { await h.hover(T(h.p, /Talhão 05/), 1500); await h.hover(T(h.p, /Arrendado|arrendado/)); }],
      [4, async h => { await h.menu('Produção', 'Planejamento', 'Safras e Ciclos'); await h.click(T(h.p, /^2025\/2026/), 1200); await h.hover(T(h.p, /Soja 2025\/2026/)); }],
      [5, async h => { await h.hover(T(h.p, /Milho 2ª 2026/), 1500); await h.hover(T(h.p, /^Fazenda Santa Rita/)); }],
    ],
  },
  4: { // Planejamento
    setup: async h => { await h.ir('/lavoura/planejamento'); await h.mover(900, 500); },
    passos: [
      [0, async h => { const s = h.p.locator('select'); await h.sel(s.nth(0), '2025/2026'); const o = await s.nth(1).locator('option').allInnerTexts(); await h.sel(s.nth(1), o.find(x => x.startsWith('Soja 2025/2026'))); }],
      [1, async h => { for (const c of ['Sementes', 'Fertilizantes', 'Defensivos']) await h.hover(linha(h.p, c), 900); await h.hover(T(h.p, /^TOTAL GERAL/)); }],
      [2, async h => { await h.click(h.p.getByRole('button', { name: 'Planejado × Realizado' }), 1500); await h.hover(linha(h.p, 'Sementes'), 800); await h.hover(linha(h.p, 'Fertilizantes')); }],
      [3, async h => { await h.hover(linha(h.p, 'Defensivos'), 600); await h.hover(T(h.p, /\+14,9%/)); }],
    ],
  },
  5: { // Notas sem digitação
    setup: async h => { await h.ir('/fiscal/documentos'); await h.mover(900, 400); },
    passos: [
      [0, async h => { await h.hover('Documentos Fiscais', 800); }],
      [1, async h => { await h.hover(h.p.getByRole('button', { name: /Sincronizar SIEG/ })); }],
      [2, async h => { await h.hover(linha(h.p, '11502'), 600); await h.click(linha(h.p, '10455').locator('td').nth(5), 900); await h.click(h.p.getByRole('button', { name: 'Abrir NF' }), 500); }],
      [4, async h => { await h.p.getByText('Passo 1').first().waitFor({ timeout: 15000 }).catch(() => {}); await h.hover(T(h.p, /Sieg \/ API/), 900); }],
      [5, async h => { await h.hover(T(h.p, /COMPRA DE DEFENSIVOS/), 1500); }],
      [6, async h => { await h.click(h.p.getByRole('button', { name: /Ver Itens/ }), 1500); }],
      [7, async h => { await h.hover(h.p.locator('[data-arato-overlay="true"] table tr').nth(1), 1500); }],
      [8, async h => { await h.p.keyboard.press('Escape'); await h.pausa(500); await h.hover(T(h.p, /^Processada$/)); }],
    ],
  },
  6: { // IA que lê documentos
    setup: async h => { await h.ir('/financeiro/contratos'); await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.hover('Contratos Financeiros'); }],
      [1, async h => { await h.click(h.p.getByRole('button', { name: '+ Novo Contrato' }), 1200); }],
      [2, async h => { const z = h.p.locator('[data-arato-overlay="true"]').last().getByText(/PDF|cédula|arraste/i).first(); await h.hover(z, 400); await h.p.locator('input[type=file]').first().setInputFiles(__dirname + '/../demo/docs/cedula-custeio-exemplo.pdf'); }],
      [4, async h => { for (let k = 0; k < 25; k++) { const ok = await h.p.evaluate(() => { let f = 0; document.querySelectorAll('input').forEach(e => { if (e.value.includes('6.000.000')) { e.setAttribute('data-x', 'valor'); f = 1; } if (/^11,5/.test(e.value)) e.setAttribute('data-x', 'taxa'); }); return f; }); if (ok) break; await h.pausa(600); }
        await h.hover(T(h.p, /Alta confiança|confiança/i), 1000); await h.hover(h.p.locator('[data-x=valor]').first(), 1500); await h.hover(h.p.locator('[data-x=taxa]').first(), 1500); await h.hover(T(h.p, /SAC/), 800); }],
      [5, async h => { await h.rolar(500); await h.pausa(1000); await h.click(h.p.getByRole('button', { name: 'Fechar', exact: true }).last(), 700); const c = h.p.getByRole('button', { name: /^(Confirmar|Descartar|Sim)/ }).last(); if (await c.isVisible().catch(() => false)) await h.click(c, 500); await h.click(linha(h.p, 'CCB-2025/0917').getByRole('button', { name: 'Abrir' }), 1500); await h.click(h.p.getByRole('button', { name: 'Pagamento', exact: true }).last(), 1200); await h.hover(h.p.locator('[data-arato-overlay="true"] table tr').nth(1)); }],
      [6, async h => { await h.p.keyboard.press('Escape'); const f = h.p.getByRole('button', { name: /^(Fechar|×)$/ }).last(); if (await f.isVisible().catch(() => false)) await h.click(f, 500); await h.menu('Financeiro', 'Complemento Financeiro', 'Seguros / Apólices'); await h.hover(T(h.p, /Lançar Apólice com IA/)); }],
    ],
  },
  7: { // Campo (App Campo e WhatsApp entram como arte na montagem, a partir da frase 5)
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Produção', 'Operações de Campo', 'Plantio'); }],
      [1, async h => { await h.hover(linha(h.p, 'Soja 2026/2027'), 700); for (const c of [/Semente de Soja RR/, /^600,00 ha/, /^60,00 kg\/ha/]) await h.hover(T(h.p, c), 600); }],
      [2, async h => { await h.hover(T(h.p, /^R\$ 230\.400,00/), 1500); }],
      [3, async h => { await h.menu('Produção', 'Operações de Campo', 'Pulverização Terrestre'); await h.hover(linha(h.p, 'Herbicida'), 600); }],
      [4, async h => { await h.hover(T(h.p, /^R\$ 69\.000,00/), 800); await h.click(linha(h.p, 'Herbicida').getByRole('button', { name: 'Produtos' }), 1200); }],
    ],
  },
  8: { // Colheita
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Produção', 'Colheita', 'Colheita'); }],
      [1, async h => { const c = h.p.locator('div').filter({ hasText: /Soja 2025\/2026 · Talhão 01 ·/ }).filter({ has: h.p.getByRole('button', { name: '▼' }) }).last(); await h.click(c.getByRole('button', { name: '▼' }), 1200); for (const x of ['Peso Bruto', 'Tara', 'Umid %', 'Imp %', 'Avar %', 'Sacas']) await h.hover(h.p.getByText(x, { exact: true }).first(), 500); }],
      [2, async h => { await h.hover(T(h.p, /Soja 2025\/2026 · Talhão 01 ·/)); }],
      [3, async h => { await h.hover(T(h.p, /^65,6 sc\/ha|Prod\. 65,6/), 1200); await h.rolar(-2000); await h.hover(T(h.p, /103,5 sc\/ha/)); }],
      [4, async h => { if (process.env.ESTOQUE === '1') { await h.menu('Comercial & Logística', 'Relatórios', 'Estoque de Grãos'); await h.hover(T(h.p, /^Soja Transgênica/)); } else { await h.hover(T(h.p, /108,0 sc\/ha/), 1500); await h.hover(T(h.p, /114,6 sc\/ha/)); } }],
    ],
  },
  9: { // Comercialização
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Comercial & Logística', 'Comercialização', 'Contratos de Grãos'); }],
      [1, async h => { for (const c of ['CTR-2026/006', 'CTR-2026/007', 'CTR-2026/008']) await h.hover(linha(h.p, c), 900); await h.hover(T(h.p, /R\$ 118,00\/sc/)); }],
      [2, async h => { await h.menu('Comercial & Logística', 'Comercialização', 'Compromissos em Grãos'); await h.hover(linha(h.p, 'ARR-SOJ-2026-5856')); }],
      [3, async h => { await h.hover(linha(h.p, 'ARR-SOJ-2026-5856').getByText(/6\.000,000 sc/).first()); }],
      [4, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Posição de Comercialização'); await h.click(h.p.getByRole('button', { name: /Abrir Filtro e Gerar/ }), 1200); await h.hover(T(h.p, /^Analítico/)); }],
    ],
  },
  10: { // Logística
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Documentos Fiscais', 'Saídas', 'Venda por Contrato'); }],
      [1, async h => { await h.click(h.p.getByRole('button', { name: '+ Nova NF-e por Contrato' }), 1500); await h.click(T(h.p, /^CTR-2026\/007/), 2500); await h.hover(T(h.p, /Cerealista Vale Verde/)); }],
      [2, async h => { await h.p.keyboard.press('Escape'); await h.pausa(500); const c = h.p.getByRole('button', { name: /^Cancelar$/ }).last(); if (await c.isVisible().catch(() => false)) await h.click(c, 500); await h.menu('Comercial & Logística', 'Fretes e Transporte', 'Transportadoras / Veículos'); await h.hover(T(h.p, /Transportadora Rota do Grão/), 1000); await h.click(T(h.p, /^Veículos \/ Caminhões/), 1000); await h.hover(T(h.p, /QRT2A45/)); }],
      [3, async h => { await h.menu('Comercial & Logística', 'Expedição', 'Expedição de Grãos'); await h.hover(T(h.p, /^CTR-2026\/006/), 900); await h.hover(T(h.p, /120\.000 sc a embarcar/)); }],
    ],
  },
  11: { // Financeiro
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Financeiro', 'Contas a Pagar / Receber', 'Contas a Pagar'); await h.hover(T(h.p, /^Saldo em aberto/)); }],
      [1, async h => { await h.menu('Financeiro', 'Tesouraria', 'Conciliação Bancária'); await h.click(T(h.p, /Conta Movimento — Coop\. Centro-Norte \(\d+\)/), 800); await h.hover(h.p.getByRole('button', { name: /Aceitar todas as sugestões/ }), 200); }],
      [2, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Fluxo de Caixa Previsto'); await h.hover(T(h.p, /^Saldo Inicial/), 400); }],
      [3, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Endividamento'); await h.click(T(h.p, /Apenas em aberto/), 1500); await h.hover(T(h.p, /Evolução por Ano/)); }],
    ],
  },
  12: { // Fiscal
    setup: async h => { await h.ir('/configuracoes/modulos?aba=operacoes'); await h.click(h.p.getByText('Tributação NCM', { exact: true }).first(), 1500); await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.hover('Tributação por NCM'); }],
      [1, async h => { await h.hover(T(h.p, /LC 214\/2025/), 1500); await h.hover(linha(h.p, 'Grãos (venda)'), 1500); await h.hover(T(h.p, /−60% → 0\.40%/)); }],
      [2, async h => { await h.menu('Fiscal', 'Obrigações', 'LCDPR'); await h.hover(T(h.p, /Prazo de entrega/), 1200); await h.menu('Fiscal', 'Controle', 'Certidões (CND)'); await h.hover(T(h.p, /vence em \d+ dias/)); }],
      [3, async h => { await h.menu('Fiscal', 'Obrigações', 'IBS / CBS — 2027'); await h.hover(T(h.p, /CBS — Contribuição sobre Bens e Serviços/)); }],
    ],
  },
  13: { // Resultados
    setup: async h => { await h.ir('/custos?aba=dre'); const p = h.p; await p.waitForTimeout(1500);
      const s = p.locator('select:visible'); for (let i = 0; i < await s.count(); i++) { const o = await s.nth(i).locator('option').allInnerTexts(); if (o.includes('Fazenda Santa Rita')) await s.nth(i).selectOption({ label: 'Fazenda Santa Rita' }); if (o.includes('2025/2026')) await s.nth(i).selectOption({ label: '2025/2026' }); }
      await p.waitForTimeout(1200); const bs = p.locator('select').filter({ has: p.locator('option[value=contratada]') }); if (await bs.count()) await bs.first().selectOption('contratada');
      const todos = p.getByRole('button', { name: 'Todos', exact: true }); if (await todos.count()) await todos.first().click(); await h.mover(900, 400); },
    passos: [
      [0, async h => { await h.hover(T(h.p, /^DRE por Safra e Ciclo/), 600); await h.click(h.p.getByRole('button', { name: 'Gerar relatório' }), 1800); }],
      [1, async h => { await h.hover(T(h.p, /^Receita R\$/), 1200); await h.hover(T(h.p, /^Custo R\$/), 1200); await h.hover(T(h.p, /^Resultado R\$/)); }],
      [2, async h => { await h.sel(h.p.locator('select').filter({ hasText: 'R$ por saca' }).first(), 'R$ por saca'); await h.rolar(450); await h.hover(T(h.p, /^Custo total/)); }],
      [3, async h => { await h.rolar(-450); await h.hover(T(h.p, /^Produtividade da área colhida/)); }],
      [4, async h => { await h.menu('Produção', 'Colheita', 'Colheita'); await h.hover(T(h.p, /Talhão 05 \(arrendado\)/)); }],
      [5, async h => { await h.hover(T(h.p, /57,0 sc\/ha/), 2500); await h.hover(T(h.p, /65,6 sc\/ha/)); }],
      [7, async h => { await h.hover(T(h.p, /114,6 sc\/ha/), 2000); await h.hover(T(h.p, /57,0 sc\/ha/)); }],
    ],
  },
};
