// Chillmoon: a história por trás dos lendários e as aparições.
const LENDA_REGIAO = {
    kanto: "Tudo começou com três asas no céu e um grito vindo de um laboratório abandonado.",
    johto: "Uma torre queimou em Ecruteak. Do fogo saíram três bestas, e o céu ainda espera o pássaro arco-íris.",
    hoenn: "Terra, mar e céu já brigaram uma vez. Os selos antigos guardam quem tentou impedir.",
    sinnoh: "Aqui se conta como o tempo, o espaço e os sentimentos nasceram.",
    unova: "Um herói dividiu um dragão em dois ao escolher entre a verdade e o ideal.",
    kalos: "Há três mil anos, a vida e a destruição dormiram no mesmo casulo.",
    alola: "Buracos no céu, guardiões das ilhas e uma pequena nebulosa que quer virar sol.",
    galar: "A espada e o escudo esquecidos dormem na floresta, à espera de outra Noite Negra.",
    hisui: "Antes de Sinnoh, o vento do amor anunciava o fim do inverno.",
    paldea: "Na Grande Cratera, tesouros viraram calamidades e máscaras guardam mágoas.",
}
const LENDAS = {
    articuno: "Dizem que guia quem se perde na neve, mas nunca deixa pegadas.",
    zapdos: "Mora dentro das nuvens de tempestade. Cada raio é um bater de asas.",
    moltres: "Quando suas chamas aparecem no monte, o inverno está acabando.",
    mewtwo: "Nasceu de um experimento. Ainda procura um motivo que não tenha sido escrito por outros.",
    raikou: "Renasceu do raio que atingiu a torre e corre para não ser alcançado.",
    entei: "Seu rugido acorda vulcões. É a lembrança viva do incêndio.",
    suicune: "Purifica a água por onde passa. É a chuva que apagou o fogo.",
    lugia: "Dorme no fundo do mar para que o vento das suas asas não destrua cidades.",
    hooh: "Só pousa diante de quem tem o coração limpo, e deixa um arco-íris.",
    regirock: "Cada pedra perdida é trocada por outra. Ninguém sabe qual era a original.",
    regice: "Seu gelo não derrete nem dentro de um vulcão.",
    registeel: "Feito de um metal que não existe em nenhum lugar conhecido.",
    latias: "Curiosa, dobra a luz com as penas para passear entre as pessoas.",
    latios: "Mostra ao irmão o que viu, mesmo a léguas de distância.",
    kyogre: "Fez os mares crescerem. Dorme esperando a próxima chuva sem fim.",
    groudon: "Ergueu os continentes. Quando acorda, os rios secam.",
    rayquaza: "Vive acima das nuvens e só desce para separar os dois gigantes.",
    uxie: "Deu o conhecimento às pessoas. Por isso mantém os olhos fechados.",
    mesprit: "Ensinou o que é a alegria e a tristeza.",
    azelf: "Deu a força de vontade para que algo fosse feito.",
    dialga: "Com seu primeiro batimento, o tempo começou a andar.",
    palkia: "A cada respiração, o espaço fica um pouco mais firme.",
    giratina: "Banido para um mundo ao avesso, observa o nosso pelas frestas.",
    heatran: "Escala as paredes das cavernas de magma como se fossem chão.",
    regigigas: "Rebocou continentes com cordas. Seus irmãos menores guardam o sono dele.",
    cresselia: "Sua pena afasta os pesadelos na noite mais escura.",
    cobalion: "Calmo como aço, liderou os que protegiam Pokémon das guerras.",
    terrakion: "Derrubou a muralha de um castelo para libertar quem estava preso.",
    virizion: "Rápida como o vento na grama, corta sem ser vista.",
    tornadus: "Onde passa, as roupas voam do varal e os barcos voltam ao porto.",
    thundurus: "Risca o céu de raios só por diversão.",
    landorus: "Vem depois dos irmãos para consertar a terra.",
    reshiram: "A chama da verdade. Escolhe quem não mente para si mesmo.",
    zekrom: "O trovão do ideal. Segue quem quer mudar o mundo.",
    kyurem: "A casca vazia que sobrou do dragão original. Espera ser completada.",
    xerneas: "Dorme mil anos como árvore e distribui vida ao acordar.",
    yveltal: "Quando abre as asas, tudo em volta adormece para sempre.",
    zygarde10: "Um olhar sobre o equilíbrio. Reúne-se quando a natureza corre perigo.",
    floetteEternal: "Voltou da flor que um rei nunca esqueceu.",
    typeNull: "Criado para enfrentar invasores, usa um capacete que segura sua fúria.",
    cosmog: "Filho das estrelas, leve como gás e curioso como criança.",
    solgaleo: "O leão que devora o sol e abre portas entre mundos.",
    lunala: "Abre as asas e a noite cai ao meio-dia.",
    necrozma: "Perdeu a própria luz e a procura nos outros.",
    tapuKoko: "Guardião travesso de Melemele. Gosta de desafiar quem chega.",
    tapuLele: "Espalha um pó que cura, sem saber a hora de parar.",
    tapuBulu: "Prefere cochilar, mas a floresta cresce por onde anda.",
    tapuFini: "Envolve Poni em névoa para testar quem não se perde.",
    zacian: "A espada do reino. Um corte dela encerrou uma era escura.",
    zamazenta: "O escudo que aguentou o impossível ao lado da irmã.",
    galarianArticuno: "Paralisa o alvo com o olhar, sem uma gota de gelo.",
    galarianZapdos: "Trocou o voo por pernas que quebram carros.",
    galarianMoltres: "Suas chamas escuras consomem a força de quem as toca.",
    regieleki: "Um feixe de eletricidade preso por anéis.",
    regidrago: "Só a cabeça de um dragão. O resto nunca foi terminado.",
    calyrex: "O rei que fazia as colheitas florescerem e foi esquecido.",
    glastrier: "Cavalo de gelo que derruba o que estiver no caminho.",
    spectrier: "Galopa à noite farejando o rastro de quem partiu.",
    kubfu: "Treina sem parar para um dia escolher a própria torre.",
    urshifuSingle: "Aposta tudo em um golpe só.",
    enamorus: "Do mar ao outro lado, seu amor faz a primavera brotar.",
    koraidon: "Um rei do passado que ainda ronca como um motor.",
    miraidon: "Uma serpente de ferro vinda de um futuro distante.",
    woChien: "Tabuletas amaldiçoadas que secam a mata ao redor.",
    chienPao: "O ódio de uma espada quebrada em forma de neve.",
    tingLu: "O medo das oferendas de um vaso que racha o chão.",
    chiYu: "A inveja de contas antigas, capaz de derreter rochas.",
    ogerponTeal: "Só queria participar da festa. A máscara esconde a saudade.",
    ogerponWellspring: "A máscara da nascente, lavada de todas as mágoas.",
    ogerponHearthflame: "A máscara da fornalha arde quando protege um amigo.",
    ogerponCornerstone: "A máscara de pedra não se curva a ninguém.",
    okidogi: "Ganhou músculos com uma corrente envenenada.",
    munkidori: "A corrente lhe deu a lábia, e ele nunca mais se calou.",
    fezandipiti: "Ficou belo com a corrente, e fez disso uma arma.",
    terapagos: "A origem dos cristais. Carrega um mundo no casco.",
}

