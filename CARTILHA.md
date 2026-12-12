# Cartilha de ação: @arato.agr
> Base de decisão para tudo o que for criado e publicado. **Versão 1.0 (25/11/2026)**, aprovada pelo Gino.
> Ordem de leitura numa sessão nova: **CARTILHA.md → BRIEFING.md → ESTRATEGIA.md**. Em caso de conflito, vale a CARTILHA.

## 1. Missão
**O Arato vende clareza.** Todo conteúdo leva o produtor a entender que **falta de clareza custa dinheiro**, e que quem
conhece o próprio negócio sente menos o impacto e reage melhor. Assinatura: *Arato. Clareza para decidir.*

## 2. Objetivo e persona
- **Objetivo:** gerar **leads**. **Lead = produtor que inicia conversa no WhatsApp ou no Direct do Instagram.**
  (O Claude não lê o WhatsApp nem os Directs: a contagem de leads vem do Gino.)
- **Persona:** o **produtor rural** (dono/decisor) de grãos (soja, milho, algodão), médio a grande, **de todo o Brasil**.
  Gerente, administrativo e contador são públicos secundários.

## 3. As três fontes de conteúdo (e a proporção)
| Fonte | % | O que é |
|---|---|---|
| **Notícias** | **40%** | Fato do dia que impacta o produtor → impacto → como quem tem clareza mitiga → Arato |
| **Contexto** | **35%** | Temas estruturais do agro (reforma tributária, juros, opex × capex, gestão) em convergência com o Arato |
| **Produto** | **25%** | O Arato em si: funções, telas, o que resolve, demonstração |

**Regra de mistura:** nunca dias seguidos com a mesma fonte ou o mesmo tema. As fontes se alternam.

**Pautas de notícia típicas:** Plano Safra, políticas de crédito rural, juros/Selic, câmbio, petróleo e diesel
(frete → custo em cascata), mercado de commodities (soja, milho, algodão), tributação, clima/safra.

**Fórmula da notícia:** *Fato (com fonte e data) → o que muda no bolso do produtor → quem conhece o próprio negócio
mitiga assim → clareza → Arato (leve) → CTA.*

## 4. Quem fala (voz)
| Tipo de post | Voz |
|---|---|
| Notícia que **replica ou desdobra** um fato | **Arato** (marca, "nós") |
| **Análise**, opinião, vínculo entre fatos | **Consultor** (Gino, 1ª pessoa) |
| Produto | Arato |

## 5. Tom
- Direto, prático, linguagem do produtor de grãos brasileiro, sem "tecniquês".
- **Postura política: crítica ácida ao atual governo é permitida**, sempre:
  - ancorada em **fato com fonte e data** (nada de boato ou número sem origem);
  - sobre **políticas e seus efeitos no produtor** (crédito, juros, tributação, frete, insegurança);
  - **nunca contra pessoas** (nenhum político, ministro, juiz ou parlamentar citado/atacado pessoalmente);
  - a crítica mira o **regime e a atuação política de todos os poderes** (Executivo, Legislativo e Judiciário);
  - **sem** ofensa, xingamento, desinformação ou incitação.
  - ⚠️ Post político **impulsionado** exige autorização da Meta para "temas sociais, eleitorais ou políticos" (verificação de identidade
    + aviso "Pago por"). Posts ácidos ficam **orgânicos** até essa autorização existir.

### Fotos de governo e Congresso (08/12/2026)
- **Pode** usar fotos reais de Brasília no layout "manchete": Planalto, Congresso, plenário, ministérios e autoridades.
- Só **fotos oficiais**, de **Agência Brasil, Agência Câmara/Senado, PR ou ministérios**, sempre com **crédito do fotógrafo** na capa
  (campo `credito`) e registro em `fotos/brasilia/CREDITOS.md`. Nada de foto de jornal privado, de terceiros ou de rede social.
- **Rosto de autoridade só em notícia factual** em que ela é a protagonista (anunciou, sancionou, votou). Sem montagem, sem
  distorção, sem meme, sem texto que ataque a pessoa. A crítica continua mirando **a política e o efeito no bolso**.
- Post político com foto de autoridade: **perguntar antes de marcar a Raccolto**; não impulsionar.

### Imagem nunca se repete (08/12/2026)
Cada foto aparece em uma única peça. O público percebe repetição e o post parece reciclado. Checagem automática em `scripts/foto-unica.js`.

### Capas (07/12/2026)
A capa mostra **o efeito no bolso ou a decisão**, não a manchete. A notícia vira selo e prova. Quatro tipos, alternados: consequência,
pergunta, oportunidade e solução Arato (esta no máximo 1 por dia e só com função que existe). A capa nunca promete mais do que a matéria diz.

