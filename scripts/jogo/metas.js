// Chillmoon: missões diárias, marcos da Pokédex, Torre, caçada de Shiny e recompensas.

const NOME_ITEM = { bottleCap: "Bottle Cap", goldenBottleCap: "Golden Bottle Cap", blackApricorn: "Black Apricorn", autoRefightTicket: "Auto-Refight Ticket" }

function metas() {
    saved.metas ??= {}
    saved.metas.total ??= {}
    saved.metas.marcos ??= {}
    return saved.metas
}

function textoPremio(premio) {
    return Object.entries(premio).map(([id, qtd]) => `<span><img src="img/items/${id}.png" alt="${NOME_ITEM[id] || id}">${qtd}</span>`).join("")
}

function aviso(texto) {
    const div = document.createElement("div")
    div.className = "aviso-flutuante"
    div.textContent = texto
    document.body.appendChild(div)
    setTimeout(() => div.remove(), 5000)
}

// ---- Missões do dia ----
const MISSOES = [
    { id: "derrotar", tipo: "derrotar", meta: 150, texto: "Derrote 150 Pokémon selvagens", premio: { bottleCap: 3 } },
    { id: "derrotarMais", tipo: "derrotar", meta: 600, texto: "Derrote 600 Pokémon selvagens", premio: { goldenBottleCap: 4 } },
    { id: "obter", tipo: "obter", meta: 10, texto: "Obtenha 10 Pokémon (repetidos contam)", premio: { bottleCap: 4 } },
    { id: "treinador", tipo: "treinador", meta: 3, texto: "Vença 3 batalhas contra treinadores", premio: { goldenBottleCap: 3 } },
    { id: "insignia", tipo: "ginasio", meta: 1, texto: "Vença 1 líder de ginásio", premio: { autoRefightTicket: 2 } },
    { id: "treino", tipo: "treino", meta: 1, texto: "Conclua 1 treino", premio: { goldenBottleCap: 3 }, se: () => areas.vsGymLeaderMisty.defeated },
    { id: "genetica", tipo: "genetica", meta: 1, texto: "Conclua 1 operação genética", premio: { goldenBottleCap: 5 }, se: () => areas.vsEliteFourLance.defeated },
    { id: "torre", tipo: "torre", meta: 10, texto: "Suba 10 andares na Torre", premio: { blackApricorn: 1 }, se: () => areas.vsTeamLeaderGiovanni.defeated },
]

const hoje = () => new Date().toLocaleDateString("sv-SE")

function missoesDoDia() {
    const m = metas()
    if (m.dia !== hoje()) {
        const semente = [...hoje()].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7)
        const sorteio = mulberry32(semente)
        const livres = MISSOES.filter(x => !x.se || x.se())
        const escolhidas = []
        while (escolhidas.length < 3 && livres.length) {
            const x = livres.splice(Math.floor(sorteio() * livres.length), 1)[0]
            if (escolhidas.some(e => e.tipo === x.tipo)) continue
            escolhidas.push(x)
        }
        m.dia = hoje()
        m.missoes = escolhidas.map(x => ({ id: x.id, feito: 0, pego: false }))
    }
    return m.missoes.map(estado => ({ estado, ...MISSOES.find(x => x.id === estado.id) }))
}

function metaEvento(tipo, n = 1) {
    const m = metas()
    m.total[tipo] = (m.total[tipo] || 0) + n
    for (const missao of missoesDoDia()) {
        if (missao.tipo !== tipo || missao.estado.feito >= missao.meta) continue
        missao.estado.feito = Math.min(missao.meta, missao.estado.feito + n)
        if (missao.estado.feito >= missao.meta) aviso("Missão concluída! Pegue o prêmio no Diário.")
    }
}

function pegarMissao(id) {
    const missao = missoesDoDia().find(x => x.id === id)
    if (!missao || missao.estado.pego || missao.estado.feito < missao.meta) return false
    missao.estado.pego = true
    darPremio(missao.premio)
    saveGame()
    return true
}

// ---- Marcos da Pokédex ----
const REGIOES_DEX = [["Kanto", "bulbasaur"], ["Johto", "chikorita"], ["Hoenn", "treecko"], ["Sinnoh", "turtwig"],
    ["Unova", "victini"], ["Kalos", "chespin"], ["Alola", "rowlet"], ["Galar", "grookey"], ["Paldea", "sprigatito"]]

