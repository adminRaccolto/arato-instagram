# Manual da automação: @arato.agr
> Seguido pelas tarefas agendadas. Antes de qualquer rotina: ler **CARTILHA.md** (regras), **BRIEFING.md** (funções reais do Arato) e **ESTRATEGIA.md**.
> Conta Instagram no Windsor.ai: conector `instagram`, conta `17841415277073796`. Fuso: **America/Sao_Paulo**.
> Regra de ouro: **nada é publicado sem a aprovação do Gino nesta sessão.** Sem resposta até o horário → não publica.
> **Valem como aprovação** (respondendo ao pedido de aprovação de uma peça): "publica", "aprovar", "aprovado", "aprovo", "pode publicar", "pode", "sim", "ok".
> Se houver dúvida sobre a que pergunta o Gino respondeu, pergunte de novo de forma curta antes do horário.

## Antes de começar qualquer rotina (obrigatório)
1. Clonar/atualizar o repositório e **configurar a identidade do git ANTES do primeiro commit**:
   `git config user.name "Claude" && git config user.email "noreply@anthropic.com"`.
   **Nunca** usar o e-mail pessoal do Gino em commits (o repositório é público).
2. Testar o push logo no início (`git push --dry-run origin main`). Se der 403 "not in this session's authorized repository set",
   avisar o Gino na hora (PushNotification) que a tarefa agendada está sem o repositório nas fontes, e seguir produzindo a peça.

## Tarefas agendadas (atualizado em 03/12/2026)
Todas disparam no **chat fixo "Arato · Aprovações"** (`session_01MKZCcXZD4CAjAoqD2kZmxc`), que já tem o repositório, o Windsor.ai e a HeyGen.
O Gino aprova tudo nesse mesmo chat.
| Tarefa | Quando (Brasília) | ID |
|---|---|---|
| Arato - rodada de noticias (chat aprovacoes) | 16:38 (pub. 18:30) e 21:38 (aprovação até 22:00, pub. 06:30 do dia seguinte); desde 07/12 | trig_01CijwNWLKJYEzAxAn3WpUDV |
| Arato - planejamento semanal (chat aprovacoes) | domingo 19:35 | trig_01Ufa3hXgjNCUX3UNpSpProV |
| Arato - relatorio semanal (chat aprovacoes) | segunda 07:38 | trig_01Gb9eky836vGAsyWyFFMkfz |
As tarefas antigas (uma sessão nova por disparo) estão **desligadas**: trig_011ayvcwus4jhcdKP9WRJvRz, trig_01KW5DW9aqBnYJfFr7bbvL3t, trig_017VALr2xynq8o59128sdoVx.

## Canais de publicação (03/12/2026)
| Conteúdo | Ferramenta | Contas |
|---|---|---|
| Stories e posts de imagem/carrossel no Instagram | Windsor.ai (`instagram`, conta 17841415277073796) | @arato.agr |
| **Vídeos**: Reels (Instagram), **TikTok**, YouTube Shorts | **HeyGen** (`publish_video_to_social_platforms`), com agendamento | Instagram "Arato \| Gestão de Fazendas" e TikTok "Arato" conectados na HeyGen |
| **LinkedIn**: vídeos no **perfil pessoal do Gino** | HeyGen (`publish_video_to_social_platforms`, plataforma `linkedin`; páginas de empresa ainda não são aceitas) | Gino Mazarin Migotto (linkedin.com/in/ginomigotto), conectado em 04/12/2026 |
| **Página do Arato no LinkedIn** | Windsor.ai (`linkedin_organic`, conta 144205557): `create_video_post`, `create_image_post`, `create_document_post` (carrossel em PDF), `create_post`. Publica na hora (sem agendamento). | "Arato \| Gestão para Fazendas", conectada em 05/12/2026 (plano Windsor Basic) |
| **Página do Arato no Facebook** | Windsor.ai (`facebook_organic`, conta 1494933203703982): `create_reel`, `create_photo_story`, `create_video_story`, `create_photo_post`, `create_multi_photo_post` | "Arato - Gestão para Fazendas", criada e conectada em 05/12/2026 |

