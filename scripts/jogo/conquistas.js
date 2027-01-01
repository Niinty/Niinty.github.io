// Chillmoon: conquistas, ribbons e prêmios dos eventos.
const timeAtual = () => Object.values(saved.previewTeams?.[saved.currentPreviewTeam] || {}).map(s => s?.pkmn).filter(id => typeof id === "string" && pkmn[id])

Object.assign(ribbon.souvenir, { name: "Ribbon de Lembrança", description: "Dada em ocasiões especiais" })
Object.assign(ribbon.tower1, { name: "Ribbon de Resistência", description: "Por chegar ao andar 30 da Torre" })
Object.assign(ribbon.smile, { name: "Ribbon do Sorriso", description: "Dada muito raramente por passar bastante tempo juntos" })

const NOVAS_RIBBONS = {
    ginasio: ["Ribbon da Primeira Insígnia", "Estava no time quando a primeira insígnia foi conquistada"],
    campeao: ["Ribbon de Campeão", "Estava no time que venceu o Professor Oak"],
    brilho: ["Ribbon Brilhante", "De quem ajudou a montar uma coleção de Shiny"],
    torre: ["Ribbon do Topo", "Por chegar ao andar 100 da Torre"],
    lenda: ["Ribbon Lendária", "De quem caminhou ao lado das lendas"],
    genetica: ["Ribbon da Ciência", "Pelas pesquisas no Laboratório"],
    veterano: ["Ribbon de Veterano", "Por milhares de batalhas"],
    mestre: ["Ribbon de Mestre", "Por completar todas as insígnias"],
}
for (const r of GYM_REGIONS.filter(r => GYMS_LEADERS.some(g => g.region === r.id))) NOVAS_RIBBONS["regiao_" + r.id] = [`Ribbon de ${r.name}`, `Por todas as insígnias de ${r.name}`]
for (const e of CALENDARIO) NOVAS_RIBBONS["evento_" + e.id] = [`Ribbon de ${e.nome}`, `Pelo desafio do evento de ${e.nome}`]
for (const [id, [name, description]] of Object.entries(NOVAS_RIBBONS)) ribbon[id] = { name, description }

const total = tipo => metas().total[tipo] || 0
const shinys = () => Object.keys(pkmn).filter(i => pkmn[i].shiny && pkmn[i].caught > 0).length
const lendariosObtidos = () => LEGENDS_LIST.filter(l => pkmn[l.id].caught > 0).length
const insignias = () => GYMS_LEADERS.filter(g => areas[g.areaId].defeated || areas[g.areaId].gymDefeatCount > 0).length
const desafiosFeitos = () => new Set(Object.keys(saved.eventos || {}).filter(k => saved.eventos[k].desafio).map(k => k.split(":")[0])).size

