// Chillmoon: o que cada treinador do VS libera (fonte única para os avisos e os cartões).
// Ao mudar um requisito em areasDictionary/areas.js, atualize aqui também.
const LIBERA_VS = {
    vsBugCatcherMilo: ["Level 30 wild areas", "Sinnoh Underground and Beginner Dojo dungeons"],
    vsSchoolKidAaron: ["Level 50 wild areas", "Advanced Dojo dungeon"],
    vsVeteranToshiro: ["Level 70 wild areas"],
    vsSwimmerDan: ["Expert Dojo dungeon"],
    vsEliteTrainerCynthia: ["Victory Road dungeon", "Tier I events", "Level training"],
    vsEliteFourLance: ["Genetics at the Lab", "Tier II events"],
    vsTeamLeaderGiovanni: ["Battle Frontier", "Elite Events tab, Cerulean Cave and Primal Fissure"],
    vsMasterTrainerGeeta: ["Wonder Trade in the Journal", "Steel Tomb, Wormhole Space and Fusion Plant events"],
    vsUltraEntityLusamine: ["Tier IV events", "Master League at the Battle Frontier", "Glistering Cave dungeon"],
    vsLegendTrainerBrendan: ["Apricorn trading and Restaurant at the Shop", "Nature training"],
    vsPokemonProfessorOak: ["Sunken Temple dungeon"],
}

function mostrarLiberacao(id) {
    for (const parte of ["tooltipTop", "tooltipBottom"]) document.getElementById(parte).style.display = "none"
    document.getElementById("tooltipTitle").style.display = "block"
    document.getElementById("tooltipTitle").innerHTML = "New unlocks!"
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
    vsGymLeaderPhoebe: { fashionCase: 3, bottleCap: 2 }, vsTwinTrainersBellisse: { bottleCap: 6 }, vsAceTrainerRicardo: { bottleCap: 8 },
    vsAceTrainerLily: { bottleCap: 4 }, vsEliteTrainerCynthia: { bottleCap: 6, timeCandy: 2 },
    vsEliteFourLorelei: { bottleCap: 6 }, vsEliteFourFlint: { bottleCap: 6 }, vsEliteFourPoppy: { bottleCap: 8 },
    vsEliteFourLance: { bottleCap: 10, energyRoot: 2 },
    vsTeamLeaderColress: { abilityPatch: 1, bottleCap: 8 }, vsTeamLeaderArchie: { abilityPatch: 1, bottleCap: 8 },
    vsTeamLeaderMaxie: { abilityPatch: 1, bottleCap: 8 },
    vsTeamLeaderGiovanni: { abilityCapsule: 3, bottleCap: 10, blackApricorn: 2 },
    vsTeamLeaderCyrus: { destinyKnot: 1, bottleCap: 10 }, vsTeamLeaderGhetsis: { energyRoot: 3, bottleCap: 10 },
    vsMasterTrainerSteven: { timeCandy: 3, bottleCap: 12 }, vsMasterTrainerGeeta: { autoRefightTicket: 5, bottleCap: 16, blackApricorn: 2 },
    vsMasterTrainerNemona: { autoRefightTicket: 3, bottleCap: 16, blackApricorn: 1 },
    vsMasterTrainerAlder: { autoRefightTicket: 3, bottleCap: 16, blackApricorn: 1 },
    vsMasterTrainerWallace: { autoRefightTicket: 3, bottleCap: 16, blackApricorn: 1 },
    vsUltraEntityLusamine: { autoRefightTicket: 5, bottleCap: 20, blackApricorn: 3 },
    vsPokemonProfessorOak: { bottleCap: 60, blackApricorn: 10, festivalTicket: 2 },
}
for (const id of ["Lillie", "Dawn", "Silver", "Brendan", "AZ", "Ash", "Blue"])
    PREMIOS_VS["vsLegendTrainer" + id] = { bottleCap: 20, blackApricorn: 2, timeCandyXL: 1 }

const CONSUMIVEIS = ["bottleCap", "goldenBottleCap", "autoRefightTicket", "abilityPatch", "abilityCapsule", "destinyKnot", "energyRoot", "timeCandy", "fashionCase"]

for (const [id, premio] of Object.entries(PREMIOS_VS)) {
    const a = areas[id]
    if (!a) continue
    const guardados = (a.reward || []).filter(x => pkmn[x.id] || !CONSUMIVEIS.includes(x.id))
    a.reward = [...new Set([...guardados, ...Object.keys(premio).map(i => item[i])])]
    a.rewardQtd = premio
    delete a.itemReward
}
