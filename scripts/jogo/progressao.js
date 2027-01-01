// Chillmoon: o que cada treinador do VS libera (fonte única para os avisos e os cartões).
// Ao mudar um requisito em areasDictionary/areas.js, atualize aqui também.
const LIBERA_VS = {
    vsBugCatcherMilo: ["Áreas selvagens de nível 30", "Masmorras Sinnoh Underground e Beginner Dojo"],
    vsSchoolKidAaron: ["Áreas selvagens de nível 50", "Masmorra Advanced Dojo"],
    vsVeteranToshiro: ["Áreas selvagens de nível 70"],
    vsSwimmerDan: ["Masmorra Expert Dojo"],
    vsEliteTrainerCynthia: ["Masmorra Victory Road", "Eventos de nível I", "Treino de nível"],
    vsEliteFourLance: ["Genética no Laboratório", "Eventos de nível II"],
    vsTeamLeaderGiovanni: ["Battle Frontier", "Aba de Eventos de Elite, Cerulean Cave e Primal Fissure"],
    vsMasterTrainerGeeta: ["Wonder Trade no Diário", "Eventos Steel Tomb, Wormhole Space e Fusion Plant"],
    vsUltraEntityLusamine: ["Eventos de nível IV", "Master League na Battle Frontier", "Masmorra Glistering Cave"],
    vsLegendTrainerBrendan: ["Troca de Apricorns e Restaurante na Loja", "Treino de Nature"],
    vsPokemonProfessorOak: ["Masmorra Sunken Temple"],
}

function mostrarLiberacao(id) {
    for (const parte of ["tooltipTop", "tooltipBottom"]) document.getElementById(parte).style.display = "none"
    document.getElementById("tooltipTitle").style.display = "block"
    document.getElementById("tooltipTitle").innerHTML = "Novidades liberadas!"
    document.getElementById("tooltipMid").style.display = "block"
    document.getElementById("tooltipMid").innerHTML =
        `<div class="genetics-overview-tags">${LIBERA_VS[id].map(t => `<div>${t}</div>`).join("")}</div>`
    openTooltip()
}

for (const id of Object.keys(LIBERA_VS)) areas[id].encounterEffect = () => mostrarLiberacao(id)

// ---- Prêmios dos treinadores: crescem junto com o jogo ----
// Pokémon e itens de equipar vêm de areasDictionary; aqui ficam os consumíveis e as quantidades.
const PREMIOS_VS = {
    vsYounsterBilly: { bottleCap: 2 }, vsAromaLadyCatherine: { bottleCap: 2 }, vsBugCatcherMilo: { bottleCap: 3, autoRefightTicket: 1 },
    vsBlackBeltRyan: { bottleCap: 3 }, vsSchoolKidAaron: { bottleCap: 4, autoRefightTicket: 1 }, vsRocketGrunt1: { bottleCap: 4 },
    vsSwimmerDan: { bottleCap: 5 }, vsVeteranToshiro: { bottleCap: 5, autoRefightTicket: 2 }, vsClownDuck: { bottleCap: 6 },
    vsGymLeaderPhoebe: { fashionCase: 3, goldenBottleCap: 1 }, vsTwinTrainersBellisse: { bottleCap: 6 }, vsAceTrainerRicardo: { bottleCap: 8 },
    vsAceTrainerLily: { goldenBottleCap: 2 }, vsEliteTrainerCynthia: { goldenBottleCap: 3, timeCandy: 2 },
    vsEliteFourLorelei: { goldenBottleCap: 3 }, vsEliteFourFlint: { goldenBottleCap: 3 }, vsEliteFourPoppy: { goldenBottleCap: 4 },
    vsEliteFourLance: { goldenBottleCap: 5, energyRoot: 2 },
    vsTeamLeaderColress: { abilityPatch: 1, goldenBottleCap: 4 }, vsTeamLeaderArchie: { abilityPatch: 1, goldenBottleCap: 4 },
    vsTeamLeaderMaxie: { abilityPatch: 1, goldenBottleCap: 4 },
    vsTeamLeaderGiovanni: { abilityCapsule: 3, goldenBottleCap: 5, blackApricorn: 2 },
    vsTeamLeaderCyrus: { destinyKnot: 1, goldenBottleCap: 5 }, vsTeamLeaderGhetsis: { energyRoot: 3, goldenBottleCap: 5 },
    vsMasterTrainerSteven: { timeCandy: 3, goldenBottleCap: 6 }, vsMasterTrainerGeeta: { autoRefightTicket: 5, goldenBottleCap: 8, blackApricorn: 2 },
    vsMasterTrainerNemona: { autoRefightTicket: 3, goldenBottleCap: 8, blackApricorn: 1 },
    vsMasterTrainerAlder: { autoRefightTicket: 3, goldenBottleCap: 8, blackApricorn: 1 },
    vsMasterTrainerWallace: { autoRefightTicket: 3, goldenBottleCap: 8, blackApricorn: 1 },
    vsUltraEntityLusamine: { autoRefightTicket: 5, goldenBottleCap: 10, blackApricorn: 3 },
    vsPokemonProfessorOak: { goldenBottleCap: 30, blackApricorn: 10, festivalTicket: 2 },
}
for (const id of ["Lillie", "Dawn", "Silver", "Brendan", "AZ", "Ash", "Blue"])
    PREMIOS_VS["vsLegendTrainer" + id] = { goldenBottleCap: 10, blackApricorn: 2, timeCandyXL: 1 }

const CONSUMIVEIS = ["bottleCap", "goldenBottleCap", "autoRefightTicket", "abilityPatch", "abilityCapsule", "destinyKnot", "energyRoot", "timeCandy", "fashionCase"]

for (const [id, premio] of Object.entries(PREMIOS_VS)) {
    const a = areas[id]
    if (!a) continue
    const guardados = (a.reward || []).filter(x => pkmn[x.id] || !CONSUMIVEIS.includes(x.id))
    a.reward = [...new Set([...guardados, ...Object.keys(premio).map(i => item[i])])]
    a.rewardQtd = premio
    delete a.itemReward
}