function listaDeConquistas() {
    const c = (id, nome, texto, feito, meta, premio, fita) => ({ id, nome, texto, feito, meta, premio, fita })
    return [
        c("insignia1", "Primeiro passo", "Conquiste 1 insígnia", insignias(), 1, { bottleCap: 3 }, "ginasio"),
        ...GYM_REGIONS.filter(r => GYMS_LEADERS.some(g => g.region === r.id)).map(r => {
            const doLugar = GYMS_LEADERS.filter(g => g.region === r.id)
            const feitas = doLugar.filter(g => areas[g.areaId].defeated || areas[g.areaId].gymDefeatCount > 0).length
            return c("regiao_" + r.id, `Herói de ${r.name}`, `Todas as insígnias de ${r.name}`, feitas, doLugar.length, { goldenBottleCap: 10 }, "regiao_" + r.id)
        }),
        c("mestre", "Mestre das insígnias", "Conquiste todas as insígnias", insignias(), GYMS_LEADERS.length, { blackApricorn: 10, goldenBottleCap: 30 }, "mestre"),
        c("campeao", "Campeão", "Vença o Professor Oak no VS", areas.vsPokemonProfessorOak.defeated ? 1 : 0, 1, { goldenBottleCap: 30, festivalTicket: 2 }, "campeao"),
        c("shiny1", "Que brilho é esse?", "Tenha 1 Shiny", shinys(), 1, { goldenBottleCap: 5 }),
        c("shiny10", "Caçador de brilhos", "Tenha 10 Shiny", shinys(), 10, { goldenBottleCap: 20, blackApricorn: 3 }, "brilho"),
        c("shiny50", "Constelação", "Tenha 50 Shiny", shinys(), 50, { goldenBottleCap: 50, blackApricorn: 10 }),
        c("lenda1", "Primeira lenda", "Obtenha 1 lendário da lista de Lendários", lendariosObtidos(), 1, { blackApricorn: 2 }, "lenda"),
        c("lenda15", "Colecionador de mitos", "Obtenha 15 lendários", lendariosObtidos(), 15, { blackApricorn: 5, goldenBottleCap: 10 }),
        c("lendaTodos", "Lenda viva", "Obtenha todos os lendários", lendariosObtidos(), LEGENDS_LIST.length, { goldenBottleCap: 100, festivalTicket: 5 }, "lenda"),
        c("torre50", "Meio do caminho", "Chegue ao andar 50 da Torre", saved.torreRecorde || 0, 50, { goldenBottleCap: 10 }),
        c("torre100", "Topo do mundo", "Chegue ao andar 100 da Torre", saved.torreRecorde || 0, 100, { goldenBottleCap: 25, blackApricorn: 5 }, "torre"),
        c("genetica10", "Cientista", "Conclua 10 operações genéticas", total("genetica"), 10, { goldenBottleCap: 10 }, "genetica"),
        c("treino20", "Personal trainer", "Conclua 20 treinos", total("treino"), 20, { goldenBottleCap: 10 }),
        c("batalha1k", "Aquecimento", "Derrote 1.000 Pokémon selvagens", total("derrotar"), 1000, { bottleCap: 15 }),
        c("batalha25k", "Veterano", "Derrote 25.000 Pokémon selvagens", total("derrotar"), 25000, { goldenBottleCap: 20 }, "veterano"),
        c("festa1", "Festeiro", "Complete o desafio de 1 evento", desafiosFeitos(), 1, { timeCandy: 3 }),
        c("festa7", "O ano inteiro", "Complete o desafio dos 7 eventos", desafiosFeitos(), CALENDARIO.length, { festivalTicket: 5, goldenBottleCap: 40 }),
    ]
}

function darRibbonAoTime(fita) {
    const time = timeAtual()
    for (const id of time) giveRibbon(pkmn[id], fita)
    return time.length
}

function pegarConquista(id) {
    saved.conquistas ??= {}
    const x = listaDeConquistas().find(v => v.id === id)
    if (!x || saved.conquistas[id] || x.feito < x.meta) return false
    if (x.fita && !timeAtual().length) { aviso("Monte um time: é ele que recebe a ribbon"); return false }
    saved.conquistas[id] = true
    darPremio(x.premio)
    if (x.fita) { darRibbonAoTime(x.fita); aviso(`Seu time recebeu a ${ribbon[x.fita].name}!`) }
    saveGame()
    return true
}

// ---- Eventos: presente do dia, presente da data especial e desafio ----
const DESAFIO_EVENTO = 500

function registroEvento(e = eventoAtivo()) {
    if (!e) return null
    const chave = `${e.id}:${periodoDoEvento(e).fim.getFullYear()}`
    saved.eventos ??= {}
    return saved.eventos[chave] ??= { vitorias: 0 }
}

const ehDiaEspecial = e => { const d = e.especial(new Date().getFullYear()), h = new Date(); return d.month === h.getMonth() + 1 && d.day === h.getDate() }

const PRESENTES = {
    dia: { oldGateau: 5, bottleCap: 3 },
    especial: { oldGateau: 20, goldenBottleCap: 10, blackApricorn: 2, timeCandyXL: 2 },
    desafio: { oldGateau: 40, goldenBottleCap: 15, abilityPatch: 2 },
}

function pegarPresente(qual) {
    const e = eventoAtivo(), r = registroEvento(e)
    if (!e) return false
    if (qual === "dia") { if (r.dia === hoje()) return false; r.dia = hoje() }
    else if (qual === "especial") { if (!ehDiaEspecial(e) || r.especial) return false; r.especial = true }
    else {
        if (r.desafio || r.vitorias < DESAFIO_EVENTO) return false
        if (!timeAtual().length) { aviso("Monte um time: é ele que recebe a ribbon"); return false }
        r.desafio = true
        darRibbonAoTime("evento_" + e.id)
        aviso(`Seu time recebeu a Ribbon de ${e.nome}!`)
    }
    darPremio(PRESENTES[qual])
    saveGame()
    return true
}

