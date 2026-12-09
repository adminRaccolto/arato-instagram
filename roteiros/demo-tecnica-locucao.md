# Apresentação técnica do Arato: locução (rascunho para aprovação)
> Uso: processo de venda (o lead assiste antes ou no lugar da demonstração com consultor).
> Voz: a da Olívia (HeyGen). Sem clone do Gino. Abertura e fecho com cartela de título; o resto é tela.
> Tela: layout novo, conta de exemplo "Bruno Palmares - DEMO", selo "EXEMPLO · dados fictícios".
> Tom: técnico e descritivo. Cada frase descreve o que está na tela e o que o sistema faz com o dado.
> Duração estimada: 13 a 15 min (cerca de 2.000 palavras faladas + tempo de tela).
> Status: **aprovado com ajustes do Gino em 08/12/2026** (voz da Lucilene; cartela na abertura e no fecho; custo por absorção ou rateio por centro de custo; WhatsApp com a Olívia).

---

## 1. Abertura (cartela) · ~30 s
Esta é a apresentação técnica do Arato, o sistema de gestão agrícola da Raccolto.
Vamos percorrer o sistema na ordem em que uma fazenda trabalha: cadastros, planejamento, compras e notas, operações de campo, colheita, comercialização, logística, financeiro, fiscal e resultados.
Os dados são de uma conta de exemplo: a Fazenda Santa Rita, em Sorriso, Mato Grosso, com três mil hectares e a safra 2025/2026 já encerrada.

## 2. Navegação e tela inicial · ~70 s
No topo fica o contexto de trabalho: cliente, produtor, fazenda e ano-safra. Todas as telas e relatórios respeitam esse contexto.
Embaixo fica o dock com os dez módulos. Cada módulo abre um menu com os grupos e as telas.
A tela Início reúne o que pede ação. Em Alertas e Pendências estão as contas a pagar vencidas e a vencer nos próximos dias e os insumos com estoque negativo, que indicam saída sem nota de entrada.
O Quadro de Avisos controla as certidões negativas e o certificado digital A1, com o prazo de vencimento.
Logo abaixo aparecem as transações do extrato bancário que ainda não foram conciliadas.
À direita, o mercado: soja e milho na bolsa de Chicago e na B3, dólar e PTAX.

## 3. Cadastros e implantação · ~90 s
A implantação começa em Cadastros. O produtor é cadastrado como pessoa física ou jurídica, e isso define a entidade contábil usada no LCDPR e na escrituração.
Em Fazendas e Talhões, cada fazenda guarda os documentos do imóvel: matrículas, CAR, NIRF, ITR e CCIR, cada um com número, área e vencimento.
Os talhões ficam dentro da fazenda, com área, matrícula, CAR e a situação: próprio ou arrendado. A barra de área mostra quanto da área total já está distribuída em talhões.
Em Produção, Safras e Ciclos, o ano-safra vale para a conta inteira, e cada ciclo liga uma cultura, uma fazenda e os talhões plantados.
No exemplo, a safra 2025/2026 tem dois ciclos: soja em três mil hectares e milho segunda safra em mil e oitocentos.
É no ciclo que se apropriam os custos, a produção e a receita.

## 4. Planejamento de safra · ~60 s
No Planejamento de Safra, escolha o ano-safra e o ciclo e crie o orçamento com área, produtividade esperada e preço de referência.
Com isso o sistema calcula a receita esperada, as deduções de Funrural e SENAR, a margem líquida e o ponto de equilíbrio em sacas por hectare.
Os itens do orçamento são lançados por categoria: sementes, fertilizantes, defensivos, correção de solo, operações, arrendamento e outros.
A aba Planejado contra Realizado compara cada categoria com o custo real, que vem do consumo de estoque e dos títulos classificados no ciclo. No exemplo, o orçamento da soja fecha com ponto de equilíbrio de quarenta e quatro sacas por hectare e folga de dezoito sacas; no milho, noventa sacas de equilíbrio e folga de vinte e cinco.

## 5. Compras e notas fiscais de entrada · ~110 s
As notas de compra ficam em Documentos Fiscais, Notas de Fornecedores.
A nota pode entrar de quatro formas: digitação manual, importação do XML, leitura da chave de acesso ou busca automática pela integração com o SIEG, que traz as notas emitidas contra o CPF ou CNPJ do produtor.
No primeiro passo, o cabeçalho. O tipo de entrada define o destino: insumo para estoque, peças e manutenção, apropriação direta em custo, imobilizado ou entrega futura.
Ali também ficam a forma e a condição de pagamento, a operação gerencial, o ano-safra e o ciclo, e o vínculo para o LCDPR.
No segundo passo, cada item da nota é associado a um produto do catálogo de insumos e a um depósito.
Ao processar, o sistema dá entrada no estoque, atualiza o custo médio do produto e gera o título no contas a pagar com os vencimentos.
Uma nota processada fica bloqueada para edição. Para corrigir, use estornar, que desfaz o estoque e o financeiro. Também é possível devolver, reclassificar ou emitir remessa.
As Regras de Classificação Automática usam o NCM do produto para definir a categoria do título. O Arato já traz os padrões do agronegócio prontos para carregar.

