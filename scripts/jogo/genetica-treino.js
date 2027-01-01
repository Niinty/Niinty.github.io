// Chillmoon: genética e treino.
function resetDailyTimers() {

    if (saved.lastDailyReset!=rotationWildCurrent){
    saved.lastDailyReset = rotationWildCurrent;

            saved.claimedExportReward = false;
            saved.wonderTradeClaimed = false;

    }

}


saved.lastPokerusReset = undefined
function assignPokerus(){
    if (areas.vsEliteFourLance.defeated!==true) return

    if (saved.lastPokerusReset!=rotationWildCurrent){
    saved.lastPokerusReset =rotationWildCurrent


    const eligiblePokemon = []
    for (const i in pkmn){
        if (pkmn[i].caught>0 && pkmn[i].hidden != true) eligiblePokemon.push(i)
        if (pkmn[i].pokerus) {pkmn[i].pokerus = undefined; pkmn[i].tagPokerus = undefined}

    }

    // pick 1 per 100 pokes you have
    const pickCount = Math.max(1, Math.floor(eligiblePokemon.length / 100));

    const selectedPokemon = [].concat(arrayPick(eligiblePokemon, pickCount)) // arrayPick devolve um valor solto quando pickCount é 1

    if (selectedPokemon.length==0) return

    for (const i of selectedPokemon) {pkmn[i].pokerus = true; pkmn[i].tagPokerus = `pokerus`}


    setSearchTags()


    }


}

saved.geneticPokerus = false


