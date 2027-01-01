// Naturezas oficiais: +1 estrela em um atributo e -1 em outro (HP nunca muda).
// Cinco são neutras. Todo Pokémon ganha uma quando é obtido; o treino troca e a Mint neutraliza.
const NATURES = {
    hardy: {}, docile: {}, serious: {}, bashful: {}, quirky: {},
    lonely: { up: "atk", down: "def" },   brave: { up: "atk", down: "spe" },
    adamant: { up: "atk", down: "satk" }, naughty: { up: "atk", down: "sdef" },
    bold: { up: "def", down: "atk" },     relaxed: { up: "def", down: "spe" },
    impish: { up: "def", down: "satk" },  lax: { up: "def", down: "sdef" },
    timid: { up: "spe", down: "atk" },    hasty: { up: "spe", down: "def" },
    jolly: { up: "spe", down: "satk" },   naive: { up: "spe", down: "sdef" },
    modest: { up: "satk", down: "atk" },  mild: { up: "satk", down: "def" },
    quiet: { up: "satk", down: "spe" },   rash: { up: "satk", down: "sdef" },
    calm: { up: "sdef", down: "atk" },    gentle: { up: "sdef", down: "def" },
    sassy: { up: "sdef", down: "spe" },   careful: { up: "sdef", down: "satk" },
}

const NATURE_STAT_NAMES = { atk: "Ataque", def: "Defesa", satk: "At. Especial", sdef: "Def. Especial", spe: "Velocidade" }

// +1, -1 ou 0 estrelas que a natureza dá ao atributo
function natureMod(name, stat) {
    const n = NATURES[name]
    if (!n) return 0
    return n.up === stat ? 1 : n.down === stat ? -1 : 0
}

// atributo já com a natureza aplicada
function natureStars(poke, stat) {
    return poke.bst[stat] + natureMod(poke.nature, stat)
}

function randomNature() {
    const all = Object.keys(NATURES)
    return all[Math.floor(Math.random() * all.length)]
}

// ex.: "▲ Ataque ▼ At. Especial"
function natureSummary(name) {
    const n = NATURES[name]
    if (!n?.up) return "sem efeito"
    return `▲ ${NATURE_STAT_NAMES[n.up]} ▼ ${NATURE_STAT_NAMES[n.down]}`
}