## 6. Números
- **Números de mercado e de contexto** (cotação, Selic, câmbio, valor do Plano Safra, diesel etc.): **usar**, sempre com **fonte e data**.
- **Números fictícios** para exemplificar a operação: **somente quando o Gino pedir explicitamente.**
- Nunca: dado sem fonte apresentado como fato, promessa de economia ("economize X%"), números de clientes.

## 7. Fontes de notícia aprovadas
Canal Rural · Agrinvest · Notícias Agrícolas · Valor Econômico · Barchart.
Citar a fonte no post (ex.: "Fonte: Canal Rural, 30/10"). Outras fontes só com aprovação.

## 8. Formatos e frequência
- **Feed: 4 por semana**, com formatos variados: **imagem única** (notícia rápida, frase forte), **carrossel** (análise, educação), **Reel** (consultor/avatar, tela do sistema).
  Não é tudo carrossel.
- **Stories: 2 a 3 por dia**: notícia rápida, bastidores, repost do feed, chamada para demonstração.
- Visual: foto em tela cheia, degradê escuro, título forte com palavra-chave em mostarda, logo branca no topo (ver `scripts/render-foto.js`).

## 9. Rotina diária de notícias (horário de Brasília)
| Varredura | Publicação |
|---|---|
| 07:00 | 11:00 |
| 13:00 | 16:00 |
| 17:00 | 20:00 |
- Cada varredura lê as fontes aprovadas, escolhe o que impacta o produtor e produz a peça (Stories e, quando a notícia for forte e couber nos 40% de notícias, um post de feed).
- Os 4 posts de feed da semana continuam respeitando a proporção (notícias / contexto / produto) e a regra de mistura.

## 10. Aprovação
- Claude produz → **envia para aprovação** → Gino aprova → Windsor.ai publica no horário.
- **Canal: app do Claude** (decisão de 30/10). WhatsApp fica para uma fase 2, se valer a pena configurar a API oficial.
- Sem aprovação até o horário de publicação → **não publica** (a peça fica para a próxima janela ou é descartada).

## 11. Vídeos
**Volume:** 3 vídeos por semana (Reels), dentro dos 4 posts semanais de feed. Stories podem ter vídeo curto.

**Quatro tipos, combinados livremente** (um vídeo pode usar um ou vários):
| Tipo | Uso | Voz | Quem produz |
|---|---|---|---|
| **1. Notícia animada** | Notícia do dia: foto com zoom lento, texto animado, legenda | Arato (texto na tela) | Claude (ffmpeg), 100% automático |
| **2. Avatar do consultor (HeyGen)** | **Somente** assuntos técnicos de consultoria e uso do Arato | Consultor (avatar, sinalizado como IA) | Claude escreve o roteiro → HeyGen gera |
| **3. Gino gravando** | Análise, opinião, crítica política, notícia quente, **e** consultoria técnica em gestão (não só Arato), para gerar engajamento | Consultor (real) | Claude escreve o roteiro → Gino grava (mais de 1 por semana) |
| **4. Tela do Arato** | Jornada de um usuário real: **cadastro → auto implantação → parametrização → uso** | Arato | Claude se cadastra no Arato com **fazenda fictícia** e grava a tela |

- **Identidade visual dos vídeos (aprovada 25/11):** gancho nos 2 primeiros segundos com palavra-chave em mostarda; legenda sempre visível
  (branco + mostarda) sobre foto/vídeo em movimento; logo branca pequena no topo; encerramento de 2–3 s em azul-escuro com a logo,
  "Clareza para decidir." e "Agende uma demonstração: link na bio"; selo discreto "conteúdo gerado com IA" nos vídeos de avatar.
  Gerador: `scripts/render-video.js` (modelo em `videos/modelo.mp4`). Textos e destaques ficam fora das faixas de interface do Reels (topo e ~420 px de baixo).

**Regras:**
- **Avatar nunca em crítica política nem opinião**: isso é só com o Gino real.
- Legenda na tela em todo vídeo (a maioria assiste sem som). Formato 9:16, gancho nos 2 primeiros segundos, de 20 a 60 s.
- Sem música da biblioteca do Instagram (indisponível via API): sem trilha ou com trilha livre de direitos embutida.
- Gravação de tela só com **dados fictícios**; nunca acessar dados de clientes reais.

## 12. Não fazer (herdado do BRIEFING)
Citar concorrentes pelo nome · citar clientes/fazendas sem autorização · prometer função que o Arato não tem
(ex.: crédito IBS/CBS ainda não existe) · dizer que a IA do produto é "Claude" (é Arato/Olívia) · falar de preço sem perguntar.

