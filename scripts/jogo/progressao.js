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