> ⏳ **Páginas do Arato no LinkedIn e no Facebook: ainda FORA da rotina.** O Gino vai fazer o planejamento de postagem por rede social (05/12/2026).
> Até lá: rodadas seguem como antes (Instagram Story + Reel; TikTok só na noite). LinkedIn pessoal do Gino só quando ele pedir.
> Nada vai para as páginas novas sem pedido explícito do Gino.
Para publicar um vídeo pela HeyGen: subir o MP4 como asset no workspace (`create_asset_upload` → PUT → `complete_asset_upload`),
chamar `get_publish_fields`, perguntar ao Gino todos os campos de cada rede, restaurar o resumo e só publicar com o "sim" dele.

## Regra do Gino (08/12/2026): TODO vídeo vai também para o TikTok
Qualquer vídeo publicado (Reel da grade, clone/avatar, "Arato na prática", tela, notícia) sai **também no TikTok @arato.agr**, no mesmo horário,
pela HeyGen (`publish_video_to_social_platforms`, plataforma `tiktok`), na mesma aprovação do Gino. Campos padrão:
`post_mode: direct`, `privacy_status: public_to_everyone`, comentários/dueto/stitch liberados, `brand_content_toggle: false`,
`brand_organic_toggle: true` (divulga o próprio negócio), `contains_synthetic_media: true` se tiver avatar/IA (false para foto real + trilha de código),
`thumbnail_at_seconds: 1`. Legenda curta + 3 a 5 hashtags (#agro #produtorrural #gestaorural #soja #agronegocio). Exceção: vídeo que já saiu no TikTok antes (não repetir).

## Collab no Instagram (pedido do Gino, 07/12/2026)
- **Carrosséis e posts de imagem** do feed do Arato saem em Collab com **@ginomigotto** e **@raccolto.consultoria**:
  Windsor `create_carousel_post` / `create_image_post` com `collaborators: ["ginomigotto", "raccolto.consultoria"]`.
  Os dois perfis precisam aceitar o convite pelo app (avisar o Gino a cada post). Se o Instagram recusar, publicar sem e avisar.
- **Reels**: a API não aceita coautores. Decisão do Gino (07/12): **marcar automaticamente** @ginomigotto e @raccolto.consultoria em todo Reel do Instagram.
  Como a HeyGen não marca perfis, os Reels do Instagram passam a sair pelo **Windsor `create_video_post`** (com `user_tags`) no horário, via lembrete `send_later` (vídeo de avatar: `is_ai_generated: true`). TikTok continua pela HeyGen.
  Confirmado pelo Gino em 08/12: **fica no Windsor** (marcação vale mais que o risco de atraso).
- **Stories**: sem Collab (a API não aceita).
- Post com crítica política: perguntar ao Gino antes de colocar a Raccolto como coautora.

> ⏳ **Trilha dos vídeos** (Gino, 07/12): a trilha sintética precisa melhorar. Manter por enquanto; explorar alternativas (trilhas livres de direitos) depois.

## PLANO DE ARRANQUE (Gino, 12/12/2026; vale a partir de seg 14/12) — substitui o PLANO ENXUTO
Motivo: o @arato.agr tem 23 seguidores (Windsor, 12/12). Story só chega a quem já segue, então volume de Story não traz ninguém.
Prioridade: Reels pensados para quem AINDA NÃO segue e semeadura com a rede do Gino (ver `planejamento/kit-semeadura.md`).
Meta das 2 primeiras semanas (até 27/12): passar de 23 para 100 seguidores do agro e descobrir qual gancho faz o produtor compartilhar.

| Peça | Quando | IG + FB | TikTok | LinkedIn |
|---|---|---|---|---|
| Reel "problema" (dor forte nos 2 primeiros segundos; Arato só no fim) | seg 05:30 | 1 | 1 | — |
| Reel de gestão (clone ou narrador neutro; **imagem do Gino decidida a cada publicação**) | qua 05:30 | 1 | 1 | Gino + página |
| Reel "resolvido na tela" (telas reais da conta de demonstração) | sex 05:30 | 1 | 1 | página |
| Story "Reel novo no perfil" (capa do Reel do dia) | seg, qua, sex 07:00 | 3 | — | — |
| Story de notícia (rodada seg e qua à noite) | ter e qui 06:30 | 2 | 2 | — |
| Story leve | dom 12:00 | 1 | — | — |
| **Carrossel "Agro em 1 minuto"** (compilado de 3 a 4 notícias, **Collab com @ginomigotto**) | todo dia 06:30 | 7 | — | — |
Total IG+FB: 3 Reels + 6 Stories + 7 carrosséis por semana. Fora o carrossel diário, sábado não tem nada.
- **Carrossel diário (Gino, 12/12):** feito na rodada de notícias de toda noite (21:38, aprovação até 22:00), publica às 06:30.
  Capa com a data + 1 slide por notícia (fonte e data em cada um, nada inventado) + slide final do Arato. Instagram:
  `create_carousel_post` com `collaborators: ["ginomigotto"]`; Facebook: `create_multi_photo_post`. A rodada de seg e qua também faz
  o Story de notícia de ter e qui (e o vídeo do TikTok). Trigger da rodada: `CRON_TZ=America/Sao_Paulo 38 21 * * *`.
- **Reel para não seguidor:** começa pela dor (frase na tela em até 2 s), um número real e coerente, fecha com algo que dê vontade
  de mandar para o sócio, o pai ou o gerente ("manda para quem decide a venda na sua fazenda"). Sem pedir comentário com palavra-chave.
- **Story "Reel novo":** só publicar DEPOIS de confirmar pelo Windsor (get_data) que o Reel está no ar. Nunca Story apontando para post que não existe.
- **Collab:** 1 Reel por semana em collab com um parceiro que o Gino indicar (ver seção Collab). Sem parceiro indicado, sai sem collab.
- **Saem:** carrossel semanal, Stories gancho das 05:30, Story de notícia de seg/qua/sex, CTA "comenta CUSTO", enquetes.
- **Impulsionar post:** só depois de 3 Reels no ar, o de mais compartilhamentos e visitas ao perfil, teste pequeno, com o "sim" do Gino.
  Anúncios de demonstração (Meta/Google) seguem à parte, no chat de anúncios.

## (Histórico) PLANO ENXUTO (Gino, 10/12/2026; valeu de 11/12 a 13/12)
Por semana, Instagram e Facebook: **14 peças** (antes 36). TikTok: **8 vídeos**. Planilha: https://claude.ai/artifact/5MLYwSGwcunsfySKw8JRFc
| Peça | Quando | IG + FB | TikTok |
|---|---|---|---|
| Reel "problema" | seg 05:30 | 1 | 1 |
| Clone de gestão | ter 05:30 | 1 | 1 |
| Carrossel educativo | qua 05:30 | 1 | — |
| Clone do Arato | qui 05:30 | 1 | 1 |
| Story gancho (um por post do feed) | seg a qui 05:30 | 4 | — |
| Story de notícia | seg a sex 06:30 (rodada da noite, dom a qui 21:38) | 5 | 5 (vídeo da mesma notícia, 06:30) |
| Story de fim de semana | dom 12:00 | 1 | — |
**Saem da rotina:** Reel "problema resolvido na tela" de sexta, Stories de interação (12:00), Stories de CTA (19:00), Story de sábado,
rodada de notícias da tarde (16:38 / 18:30) e notícias no fim de semana. LinkedIn (Gino e página): só os 2 clones por semana.
Vídeos: trilha do banco de músicas da HeyGen (a sintética foi reprovada em 09/12).

## A. Rodada de notícias (desde 06/12/2026: 2 por dia)
| Rodada (disparo) | Publicação | Onde |
|---|---|---|
| noite (21:38, aprovação até 22:00) | **06:30 do dia seguinte** | Story no Instagram + Story na página do Facebook (+ resumo das peças da grade das 05:30 do dia seguinte, para o Gino confirmar) |
| tarde (16:38) | **18:30** | Story no Instagram + Story na página do Facebook (+ vídeo no TikTok) |
Facebook: `facebook_organic`, conta 1494933203703982, ação `create_photo_story` com a mesma imagem.

1. **Ler as fontes** (só as aprovadas):
   - Canal Rural (RSS com texto completo): `https://www.canalrural.com.br/feed/`
   - Notícias Agrícolas: `https://www.noticiasagricolas.com.br/` (o RSS é bloqueado; ler a capa e as páginas das matérias)
   - Valor Agronegócios: `https://valor.globo.com/agronegocios/`
   - (Barchart bloqueia robôs; Agrinvest aparece citada dentro das outras fontes.)
   Use `curl -sSL -A 'Mozilla/5.0'`.
2. **Escolher 1 notícia** com maior impacto no bolso do produtor de grãos (câmbio, juros, crédito, Plano Safra, frete/diesel, commodities,
   tributação, clima, política econômica). Conferir `stories/REGISTRO.md` para **não repetir tema** do mesmo dia nem do dia anterior.
3. **Ler a matéria inteira** e anotar fatos e números **com fonte e data**. Nada inventado.
4. **Montar o Story** (gancho forte desde 07/12: use `destaque` com o número mais forte da notícia, título curto e no máximo 2 pontos): criar `stories/AAAA-MM-DD-slug.json` e rodar `node scripts/render-story.js stories/AAAA-MM-DD-slug.json`.
   - `foto`: escolher em `fotos/biblioteca.json` pelo tema (campo `arquivo`, ex.: `biblioteca/cambio-dolar-1` ou `unsplash/dc-plantadeira`).
     Evitar a mesma foto usada nos últimos 3 Stories (ver REGISTRO).
   - `fonte`: "Fonte: <veículo> / <quem fala>"; `data`: DD/MM/AAAA.
   - `titulo`: curto, com a palavra-chave entre `*asteriscos*` (vira mostarda).
   - **VISUAL NOVO (Gino, 08/12/2026: os posts "não ativavam o cérebro"; a capa nova "melhorou"). Vale para todo Story/vídeo de notícia:**
     acrescentar ao JSON o campo `visual` e gerar o Story com `node scripts/render-capa.js stories/X.json` (o `noticia-video.sh` já faz isso
     e usa a capa como 1º quadro do vídeo). **Uma ideia por tela**: `frase` de até ~12 palavras (`*trecho*` = grifo) + `sub` de até ~15 palavras;
     fonte e regras vão para a legenda e para as telas seguintes do vídeo (`pontos[0]` e `clareza`, curtos, com `*grifo*`).
     Alternar as 3 linhas, sem repetir a mesma em dois posts seguidos:
     `bloco` (fundo mostarda/verde/azul + `etiqueta` {topo, valor, base} com o número da notícia), `foto` (foto viva em tela cheia + `adesivo`
     curto, ex. "LEI NOVA 🚨") e `rosto` (Gino em `fotos/gino/`, com `balao`; rótulo "Avatar de IA do Gino" automático).
     **Proibido foto cinza/apagada** (prédio, papel, escritório escuro): só lavoura, gente, máquina, cor quente. Vale também para `foto` usada nas telas do vídeo.
     O `render-story.js` antigo fica só para JSON sem `visual`.
 o `titulo` fala do **efeito na fazenda ou da decisão**, não da notícia. A notícia vai no
     `selo` (2 a 4 palavras, ex.: "Crise dos fosfatados"), que aparece no topo do Story e do vídeo. Alternar 4 tipos (campo `capa`):
     `consequencia` ("Seu adubo da próxima safra vai pesar mais"), `pergunta` ("Você sabe quanto o dólar de hoje mudou sua dívida?"),
     `oportunidade` ("Janela para travar preço pode estar abrindo") e `solucao` ("Saiba quanto o adubo pesa em cada saca antes de comprar",
     depois a notícia como contexto e como o Arato mostra isso). `solucao`: **no máximo 1 por dia** e **só com função que já existe no Arato**.
     Regras: a capa precisa caber no que a matéria diz (sem exagero nem número fora da matéria); em notícia ruim (crise, quebra, RJ),
     a solução fala da decisão, nunca "aproveite a crise"; não repetir o tom de alarme em capas seguidas.
   - `pontos`: 2 ou 3 fatos da matéria, com números do mercado quando houver.
   - `clareza`: 1 frase ligando o fato a "quem conhece o próprio negócio decide melhor" (sem prometer função que o Arato não tem).
   - **Sem hashtags** no Story.
   - Conferir a imagem (abrir o .jpg) antes de seguir: texto legível, nada sobreposto.
5. **Comentários**: ver seção D.
6. **Commit + push** (mensagem curta em português). Montar a URL fixa:
   `https://raw.githubusercontent.com/adminRaccolto/arato-instagram/<SHA>/stories/<arquivo>.jpg` e confirmar com `curl` que devolve 200 e image/jpeg.
7. **Pedir aprovação**: `SendUserFile` com a imagem + `PushNotification` curta (ex.: "Arato 11h: Story 'O dólar mexeu…' pronto. Responda publica / ajusta / descarta").
   Na mensagem ao Gino: a notícia escolhida, a fonte com link, e o horário em que será publicado.
8. **Resposta do Gino**:
   - **"publica"** → agendar com `send_later` para o horário da rodada (se já passou, publicar na hora) e, no horário, publicar com
     `execute_action` `create_story` `{image_url}`.
   - **"ajusta …"** → refazer e pedir aprovação de novo.
   - **"descarta"** → não publicar.
   - Sem resposta até o horário → não publicar.
9. **Registrar** em `stories/REGISTRO.md` (data, rodada, tema, foto, status: publicado/descartado/sem aprovação, media_id) + commit/push.

10. ⚠️ **Desde 06/12/2026 o Story de notícia NÃO vira mais Reel no Instagram/Facebook** (o feed segue a grade do Gino, abaixo).
   O vídeo de notícia (passos abaixo) é feito **só na rodada da tarde** e vai **só para o TikTok** (18:30), até o planejamento do TikTok.
   Regras do vídeo (histórico de 04/12):
   - Logo depois de gerar o Story, rodar `bash scripts/noticia-video.sh stories/AAAA-MM-DD-slug.json`
     → `videos/noticias/AAAA-MM-DD-slug-som.mp4` (cerca de 20 a 30 s: título, 1 ponto, frase de clareza, encerramento da marca, trilha sintética, sem voz; cada tela fica de 4,5 a 9 s, ~13 caracteres por segundo, para dar tempo de leitura — pedido do Gino em 06/12).
     Se faltar numpy/scipy: `pip install -q numpy scipy`.
   - Conferir 3 quadros do vídeo. Commit + push junto com o Story.
   - **Uma aprovação só**: enviar o Story **e** o vídeo na mesma mensagem, com a legenda do Reel
     (gancho + fonte + "Arato. Clareza para decidir." + `#Agro #agronegócios #gestaoagro #gestao` + 2 do tema).
     O "sim" do Gino vale para os dois; "só story" ou "só reel" publica só um.
   - Com o "sim", no horário da rodada (11:00, 16:00, 20:00): Story pelo Windsor e Reel pela HeyGen
     (`publish_video_to_social_platforms`, Instagram). **TikTok:** só o vídeo da rodada da noite (a notícia mais forte do dia),
     até o Gino pedir mais.
   - Instagram: `share_to_feed: false` (só aba Reels; a grade fica para os posts), capa no 1º segundo (`thumbnail_at_seconds: 1`).
   - Campos padrão: todo mundo pode assistir, comentários liberados, dueto/stitch liberados, conteúdo comercial **não**,
     conteúdo gerado por IA **não** (foto real + trilha feita por código; "sim" só com avatar ou imagem de IA).
     Conferir com `get_social_post` depois do horário.
   - Registrar em `stories/REGISTRO.md` (linha "reel", com os post_ids).

**Post de feed vindo de notícia:** só quando a notícia for forte **e** couber na semana (4 posts de feed, ~40% notícias, nunca dias
seguidos da mesma fonte). Usar `scripts/render-foto.js` (carrossel/imagem) e legenda com hashtags base `#Agro #agronegócios #gestaoagro #gestao`
+ as do tema. Mesma aprovação.

## Avatar e voz do Gino (HeyGen)
- **Visual padrão:** "Gino Mazarin Migotto in office" (look `82262c88c5a54c57828833864194e310`): escritório com logos Raccolto/Arato, polo Raccolto.
  **Não usar** o gêmeo digital `c42d41be…` (feito de um Reel editado: repete textos, legendas e a logo de um podcast).
- **Voz padrão:** "Gino - referência dez/2026" (`c59351185f924fa89de743ee572664e1`), clone feito em 03/12/2026 a partir de gravação limpa; aprovada pelo Gino.
  Configuração no vídeo: `engine_type: heygen_voice`, `model: heygen-voice-1`.
- Cenários: o Gino quer variar o cenário no futuro (discutir antes de criar novos visuais).

## Grade semanal de Instagram + Facebook (DIRETRIZ DO GINO, 06/12/2026; substitui a grade de 03/12)
Detalhes e imagem original em `PLANEJAMENTO-REDES.md`. Feed e Stories vão para o **Instagram e a página do Facebook**.
| Dia | 05:30 | 12:00 |
|---|---|---|
| Seg | Reel "Problema" + Story gancho (abre a dor da semana) | Story interação: enquete sobre a dor da manhã |
| Ter | Clone (gestão) + Story gancho (tema de gestão em alta, ângulo Arato) | Story interação: quiz / perguntas sobre o tema |
| Qua | Carrossel educativo + Story gancho (capa/resumo) | Story interação: mini-aula em 3 frames sobre 1 slide |
| Qui | Clone (Arato) + Story gancho (remake do conteúdo de melhor desempenho) | Story interação: "antes × depois" |
| Sex | Reel "Problema resolvido na tela" + Story gancho | Story interação: "qual sua maior dor de gestão hoje?" |
| Sáb | — | Story único: melhor momento/bastidor da semana |
| Dom | — | Story único: frase/ensinamento leve + chamada para a segunda |
- **Interação sem figurinha** (a API não publica enquete/quiz/caixa): a pergunta vai na arte, com "responda no Direct" ou "comenta no último post".
- **Reels "Problema":** partem da dor do produtor e mostram o Arato no final (equilíbrio com a CARTILHA).
- **Clone:** avatar só em tema técnico/gestão e uso do Arato; nunca opinião ou política. Rotular como IA.
- **Produção e aprovação em lote** no planejamento de domingo (seção B); tudo agendado.
- **Grade confirmada pelo Gino em 07/12/2026.** Os roteiros prontos das "Semanas 2, 3 e 4" (14/12 a 05/01: custo de verdade, sucessão, 2027 por números,
  enquetes de domingo escolhendo o Reel de segunda, CTA por palavra-chave) foram **DESCARTADOS**: não usar. O planejamento de domingo
  (seção B) cria o conteúdo de cada semana nesta grade, com as regras da CARTILHA (inclusive as capas de 07/12).

### (Histórico) Grade semanal de Reels aprovada em 03/12/2026, SUBSTITUÍDA em 06/12
3 Reels por semana, publicados juntos no **Instagram (Reels) e no TikTok** pela HeyGen:
| Dia | Hora | Tipo |
|---|---|---|
| Terça | 11:30 | Notícia animada (voz do Arato) — `scripts/render-video.js` |
| Quinta | 11:30 | Arato na prática (tela + locução da Olívia) — cortes da Série Implantação ou do banco de dúvidas |
| Sábado | 10:00 | Consultor: clone do Gino na HeyGen (só temas técnicos/uso do Arato) ou Gino gravando |
**Tema obrigatório de todo vídeo:** a importância da informação e o poder de decisão que ela dá. **Exemplos práticos são permitidos nos Reels**
(autorização do Gino em 03/12/2026), sempre com o rótulo "exemplo" quando houver número ilustrativo.
O 4º post semanal de feed (imagem ou carrossel) fica na segunda ou na sexta.

## LinkedIn (desde 04/12/2026)
- **Perfil do Gino** (consultor, empresário do agro; Raccolto Consultoria, Arato e O Conselho Agro): 2 a 3 posts por semana,
  dias úteis de manhã (07:30–08:30 de Brasília). Reaproveitar o "Arato na prática" de quinta e o consultor de sábado
  (no LinkedIn vai na segunda ou terça, porque sábado rende pouco lá).
- Texto mais longo e analítico que no Instagram (até 3000 caracteres): gancho na 1ª linha, 3 a 6 parágrafos curtos,
  pergunta no fim, 3 a 5 hashtags. Sem emoji em excesso.
- **Vídeo com o avatar de IA do Gino: dizer no texto** ("vídeo feito com meu avatar de IA"); o LinkedIn não tem campo para isso.
- **Notícias diárias do Instagram não vão para o LinkedIn.**
- **Página do Arato:** a HeyGen ainda não publica em páginas; o Windsor publica (`linkedin_organic`: texto, imagem, carrossel em PDF, vídeo),
  mas o plano gratuito tem 1 conta (o Instagram). Até lá, o Gino compartilha na página os posts do perfil.
- Mesma regra de aprovação: nada sai sem o "sim" do Gino.

## B. Planejamento semanal (domingo à noite)
> **Pautas aprovadas para encaixar:** `planejamento/pauta-divida-rural-lei-15577.md` (Lei 15.577, dívida rural: carrossel, clone, peça Arato, LinkedIn e o gatilho da regulamentação do CMN).
1. Ler REGISTRO e o que foi publicado na semana (Windsor `get_data`: `media_id, media_type, media_permalink, timestamp`, `last_7dT`),
   para achar o conteúdo de melhor desempenho (base do "remake" de quinta).
2. Montar **a semana inteira da grade do Gino** (acima): 5 peças de feed (seg Reel "Problema", ter clone gestão, qua carrossel,
   qui clone Arato, sex Reel "Problema resolvido na tela") + os Stories gancho (05:30) e de interação (12:00) + Stories de sáb e dom.
   Clone: HeyGen `create_video_from_avatar` com o look e a voz padrão (seção "Avatar e voz do Gino").
3. Produzir tudo, commit/push, enviar **de uma vez** para aprovação (SendUserFile + PushNotification). O Gino pode aprovar só parte.
4. Itens aprovados → agendar para o dia e hora da grade (05:30 ou 12:00):
   vídeos pela HeyGen (`scheduledAt`, Instagram); demais (imagens, carrossel, Stories, e tudo do Facebook) com `send_later` + Windsor
   (`instagram`: `create_image_post`/`create_carousel_post`/`create_story`; `facebook_organic`: `create_reel`/`create_multi_photo_post`/`create_photo_post`/`create_photo_story`).

## C. Relatório semanal (segunda de manhã)
1. Windsor `get_data` (`last_7dT`; o plano gratuito só tem os últimos 30 dias): seguidores, posts e Stories da semana, alcance/curtidas/salvamentos/comentários
   (descobrir os campos com `get_fields`).
2. Resumo curto: o que funcionou, o que não funcionou, 3 recomendações. Lembrar o Gino de informar os **leads** (WhatsApp/Directs).
3. Salvar em `relatorios/AAAA-MM-DD.md`, commit/push, `PushNotification` com o destaque principal.

## D. Comentários (a cada rodada)
- Windsor `get_data` `instagram`: `comment_id, comment_text, comment_timestamp, comment_username, media_id`, `last_7dT`.
- Responder **sem aprovação**, pelas regras da CARTILHA §14 (`execute_action` `reply_to_comment`): curto, tom da marca, levando à demonstração;
  **preço nunca** (levar ao WhatsApp); só funções reais do BRIEFING.
- **Não responder** críticas, ofensas, temas sensíveis/políticos → avisar o Gino. Spam → `hide_comment`.
- Registrar respostas em `stories/REGISTRO.md` (seção Comentários).

## Cuidados técnicos
- Publicação que dá **timeout** pode ter sido feita: conferir `media_count`/`media_id` antes de tentar de novo.
- Nunca gravar chaves no repositório (é público).
- Sem a chave do Unsplash nas sessões automáticas: usar só a biblioteca `fotos/biblioteca.json`. Se nenhuma foto servir, avisar o Gino.

## Imagem nunca se repete (regra do Gino, 08/12/2026)
- Cada foto de `fotos/` entra em **uma única peça** (Story, Reel, carrossel, capa ou cena de vídeo). Rosto de autoridade também.
- Antes de escolher a foto: `node scripts/foto-unica.js` lista as **livres** e as **usadas** (com onde).
- Os renderizadores (`render-capa`, `render-video`, `render-story`, `render-story-simples`) **param com erro** se a foto já aparece em outra peça.
  Exceção só com aval do Gino: `"repetir": true` no JSON.
- Acabou o estoque: baixar foto nova (Unsplash/Pexels, ou oficial da Agência Brasil com crédito) para `fotos/biblioteca/` ou `fotos/brasilia/`.