## 13. Anúncios pagos (aprovado 25/11)
- **Impulsionar:** posts de contexto e de gestão que forem bem no orgânico (salvamentos, compartilhamentos) + um anúncio fixo de demonstração.
- **Não impulsionar** posts com crítica política até existir a autorização da Meta para anúncios sobre temas políticos.
- **Público:** produtores e gestores rurais do Brasil, interesse em agronegócio/soja/milho/algodão/máquinas agrícolas; prioridade MT, GO, MS, PR, RS, BA, MA, TO, PI.
- **Objetivo:** mensagens (WhatsApp/Direct) = lead.
- **Contas (09/12/2026):** Meta: conta de anúncios "Arato - Anúncios" no portfólio "Arato" (fuso Cuiabá, BRL). Google Ads: conta "Arato". Faturamento no CNPJ da empresa.
- **Operação: manual pelo Gino** (decisão de 09/12: não subir o plano do Windsor). O Claude prepara as configurações e os textos e analisa os números que o Gino trouxer; o Gino (ou o plugin do Chrome, com o "sim" dele) monta e ativa.
- **Google Ads ATIVO (confirmado pelo Gino em 11/12/2026):** campanha de pesquisa, R$ 15/dia (teto mensal ~R$ 456). Textos em `anuncios/google-ads-rsa.md`. Revisões junto com o Meta: 14/12, 17/12 e 24/12.
- **Destinos:** teste grátis de 14 dias `https://web.arato.agr.br/cadastro?fluxo=teste`; demonstração `https://www.arato.agr.br/demonstracao` (vídeo curto de apresentação; o vídeo de 14 min saiu do ar, 10/12/2026).
- **Meta Ads ATIVO desde 10/12/2026** (Gino): campanha "Arato | Tráfego | Demonstração", anúncio "Incerteza 2027" (`anuncios/2026-12-incerteza-2027.jpg`), R$ 20/dia, 14 dias (até ~24/12), limite da conta R$ 280, só feeds, 9 estados. Revisões: 14/12, 17/12 e 24/12 (números trazidos pelo Gino). **11/12:** aprovado 2º conjunto "Vídeo | Reels e Stories" (vídeo quanto-sobrou v2, +R$ 10/dia → Meta R$ 30/dia; limite da conta a ajustar para ~R$ 410). **No ar (informado pelo Gino em 12/12).**
- ⏳ Falta: confirmar a tag do Google (GTM-PZC86T4R) nas duas páginas de destino.

## 14. Comentários e Directs (aprovado 25/11)
- **Comentários:** o Claude responde pelo Windsor.ai **sem aprovação prévia**, dentro destas regras:
  - respostas curtas, no tom da marca, levando para a demonstração;
  - dúvidas de função: só com base nas funções reais do BRIEFING;
  - **preço nunca**: resposta padrão leva ao WhatsApp;
  - **críticas, ofensas e temas sensíveis/políticos: não responder** → avisar o Gino;
  - spam: pode ocultar (`hide_comment`).
- **Directs e WhatsApp:** com o Gino (o Claude não tem acesso).

## 15. Pendências
1. **WhatsApp para aprovações:** exige a API oficial do WhatsApp (Meta), com número remetente dedicado e token guardado no ambiente. Fase 2; até lá, app do Claude.
2. **Liberar no ambiente os sites das fontes** (Gino vai liberar) e testar a leitura de cada uma (Valor tem paywall; Barchart pode ter proteção anti-robô).
3. **Stories com enquete/link:** a API não permite figurinhas interativas. Stories automáticos só com imagem/vídeo; enquetes manuais pelo Gino.
4. **Agendar as varreduras** (tarefas agendadas 07h/13h/17h) somente após o OK do Gino.
5. **HeyGen via API:** o Gino já tem conta. Confirmar se o plano inclui **acesso à API**, e se o avatar e a voz em PT-BR já estão criados. Chave em `HEYGEN_API_KEY` (variável de ambiente, nunca no chat); liberar `api.heygen.com` e o domínio de download dos vídeos.
6. **Conta de demonstração no Arato:** liberar `web.arato.agr.br` no ambiente; definir como o Claude se cadastra (e-mail para confirmação de cadastro?). Credenciais em variáveis de ambiente.
7. **Envio dos vídeos gravados pelo Gino:** definir o canal (GitHub aceita até 25 MB por arquivo pelo navegador).

## Imagem do Gino: decidir a cada publicação (09/12/2026)
O uso da imagem do Gino (foto real ou avatar de IA) é decidido peça a peça: sempre perguntar antes. Nos anúncios "aparelho" de 09/12 (lucro e dívida) ele decidiu que não entra. Esses anúncios mostram o sistema: telas reais do Arato (conta demo) no notebook e no celular (layout 2), com números coerentes com a realidade agronômica (soja: PE de 44 sc/ha e margem de 18 sc/ha; milho 2ª safra: PE de 90 sc/ha e margem de 25 sc/ha).