const _selvagemBase = selvagemDerrotado
selvagemDerrotado = function () {
    const area = areas[saved.currentArea]
    if (area?.season && area.season === saved.currentSeason) {
        const r = registroEvento()
        if (++r.vitorias === DESAFIO_EVENTO) aviso("Desafio do evento concluído! Pegue o prêmio no Diário.")
    }
    _selvagemBase()
}

Object.assign(NOME_ITEM, { oldGateau: "Old Gateau", timeCandy: "Time Candy", timeCandyXL: "Time Candy XL", festivalTicket: "Festival Ticket", abilityPatch: "Ability Patch" })

const prontas = () => listaDeConquistas().filter(x => !saved.conquistas?.[x.id] && x.feito >= x.meta).length
const presentesProntos = () => { const e = eventoAtivo(); if (!e) return 0; const r = registroEvento(e); return (r.dia !== hoje()) + (ehDiaEspecial(e) && !r.especial ? 1 : 0) + (!r.desafio && r.vitorias >= DESAFIO_EVENTO ? 1 : 0) }
const _premiosBase = premiosParaPegar
premiosParaPegar = () => _premiosBase() + prontas() + presentesProntos()

ABAS.conquistas = function () {
    const pegas = saved.conquistas || {}
    const peso = x => pegas[x.id] ? 2 : x.feito >= x.meta ? 0 : 1
    return listaDeConquistas().sort((a, b) => peso(a) - peso(b) || (b.feito / b.meta) - (a.feito / a.meta)).map(x => {
        const fita = x.fita ? `<img class="fita" src="img/ribbons/${x.fita}.png" alt="${ribbon[x.fita].name}">` : ""
        return cartaoMeta(`${fita}${x.nome}<em>${x.texto}</em>`, x.feito, x.meta, x.premio, pegas[x.id], `data-conquista="${x.id}"`)
    }).join("")
}

ABAS.eventos = function () {
    const e = eventoAtivo()
    let html = ""
    if (e) {
        const r = registroEvento(e), p = periodoDoEvento(e)
        const botao = (qual, texto, pronto, feito) => `<div class="meta-cartao${feito ? " pego" : ""}"><div><strong>${texto}</strong><div class="meta-premio">${textoPremio(PRESENTES[qual])}</div></div>${feito ? "<b>✔</b>" : `<button type="button" ${pronto ? `data-presente="${qual}"` : "disabled"}>Pegar</button>`}</div>`
        html += `<p class="hub-nota"><strong>${e.nome}</strong> acontecendo, até ${dataCurta(p.fim)}. A área do evento fica em Viajar.</p>`
        html += botao("dia", "Presente de hoje", r.dia !== hoje(), r.dia === hoje())
        const esp = e.especial(new Date().getFullYear())
        html += botao("especial", `Presente do dia ${String(esp.day).padStart(2, "0")}/${String(esp.month).padStart(2, "0")}`, ehDiaEspecial(e), r.especial)
        html += botao("desafio", `Vença ${DESAFIO_EVENTO} batalhas na área do evento (${Math.min(r.vitorias, DESAFIO_EVENTO)}/${DESAFIO_EVENTO}) <img class="fita" src="img/ribbons/evento_${e.id}.png" alt="Ribbon">`, r.vitorias >= DESAFIO_EVENTO, r.desafio)
    } else html += `<p class="hub-nota">Nenhum evento hoje.</p>`
    html += cartaoAparicao()
    html += `<p class="hub-nota">Próximos eventos</p>` + CALENDARIO.filter(x => x !== e).map(x => ({ x, p: periodoDoEvento(x) })).sort((a, b) => a.p.inicio - b.p.inicio)
        .map(({ x, p }) => `<div class="agenda"><strong>${x.nome}</strong><span>${dataCurta(p.inicio)} a ${dataCurta(p.fim)}</span></div>`).join("")
    return html
}

const _desenharHubBase = desenharHub
desenharHub = function () {
    _desenharHubBase()
    const el = hubEl()
    el.querySelectorAll("[data-conquista]").forEach(b => b.onclick = () => { pegarConquista(b.dataset.conquista); desenharHub() })
    el.querySelectorAll("[data-presente]").forEach(b => b.onclick = () => { pegarPresente(b.dataset.presente); desenharHub() })
    el.querySelector("[data-rastro]")?.addEventListener("click", () => { if (seguirRastro()) { fecharHub(); openLegendsRegion(_getLegendConfig(saved.aparicao.id).region) } })
}
