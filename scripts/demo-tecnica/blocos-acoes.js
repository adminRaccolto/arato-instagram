// Apresentação técnica: ações de tela por bloco ([índice da frase, ação]). Blocos 1 e 15 são cartelas.
const T = (p, re) => p.getByText(re).first();
const linha = (p, txt) => p.locator('tr').filter({ hasText: txt }).first();
const fechaModal = async h => { for (let k = 0; k < 3; k++) { const ov = h.p.locator('[data-arato-overlay="true"]'); if (!(await ov.count())) return; const x = ov.last().getByRole('button', { name: /^(×|✕|Fechar|Cancelar)$/ }).first(); if (await x.isVisible().catch(() => false)) await h.click(x, 500); else { await h.p.keyboard.press('Escape'); await h.pausa(400); } } };

module.exports = {
  2: { // Navegação e Início
    setup: async h => { await h.mover(900, 600); },
    passos: [
      [0, async h => { await h.hover('Contexto de trabalho', 900); for (const r of [/^Cliente:/, /^Produtor \/ empresa:/, /^Fazenda:/, /^Ano-safra:/]) await h.hover(h.p.getByText(r).last(), 700); }],
      [2, async h => { await h.mover(560, 990); await h.mover(1440, 990); }],
      [3, async h => { await h.click(h.p.getByText('Financeiro', { exact: true }).last(), 900); await h.hover('Tesouraria', 600); await h.hover('Relatórios Financeiros', 600); await h.p.keyboard.press('Escape'); await h.pausa(300); const x = h.p.getByRole('button', { name: '×' }).last(); if (await x.isVisible().catch(() => false)) await h.click(x, 300); }],
      [4, async h => { await h.hover('Início', 500); await h.hover('Alertas & Pendências'); }],
      [5, async h => { await h.hover(T(h.p, /VENCIDA/), 1500); await h.hover(T(h.p, /CP vence/), 1500); await h.hover(T(h.p, /CP vencem em/), 1200); await h.hover(T(h.p, /insumos com estoque negativo/)); }],
      [6, async h => { await h.hover(T(h.p, /^Quadro de Avisos/), 900); await h.hover(T(h.p, /CND Federal/)); }],
      [7, async h => { await h.rolar(380); await h.hover(T(h.p, /^Inconsistências de Conciliação/), 900); await h.hover(T(h.p, /PAG COOPERATIVA/)); }],
      [8, async h => { await h.rolar(-380); await h.hover(T(h.p, /^Soja CBOT/i), 1000); await h.hover(T(h.p, /^Milho CBOT/i), 1000); await h.hover(T(h.p, /^USD/i), 700); await h.hover(T(h.p, /^PTAX/i)); }],
    ],
  },
  3: { // Cadastros e implantação
    setup: async h => { await h.mover(900, 600); },
    passos: [
      [0, async h => { await h.menu('Cadastros', 'Cadastros — Entidades', 'Produtores'); }],
      [1, async h => { await h.hover(T(h.p, /^Bruno Palmares$/), 1500); await h.hover(T(h.p, /Pessoa Física|^PF$/)); }],
      [2, async h => { await h.menu('Cadastros', 'Cadastros — Entidades', 'Fazendas e Talhões'); await h.hover('Fazenda Santa Rita', 900); for (const d of ['CAR', 'ITR', 'NIRF', 'CCIR']) await h.hover(h.p.getByText(d, { exact: true }).first(), 600); }],
      [3, async h => { await h.click(h.p.getByRole('button', { name: /Talhões \/ Matrículas/ }).first(), 1200); await h.hover(T(h.p, /^Matrículas do Imóvel/), 800); await h.hover(T(h.p, /^Talhão 01/), 800); await h.hover(T(h.p, /^Talhão 05/), 800); await h.hover(T(h.p, /^Arrendado/)); }],
      [4, async h => { await h.hover(T(h.p, /Área cadastrada em talhões/), 1200); await h.hover(T(h.p, /Completo/)); }],
      [5, async h => { await h.menu('Produção', 'Planejamento', 'Safras e Ciclos'); await h.hover(T(h.p, /^Anos Safra/), 600); await h.click(T(h.p, /^2025\/2026/), 1000); }],
      [6, async h => { await h.hover(T(h.p, /Soja 2025\/2026/), 1500); await h.hover(T(h.p, /Milho 2ª 2026/)); }],
      [7, async h => { await h.hover(T(h.p, /Receita bruta estimada/)); }],
    ],
  },
  4: { // Planejamento
    setup: async h => { await h.ir('/lavoura/planejamento'); await h.mover(900, 500); },
    passos: [
      [0, async h => { const s = h.p.locator('select'); await h.sel(s.nth(0), '2025/2026'); const o = await s.nth(1).locator('option').allInnerTexts(); await h.sel(s.nth(1), o.find(x => x.startsWith('Soja 2025/2026'))); await h.hover(T(h.p, /3\.000,00 ha · 62,00 sc\/ha/)); }],
      [1, async h => { await h.hover(T(h.p, /^Margem Líquida/), 1500); await h.hover(T(h.p, /^Deduções Fiscais/), 1500); await h.hover(T(h.p, /^Ponto de Equilíbrio/), 1500); await h.hover(T(h.p, /^Folga acima do PE|Safra VIÁVEL/)); }],
      [2, async h => { for (const c of ['Sementes', 'Fertilizantes', 'Defensivos']) await h.hover(linha(h.p, c), 1000); await h.hover(h.p.getByRole('button', { name: '+ Item' }).first()); }],
      [3, async h => { await h.click(h.p.getByRole('button', { name: 'Planejado × Realizado' }), 1500); await h.hover(linha(h.p, 'Sementes'), 900); await h.hover(linha(h.p, 'Fertilizantes')); }],
      [4, async h => { await h.click(h.p.getByRole('button', { name: 'Orçamento', exact: true }), 1200); await h.hover(T(h.p, /^Ponto de Equilíbrio/), 2000); await h.hover(T(h.p, /^Folga acima do PE/), 1500); const s = h.p.locator('select'); const o = await s.nth(1).locator('option').allInnerTexts(); await h.sel(s.nth(1), o.find(x => x.startsWith('Milho 2ª 2026'))); await h.pausa(1500); await h.hover(T(h.p, /^Ponto de Equilíbrio/), 1500); await h.hover(T(h.p, /^Folga acima do PE/)); }],
    ],
  },
  5: { // Notas de entrada
    setup: async h => { await h.ir('/fiscal/documentos'); await h.mover(900, 400); },
    passos: [
      [0, async h => { await h.hover('Documentos Fiscais', 800); await h.hover(h.p.getByRole('button', { name: '+ Nova NF de Produtos' })); }],
      [1, async h => { await h.hover(h.p.getByRole('button', { name: '+ Nova NF de Produtos' }), 1200); await h.hover(h.p.getByRole('button', { name: 'Localizar NF-e' }), 1200); await h.hover(h.p.getByRole('button', { name: /Sincronizar SIEG/ }), 1500); await h.click(linha(h.p, '10455').locator('td').nth(5), 800); await h.click(h.p.getByRole('button', { name: 'Abrir NF' }), 300); }],
      [3, async h => { await h.p.getByText('Passo 1').first().waitFor({ timeout: 15000 }).catch(() => {}); await h.hover(T(h.p, /Sieg \/ API/), 1200); await h.hover(h.p.locator('select').filter({ hasText: 'Insumos/Combustíveis' }).first(), 1200); }],
      [4, async h => { await h.hover(T(h.p, /^Pagamento e Classificação/), 800); await h.hover(T(h.p, /COMPRA DE DEFENSIVOS/), 1500); await h.hover(T(h.p, /Atividade Rural \(LCDPR\)/)); }],
      [5, async h => { await h.click(h.p.getByRole('button', { name: /Ver Itens/ }), 1500); await h.hover(T(h.p, /^Associação de produtos/), 800); await h.hover(h.p.locator('[data-arato-overlay="true"] input').nth(1)); }],
      [6, async h => { await h.hover(T(h.p, /^Resumo do processamento/), 1500); }],
      [7, async h => { await h.hover(T(h.p, /NF já processada/)); }],
      [8, async h => { await h.hover(h.p.getByRole('button', { name: /Estornar/ }).last()); }],
      [9, async h => { for (const r of [/Devolver/, /Reclassificar/, /Emitir NF Remessa/]) await h.hover(h.p.getByRole('button', { name: r }).last(), 700); }],
      [10, async h => { await fechaModal(h); await h.menu('Documentos Fiscais', 'Classificação', 'Regras de Classificação Automática'); await h.hover(linha(h.p, 'Herbicidas'), 900); await h.hover(T(h.p, /NCM: 3808\.93/)); }],
      [11, async h => { await h.hover(h.p.getByRole('button', { name: /Padrões Arato/ }).first()); }],
    ],
  },
  6: { // Contratos financeiros com IA
    setup: async h => { await h.ir('/financeiro/contratos'); await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.hover('Contratos Financeiros', 800); await h.hover(h.p.locator('select').filter({ hasText: 'Custeio' }).first(), 800); await h.hover(linha(h.p, 'CCB-2025/0917')); }],
      [1, async h => { await h.click(h.p.getByRole('button', { name: '+ Novo Contrato' }), 1200); const z = h.p.locator('[data-arato-overlay="true"]').last().getByText(/PDF|cédula|arraste/i).first(); await h.hover(z, 400); await h.p.locator('input[type=file]').first().setInputFiles(__dirname + '/../demo/docs/cedula-custeio-exemplo.pdf');
        for (let k = 0; k < 25; k++) { const ok = await h.p.evaluate(() => { let f = 0; document.querySelectorAll('input').forEach(e => { if (e.value.includes('6.000.000')) { e.setAttribute('data-x', 'valor'); f = 1; } if (/^11,5/.test(e.value)) e.setAttribute('data-x', 'taxa'); }); return f; }); if (ok) break; await h.pausa(600); }
        await h.hover(T(h.p, /confiança/i), 900); await h.hover(h.p.locator('[data-x=valor]').first(), 1200); await h.hover(h.p.locator('[data-x=taxa]').first(), 1200); }],
      [2, async h => { await h.click(h.p.getByRole('button', { name: 'Fechar', exact: true }).last(), 500); const c = h.p.getByRole('button', { name: /^(Confirmar|Descartar|Sim)/ }).last(); if (await c.isVisible().catch(() => false)) await h.click(c, 400); await h.click(linha(h.p, 'CCB-2025/0917').getByRole('button', { name: 'Abrir' }), 1500); await h.click(h.p.getByRole('button', { name: 'Liberação', exact: true }).last(), 1200); }],
      [3, async h => { await h.click(h.p.getByRole('button', { name: 'Pagamento', exact: true }).last(), 1200); await h.hover(h.p.locator('[data-arato-overlay="true"] table tr').nth(1), 900); await h.hover(h.p.locator('[data-arato-overlay="true"] table tr').nth(2)); }],
      [4, async h => { await fechaModal(h); await h.menu('Financeiro', 'Complemento Financeiro', 'Seguros / Apólices'); await h.hover(T(h.p, /Lançar Apólice com IA/)); }],
    ],
  },
  7: { // Operações de campo (App Campo e WhatsApp entram como arte, frases 8 a 11)
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.click(h.p.getByText('Produção', { exact: true }).last(), 700); await h.click(h.p.getByText('Operações de Campo', { exact: true }).last(), 900); for (const x of ['Plantio', 'Tratamento de Sementes', 'Adubação de Base', 'Correção de Solo', 'Pulverização Terrestre', 'Aplicação Aérea']) await h.hover(h.p.getByText(x, { exact: true }).last(), 500); await h.click(h.p.getByText('Plantio', { exact: true }).last(), 1200); }],
      [1, async h => { await h.hover(linha(h.p, 'Talhão 01'), 700); for (const c of [/^Safra \/ Talhão/, /^Semente \/ Cultivar/, /^Dose \/ Qtd Total/, /^Área$/, /^Data Plantio/]) await h.hover(T(h.p, c), 500); }],
      [2, async h => { await h.hover(T(h.p, /36\.000,00 kg total/), 1500); await h.hover(T(h.p, /^Custo Semente/)); }],
      [3, async h => { await h.hover(T(h.p, /^Colheita Prev/), 900); await h.hover(T(h.p, /^Produt\. Esp/), 900); await h.hover(T(h.p, /^Receita Esp/)); }],
      [4, async h => { await h.menu('Produção', 'Operações de Campo', 'Pulverização Terrestre'); await h.hover(linha(h.p, 'Herbicida')); }],
      [5, async h => { await h.click(linha(h.p, 'Herbicida').getByRole('button', { name: 'Produtos' }), 1200); await h.hover(T(h.p, /^Dose\/ha|Dose/), 900); await h.hover(T(h.p, /^Total Consumido/)); }],
      [6, async h => { await h.hover(T(h.p, /^Custo Total|^Custo$/), 1200); }],
      [7, async h => { await h.click(h.p.getByRole('button', { name: 'Fechar' }).last(), 600); await h.hover(T(h.p, /Talhão 01, Talhão 02, Talhão 03/)); }],
    ],
  },
  8: { // Colheita
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Produção', 'Colheita', 'Colheita'); await h.hover(T(h.p, /Soja 2025\/2026 · Talhão 01 ·/)); }],
      [1, async h => { const c = h.p.locator('div').filter({ hasText: /Soja 2025\/2026 · Talhão 01 ·/ }).filter({ has: h.p.getByRole('button', { name: '▼' }) }).last(); await h.click(c.getByRole('button', { name: '▼' }), 1200); for (const x of ['Placa', 'Data', 'Peso Bruto', 'Tara']) await h.hover(h.p.getByText(x, { exact: true }).last(), 500); }],
      [2, async h => { for (const x of ['Umid %', 'Imp %', 'Avar %', 'Classificado', 'Sacas']) await h.hover(h.p.getByText(x, { exact: true }).last(), 700); }],
      [3, async h => { await h.menu('Produção', 'Colheita', 'Romaneios de Produção'); await h.hover(T(h.p, /^Confirmado$/)); }],
      [4, async h => { await h.click(h.p.locator('tbody tr').first().getByRole('button', { name: 'Abrir', exact: true }), 1500); await h.hover(h.p.getByRole('button', { name: '↩ Estornar entrada' }), 2000); await fechaModal(h); }],
      [5, async h => { await h.menu('Produção', 'Colheita', 'Colheita'); await h.hover(T(h.p, /Finalizada em/)); }],
      [6, async h => { await h.hover(T(h.p, /57,0 sc\/ha/), 1500); await h.hover(T(h.p, /Talhão 05 \(arrendado\)/), 1500); await h.hover(T(h.p, /65,6 sc\/ha/)); }],
      [7, async h => { if (process.env.ESTOQUE === '1') { await h.menu('Comercial & Logística', 'Relatórios', 'Estoque de Grãos'); await h.hover(T(h.p, /^Soja Transgênica/)); } else { await h.hover(T(h.p, /108,0 sc\/ha/), 1500); await h.hover(T(h.p, /114,6 sc\/ha/)); } }],
    ],
  },
  9: { // Comercialização
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Comercial & Logística', 'Comercialização', 'Contratos de Grãos'); for (const c of [/^Produtor \/ Cliente/, /^Produto$/, /^Volume$/, /^Preço$/, /^Prazo$/]) await h.hover(T(h.p, c), 500); }],
      [1, async h => { await h.hover(linha(h.p, 'CTR-2026/006'), 800); for (const c of [/^Entregue$/, /^Saldo$/]) await h.hover(T(h.p, c), 600); }],
      [2, async h => { await h.menu('Comercial & Logística', 'Comercialização', 'Contratos de Arrendamento'); await h.hover(T(h.p, /João Batista Ferreira/), 900); await h.hover(T(h.p, /Sacas de Soja/)); }],
      [3, async h => { await h.hover(h.p.getByRole('button', { name: 'Gerar por Safra' })); }],
      [4, async h => { await h.hover(T(h.p, /^600,00 ha/), 900); await h.hover(T(h.p, /10,0000 sc\/ha\/ano/)); }],
      [5, async h => { await h.menu('Comercial & Logística', 'Comercialização', 'Compromissos em Grãos'); await h.hover(linha(h.p, 'ARR-SOJ-2026-5856'), 800); await h.hover(linha(h.p, 'CTR-2026/006')); }],
      [6, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Posição de Comercialização'); await h.click(h.p.getByRole('button', { name: /Abrir Filtro e Gerar/ }), 1200); await h.hover(T(h.p, /^Sintético/), 700); await h.hover(T(h.p, /^Analítico/), 700); await h.hover(T(h.p, /^XLSX/)); }],
    ],
  },
  10: { // Saídas e transporte
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Documentos Fiscais', 'Saídas', 'Venda por Contrato'); }],
      [1, async h => { await h.click(h.p.getByRole('button', { name: '+ Nova NF-e por Contrato' }), 1500); await h.hover(T(h.p, /^CTR-2026\/007/), 1000); await h.click(T(h.p, /^CTR-2026\/007/), 2000); await h.hover(T(h.p, /Faturar direto/)); }],
      [2, async h => { await fechaModal(h); await h.menu('Comercial & Logística', 'Fretes e Transporte', 'Transportadoras / Veículos'); await h.hover(T(h.p, /Transportadora Rota do Grão/), 900); await h.click(T(h.p, /^Veículos \/ Caminhões/), 900); await h.hover(T(h.p, /QRT2A45/), 900); await h.click(T(h.p, /^Motoristas \(/), 900); await h.hover(T(h.p, /Carlos Souza/)); }],
      [3, async h => { await h.menu('Comercial & Logística', 'Fretes e Transporte', 'Acerto de Frete (TAC)'); await h.hover(T(h.p, /^Acerto de Frete/)); }],
      [4, async h => { await h.menu('Comercial & Logística', 'Expedição', 'Expedição de Grãos'); await h.hover(T(h.p, /^CTR-2026\/006/), 900); await h.hover(T(h.p, /120\.000 sc a embarcar/)); }],
    ],
  },
  11: { // Financeiro
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Financeiro', 'Contas a Pagar / Receber', 'Contas a Pagar'); await h.hover(T(h.p, /^Origem$/)); }],
      [1, async h => { for (const c of [/^Operação$/, /^Safra$/, /^Ciclo$/, /^Centro Custo$/]) await h.hover(h.p.getByText(c).first(), 700); }],
      [2, async h => { for (const c of ['Vencidos', 'Vencendo (7 dias)', 'Parciais']) await h.hover(h.p.getByText(c, { exact: true }).first(), 600); await h.click(h.p.getByText('Baixados', { exact: true }).first(), 1200); await h.hover(T(h.p, /^Baixa$/)); }],
      [3, async h => { await h.menu('Financeiro', 'Contas a Pagar / Receber', 'Contas a Receber'); }],
      [4, async h => { await h.menu('Financeiro', 'Tesouraria', 'Conciliação Bancária'); await h.hover(h.p.getByRole('button', { name: /Importar OFX/ })); }],
      [5, async h => { await h.click(T(h.p, /Conta Movimento — Coop\. Centro-Norte \(\d+\)/), 800); await h.hover(T(h.p, /PAG AGRONOMIA E CAMPO/), 600); }],
      [6, async h => { await h.hover(h.p.getByRole('button', { name: /Aceitar todas as sugestões/ })); }],
      [7, async h => { await h.hover(T(h.p, /TARIFA PACOTE|IOF OPERACAO|pendentes/)); }],
      [8, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Fluxo de Caixa Previsto'); for (const c of ['Diário', 'Mensal', 'Anual']) await h.hover(h.p.getByText(c, { exact: true }).first(), 500); await h.hover(T(h.p, /^Saldo Inicial/)); }],
      [9, async h => { await h.menu('Financeiro', 'Relatórios Financeiros', 'Endividamento'); await h.click(T(h.p, /Apenas em aberto/), 1200); await h.hover(T(h.p, /Cooperativa de Crédito Centro-Norte/)); }],
    ],
  },
  12: { // Fiscal
    setup: async h => { await h.ir('/configuracoes/modulos?aba=operacoes'); await h.click(h.p.getByText('Tributação NCM', { exact: true }).first(), 1500); await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.hover('Tributação por NCM', 900); for (const c of [/^ICMS Interno/, /^PIS$/, /^COFINS$/, /^IBS\+CBS/]) await h.hover(T(h.p, c), 800); }],
      [1, async h => { await h.hover(T(h.p, /^Padrões do agro/), 1500); const g = linha(h.p, 'Grãos (venda)'); await h.hover(g, 800); await h.hover(g.getByText(/Diferido/).first(), 1200); await h.hover(g.getByText(/Base Red/).first(), 1200); await h.hover(g.getByText(/06 \/ 0\.00%/).first(), 1200); await h.hover(g.getByText(/−60%/).first(), 1500); await h.hover(T(h.p, /LC 214\/2025/)); }],
      [2, async h => { await h.menu('Fiscal', 'Obrigações', 'LCDPR'); await h.hover(T(h.p, /Livro Caixa/), 900); await h.menu('Fiscal', 'Controle', 'Certidões (CND)'); await h.hover(T(h.p, /vence em \d+ dias/), 900); await h.menu('Fiscal', 'Obrigações', 'IBS / CBS — 2027'); await h.hover(T(h.p, /CBS — Contribuição/), 700); await h.click(h.p.getByText('Cronograma', { exact: true }).first(), 1000); await h.click(h.p.getByText('Calculadora', { exact: true }).first(), 800); }],
    ],
  },
  13: { // Resultados
    setup: async h => { await h.ir('/custos?aba=dre'); const p = h.p; await p.waitForTimeout(1500);
      const s = p.locator('select:visible'); for (let i = 0; i < await s.count(); i++) { const o = await s.nth(i).locator('option').allInnerTexts(); if (o.includes('Fazenda Santa Rita')) await s.nth(i).selectOption({ label: 'Fazenda Santa Rita' }); if (o.includes('2025/2026')) await s.nth(i).selectOption({ label: '2025/2026' }); }
      await p.waitForTimeout(1200); const bs = p.locator('select').filter({ has: p.locator('option[value=contratada]') }); if (await bs.count()) await bs.first().selectOption('estimada');
      const todos = p.getByRole('button', { name: 'Todos', exact: true }); if (await todos.count()) await todos.first().click(); await h.mover(900, 400); },
    passos: [
      [0, async h => { await h.click(h.p.getByRole('button', { name: 'Gerar relatório' }), 2000); await h.hover(T(h.p, /^Margem bruta/), 900); await h.hover(T(h.p, /^EBITDA/), 900); await h.hover(T(h.p, /^Resultado gerencial/)); }],
      [1, async h => { await h.rolar(-2000); await h.hover(h.p.locator('select').filter({ has: h.p.locator('option[value=contratada]') }).first()); }],
      [2, async h => { const v = h.p.locator('select').filter({ hasText: 'R$ por saca' }).first(); await h.sel(v, 'R$ por hectare'); await h.pausa(1200); await h.sel(v, 'R$ por saca'); await h.pausa(1200); await h.sel(v, 'R$ total'); }],
      [3, async h => { await h.hover(T(h.p, /^Receita R\$/), 1500); await h.hover(T(h.p, /^Custo R\$/), 1500); await h.hover(T(h.p, /^Resultado R\$/)); }],
      [4, async h => { await h.hover(T(h.p, /^Produtividade da área colhida/), 1500); await h.rolar(400); await h.hover(h.p.locator('td a, td u, td [style*="underline"]').first()); }],
      [5, async h => { await h.menu('Resultados', 'Custos', 'Regras de Rateio'); }],
    ],
  },
  14: { // Configurações, automações, Olívia
    setup: async h => { await h.mover(900, 500); },
    passos: [
      [0, async h => { await h.menu('Configurações', 'Usuários', 'Usuários e Permissões'); await h.hover(T(h.p, /Administrador/), 1200); await h.menu('Configurações', 'Usuários', 'Auditoria'); }],
      [1, async h => { await h.ir('/configuracoes/automacoes'); for (const x of ['Alertas de Vencimento', 'Relatório Semanal', 'Atualização de Preços', 'Importação Automática SIEG']) await h.hover(x, 1300); }],
      [2, async h => { await h.click(h.p.locator('img[alt="Olívia"]').last(), 1000); await h.click(h.p.getByTitle('Nova conversa'), 600); const i = h.p.getByPlaceholder('Digite sua dúvida...'); await h.click(i, 300); await i.pressSequentially('Onde eu vejo o custo por hectare da minha safra?', { delay: 30 }); await h.p.keyboard.press('Enter'); for (let k = 0; k < 40; k++) { const ok = await h.p.getByText(/Resultados → Custos/).count(); if (ok) break; await h.pausa(700); } await h.pausa(5000); }],
    ],
  },
};