## 6. Contratos financeiros com leitura por IA · ~70 s
Em Financeiro, Contratos Financeiros, ficam custeios, investimentos, CPR e outras operações de crédito.
No cadastro, você anexa o PDF da cédula, e a inteligência artificial do Arato lê o documento e preenche os campos: descrição, linha de crédito, credor, valor, data, taxa de juros, sistema de amortização e periodicidade, com o nível de confiança da leitura.
Depois de conferir, você registra a liberação do recurso na conta bancária e calcula as parcelas. Juros e amortização viram títulos separados no contas a pagar, ligados ao ciclo.
A mesma leitura por IA existe para apólices de seguro, em Seguros e Apólices.

## 7. Operações de campo · ~100 s
As operações ficam em Produção, Operações de Campo: plantio, tratamento de sementes, adubação de base, correção de solo, pulverização terrestre e aplicação aérea.
No plantio, você informa o ciclo, o talhão, a semente, a dose por hectare, a área e a data. O sistema calcula a quantidade total, baixa o estoque da semente e apropria o custo no talhão e no ciclo.
Também ficam registradas a colheita prevista, a produtividade esperada e a receita esperada.
Na pulverização, uma aplicação pode cobrir vários talhões. Para cada produto, você informa a dose por hectare, e o sistema calcula o consumo e baixa o estoque pelo custo médio.
Quando o insumo é aplicado no talhão, o custo vai direto para aquele talhão, por absorção. Quando a aplicação é lançada num centro de custo, o custo é dividido entre os talhões.
Esses lançamentos também podem ser feitos fora do escritório. Pelo App Campo, no celular, o operador registra aplicações, abastecimentos e chuva, mesmo sem sinal, e os dados sincronizam quando houver conexão.
E o Arato também atende pelo WhatsApp: você envia a foto de uma nota fiscal, um áudio ou uma mensagem de texto, e o lançamento é feito. No mesmo WhatsApp está a Olívia, o agente do Arato, que tira dúvidas de uso, faz o suporte e acompanha a implantação.

## 8. Colheita e estoque de grãos · ~80 s
Em Produção, Colheita, cada colheita é aberta por ciclo, talhão e armazém de destino.
Cada caminhão é um romaneio: data, placa, motorista, peso bruto e tara, por balança física ou digitação.
Com a umidade, a impureza e os grãos avariados, o sistema aplica a tabela de classificação, desconta o peso e calcula as sacas líquidas.
O romaneio confirmado dá entrada no estoque de grãos. Se houver erro, o romaneio pode ser estornado, volta a rascunho e pode ser corrigido ou excluído.
Ao finalizar a colheita, o sistema registra a produtividade do talhão em sacas por hectare. No exemplo, a soja variou de cinquenta e sete a sessenta e cinco sacas por hectare, e o menor resultado é o do talhão arrendado.
O Estoque de Grãos mostra entradas, saídas, quebra técnica e saldo por produto e por depósito.

## 9. Comercialização · ~80 s
Em Comercial e Logística, Contratos de Grãos, cada contrato de venda tem comprador, produto, safra, volume, preço, prazo de entrega e a operação fiscal da venda.
A lista mostra o volume contratado, o entregue e o saldo de cada contrato.
O arrendamento é cadastrado em Contratos de Arrendamento, com o proprietário, a área e o pagamento em sacas por hectare ou em reais.
No pagamento em sacas, a função Gerar por Safra cria um contrato de grãos de comprometimento para cada safra. No exemplo, seiscentos hectares a dez sacas por hectare geram seis mil sacas por ano.
Em Compromissos em Grãos ficam todas as sacas já comprometidas: vendas, arrendamentos, compra de terra e barter.
A Posição de Comercialização gera o relatório sintético ou analítico de contratado, entregue e saldo, em PDF ou planilha.

## 10. Saídas, transporte e expedição · ~80 s
A venda é faturada em Documentos Fiscais, Saídas, Venda por Contrato. Ao escolher o contrato, o sistema traz o comprador, o produto, o preço e o saldo, e a nota pode ser emitida a partir dos romaneios de saída ou de forma direta.
Transportadoras, veículos e motoristas são cadastrados em Fretes e Transporte, com RNTRC, tipo de carroceria, tara e capacidade, e são usados na NF-e, no CT-e e no MDF-e.
O Acerto de Frete fecha o pagamento do motorista autônomo por período.
Em Expedição de Grãos, cada contrato mostra o volume já embarcado e o saldo a embarcar, e as Cargas em Trânsito acompanham o que saiu e ainda não chegou ao comprador.