const obtidos = ids => ids.filter(i => pkmn[i].caught > 0).length

function listaDeMarcos() {
    const ids = Object.keys(pkmn)
    const total = obtidos(ids)
    const marcos = [10, 25, 50, 100, 200, 300, 500, 750, 1000].map(n => ({
        id: "total" + n, texto: `Tenha ${n} Pokémon na Pokédex`, feito: total, meta: n,
        premio: n < 100 ? { bottleCap: Math.ceil(n / 5) } : n < 500 ? { goldenBottleCap: n / 20 } : { goldenBottleCap: 30, blackApricorn: 5 },
    }))
    REGIOES_DEX.forEach(([nome, primeiro], r) => {
        const inicio = ids.indexOf(primeiro)
        const fim = r + 1 < REGIOES_DEX.length ? ids.indexOf(REGIOES_DEX[r + 1][1]) : ids.length
        const daRegiao = obtidos(ids.slice(inicio, fim))
        for (const [n, premio] of [[30, { goldenBottleCap: 5 }], [80, { blackApricorn: 3, goldenBottleCap: 10 }]]) {
            marcos.push({ id: `${nome}${n}`, texto: `${nome}: obtenha ${n} Pokémon`, feito: daRegiao, meta: n, premio })
        }
    })
    return marcos
}

function pegarMarco(id) {
    const m = metas()
    const marco = listaDeMarcos().find(x => x.id === id)
    if (!marco || m.marcos[id] || marco.feito < marco.meta) return false
    m.marcos[id] = true
    darPremio(marco.premio)
    saveGame()
    return true
}

function premiosParaPegar() {
    return missoesDoDia().filter(x => !x.estado.pego && x.estado.feito >= x.meta).length
        + listaDeMarcos().filter(x => !metas().marcos[x.id] && x.feito >= x.meta).length
}

// ---- Torre: prêmio a cada 10 andares e recorde de todos os tempos ----
function torreSubiu(andar) {
    saved.torreRecorde = Math.max(saved.torreRecorde || 0, andar)
    metaEvento("torre")
    if (andar % 10 === 0 && andar > (saved.torrePremiada || 0)) {
        saved.torrePremiada = andar
        darPremio({ goldenBottleCap: 5, blackApricorn: 1 })
        aviso(`Andar ${andar} da Torre! +5 Golden Bottle Caps e +1 Black Apricorn`)
    }
}

// ---- Corrente (como o chain dos jogos oficiais) ----
// Vitórias seguidas na mesma área, sem sair nem ser derrotado, dão sorteios extras de Shiny
// para os Pokémon recebidos ao fim dela. Base 1/4096; no máximo 3 sorteios (cerca de 1/1365).
const CORRENTE_NIVEIS = [[300, 3], [100, 2]]

function multiplicadorCacada(area = saved.currentArea) {
    if (saved.cacada?.area !== area) return 1
    return CORRENTE_NIVEIS.find(([vitorias]) => saved.cacada.n >= vitorias)?.[1] || 1
}

function selvagemDerrotado() {
    const area = areas[saved.currentArea]
    if (!area || area.trainer || saved.currentArea === areas.training.id || saved.currentArea === areas.frontierSpiralingTower.id) return
    if (saved.cacada?.area !== saved.currentArea) saved.cacada = { area: saved.currentArea, n: 0 }
    saved.cacada.n++
    metaEvento("derrotar")
    mostrarCacada()
}

function mostrarCacada() {
    let el = document.getElementById("cacada-indicador")
    if (!el) {
        el = document.createElement("div")
        el.id = "cacada-indicador"
        const caixa = document.getElementById("explore-wild-sprite-data")
        caixa.style.position = "relative"
        caixa.appendChild(el)
    }
    const area = areas[saved.currentArea]
    const vale = area && !area.trainer && saved.currentArea !== areas.training.id && saved.currentArea !== areas.frontierSpiralingTower.id
    el.style.display = vale ? "block" : "none"
    const m = multiplicadorCacada()
    if (vale) el.textContent = `✦ Corrente ${saved.cacada?.area === saved.currentArea ? saved.cacada.n : 0}${m > 1 ? ` · ${m} sorteios` : ""}`
}
