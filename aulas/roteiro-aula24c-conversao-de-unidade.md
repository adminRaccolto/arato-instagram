# Aula 24c · Conversão de unidade na entrada (roteiro)
> Série Compras e Estoque (Bloco 3) · voz da Lucilene · uma fala por clique · selo "EXEMPLO · dados fictícios". Layout novo (dock). Conta Raccolto.
> Pedido do Gino: a unidade da nota pode ser diferente da unidade do cadastro (semente em kg, nota em BAG) e isso altera o estoque.
> XML fictício derivado do exemplo anonimizado da 24b (não vai para o repositório): NF 824, "SEMENTE DE SOJA EXEMPLO TSI BAG 40KG",
> 50 BAG a R$ 240,00 = R$ 12.000,00. Classificação: boleto, Compra de Sementes, Agropecuária Boa Esperança, Soja 26/27 Boa Esperança.
> Catálogo Semente de Soja Exemplo (kg) → aviso "NF em BAG ≠ cadastro em kg" → Bag → Kg (manual), total 2.000 kg; lote LOTE-EX-2026-01
> com 2.000 kg; Barracão de Insumos; Processar NF. Kardex: +2.000 kg a R$ 6,00 (R$ 12.000,00). Esperas de processamento cortadas.
> Falas 2–4 e 8 da Aula 24; fala 5 da 24b.

| # | Clique / tela | Fala |
|---|---|---|
| 1 | Tela inicial | Nesta aula, você vai ver por que a conversão de unidade é tão importante na entrada da nota. Se a semente está cadastrada em quilos e a nota vem em bags, sem a conversão o estoque entra errado, e o custo médio também. |
| 2 | Dock: Documentos Fiscais | Clique em Documentos Fiscais. |
| 3 | Entradas | Depois, em Entradas. |
| 4 | Notas de Fornecedores | E em Notas de Fornecedores. |
| 5 | + Nova NF de Produtos | Clique em Nova NF de Produtos. |
| 6 | XML | Escolha XML e selecione o arquivo. No nosso exemplo, a nota 824, com 50 bags de 40 quilos de Semente de Soja Exemplo, a 240 reais o bag. |
| 7 | Classificação | O emitente e os valores vieram do XML. Complete a classificação. No nosso exemplo, boleto, Compra de Sementes, Agropecuária Boa Esperança e o ciclo Soja 26/27 Boa Esperança. |
| 8 | Próximo: Itens | Clique em Próximo: Itens. O Arato salva a nota como rascunho. |
| 9 | Catálogo + aviso | Associe o item ao catálogo. No nosso exemplo, Semente de Soja Exemplo, que é controlada em quilos. Repare no aviso: a nota está em bag, e o cadastro, em quilo. |
| 10 | Bag → Kg | Se você deixar sem conversão, os 50 bags entram como 50 quilos. O certo é escolher Bag para Quilo e informar o peso total. No nosso exemplo, 50 bags de 40 quilos, ou seja, 2 mil quilos. |
| 11 | Lote | Como é semente, informe também o lote e o peso de cada lote. No nosso exemplo, o lote da nota, com 2 mil quilos. |
| 12 | Depósito + Processar | Escolha o depósito, no nosso exemplo, Barracão de Insumos, e clique em Processar NF. |
| 13 | Kardex | Pronto. No Kardex da Semente de Soja Exemplo, a entrada aparece com 2 mil quilos, a 6 reais o quilo: o mesmo custo de 240 reais por bag, agora na unidade do estoque. |
