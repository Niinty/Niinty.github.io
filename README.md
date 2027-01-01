# niinty.github.io

## Chillmoon (raiz do repositório)

Jogo Pokémon idle em HTML, CSS e JavaScript puro. O progresso fica no navegador (`localStorage`, chave `gameData`).

### Onde fica cada coisa

| Pasta/arquivo | O que tem |
|---|---|
| `scripts/jogo/` | Regras e telas: `base`, `batalha-fluxo`, `combate`, `areas`, `pokedex`, `menus`, `efeitos`, `pokemon`, `genetica-treino`, `extras` |
| `scripts/*Dictionary.js`, `gyms.js`, `legends.js`, `mythicTrades.js` | Dados: Pokémon, golpes, habilidades, itens, áreas, ginásios, lendários |
| `scripts/balance.js` | Ajustes de dificuldade e bônus de lendários e míticos |
| `scripts/natures.js`, `shiny.js`, `nav.js` | Naturezas, celebração de Shiny, botão Voltar |

A ordem dos `<script>` no `index.html` importa: não troque sem testar.

Antes de publicar, rode `node tools/verificar.js` (precisa responder "Tudo certo.").

- `scripts/jogo/metas.js`: missões diárias, marcos da Pokédex, prêmios da Torre e corrente de Shiny.
- `scripts/jogo/diario.js`: telas Diário e Laboratório e liberação gradual do menu.
- `scripts/jogo/retorno.js`: aviso de golpe super efetivo, motivo da derrota e resumo do tempo fora.