## 11. Financeiro · ~100 s
O Contas a Pagar reúne os títulos gerados pelas notas, contratos financeiros, arrendamentos e lançamentos manuais. Cada título tem a origem, a operação gerencial, a safra, o ciclo e o centro de custo.
Os filtros separam vencidos, a vencer, parciais e baixados, e a baixa registra a data, a forma de pagamento e a conta bancária.
O Contas a Receber funciona da mesma forma para as receitas.
Na Conciliação Bancária, você importa o extrato OFX de qualquer banco. O sistema compara cada transação com as baixas por valor e data e sugere os pares. No exemplo, foram vinte e nove sugestões. O que não tem correspondência fica pendente, como tarifas e IOF.
O Fluxo de Caixa mostra o previsto e o realizado por dia, mês ou ano, com saldo acumulado por conta.
E o relatório de Endividamento organiza os contratos bancários por instituição e por ano de vencimento.

## 12. Fiscal e reforma tributária · ~80 s
Em Configurações, Parâmetros do Sistema, a aba Tributação por NCM define ICMS, PIS, COFINS, IBS e CBS de cada produto, e o sistema aplica essa tabela ao emitir a NF-e.
O Arato traz os padrões do agro de Mato Grosso: grãos com ICMS diferido nas operações internas e base reduzida nas interestaduais, PIS e COFINS com alíquota zero, e a classificação tributária de IBS e CBS da Lei Complementar 214, com redução de sessenta por cento para produto agropecuário in natura e para os insumos do anexo nove.
Em Fiscal ficam também o LCDPR, gerado a partir das baixas do financeiro, as certidões negativas com o controle de validade, o certificado digital e a tela de IBS e CBS 2027, com o cronograma e a calculadora da reforma.

## 13. Resultados · ~90 s
Em Resultados, o DRE Agrícola mostra receita, custos por categoria, margem bruta, EBITDA, despesas financeiras e resultado, por safra e por ciclo.
A receita pode vir dos títulos reais do contas a receber, dos contratos de venda confirmados ou de uma estimativa pela colheita e o preço do orçamento.
Os valores podem ser vistos em reais, por hectare, por saca ou em percentual da receita.
No exemplo, com a receita estimada pela colheita, a safra 2025/2026 fechou com receita de trinta e dois vírgula quatro milhões de reais, custo de vinte e três vírgula sete milhões e resultado de oito vírgula sete milhões: dezoito sacas por hectare de margem na soja e vinte e cinco no milho.
O Custo por hectare e a Produtividade mostram os mesmos números por ciclo, e cada valor pode ser aberto para conferir os lançamentos que o compõem.
As Regras de Rateio distribuem as despesas gerais da safra entre os ciclos.

## 14. Configurações, automações e suporte · ~60 s
Em Configurações, Usuários e Permissões, cada usuário recebe um grupo de permissões, e a Auditoria registra quem alterou o quê.
As Automações rodam todos os dias: alerta por e-mail de contas, arrendamentos e certificado a vencer, relatório financeiro semanal, atualização das cotações e a importação automática de notas pelo SIEG.
E para dúvidas de uso, a Olívia, assistente do Arato, responde dentro do sistema e pelo WhatsApp, com o caminho de cada tela.

## 15. Fecho (cartela) · ~20 s
Esta foi a apresentação técnica do Arato.
Para testar com os dados da sua fazenda, comece o teste de quatorze dias, gratuito e sem cartão, em arato ponto agr ponto br.
Ou fale com um consultor pelo WhatsApp, (65) 9 9288-5434, ou pelo e-mail contato@raccolto.com.br.

---
### Ajuste de 09/12/2026
Números da conta demo corrigidos pelo Gino: soja com ponto de equilíbrio 44 sc/ha e margem 18 sc/ha; milho com PE 90 sc/ha e margem 25 sc/ha (115 sc/ha). Blocos 4 e 13 regravados.

## Respostas do Gino (08/12/2026)
1. Voz: Lucilene (a mesma das videoaulas).
2. Abertura e fecho: cartela. Personagem fictício da Olívia só se ficar realmente natural (testar à parte).
3. Estoque por custo médio. Insumo aplicado no talhão: custo por absorção no talhão. Lançado em centro de custo: dividido entre os talhões.
4. WhatsApp disponível: lançamento por foto, áudio e texto; a Olívia (agente) atende dúvidas, suporte e implantação.
