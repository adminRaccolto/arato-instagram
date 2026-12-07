# Conta de demonstração "Bruno Palmares - DEMO": dados de exemplo
> Conta criada pelo Gino só para a demonstração comercial (login fora do repositório). Tudo é **fictício** (EXEMPLO).
> Populada por automação em 05–06/12/2026, pelas telas do Arato (layout novo).

## Cadastros
- Produtor **Bruno Palmares** (PF). **Fazenda Santa Rita**, Sorriso/MT, 3.000 ha (2.400 próprios + 600 arrendados).
- Documentos: matrícula 4.512, CAR, NIRF, ITR 2026 (pago), CCIR. Talhões 01–04 (600 ha, próprios) e 05 (600 ha, arrendado).
- Arrendamento: João Batista Ferreira, 600 ha, 10 sc soja/ha/ano, 01/10/2025–30/09/2030 → 5 contratos de comprometimento (ARR-SOJ, 6.000 sc/safra).
- Ciclos: **Soja 2025/2026** (3.000 ha), **Milho 2ª 2026** (1.800 ha), **Soja 2026/2027** (3.000 ha, em andamento).
- Pessoas fictícias (sem CNPJ): AgroCerrado Insumos, Nutri Solo Fertilizantes, Posto Chapadão, Grãos do Norte (comprador), Cerealista Vale Verde (comprador), Cooperativa de Crédito Centro-Norte, Transportadora Rota do Grão, Oficina Diesel Norte, Seguradora Rural Planalto, Agronomia & Campo, Concessionária de Energia, Colhe Bem, Aviação Céu Azul.
- Contas: Conta Movimento (Coop. Centro-Norte, saldo inicial R$ 850 mil) e Caixa. Depósito de Insumos e Armazém Sede (silos). 10 insumos genéricos, 5 máquinas.
- Grupo de acesso **Administrador** (usuário demo).

## Movimento (safra 2025/2026 completa + 2026/2027 em andamento)
- 10 NFs de insumo processadas (estoque + CP); 2025/26 pagas, 2026/27 em aberto (2027).
- Soja 25/26: plantio 60 kg/ha, adubação, 6 aplicações. Milho 2ª: plantio, ureia em cobertura, 2 aplicações. Soja 26/27: plantio, adubação, 2 aplicações.
- **474 romaneios de entrada**: soja 183.941 sc (61,3 sc/ha), milho 195.956 sc (108,9 sc/ha).
- Contratos de venda: CTR-2026/006 (120.000 sc soja R$ 118), /007 (50.000 sc soja R$ 121,50), /008 (150.000 sc milho R$ 52), /009 (soja 26/27 40.000 sc R$ 125, venda antecipada). Três recebidos.
- Custeio **CCB-2025/0917** lido pela IA (PDF fictício), R$ 6 milhões, 11,5% a.a., SAC 2 parcelas, liberado e quitado.
- Custos diretos pagos: diesel, manutenção, colheita terceirizada, frete, secagem/energia, seguro agrícola, assistência técnica, análise de solo, folha.
- Alertas na tela inicial: CP vencida, vencendo amanhã / 2–3 dias / semana; estoque negativo (glifosato e óleo).

## DRE 2025/2026 (receita = contratos confirmados)
Receita R$ 28,0 mi · custos ≈ R$ 15 mi · Soja ≈ R$ 3.000/ha de custo.

## Pendências no sistema (reportadas ao Gino)
- Nova Colheita não grava o produto (envia `produto: "soja"`, sem `produto_id`) → DRE sem "produção aprovada".
- Contrato financeiro manual trava em "Salvando…" (pelo PDF/IA salva).
- Texto da pulverização promete CP "Defensivos Agrícolas" que não é gerado.
- Plantio com colheita prevista/produtividade: corrigido em 05/12.

## Conciliação bancária (06/12/2026)
- Extrato fictício `extrato-exemplo-coop-centro-norte.ofx` (gerado no scratchpad, conta 567890): 34 movimentos de 15/08/2025 a 15/09/2026.
  28 pagamentos já baixados + liberação do custeio (R$ 6 milhões, 15/09/2025) + 4 tarifas + 1 IOF.
- Importado na Conta Movimento — Coop. Centro-Norte: **29 sugestões** e **5 pendentes** (tarifas e IOF, sem lançamento).
  As sugestões ficaram **sem aceitar**, para o vídeo clicar em "Aceitar todas as sugestões" e mostrar as 5 pendências.

## Colheita refeita (07/12/2026)
- Os 475 romaneios soltos foram estornados e excluídos (lista zerada).
- 8 colheitas criadas em Produção → Colheita, com os romaneios dentro (todos Confirmados, entrada no Armazém Sede):
  Soja 25/26: T01 49 rom. 39.346 sc · T02 47 rom. 37.800 sc · T03 45 rom. 36.000 sc · T04 45 rom. 36.300 sc · T05 (arrendado) 43 rom. 34.200 sc.
  Milho 2ª 2026: T01 85 rom. 68.768 sc · T02 81 rom. 64.800 sc · T03 77 rom. 62.079 sc.
- **Pendente no sistema:** o card da colheita segue "Aguardando pesagem" e o Finalizar mostra 0,0 sc; o DRE continua com Produção aprovada 0.
  Corrigido em 07/12: as 8 colheitas foram **finalizadas**; DRE com produção aprovada de 379.292 sc.
