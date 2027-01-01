// Chillmoon: a história por trás dos lendários e as aparições.
const LENDA_REGIAO = {
    kanto: "It all began with three wings in the sky and a cry from an abandoned lab.",
    johto: "A tower burned in Ecruteak. Three beasts came out of the fire, and the sky still awaits the rainbow bird.",
    hoenn: "Land, sea and sky once fought. The ancient seals keep those who tried to stop them.",
    sinnoh: "This is where it is told how time, space and feelings were born.",
    unova: "A hero split one dragon in two when choosing between truth and ideals.",
    kalos: "Three thousand years ago, life and destruction slept in the same cocoon.",
    alola: "Holes in the sky, island guardians and a little nebula that wants to become a sun.",
    galar: "The forgotten sword and shield sleep in the forest, awaiting another Darkest Day.",
    hisui: "Before Sinnoh, the wind of love announced the end of winter.",
    paldea: "In the Great Crater, treasures became calamities and masks keep old sorrows.",
}
const LENDAS = {
    articuno: "They say it guides those lost in the snow, but never leaves footprints.",
    zapdos: "It lives inside storm clouds. Every bolt is a beat of its wings.",
    moltres: "When its flames appear on the mountain, winter is ending.",
    mewtwo: "Born from an experiment. It still seeks a purpose not written by others.",
    raikou: "Reborn from the lightning that struck the tower, it runs so as not to be caught.",
    entei: "Its roar wakes volcanoes. It is the living memory of the blaze.",
    suicune: "It purifies water wherever it goes. It is the rain that put out the fire.",
    lugia: "It sleeps on the sea floor so the wind of its wings won't destroy cities.",
    hooh: "It lands only before a pure heart, and leaves a rainbow.",
    regirock: "Every stone it loses is replaced by another. No one knows which was the original.",
    regice: "Its ice does not melt even inside a volcano.",
    registeel: "Made of a metal found nowhere known.",
    latias: "Curious, it bends light with its feathers to walk among people.",
    latios: "It shows its brother what it saw, even leagues away.",
    kyogre: "It made the seas rise. It sleeps awaiting the next endless rain.",
    groudon: "It raised the continents. When it wakes, rivers dry up.",
    rayquaza: "It lives above the clouds and only comes down to part the two giants.",
    uxie: "It gave people knowledge. That is why it keeps its eyes closed.",
    mesprit: "It taught what joy and sorrow are.",
    azelf: "It gave the willpower to get things done.",
    dialga: "With its first heartbeat, time began to move.",
    palkia: "With every breath, space grows a little firmer.",
    giratina: "Banished to an inside-out world, it watches ours through the cracks.",
    heatran: "It climbs the walls of magma caves as if they were floor.",
    regigigas: "It towed continents with ropes. Its smaller siblings guard its sleep.",
    cresselia: "Its feather wards off nightmares on the darkest night.",
    cobalion: "Calm as steel, it led those who protected Pokémon from wars.",
    terrakion: "It broke down a castle wall to free those trapped inside.",
    virizion: "Fast as wind through grass, it cuts unseen.",
    tornadus: "Where it passes, clothes fly off the line and boats return to port.",
    thundurus: "It streaks the sky with lightning just for fun.",
    landorus: "It follows its brothers to mend the land.",
    reshiram: "The flame of truth. It chooses those who don't lie to themselves.",
    zekrom: "The thunder of ideals. It follows those who want to change the world.",
    kyurem: "The empty shell left of the original dragon. It waits to be completed.",
    xerneas: "It sleeps a thousand years as a tree and shares life when it wakes.",
    yveltal: "When it spreads its wings, everything around falls asleep forever.",
    zygarde10: "An eye on balance. It gathers when nature is in danger.",
    floetteEternal: "It returned from the flower a king never forgot.",
    typeNull: "Made to face invaders, it wears a helmet that holds back its fury.",
    cosmog: "Child of the stars, light as gas and curious as a child.",
    solgaleo: "The lion that devours the sun and opens doors between worlds.",
    lunala: "It spreads its wings and night falls at noon.",
    necrozma: "It lost its own light and looks for it in others.",
    tapuKoko: "Mischievous guardian of Melemele. It loves to challenge newcomers.",
    tapuLele: "It scatters healing dust, not knowing when to stop.",
    tapuBulu: "It would rather nap, but the forest grows wherever it walks.",
    tapuFini: "It wraps Poni in mist to test who won't get lost.",
    zacian: "The sword of the kingdom. One cut from it ended a dark age.",
    zamazenta: "The shield that endured the impossible beside its sister.",
    galarianArticuno: "It freezes its target with a glare, without a drop of ice.",
    galarianZapdos: "It traded flight for legs that can wreck cars.",
    galarianMoltres: "Its dark flames drain the strength of whoever touches them.",
    regieleki: "A beam of electricity held by rings.",
    regidrago: "Just a dragon's head. The rest was never finished.",
    calyrex: "The forgotten king who made harvests bloom.",
    glastrier: "An ice horse that knocks down whatever stands in its way.",
    spectrier: "It gallops at night, sniffing the trail of the departed.",
    kubfu: "It trains without rest to one day choose its own tower.",
    urshifuSingle: "It bets everything on a single blow.",
    enamorus: "From across the sea, its love makes spring bloom.",
    koraidon: "A king of the past that still revs like an engine.",
    miraidon: "An iron serpent from a distant future.",
    woChien: "Cursed tablets that wither the forest around them.",
    chienPao: "The hatred of a broken sword in the shape of snow.",
    tingLu: "A vessel's fear of offerings that cracks the ground.",
    chiYu: "The envy of ancient beads, able to melt rock.",
    ogerponTeal: "It only wanted to join the festival. The mask hides its longing.",
    ogerponWellspring: "The wellspring mask, washed of every sorrow.",
    ogerponHearthflame: "The hearthflame mask burns when it protects a friend.",
    ogerponCornerstone: "The cornerstone mask bows to no one.",
    okidogi: "A poisoned chain gave it muscles.",
    munkidori: "The chain gave it a silver tongue, and it never went quiet again.",
    fezandipiti: "The chain made it beautiful, and it turned that into a weapon.",
    terapagos: "The origin of the crystals. It carries a world on its shell.",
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
        <button type="button" data-rastro ${usada ? "disabled" : ""}>${usada ? "Rastro seguido" : "Follow the trail (free until midnight)"}</button></div></div>`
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
