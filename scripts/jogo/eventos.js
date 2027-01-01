// Chillmoon: calendário de eventos. As datas se repetem todo ano.
// Para criar um evento: acrescente uma linha em CALENDARIO. Os prêmios ficam em conquistas.js.

// Domingo de Páscoa (algoritmo de Gauss/Meeus): Carnaval e Páscoa mudam de data
function domingoDePascoa(ano) {
    const a = ano % 19, b = Math.floor(ano / 100), c = ano % 100
    const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30
    const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7
    const m = Math.floor((a + 11 * h + 22 * l) / 451)
    return new Date(ano, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1)
}

const diaMes = (d, soma = 0) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + soma); return { month: x.getMonth() + 1, day: x.getDate() } }
const fixo = (month, day) => () => ({ month, day })
const daPascoa = soma => ano => diaMes(domingoDePascoa(ano), soma)

// a ordem define quem ganha se dois períodos se encostarem
const CALENDARIO = [
    { id: "anoNovo", nome: "Ano Novo", inicio: fixo(12, 28), fim: fixo(1, 7), especial: fixo(1, 1), cor: 200, fundo: "night", icone: "jirachi",
      comuns: ["cleffa", "clefairy", "staryu", "minior"], raros: ["ralts", "beldum", "dreepy"] },
    { id: "carnaval", nome: "Carnaval", inicio: daPascoa(-52), fim: daPascoa(-46), especial: daPascoa(-47), cor: 290, fundo: "town", icone: "ludicolo",
      comuns: ["lotad", "spinda", "chatot", "sunflora"], raros: ["ludicolo", "toxel", "hawlucha"] },
    { id: "pokemonDay", nome: "Pokémon Day", inicio: fixo(2, 20), fim: fixo(2, 28), especial: fixo(2, 27), cor: 40, fundo: "route", icone: "pikachu",
      comuns: ["pikachu", "eevee", "jigglypuff", "psyduck"], raros: ["munchlax", "riolu", "zorua"] },
    { id: "pascoa", nome: "Easter", inicio: daPascoa(-10), fim: daPascoa(3), especial: daPascoa(0), cor: 320, fundo: "forest", icone: "togepi",
      comuns: ["buneary", "bunnelby", "togepi", "exeggcute"], raros: ["happiny", "scorbunny", "togetic"] },
    { id: "festaJunina", nome: "Festa Junina", inicio: fixo(6, 10), fim: fixo(6, 30), especial: fixo(6, 24), cor: 20, fundo: "night", icone: "volbeat",
      comuns: ["sunkern", "volbeat", "illumise", "litleo"], raros: ["fletchinder", "larvesta", "charcadet"] },
    { id: "halloween", nome: "Halloween", inicio: fixo(10, 20), fim: fixo(11, 5), especial: fixo(10, 31), cor: 140, fundo: "night", icone: "marshadow" },
    { id: "natal", nome: "Natal", inicio: fixo(12, 15), fim: fixo(12, 27), especial: fixo(12, 25), cor: 180, fundo: "snow", icone: "delibird",
      comuns: ["swinub", "snorunt", "snover", "cubchoo"], raros: ["delibird", "snom", "eiscue"] },
]

const nivelDoEvento = () => areas.vsVeteranToshiro?.defeated ? wildAreaLevel4 : areas.vsSchoolKidAaron?.defeated ? wildAreaLevel3 : areas.vsBugCatcherMilo?.defeated ? wildAreaLevel2 : wildAreaLevel1

const svgHalloween = season.halloween.svg
const svgFesta = `<svg class="frontier-flair" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="m12 2 2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2l-6.1 3.4 1.4-6.8-5.1-4.7 6.9-.8Z"/></svg>`
const areaDoHalloween = areas.trickyForest
delete season.halloween

for (const e of CALENDARIO) {
    const existentes = ids => (ids || []).filter(i => pkmn[i]).map(i => pkmn[i])
    season[e.id] = {
        id: e.id, name: e.nome, background: e.fundo, hue: e.cor, svg: e.id === "halloween" ? svgHalloween : svgFesta,
        icon: pkmn[e.icone] || pkmn.pikachu,
        get start() { return e.inicio(new Date().getFullYear()) },
        get end() { return e.fim(new Date().getFullYear()) },
    }
    const idArea = e.id === "halloween" ? "trickyForest" : "evento_" + e.id
    if (e.id !== "halloween") {
        areas[idArea] = {
            id: idArea, season: e.id, type: "season", name: "Festival of " + e.nome, background: e.fundo, icon: season[e.id].icon,
            spawns: { common: existentes(e.comuns), rare: existentes(e.raros) },
            drops: { common: [item.mysteryEgg], uncommon: [item.oldGateau] },
        }
    }
    const area = idArea === "trickyForest" ? areaDoHalloween : areas[idArea]
    // o nível acompanha o progresso do jogador
    Object.defineProperty(area, "level", { get: nivelDoEvento, configurable: true, enumerable: true })
}

const NOME_AREA_EVENTO = { trickyForest: "Floresta Assombrada" }
const areaDoEvento = id => id === "halloween" ? "trickyForest" : "evento_" + id

// datas do período atual ou do próximo, para mostrar no Diário
function periodoDoEvento(e, agora = new Date()) {
    const hoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate())
    for (const ano of [hoje.getFullYear() - 1, hoje.getFullYear(), hoje.getFullYear() + 1]) {
        const i = e.inicio(ano), f = e.fim(ano)
        const inicio = new Date(ano, i.month - 1, i.day)
        const fim = new Date(ano + (f.month < i.month ? 1 : 0), f.month - 1, f.day)
        if (fim >= hoje) return { inicio, fim, ativo: inicio <= hoje }
    }
}
const eventoAtivo = () => CALENDARIO.find(e => e.id === saved.currentSeason)
const dataCurta = d => d.toLocaleDateString("en-US", { month: "short", day: "numeric" })