// ---- Aparições: a cada 3 dias um lendário deixa rastro e pode ser enfrentado de graça até a meia-noite ----
const PERIODO_APARICAO = 3 * 86400000
const periodoAtualAparicao = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / PERIODO_APARICAO)
const aparicoesLiberadas = () => areas.vsTeamLeaderGiovanni.defeated || regiaoCompleta("kanto")

function aparicaoAtual() {
    if (!aparicoesLiberadas()) return null
    const regioes = new Set(["kanto", ...GYM_REGIONS.filter(r => regiaoAberta(r.id)).map(r => r.id)])
    if (regioes.has("sinnoh")) regioes.add("hisui")
    const pool = LEGENDS_LIST.filter(l => regioes.has(l.region))
    const livres = pool.filter(l => !(pkmn[l.id].caught > 0))
    const lista = livres.length ? livres : pool
    const periodo = periodoAtualAparicao()
    // fixa a escolha do período, mesmo que o jogador capture ou abra outra região
    if (saved.aparicao?.periodo !== periodo) saved.aparicao = { periodo, id: lista[(periodo * 7) % lista.length].id, usada: false }
    return _getLegendConfig(saved.aparicao.id)
}

function seguirRastro() {
    const legend = aparicaoAtual()
    if (!legend || saved.aparicao.usada || _isLegendActive(legend.id)) return false
    const meiaNoite = new Date(); meiaNoite.setHours(24, 0, 0, 0)
    saved.legendsData[legend.id].unlockedAt = meiaNoite.getTime() - legend.windowMs
    saved.aparicao.usada = true
    saveGame()
    return true
}

function cartaoAparicao() {
    const legend = aparicaoAtual()
    if (!legend) return ""
    const usada = saved.aparicao.usada
    return `<div class="aparicao">
        <img class="sprite-trim${pkmn[legend.id].caught > 0 ? "" : " legends-silhouette"}" src="img/pkmn/sprite/${legend.id}.png" alt="">
        <div><strong>Um rastro apareceu: ${format(legend.id)}</strong><p>${LENDAS[legend.id] || ""}</p>
        <button type="button" data-rastro ${usada ? "disabled" : ""}>${usada ? "Rastro seguido" : "Seguir o rastro (grátis até meia-noite)"}</button></div></div>`
}

const _cartaoLendaBase = _buildLegendCard
_buildLegendCard = function (legend) {
    return _cartaoLendaBase(legend).replace('<div class="legends-drops">', `<p class="lenda-texto">${LENDAS[legend.id] || ""}</p><div class="legends-drops">`)
}
const _telaLendariosBase = _openLegendsScreen
_openLegendsScreen = function (title, listHTML) {
    const regiao = _legendsCurrentRegion && LEGENDS_REGIONS.find(r => r.id === _legendsCurrentRegion)
    const topo = regiao && regiao.name === title ? `<p class="lenda-regiao">${LENDA_REGIAO[regiao.id] || ""}</p>` : cartaoAparicao()
    _telaLendariosBase(title, topo + listHTML)
    document.querySelector("#legends-listing [data-rastro]")?.addEventListener("click", () => { if (seguirRastro()) openLegendsRegion(_getLegendConfig(saved.aparicao.id).region) })
}
