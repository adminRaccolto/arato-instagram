# Banco de imagens do Arato (catálogo do Gino, 09/12/2026)

`catalogo.json` (e `Indice_e_Creditos.csv`) traz as 200 imagens do "Catálogo Visual Arato", com id, categoria, título, origem (foto real ou gerada por IA), formato, espaço para texto, crédito, licença e fonte. Os JPGs em tamanho cheio vêm no ZIP do catálogo e ficam em `fotos/catalogo/Imagens/<categoria>/<arquivo>.jpg`, o mesmo `path` do JSON.

Regras ao usar:
- Foto real com licença CC BY / CC BY-SA: crédito obrigatório no rodapé (`"credito"` na peça). CC0 e Domínio Público dispensam o crédito, mas a gente credita mesmo assim quando houver autor.
- Imagem gerada por IA: não apresentar como foto real de produtor/fazenda; não usar para afirmar fato (notícia).
- Boa parte das fotos reais é dos EUA (USDA, United Soybean Board). Evitar quando a cena "não parecer Brasil" (placas em inglês, paisagem de neve). Trigo, sorgo e outras culturas podem ser usados normalmente.
- A regra "imagem nunca se repete" vale: a peça referencia `fotos/catalogo/Imagens/...` em `foto`/`fotoCenas`, e `scripts/foto-unica.js` barra a repetição.
- Pequenas demais para tela cheia (evitar em fundo 1080): 02-022 (800×525) e 06-023 (958×790).
