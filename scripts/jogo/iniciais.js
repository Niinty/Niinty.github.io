// Chillmoon: tela de escolha do inicial, com os 27 iniciais das nove regiões.
const INICIAIS = [
    ["Kanto", "bulbasaur", "charmander", "squirtle"], ["Johto", "chikorita", "cyndaquil", "totodile"], ["Hoenn", "treecko", "torchic", "mudkip"],
    ["Sinnoh", "turtwig", "chimchar", "piplup"], ["Unova", "snivy", "tepig", "oshawott"], ["Kalos", "chespin", "fennekin", "froakie"],
    ["Alola", "rowlet", "litten", "popplio"], ["Galar", "grookey", "scorbunny", "sobble"], ["Paldea", "sprigatito", "fuecoco", "quaxly"],
]
// cada inicial começa com o item que fortalece o seu tipo
const ITEM_DO_TIPO = { grass: "miracleSeed", fire: "charcoal", water: "mysticWater" }

function escolherInicial(id) {
    const menu = document.getElementById("starter-menu")
    if (menu.style.pointerEvents === "none") return
    menu.style.pointerEvents = "none"
    item[ITEM_DO_TIPO[pkmn[id].type[0]]].got++
    givePkmn(pkmn[id], 10)
    voidAnimation("starter-menu", "tooltipBoxAppear 0.2s 1 reverse")
    setTimeout(() => { menu.style.display = "none"; menu.style.pointerEvents = "" }, 150)
}

document.getElementById("starter-opcoes").innerHTML = INICIAIS.map(([regiao, ...ids]) => `<h3>${regiao}</h3><section>${ids.map(id =>
    `<div data-pkmn="${id}" onclick="escolherInicial('${id}')"><img class="sprite-trim" src="img/pkmn/sprite/${id}.png" alt="">${format(id)}<br><small>${format(pkmn[id].type[0])} type</small></div>`).join("")}</section>`).join("")