function setGeneticMenu(mod, itemUsed){


const hostPkmn = pkmn[saved.geneticHost];
const samplePkmn = pkmn[saved.geneticSample];
currentGeneticsCompatibility = 0

if (saved.geneticHost != undefined) {
document.getElementById("genetics-host-div").innerHTML = `<img class="sprite-trim" style="z-index: 1; transform-origin: bottom; margin-top: auto; position: absolute; bottom: -4.5rem;" id="genetics-host" src="img/pkmn/sprite/${hostPkmn.id}.png">
<img style="animation: none; position: absolute; opacity: 0.4; width: 4.5rem; z-index: 0; transform: translateY(0.5rem); image-rendering: initial;" src="img/resources/pkmn-shadow.png">`
if (pkmn[saved.geneticHost].shiny) {document.getElementById("genetics-host").src = `img/pkmn/shiny/${saved.geneticHost}.png`;}
} else {
document.getElementById("genetics-host-div").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 0C229.232 0 0 229.232 0 512c0 282.784 229.232 512 512 512c282.784 0 512-229.216 512-512C1024 229.232 794.784 0 512 0m0 961.008c-247.024 0-448-201.984-448-449.01c0-247.024 200.976-448 448-448s448 200.977 448 448s-200.976 449.01-448 449.01M736 480H544V288c0-17.664-14.336-32-32-32s-32 14.336-32 32v192H288c-17.664 0-32 14.336-32 32s14.336 32 32 32h192v192c0 17.664 14.336 32 32 32s32-14.336 32-32V544h192c17.664 0 32-14.336 32-32s-14.336-32-32-32"/></svg>`
}


if (saved.geneticSample != undefined) {
document.getElementById("genetics-sample-div").innerHTML = `<img class="sprite-trim" style="animation: none; z-index: 1;" id="genetics-sample" src="img/pkmn/sprite/${samplePkmn.id}.png">`
if (pkmn[saved.geneticSample].shiny) {document.getElementById("genetics-sample").src = `img/pkmn/shiny/${samplePkmn.id}.png`; }
} else {
document.getElementById("genetics-sample-div").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 0C229.232 0 0 229.232 0 512c0 282.784 229.232 512 512 512c282.784 0 512-229.216 512-512C1024 229.232 794.784 0 512 0m0 961.008c-247.024 0-448-201.984-448-449.01c0-247.024 200.976-448 448-448s448 200.977 448 448s-200.976 449.01-448 449.01M736 480H544V288c0-17.664-14.336-32-32-32s-32 14.336-32 32v192H288c-17.664 0-32 14.336-32 32s14.336 32 32 32h192v192c0 17.664 14.336 32 32 32s32-14.336 32-32V544h192c17.664 0 32-14.336 32-32s-14.336-32-32-32"/></svg>`
}


if (saved.geneticHost!==undefined) {document.getElementById("genetics-host-div").dataset.pkmnEditor = saved.geneticHost} else {delete document.getElementById("genetics-host-div").dataset.pkmnEditor;}
if (saved.geneticSample!==undefined) {document.getElementById("genetics-sample-div").dataset.pkmnEditor = saved.geneticSample} else {delete document.getElementById("genetics-host-div").dataset.pkmnEditor;}


if (saved.geneticHost== undefined || saved.geneticSample == undefined) powerCost = 0
else {
if (returnPkmnDivision(hostPkmn) === "D")  powerCost = 1
if (returnPkmnDivision(hostPkmn) === "C")  powerCost = 3
if (returnPkmnDivision(hostPkmn) === "B")  powerCost = 4
if (returnPkmnDivision(hostPkmn) === "A")  powerCost = 5
if (returnPkmnDivision(hostPkmn) === "S")  powerCost = 6
if (returnPkmnDivision(hostPkmn) === "SS")  powerCost = 7
if (returnPkmnDivision(hostPkmn) === "SSS")  powerCost = 8
}

let compability = 1;
if (saved.geneticHost== undefined || saved.geneticSample == undefined) compability = 1
else {

const sharedType = hostPkmn.type.filter(type => samplePkmn.type.includes(type) ).length;

if (sharedType === 1) compability = 2;
if (sharedType === 2) compability = 3;

if (samplePkmn.id === "ditto") compability++


document.getElementById("pokerus-warning").style.display = "none"
if (pkmn[saved.geneticHost].pokerus || saved.geneticPokerus==true) compability++
if (pkmn[saved.geneticHost].pokerus || saved.geneticPokerus==true) document.getElementById("pokerus-warning").style.display = "flex"

document.getElementById("genetics-compat-text").innerHTML = `Compatibility <font style="color:#E58FFF; margin-left:0.3rem">[${compability-1}]</font>`


const familyHost = getEvolutionFamily(hostPkmn);
const familySample = getEvolutionFamily(samplePkmn);
if (familyHost.has(samplePkmn) || familySample.has(hostPkmn)) {
    compability = 4;
}


}

currentGeneticsCompatibility = compability


document.getElementById("genetics-bar-compatibility").style.width = `${((compability-1) / 3) * 100}%`


document.getElementById("genetics-bar-power").style.width = `${(powerCost / 8) * 100}%`

if (powerCost >= 6) document.getElementById("genetics-bar-power").style.backgroundColor = `coral`
else {document.getElementById("genetics-bar-power").style.backgroundColor = `rgb(229, 143, 255)`}

let timeNeeded = ( 10 * powerCost ) *60
if (item.replicatorUpgradeS.got>0) { timeNeeded = Math.max(10, ( 10 * powerCost )-30 ) *60 }
const [h, m, x] = [
  (timeNeeded / 3600) | 0,
  ((timeNeeded % 3600) / 60) | 0,
  (timeNeeded % 60) | 0
];

document.getElementById("genetics-data-time").innerHTML = `${h}h ${m}m ${x}s`

document.getElementById("genetics-warning").style.display = "none"
if (powerCost>=6) document.getElementById("genetics-warning").style.display = "flex"
if (powerCost==6) document.getElementById("genetics-warning").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path stroke-dasharray="28" d="M12 10l4 7h-8Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="28;0"/></path><path d="M12 10l4 7h-8Z" opacity="0"><animate attributeName="d" begin="0.4s" dur="0.8s" keyTimes="0;0.25;1" repeatCount="indefinite" values="M12 10l4 7h-8Z;M12 4l9.25 16h-18.5Z;M12 4l9.25 16h-18.5Z"/><animate attributeName="opacity" begin="0.4s" dur="0.8s" keyTimes="0;0.1;0.75;1" repeatCount="indefinite" values="0;1;1;0"/></path></g></svg>Warning, high Power Cost! Only 5 out of 6 maximum IV's per stat will be inherited!`
if (powerCost==7) document.getElementById("genetics-warning").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path stroke-dasharray="28" d="M12 10l4 7h-8Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="28;0"/></path><path d="M12 10l4 7h-8Z" opacity="0"><animate attributeName="d" begin="0.4s" dur="0.8s" keyTimes="0;0.25;1" repeatCount="indefinite" values="M12 10l4 7h-8Z;M12 4l9.25 16h-18.5Z;M12 4l9.25 16h-18.5Z"/><animate attributeName="opacity" begin="0.4s" dur="0.8s" keyTimes="0;0.1;0.75;1" repeatCount="indefinite" values="0;1;1;0"/></path></g></svg>Warning, very high Power Cost! Only 4 out of 6 maximum IV's per stat will be inherited!`
if (powerCost==8) document.getElementById("genetics-warning").innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"><path stroke-dasharray="28" d="M12 10l4 7h-8Z"><animate fill="freeze" attributeName="stroke-dashoffset" dur="0.4s" values="28;0"/></path><path d="M12 10l4 7h-8Z" opacity="0"><animate attributeName="d" begin="0.4s" dur="0.8s" keyTimes="0;0.25;1" repeatCount="indefinite" values="M12 10l4 7h-8Z;M12 4l9.25 16h-18.5Z;M12 4l9.25 16h-18.5Z"/><animate attributeName="opacity" begin="0.4s" dur="0.8s" keyTimes="0;0.1;0.75;1" repeatCount="indefinite" values="0;1;1;0"/></path></g></svg>Warning, extreme Power Cost! Only 3 out of 6 maximum IV's per stat will be inherited!`


document.getElementById("special-warning").style.display = "none"
if (pkmn[saved.geneticHost]?.hidden) document.getElementById("special-warning").style.display = "flex"


let shinyChance = 1/100
if (saved.geneticHost== undefined || saved.geneticSample == undefined) shinyChance = 0
else {
if (samplePkmn.shiny && compability == 2) shinyChance = 1/25
if (samplePkmn.shiny && compability == 3) shinyChance = 1/5
if (samplePkmn.shiny && compability == 4) shinyChance = 1/1
if (pkmn[saved.geneticHost].hidden) shinyChance = 0
if (pkmn[saved.geneticHost].shiny) shinyChance = 0
}


document.getElementById("genetics-data-shiny").innerHTML = `${(  shinyChance*100  ).toFixed(0)}%`


let moveChance = 0.05
if ( compability == 2) moveChance = 0.30
if ( compability == 3) moveChance = 0.50
if ( compability == 4) moveChance = 0.50
if ( compability == 0) moveChance = 0

document.getElementById("genetics-data-moves").innerHTML = `${(  moveChance*100  ).toFixed(0)}%`


let ivChance = 1/50
if ( compability == 2) ivChance = 1/20
if ( compability == 3) ivChance = 1/6.5
if ( compability == 4) ivChance = 1/2
if ( compability == 0) ivChance = 0

document.getElementById("genetics-data-hp").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`
document.getElementById("genetics-data-atk").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`
document.getElementById("genetics-data-def").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`
document.getElementById("genetics-data-satk").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`
document.getElementById("genetics-data-sdef").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`
document.getElementById("genetics-data-spe").innerHTML = `${(  ivChance*100  ).toFixed(0)}%`

if (mod==="start"){
    afkSecondsGenetics = 0
    saved.geneticOperation = timeNeeded
    saved.geneticOperationTotal = timeNeeded
    if (pkmn[saved.geneticHost].pokerus) saved.geneticPokerus = true
}

if (saved.geneticOperation !== undefined){
    document.getElementById("genetics-start").textContent = "Abort"
    document.getElementById("genetics-start").style.color = "coral"
    document.getElementById("genetics-start").style.outlineColor = "coral"
    document.getElementById("genetics-progress").style.display = "flex"
    document.getElementById("genetics-arrow").style.animation = "genetics-arrow 2s infinite"
    document.getElementById("genetics-host").style.animation = "pkmn-active 0.5s infinite"
    document.getElementById("genetics-progress-time").innerHTML = returnHMS(saved.geneticOperation)
    document.getElementById("genetics-progress-bar").style.width = `${100 - (saved.geneticOperation / saved.geneticOperationTotal) * 100}%`;

} else {
    document.getElementById("genetics-start").textContent = "Iniciar"
    document.getElementById("genetics-start").style.color = "rgb(189, 123, 219)"
    document.getElementById("genetics-start").style.outlineColor = "rgb(189, 123, 219)"
    document.getElementById("genetics-progress").style.display = "none"
    document.getElementById("genetics-arrow").style.animation = "none"
    if (document.getElementById("genetics-host")) document.getElementById("genetics-host").style.animation = "none"
}

if (saved.geneticOperation <= 1){
    document.getElementById("genetics-start").textContent = "Finish"
    document.getElementById("genetics-start").style.color = "lawngreen"
    document.getElementById("genetics-start").style.outlineColor = "lawngreen"
}

if (mod==="end"){


    let summaryTags = ""

    pkmn[saved.geneticHost].level = 1
    pkmn[saved.geneticHost].exp = 1

    if (rng(shinyChance)) {pkmn[saved.geneticHost].shiny = true; summaryTags += `<div style="filter:hue-rotate(100deg)">✦ Mutação Shiny!</div>` }

    if (itemUsed == "destinyKnot"){ //ability swap
    const hostAbility = pkmn[saved.geneticHost].ability
    const sampleAbility = pkmn[saved.geneticSample].ability
    pkmn[saved.geneticHost].ability = sampleAbility
    pkmn[saved.geneticSample].ability = hostAbility
    summaryTags += `<div style="filter:hue-rotate(-50deg)">★ Ability swapped!</div>`
    } else {
    const newAbility = learnPkmnAbility(saved.geneticHost,10) //boosted chance
    if (itemUsed=="everstone") {pkmn[saved.geneticHost].ability = newAbility; summaryTags += `<div style="filter:hue-rotate(-50deg)">★ New ability: ${format(newAbility)}!</div>`}
    }

    pkmn[saved.geneticHost].movepool = []
    if (pkmn[saved.geneticHost].moves.slot1 !== undefined )pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticHost].moves.slot1)
    if (pkmn[saved.geneticHost].moves.slot2 !== undefined )pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticHost].moves.slot2)
    if (pkmn[saved.geneticHost].moves.slot3 !== undefined )pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticHost].moves.slot3)
    if (pkmn[saved.geneticHost].moves.slot4 !== undefined )pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticHost].moves.slot4)


    //pass moves

    pkmn[saved.geneticSample].movepool.forEach(moveID => {
        if (rng(moveChance) && !(pkmn[saved.geneticHost].movepool.includes(moveID)) && (move[moveID].moveset!==undefined ||  (   move[moveID].moveset==undefined && pkmn[saved.geneticHost].eggMove?.id == moveID  )    ||   ( move[moveID].moveset==undefined && ["B", "C", "D"].includes(returnPkmnDivision(pkmn[saved.geneticHost])) && item.replicatorUpgradeE.got>0 && compability>=3   )   ) ) {

            pkmn[saved.geneticHost].movepool.push(moveID);
            if (pkmn[saved.geneticHost].movepoolMemory == undefined) pkmn[saved.geneticHost].movepoolMemory = []
            if (!pkmn[saved.geneticHost].movepoolMemory.includes(moveID)) pkmn[saved.geneticHost].movepoolMemory.push(moveID);

            if (move[moveID].moveset==undefined && (pkmn[saved.geneticSample].signature?.id == moveID || pkmn[saved.geneticSample].eggMove?.id == moveID)  ) summaryTags += `<div style="filter:hue-rotate(200deg)">⟐ Egg Move herdado: ${format(moveID)}!</div>`
            else summaryTags += `<div style="filter:hue-rotate(0deg)">◇ Move inherited: ${format(moveID)}!</div>`
        }
    });


    if (itemUsed==`lockCapsule`){
        //transfer moves from sample to host pool
        if (pkmn[saved.geneticSample].moves.slot1 !== undefined && !pkmn[saved.geneticHost].movepool.includes(pkmn[saved.geneticSample].moves.slot1) && move[pkmn[saved.geneticSample].moves.slot1].moveset!==undefined)  pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticSample].moves.slot1)
        if (pkmn[saved.geneticSample].moves.slot2 !== undefined && !pkmn[saved.geneticHost].movepool.includes(pkmn[saved.geneticSample].moves.slot2) && move[pkmn[saved.geneticSample].moves.slot2].moveset!==undefined)  pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticSample].moves.slot2)
        if (pkmn[saved.geneticSample].moves.slot3 !== undefined && !pkmn[saved.geneticHost].movepool.includes(pkmn[saved.geneticSample].moves.slot3) && move[pkmn[saved.geneticSample].moves.slot3].moveset!==undefined)  pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticSample].moves.slot3)
        if (pkmn[saved.geneticSample].moves.slot4 !== undefined && !pkmn[saved.geneticHost].movepool.includes(pkmn[saved.geneticSample].moves.slot4) && move[pkmn[saved.geneticSample].moves.slot4].moveset!==undefined)  pkmn[saved.geneticHost].movepool.push(pkmn[saved.geneticSample].moves.slot4)
        //delete sample pool
        if (move[pkmn[saved.geneticSample].moves.slot1].moveset!==undefined) pkmn[saved.geneticSample].movepool.splice(pkmn[saved.geneticSample].movepool.indexOf(pkmn[saved.geneticSample].moves.slot1), 1);
        if (move[pkmn[saved.geneticSample].moves.slot2].moveset!==undefined) pkmn[saved.geneticSample].movepool.splice(pkmn[saved.geneticSample].movepool.indexOf(pkmn[saved.geneticSample].moves.slot2), 1);
        if (move[pkmn[saved.geneticSample].moves.slot3].moveset!==undefined) pkmn[saved.geneticSample].movepool.splice(pkmn[saved.geneticSample].movepool.indexOf(pkmn[saved.geneticSample].moves.slot3), 1);
        if (move[pkmn[saved.geneticSample].moves.slot4].moveset!==undefined) pkmn[saved.geneticSample].movepool.splice(pkmn[saved.geneticSample].movepool.indexOf(pkmn[saved.geneticSample].moves.slot4), 1);
        //remove equiped moves from sample
        if (move[pkmn[saved.geneticSample].moves.slot1].moveset!==undefined) pkmn[saved.geneticSample].moves.slot1 = undefined
        if (move[pkmn[saved.geneticSample].moves.slot2].moveset!==undefined) pkmn[saved.geneticSample].moves.slot2 = undefined
        if (move[pkmn[saved.geneticSample].moves.slot3].moveset!==undefined) pkmn[saved.geneticSample].moves.slot3 = undefined
        if (move[pkmn[saved.geneticSample].moves.slot4].moveset!==undefined) pkmn[saved.geneticSample].moves.slot4 = undefined
        //equip moves from pool into empty slots
        for (const e of pkmn[saved.geneticSample].movepool) {
        if (pkmn[saved.geneticSample].moves.slot1 == undefined && pkmn[saved.geneticSample].moves.slot1!= e && pkmn[saved.geneticSample].moves.slot2!= e && pkmn[saved.geneticSample].moves.slot3!= e && pkmn[saved.geneticSample].moves.slot4!= e) pkmn[saved.geneticSample].moves.slot1 = e
        if (pkmn[saved.geneticSample].moves.slot2 == undefined && pkmn[saved.geneticSample].moves.slot1!= e && pkmn[saved.geneticSample].moves.slot2!= e && pkmn[saved.geneticSample].moves.slot3!= e && pkmn[saved.geneticSample].moves.slot4!= e) pkmn[saved.geneticSample].moves.slot2 = e
        if (pkmn[saved.geneticSample].moves.slot3 == undefined && pkmn[saved.geneticSample].moves.slot1!= e && pkmn[saved.geneticSample].moves.slot2!= e && pkmn[saved.geneticSample].moves.slot3!= e && pkmn[saved.geneticSample].moves.slot4!= e) pkmn[saved.geneticSample].moves.slot3 = e
        if (pkmn[saved.geneticSample].moves.slot4 == undefined && pkmn[saved.geneticSample].moves.slot1!= e && pkmn[saved.geneticSample].moves.slot2!= e && pkmn[saved.geneticSample].moves.slot3!= e && pkmn[saved.geneticSample].moves.slot4!= e) pkmn[saved.geneticSample].moves.slot4 = e
        }

        summaryTags += `<div style="filter:hue-rotate(-200deg)">★ Moves transferred!</div>`


    }


    let ivChanceHp = ivChance
    if (itemUsed == "powerWeight") ivChanceHp = 1
    if (itemUsed == "machoBrace") ivChanceHp *= 10
    let ivChanceAtk = ivChance
    if (itemUsed == "powerBracer") ivChanceAtk = 1
    if (itemUsed == "machoBrace") ivChanceAtk *= 10
    let ivChanceDef = ivChance
    if (itemUsed == "powerBelt") ivChanceDef = 1
    if (itemUsed == "machoBrace") ivChanceDef *= 10
    let ivChanceSatk = ivChance
    if (itemUsed == "powerLens") ivChanceSatk = 1
    if (itemUsed == "machoBrace") ivChanceSatk *= 10
    let ivChanceSdef = ivChance
    if (itemUsed == "powerBand") ivChanceSdef = 1
    if (itemUsed == "machoBrace") ivChanceSdef *= 10
    let ivChanceSpe = ivChance
    if (itemUsed == "powerAnklet") ivChanceSpe = 1
    if (itemUsed == "machoBrace") ivChanceSpe *= 10

    let ivCap = 6
    if (powerCost==6) ivCap = 5
    if (powerCost==7) ivCap = 4
    if (powerCost==8) ivCap = 3


    if (rng(ivChanceHp) && pkmn[saved.geneticHost].ivs.hp<Math.min(ivCap, pkmn[saved.geneticSample].ivs.hp)) {pkmn[saved.geneticHost].ivs.hp = Math.min(ivCap, pkmn[saved.geneticSample].ivs.hp) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ HP Iv's inherited!</div>`}
    if (rng(ivChanceAtk) && pkmn[saved.geneticHost].ivs.atk<Math.min(ivCap, pkmn[saved.geneticSample].ivs.atk)) {pkmn[saved.geneticHost].ivs.atk = Math.min(ivCap, pkmn[saved.geneticSample].ivs.atk) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ Attack Iv's inherited!</div>`}
    if (rng(ivChanceDef) && pkmn[saved.geneticHost].ivs.def<Math.min(ivCap, pkmn[saved.geneticSample].ivs.def)) {pkmn[saved.geneticHost].ivs.def = Math.min(ivCap, pkmn[saved.geneticSample].ivs.def) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ Defense Iv's inherited!</div>`}
    if (rng(ivChanceSatk) && pkmn[saved.geneticHost].ivs.satk<Math.min(ivCap, pkmn[saved.geneticSample].ivs.satk)) {pkmn[saved.geneticHost].ivs.satk = Math.min(ivCap, pkmn[saved.geneticSample].ivs.satk) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ Special Attack Iv's inherited!</div>`}
    if (rng(ivChanceSdef) && pkmn[saved.geneticHost].ivs.sdef<Math.min(ivCap, pkmn[saved.geneticSample].ivs.sdef)) {pkmn[saved.geneticHost].ivs.sdef = Math.min(ivCap, pkmn[saved.geneticSample].ivs.sdef) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ Special Defense Iv's inherited!</div>`}
    if (rng(ivChanceSpe) && pkmn[saved.geneticHost].ivs.spe<Math.min(ivCap, pkmn[saved.geneticSample].ivs.spe)) {pkmn[saved.geneticHost].ivs.spe = Math.min(ivCap, pkmn[saved.geneticSample].ivs.spe) ; summaryTags += `<div style="filter:hue-rotate(200deg)">❖ Speed Iv's inherited!</div>`}

    pkmn[saved.geneticHost].dictionaryTagIvSum = pkmn[saved.geneticHost].ivs.hp + pkmn[saved.geneticHost].ivs.atk + pkmn[saved.geneticHost].ivs.satk + pkmn[saved.geneticHost].ivs.spe + pkmn[saved.geneticHost].ivs.sdef + pkmn[saved.geneticHost].ivs.def


    for (const iv in pkmn[saved.geneticHost].ivs){
        const ivId = pkmn[saved.geneticHost].ivs[iv]
        //let maxIv = 3
        let newIv = 0

        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (rng(0.20)) newIv++
        if (newIv>6) newIv = 6

        if (newIv>ivId) {
            pkmn[saved.geneticHost].ivs[iv] = newIv
            if (iv === "hp") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ HP Iv's increased!</div>`
            if (iv === "atk") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ Attack Iv's increased!</div>`
            if (iv === "def") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ Defense Iv's increased!</div>`
            if (iv === "satk") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ Special Attack Iv's increased!</div>`
            if (iv === "sdef") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ Special Defense Iv's increased!</div>`
            if (iv === "spe") summaryTags += `<div style="filter:hue-rotate(250deg)">◆ Speed Iv's increased!</div>`
        }
    }


    if (summaryTags == "") summaryTags = "Nenhuma mudança genética"

    document.getElementById("tooltipTitle").innerHTML = `Operation overview`
    document.getElementById("tooltipTop").style.display = "none"
    document.getElementById("tooltipMid").innerHTML = `<div class="genetics-overview-tags" id="prevent-tooltip-exit">${summaryTags}</div>`
    document.getElementById("tooltipBottom").innerHTML = `<div style="display:flex;justify-content:center;align-items:center; width:100%; cursor:help"><div class="area-preview" data-pkmn-editor="${saved.geneticHost}"><img   class="sprite-trim" src="img/pkmn/sprite/${saved.geneticHost}.png"> </div></div>`


    saved.geneticHost = undefined
    saved.geneticPokerus = false

    setGeneticMenu()

}


}


setInterval(() => {
    if (saved.geneticOperation==undefined) return
    if (saved.geneticOperation===1)  {saved.geneticOperation--; setGeneticMenu();}
    if (saved.geneticOperation<1 && document.getElementById("genetics-start").textContent == "Abort") setGeneticMenu();
    if (saved.geneticOperation==0) return
    if (saved.geneticOperation<0) saved.geneticOperation=1
    //if (document.visibilityState === "visible") saved.geneticOperation--
    if (saved.geneticOperation>1 && afkSecondsGenetics>0){
        saved.geneticOperation -= afkSecondsGenetics
        afkSecondsGenetics = 0
    }
    document.getElementById("genetics-progress-time").innerHTML = returnHMS(saved.geneticOperation)
    document.getElementById("genetics-progress-bar").style.width = `${100 - (saved.geneticOperation / saved.geneticOperationTotal) * 100}%`;
}, 1000);


let dexTrainSelect = undefined


    document.getElementById("training-sprite-div").addEventListener("click", e => {

        document.getElementById(`pokedex-menu`).style.display = "flex"
        document.getElementById(`pokedex-menu`).style.zIndex = "200"

        dexTrainSelect = true

        updatePokedex()

    })


saved.trainingPokemon = undefined

const training = {}

training.level = {
    name: `Level Training`,
    info: `Leva o Pokémon direto ao nível máximo. Só abaixo do nível 100`,
    tier: 2,
    color: `#dfc969`,
    errorText: `Vença Elite Trainer Cynthia no VS para desbloquear (ou o nível já é o máximo)`,
    condition: function() { if (pkmn[saved.trainingPokemon].level<100 && areas.vsEliteTrainerCynthia.defeated == true) return true },
    effect: function() {


        for (let i = 0; i < 101; i++) {
        if (pkmn[saved.trainingPokemon].level >= 100) continue
        pkmn[saved.trainingPokemon].level++

        let learntMove = learnPkmnMove(pkmn[saved.trainingPokemon].id, pkmn[saved.trainingPokemon].level)
        if (learntMove != undefined) {
        if (pkmn[ saved.trainingPokemon ].level % 7 === 0) pkmn[ saved.trainingPokemon ].movepool.push(learntMove)

        }
        }


        //this really should be a function huh 2.0
        if (pkmn[ saved.trainingPokemon ].evolve && pkmn[saved.trainingPokemon].evolve()[1].level>0){ // if it evolves by level up
        if (pkmn[ saved.trainingPokemon ].level >= pkmn[saved.trainingPokemon].evolve()[1].level && pkmn[ pkmn[saved.trainingPokemon].evolve()[1].pkmn.id ].caught===0) {
        givePkmn(pkmn[ pkmn[saved.trainingPokemon].evolve()[1].pkmn.id ],1, pkmn[saved.trainingPokemon])
        }
        }


        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = `${format(saved.trainingPokemon)} agora está no nível ${pkmn[saved.trainingPokemon].level}!`
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.iv1 = { //disapears if you have more than x ivs
    name: `Treino de IV I`,
    info: `Ganhe 2 estrelas aleatórias de IV. Só poderá ser realizado com 10 estrelas de IV ou menos`,
    tier: 1,
    color: `#699edf`,
    condition: function() {
        const id = pkmn[saved.trainingPokemon]
        const totalSum = id.ivs.hp + id.ivs.atk + id.ivs.satk + id.ivs.def + id.ivs.sdef + id.ivs.spe
        if (totalSum<10) return true
    },
    errorText: `Você deve ter menos de 10 estrelas de IV. Ou já alcançou o máximo de IVs possível.`,
    effect: function() {

    const i = saved.trainingPokemon
    const cap = 2
    const stats = Object.keys(pkmn[i].ivs);
    const increases = {};
    let points = 2;

    while (points > 0) {
        const available = stats.filter(
            s =>
                pkmn[i].ivs[s] < 6 &&
                (increases[s] || 0) < cap
        );

        if (available.length === 0) break;

        const stat = available[Math.floor(Math.random() * available.length)];

        pkmn[i].ivs[stat]++;
        increases[stat] = (increases[stat] || 0) + 1;
        points--;
    }

    const parts = Object.entries(increases).map(
        ([stat, n]) => `${stat} ${n} point${n > 1 ? "s" : ""}`
    );

    let text = `Increased ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}!`
    if (parts.length === 1) text = `Increased ${parts[0]}!`;
    pkmn[i].dictionaryTagIvSum = pkmn[i].ivs.hp + pkmn[i].ivs.atk + pkmn[i].ivs.satk + pkmn[i].ivs.spe + pkmn[i].ivs.sdef + pkmn[i].ivs.def

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = text
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.iv2 = { //doesnt appear until you have more than x ivs
    name: `Treino de IV II`,
    info: `Ganhe 2 estrelas aleatórias de IV. Só poderá ser realizado com 22 estrelas de IV ou menos`,
    tier: 2,
    color: `#699edf`,
    condition: function() {
        const id = pkmn[saved.trainingPokemon]
        const totalSum = id.ivs.hp + id.ivs.atk + id.ivs.satk + id.ivs.def + id.ivs.sdef + id.ivs.spe
        if (totalSum<22) return true
    },
    errorText: `Você deve ter menos de 22 estrelas de IV. Ou já alcançou o máximo de IVs possível.`,
    effect: function() {

    const i = saved.trainingPokemon
    const cap = 4
    const stats = Object.keys(pkmn[i].ivs);
    const increases = {};
    let points = 2;

    while (points > 0) {
        const available = stats.filter(
            s =>
                pkmn[i].ivs[s] < 6 &&
                (increases[s] || 0) < cap
        );

        if (available.length === 0) break;

        const stat = available[Math.floor(Math.random() * available.length)];

        pkmn[i].ivs[stat]++;
        increases[stat] = (increases[stat] || 0) + 1;
        points--;
    }

    const parts = Object.entries(increases).map(
        ([stat, n]) => `${stat} ${n} point${n > 1 ? "s" : ""}`
    );

    let text = `Increased ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}!`
    if (parts.length === 1) text = `Increased ${parts[0]}!`;
    pkmn[i].dictionaryTagIvSum = pkmn[i].ivs.hp + pkmn[i].ivs.atk + pkmn[i].ivs.satk + pkmn[i].ivs.spe + pkmn[i].ivs.sdef + pkmn[i].ivs.def

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = text
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.iv3 = { //doesnt appear until you have more than x ivs
    name: `Treino de IV III`,
    info: `Ganhe 2 estrelas aleatórias de IV.`,
    tier: 3,
    color: `#699edf`,
    condition: function() {
        const id = pkmn[saved.trainingPokemon]
        const totalSum = id.ivs.hp + id.ivs.atk + id.ivs.satk + id.ivs.def + id.ivs.sdef + id.ivs.spe
        if (totalSum<36) return true
    },
    errorText: `Você já alcançou o máximo de IVs possível.`,
    effect: function() {

    const i = saved.trainingPokemon
    const cap = 6
    const stats = Object.keys(pkmn[i].ivs);
    const increases = {};
    let points = 2;

    while (points > 0) {
        const available = stats.filter(
            s =>
                pkmn[i].ivs[s] < 6 &&
                (increases[s] || 0) < cap
        );

        if (available.length === 0) break;

        const stat = available[Math.floor(Math.random() * available.length)];

        pkmn[i].ivs[stat]++;
        increases[stat] = (increases[stat] || 0) + 1;
        points--;
    }

    const parts = Object.entries(increases).map(
        ([stat, n]) => `${stat} ${n} point${n > 1 ? "s" : ""}`
    );

    let text = `Increased ${parts.slice(0, -1).join(", ")} and ${parts.at(-1)}!`
    if (parts.length === 1) text = `Increased ${parts[0]}!`;
    pkmn[i].dictionaryTagIvSum = pkmn[i].ivs.hp + pkmn[i].ivs.atk + pkmn[i].ivs.satk + pkmn[i].ivs.spe + pkmn[i].ivs.sdef + pkmn[i].ivs.def

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = text
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.ability = {
    name: `Treino de Habilidade`,
    info: `Adquira uma nova Habilidade para o Pokemon`,
    tier: 1,
    color: `#69df96`,
    effect: function() {
        const newAbility = learnPkmnAbility(saved.trainingPokemon)
        pkmn[saved.trainingPokemon].ability = newAbility

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = `${format(saved.trainingPokemon)} now has ${format(newAbility)}!`
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.hiddenAbility = {
    name: `Hidden Ability Training`,
    info: `Libera a Hidden Ability do Pokémon`,
    tier: 2,
    color: `#69df96`,
    condition: function() { if (pkmn[saved.trainingPokemon].hiddenAbility && pkmn[saved.trainingPokemon].hiddenAbilityUnlocked!=true) return true },
    errorText: `Este Pokémon já liberou a Hidden Ability`,
    effect: function() {
        pkmn[saved.trainingPokemon].hiddenAbilityUnlocked = true

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = `${format(saved.trainingPokemon)} now has ${format(pkmn[saved.trainingPokemon].hiddenAbility.id)}!`
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.move = { //disapears if you have 20+ moves or smth
    name: `Move Training`,
    info: `Aprende um golpe novo. Só com menos de 20 golpes ou quando houver um disponível`,
    tier: 1,
    color: `#cf79c1`,
    condition: function() { if (learnPkmnMove(pkmn[saved.trainingPokemon].id, pkmn[saved.trainingPokemon].level)!=undefined && pkmn[saved.trainingPokemon].movepool.length<20) return true },
    errorText: `Já são mais de 20 golpes, ou não há golpes novos neste nível`,
    effect: function() {
        let learntMove = learnPkmnMove(pkmn[saved.trainingPokemon].id, pkmn[saved.trainingPokemon].level)

        pkmn[saved.trainingPokemon].movepool.push(learntMove)

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = `${format(saved.trainingPokemon)} learnt ${format(learntMove)}!`
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}

training.nature = {
    name: `Treino de Natureza`,
    info: `Sorteia uma nova natureza para o Pokémon. Cada natureza dá +1 estrela em um atributo e tira 1 de outro (o HP não muda). O treino nunca sorteia uma neutra, nem uma que passe de 6 estrelas ou zere um atributo.<br><br>Use a Neutral Mint para voltar ao neutro.`,
    tier: 3,
    color: `#DF7A69`,
    condition: function() { if (areas.vsLegendTrainerBrendan.defeated == true) return true },
    errorText: `Vença Legend Trainer Brendan no VS para desbloquear`,
    effect: function() {


        const poke = pkmn[saved.trainingPokemon]
        const natureList = Object.keys(NATURES).filter(name => {
            const { up, down } = NATURES[name]
            return up && name !== poke.nature && poke.bst[up] < 6 && poke.bst[down] > 1
        })

        let pickedNature = arrayPick(natureList)
        pkmn[saved.trainingPokemon].nature = pickedNature

        setTimeout(() => {
        const div = document.createElement("span");
        div.innerHTML = `${format(saved.trainingPokemon)} agora tem natureza ${format(pickedNature)}: ${natureSummary(pickedNature)}`
        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        document.getElementById("area-end-item-title").style.display = "none"
        }, 10);

    }
}


function setTrainingMenu() {


    if (saved.trainingPokemon != undefined) {
        document.getElementById("training-sprite-div").innerHTML = `<img class="sprite-trim" style="z-index: 1; transform-origin: bottom; margin-top: auto; position: absolute; bottom: 0rem;" id="training-host" src="img/pkmn/sprite/${saved.trainingPokemon}.png">`
        if (pkmn[saved.trainingPokemon].shiny) {document.getElementById("training-host").src = `img/pkmn/shiny/${saved.trainingPokemon}.png`;}
        if (pkmn[saved.trainingPokemon].starsign){
        document.getElementById("training-host").style.filter = `hue-rotate(${starsign[pkmn[saved.trainingPokemon].starsign].hue}deg)`
        }

        voidAnimation("training-sack", "train-sack 1.5s infinite")
    } else {
        document.getElementById("training-sprite-div").innerHTML = `<svg style="color:white; scale:2; opacity:0.8; margin-bottom:-2rem;" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGjidSMeWm"><g fill="none" stroke="#fff" stroke-linejoin="round" stroke-width="4"><path fill="#555555" d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4S4 12.954 4 24s8.954 20 20 20Z"/><path stroke-linecap="round" d="M24 16v16m-8-8h16"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGjidSMeWm)"/></svg>`
        voidAnimation("training-sack", "none")
    }


    if (saved.trainingPokemon!==undefined) {document.getElementById("training-sprite-div").dataset.pkmnEditor = saved.trainingPokemon} else {delete document.getElementById("training-sprite-div").dataset.pkmnEditor;}

    document.getElementById("training-list").innerHTML = ""

    function returnStars(n,color) {
        if (color!=undefined){
            if (color==1) return -80
            if (color==2) return 0
            if (color==3) return 150
            if (color==4) return 100
            if (color==5) return 50
        }
        return '★'.repeat(n);
    }


    for (const i in training){

    if (saved.trainingPokemon==undefined) continue

    const div = document.createElement("div");
    div.className = "training-module";
    div.style.borderColor = training[i].color
    div.dataset.training = i
    if (training[i].condition && training[i].condition()!=true) div.style.filter = "brightness(0.5)"

    div.innerHTML = `
    <span>${training[i].name}</span>
    <strong style="outline-color: ${training[i].color}; color: ${training[i].color}" >Difficulty: ${returnStars(training[i].tier)}</strong>
    `
    div.style.pointerEvents = "initial"


    document.getElementById("training-list").appendChild(div);


    div.addEventListener("click", e => {


    if (training[i].condition && training[i].condition()!=true && training[i].errorText) {
        document.getElementById("tooltipTop").style.display = "none"
        document.getElementById("tooltipBottom").style.display = "none"
        document.getElementById("tooltipTitle").style.display = "none"
        document.getElementById("tooltipMid").innerHTML = `${training[i].errorText}`
        openTooltip()
        return
    }


        let restrictedError = false
        let restricedActive = 0

    for (const activeMoves in pkmn[saved.trainingPokemon].moves) {
        if (pkmn[saved.trainingPokemon].moves[activeMoves] == undefined) continue
        if (move[pkmn[saved.trainingPokemon].moves[activeMoves]].restricted) restricedActive++
    }

    if (restricedActive>1) restrictedError = true


    const restrictedIcon = `<svg style="color:${returnTypeColor("normal")}; margin: -0.3rem 0rem" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12.832 21.801c3.126-.626 7.168-2.875 7.168-8.69c0-5.291-3.873-8.815-6.658-10.434c-.619-.36-1.342.113-1.342.828v1.828c0 1.442-.606 4.074-2.29 5.169c-.86.559-1.79-.278-1.894-1.298l-.086-.838c-.1-.974-1.092-1.565-1.87-.971C4.461 8.46 3 10.33 3 13.11C3 20.221 8.289 22 10.933 22q.232 0 .484-.015c.446-.056 0 .099 1.415-.185" opacity="0.5"/><path fill="currentColor" d="M8 18.444c0 2.62 2.111 3.43 3.417 3.542c.446-.056 0 .099 1.415-.185C13.871 21.434 15 20.492 15 18.444c0-1.297-.819-2.098-1.46-2.473c-.196-.115-.424.03-.441.256c-.056.718-.746 1.29-1.215.744c-.415-.482-.59-1.187-.59-1.638v-.59c0-.354-.357-.59-.663-.408C9.495 15.008 8 16.395 8 18.445"/></svg>`

    if (restrictedError) {
        document.getElementById("tooltipTop").style.display = "none"
        document.getElementById("tooltipBottom").style.display = "none"
        document.getElementById("tooltipTitle").innerHTML = `Restricted Moves`
        document.getElementById("tooltipMid").innerHTML = `O Pokémon em treino tem vários golpes restritos (${restrictedIcon}) equipados!`
        openTooltip()
        return
    }


        if (training[i].condition && training[i].condition()!=true) return
        areas.training.tier = training[i].tier
        areas.training.currentTraining = i
        afkSeconds = 0
        document.getElementById(`explore-menu`).style.display = `none`

        div.style.pointerEvents = "none"


    for ( const slot in team){
    team[slot].pkmn = undefined
    team[slot].item = undefined
    }

    team.slot1.pkmn = pkmn[saved.trainingPokemon]


    voidAnimation(`explore-transition`, `exploreTransition 1s 1`)
    document.getElementById(`explore-transition`).style.display = `flex`


    setTimeout(() => {
        saved.currentArea = areas.training.id
        saved.lastAreaJoined = areas.training.id
        document.getElementById("content-explore").style.display = "flex"
        document.getElementById(`training-menu`).style.display = `none`;
        initialiseArea()
    }, 500);

    })

    }


}

setTrainingMenu()


function battleSummary() {


    document.getElementById("tooltipTop").style.display = `none`
    document.getElementById("tooltipTitle").innerHTML = `Damage Dealt`
    document.getElementById("tooltipBottom").style.display = `none`

    document.getElementById("tooltipMid").innerHTML = `
    <div id="battle-summary-flex"></div>
    `
let totalDamageDealt = 0
for (const i in team){
    if (team[i].pkmn==undefined) continue
    if (team[i].damageDealt == NaN || team[i].damageDealt == undefined) team[i].damageDealt = 0
    if (team[i].damageDealt) totalDamageDealt += team[i].damageDealt
}


const indexedTeam = [];
for (const i in team){
    if (team[i].pkmn==undefined) continue
    indexedTeam.push({ index: i, data: team[i] });
}
indexedTeam.sort((a, b) => (b.data.damageDealt || 0) - (a.data.damageDealt || 0));


for (const item of indexedTeam){
    const i = item.index;
    const div = document.createElement("div");
    div.innerHTML = `
    <img src="img/pkmn/sprite/${team[i].pkmn.id}.png">
    <span><bar id="battle-summary-bar-${i}" class="battle-summary-bar"><text>1921</text></bar></span>
    `;
    document.getElementById("battle-summary-flex").appendChild(div);
    const percent = (team[i].damageDealt / totalDamageDealt) * 100;
    document.getElementById(`battle-summary-bar-${i}`).style.width = percent+"%"
    document.getElementById(`battle-summary-bar-${i}`).innerHTML = `<text>${Math.round(team[i].damageDealt).toLocaleString('es-ES')} (${percent.toFixed(0)}%)</text>`
}
    openTooltip()


}


function returnHMS(seconds) {
  const h = (seconds / 3600) | 0;
  const m = ((seconds % 3600) / 60) | 0;
  const s = (seconds % 60) | 0;

  return `${h}h ${m}m ${s}s`;
}



function getEvolutionFamily(base) {
    const family = new Set();
    const stack = [base];

    function findPreEvolutions(target) {
        const preEvos = [];
        for (const key in pkmn) {
            const pokemon = pkmn[key];
            if (typeof pokemon.evolve === "function") {
                const evoObj = pokemon.evolve();
                for (const slot in evoObj) {
                    if (evoObj[slot].pkmn === target) {
                        preEvos.push(pokemon);
                    }
                }
            }
        }
        return preEvos;
    }

    while (stack.length > 0) {
        const current = stack.pop();
        if (family.has(current)) continue;
        family.add(current);

        // search evos (forward)
        if (typeof current.evolve === "function") {
            const evoObj = current.evolve();
            for (const key in evoObj) {
                if (evoObj[key].pkmn) {
                    stack.push(evoObj[key].pkmn);
                }
            }
        }

        // search evos (backwards)
        const preEvos = findPreEvolutions(current);
        for (const preEvo of preEvos) {
            stack.push(preEvo);
        }
    }

    return family;
}


function returnHighestStat(pokemon) { //ignores hp bst, used for beast boost etc
    return Object.keys(pokemon.bst)
        .filter(stat => stat !== "hp")
        .reduce((a, b) => pokemon.bst[a] > pokemon.bst[b] ? a : b);
}


function debugSetIvs(number){
    for (const i in pkmn){
        pkmn[i].ivs.hp = number
        pkmn[i].ivs.atk = number
        pkmn[i].ivs.def = number
        pkmn[i].ivs.sdef = number
        pkmn[i].ivs.satk = number
        pkmn[i].ivs.spe = number
    }
}

function debugGetPkmn(level,mod){
    for (const i in pkmn){
        givePkmn(pkmn[i],level)
        if (mod === "shiny") pkmn[i].shiny = true
        if (mod === "ha") pkmn[i].hiddenAbilityUnlocked = true
        if (mod === "starsign") pkmn[i].starsignList = [`sol`,`luna`,`pluto`,`ceres`,`terra`,`eris`]
    }
}

function debugGetItems(){
    for (const i in item){
        item[i].got = 999
    }
}


function testAbility(target,id){

    if (areas[saved.currentArea]?.fieldEffect?.includes(field.neutralisingGas.id)) return false

    if (target == "active"){
        if (pkmn[ team[exploreActiveMember].pkmn.id ]?.ability == id && ability[id].type!=undefined) return true
        if (pkmn[ team[exploreActiveMember].pkmn.id ]?.ability == id && ability[id].type==undefined) return "nerf"
        if (pkmn[ team[exploreActiveMember].pkmn.id ]?.hiddenAbility?.id == id && pkmn[ team[exploreActiveMember].pkmn.id ]?.hiddenAbilityUnlocked == true) return true
        if (pkmn[ team[exploreActiveMember].pkmn.id ]?.abilityTemp == id) return true
    }

    if (/slot1|slot2|slot3|slot4|slot5|slot6/.test(target)){
        if (pkmn[ team[target].pkmn?.id ]?.ability == id && ability[id].type!=undefined) return true
        if (pkmn[ team[target].pkmn?.id ]?.ability == id && ability[id].type==undefined) return "nerf"
        if (pkmn[ team[target].pkmn?.id ]?.hiddenAbility?.id == id && pkmn[ team[target].pkmn.id ]?.hiddenAbilityUnlocked == true) return true
        if (pkmn[ team[target].pkmn?.id ]?.abilityTemp == id) return true
    }

    if (id == "ate"){ //used for cross bonus
        if (testAbility(target, ability.ferrilate.id)) return true
        if (testAbility(target, ability.glaciate.id)) return true
        if (testAbility(target, ability.terralate.id)) return true
        if (testAbility(target, ability.toxilate.id)) return true
        if (testAbility(target, ability.hydrolate.id)) return true
        if (testAbility(target, ability.pyrolate.id)) return true
        if (testAbility(target, ability.chrysilate.id)) return true
        if (testAbility(target, ability.galvanize.id)) return true
        if (testAbility(target, ability.gloomilate.id)) return true
        if (testAbility(target, ability.espilate.id)) return true
        if (testAbility(target, ability.aerilate.id)) return true
        if (testAbility(target, ability.pixilate.id)) return true
        if (testAbility(target, ability.dragonMaw.id)) return true
        if (testAbility(target, ability.verdify.id)) return true
    }

    if (areas[saved.currentArea]?.fieldEffect?.includes(field.simpleAura.id) && id == ability.simple.id) return true
    if (areas[saved.currentArea]?.fieldEffect?.includes(field.moodyAura.id) && id == ability.moody.id) return true


    if (saved.curry?.time>0 && saved.curry?.effect.includes(id)){
        //if ( ( areas[saved.currentArea]?.type == `event` && areas[saved.currentArea]?.difficulty>=tier1difficulty )
        //|| ( areas[saved.currentArea]?.type == `dimension` && areas[saved.currentArea]?.difficulty>=tier1difficulty ) ){
        return true
        //}
    }


    return false
}

saved.mysteryGiftClaimed = undefined
saved.wonderTradeClaimed = undefined
