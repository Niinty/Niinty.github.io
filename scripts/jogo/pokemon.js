// Chillmoon: ficha do Pokémon, shiny, signos e times.
function claimExportReward(){


        if (saved.claimedExportReward) return


        if (areas.vsGymLeaderBrock.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Defeat Gym Leader Brock in Gyms to unlock`
        openTooltip()
        return
        }

        document.getElementById("tooltipTitle").innerHTML = `Reward Received`
        // limpa o que sobrou da última janela (ex.: a troca do Wonder Trade aparecia junto)
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `block`
        document.getElementById("tooltipBottom").style.display = `block`
        document.getElementById("tooltipBottom").innerHTML = ""
        document.getElementById("tooltipMid").style.display = `none`


        const rewardArray = [item.hpUp.id, item.protein.id, item.iron.id, item.calcium.id, item.zinc.id, item.carbos.id]
        const reward = arrayPick(rewardArray)

        const parentDiv = document.createElement("div");
        parentDiv.id = "reward-items-display"
        parentDiv.style.display = "flex"
        parentDiv.style.gap = "1rem"
        parentDiv.style.width = "100%"
        parentDiv.style.justifyContent = "center"


        document.getElementById("tooltipBottom").appendChild(parentDiv);


        const div = document.createElement("div");
        div.dataset.item = reward
        div.innerHTML = `<img style="scale:2; image-rendering: pixelated; cursor:help" src="img/items/${reward}.png">`;
        document.getElementById("reward-items-display").appendChild(div);

        const divCandy = document.createElement("div");
        divCandy.dataset.item = item.timeCandy.id
        divCandy.innerHTML = `<img style="scale:2; image-rendering: pixelated; cursor:help" src="img/items/${item.timeCandy.id}.png">`;
        document.getElementById("reward-items-display").appendChild(divCandy);

        if (item.magazineSubscription.got > 0) {
        const divF = document.createElement("div");
        divF.dataset.item = item.fashionCase.id
        divF.innerHTML = `<img style="scale:2; image-rendering: pixelated; cursor:help" src="img/items/${item.fashionCase.id}.png">`;
        document.getElementById("reward-items-display").appendChild(divF);
        }

        saved.claimedExportReward = true;
        saveGame()
        exportData()
        item[reward].got++
        item.timeCandy.got++
        if (item.magazineSubscription.got > 0) item.fashionCase.got++
        openMenu()


        openTooltip()


}

let currentEditedPkmn;

function switchShiny(){

    if (pkmn[currentEditedPkmn].shiny && pkmn[currentEditedPkmn].shinyDisabled!==true){
        pkmn[currentEditedPkmn].shinyDisabled = true
        document.getElementById("pkmn-editor-sprite").src = `img/pkmn/sprite/${currentEditedPkmn}.png`
        if (saved.currentArea==undefined) updatePreviewTeam()

        return
    }

    if (pkmn[currentEditedPkmn].shiny && pkmn[currentEditedPkmn].shinyDisabled==true){
        pkmn[currentEditedPkmn].shinyDisabled = false
        document.getElementById("pkmn-editor-sprite").src = `img/pkmn/shiny/${currentEditedPkmn}.png`
        if (saved.currentArea==undefined) updatePreviewTeam()

        return
    }

}

const starsign = {
    sol : {hue: 150},
    luna : {hue: 50},
    pluto : {hue: 200},
    ceres : {hue: 250},
    terra : {hue: 100},
    eris : {hue: 300},

}

let previewStarsignShiny = false

function changePkmnStarsign(){


    const id = currentEditedPkmn


    document.getElementById("tooltipTop").style.display = "none"
    document.getElementById("tooltipBottom").style.display = "none"
    document.getElementById("tooltipTitle").style.display = "none"

    document.getElementById("tooltipMid").innerHTML = `
    <div style="height:1.5rem; margin-bottom:0.5rem; display:flex; justify-content:center;align-items:center; margin-top:-0rem" class="auto-build-confirm" onclick='pkmn[currentEditedPkmn].starsign = undefined;document.getElementById("pkmn-editor-sprite").style.filter = "hue-rotate(0deg)"; closeTooltip(); updatePokedex(); if (saved.currentArea == undefined) updatePreviewTeam()'>Remove star sign</div>
    <div style="height:1.5rem; margin-bottom:0.5rem; display:flex; justify-content:center;align-items:center; margin-top:-0rem" class="auto-build-confirm" onclick='if (!previewStarsignShiny) {previewStarsignShiny=true; changePkmnStarsign(); return} if (previewStarsignShiny) {previewStarsignShiny=false; changePkmnStarsign(); return}'>Switch shiny</div><div id="starsign-list" ></div>
    <br>Star signs are unlocked for all the evolutive family as long as they are shiny
    `


    for (const i in starsign){


    const div = document.createElement(`div`)


    let pkmnImg = `<img class="sprite-trim" src="img/pkmn/sprite/${id}.png">`
    if (previewStarsignShiny) pkmnImg = `<img class="sprite-trim" src="img/pkmn/shiny/${id}.png">`

    if (!pkmn[id].starsignList.includes(i)) {
    pkmnImg = `<img class="sprite-trim" style="filter:brightness(0)" src="img/pkmn/sprite/${id}.png">`
    if (previewStarsignShiny) pkmnImg = `<img class="sprite-trim" style="filter:brightness(0)" src="img/pkmn/shiny/${id}.png">`
    }


    div.style.filter = `hue-rotate(${starsign[i].hue}deg)`
    div.innerHTML = `
    <span>${format(i)}</span>
    ${pkmnImg}

    `


    document.getElementById(`starsign-list`).appendChild(div)


    div.addEventListener("click", e => {

    if (!pkmn[id].starsignList.includes(i)) return
    pkmn[id].starsign = i


    if (previewStarsignShiny) pkmn[id].shinyDisabled = false
    if (!previewStarsignShiny) pkmn[id].shinyDisabled = true

    if (previewStarsignShiny) document.getElementById("pkmn-editor-sprite").src = `img/pkmn/shiny/${id}.png`
    if (!previewStarsignShiny) document.getElementById("pkmn-editor-sprite").src = `img/pkmn/sprite/${id}.png`

    document.getElementById("pkmn-editor-sprite").style.filter = `hue-rotate(${starsign[pkmn[id].starsign].hue}deg)`


    if (saved.currentArea == undefined) updatePreviewTeam()
    updatePokedex()


    closeTooltip()

    })


    }


}


function giveStarsign(id,mode){
    if (mode == "check"){
        if (pkmn[id].starsignList?.length >= 6) return `complete`
        return
    }
    const starList = [`sol`,`luna`,`pluto`,`ceres`,`terra`,`eris`]
    if (pkmn[id].starsignList == undefined) pkmn[id].starsignList = []

    const availableStars = starList.filter(star => !pkmn[id].starsignList.includes(star))

    const randomStar = availableStars[Math.floor(Math.random() * availableStars.length)]

    pkmn[id].starsignList.push(randomStar)
    updateFamilyStarsign()
}


function updateFamilyStarsign() {
    // Track which families we've already processed to avoid duplicates
    const processedFamilies = new Set();

    for (const i in pkmn) {

        // Skip if this Pokémon has no star signs
        if (!pkmn[i].starsignList || pkmn[i].starsignList.length === 0) continue;

        // Get the evolution family
        const family = getEvolutionFamily(pkmn[i]);

        // Create a unique identifier for this family (use sorted IDs)
        const familyIds = Array.from(family).map(p => {
            // Find the key/id of this pokemon object
            for (const key in pkmn) {
                if (pkmn[key] === p) return key;
            }
        }).sort().join(',');

        // Skip if we've already processed this family
        if (processedFamilies.has(familyIds)) continue;
        processedFamilies.add(familyIds);

        // Collect all unique star signs from all shiny family members
        const familyStars = new Set();
        for (const familyMember of family) {
            if (familyMember.starsignList) {
                familyMember.starsignList.forEach(star => familyStars.add(star));
            }
        }

        // Propagate all collected star signs to all family members
        for (const familyMember of family) {
            if (familyMember.starsignList == undefined) {
                familyMember.starsignList = [];
            }
            for (const star of familyStars) {
                if (!familyMember.starsignList.includes(star)) {
                    familyMember.starsignList.push(star);
                }
            }
        }
    }
}




function exitPkmnTeam(){
    const area = areas[saved.currentAreaBuffer]

    document.getElementById(`team-menu`).style.zIndex = `30`
    document.getElementById(`team-menu`).style.display = `none`
    document.getElementById("menu-button-parent").style.display = "flex"

    const isLegendsArea = saved.currentAreaBuffer && saved.currentAreaBuffer.indexOf(LEGENDS_AREA_PREFIX) === 0

    if (saved.currentAreaBuffer == areas.training.id) {
        document.getElementById(`training-menu`).style.display = `flex`
    } else if (isLegendsArea) {
        openLegendsMenu()
    } else if (area?.type == "vs" || area?.type == "frontier") {
        if (area?.isGym) {
            document.getElementById(`gyms-menu`).style.display = `flex`
        } else {
            document.getElementById(`vs-menu`).style.display = `flex`
        }
    } else {
        document.getElementById(`explore-menu`).style.display = `flex`
    }

    saved.currentArea = undefined
    saved.currentAreaBuffer = undefined
}


function returnPkmnDivision(id,mod){

    const totalSum = id.bst.hp + id.bst.atk + id.bst.satk + id.bst.def + id.bst.sdef + id.bst.spe

    if (mod=="sum") return totalSum
    if (totalSum<10) return "D"
    if (totalSum<14) return "C"
    if (totalSum<16) return "B"
    if (totalSum<19) return "A"
    if (totalSum<21) return "S"
    if (totalSum<24) return "SS"
    else return "SSS"

}


function returnDivisionLetter(division){


    if (division==="D") return `<strong style="color:#DAA867" class="tier-letter">D</strong>`
    if (division==="C") return `<strong style="color:#73C46A" class="tier-letter">C</strong>`
    if (division==="B") return `<strong class="tier-letter">B</strong>`
    if (division==="A") return `<strong style="color:#EB535D" class="tier-letter">A</strong>`
    if (division==="S") return `<strong class="tier-letter-s">S</strong>`
    if (division==="SS") return `<strong class="tier-letter-s">SS</strong>`
    if (division==="SSS") return `<strong class="tier-letter-s">SSS</strong>`
    if (division==="SSS+") return `<strong class="tier-letter-s">SSS+</strong>`

}

saved.geneticHost = undefined;
saved.geneticSample = undefined;
saved.geneticOperation = undefined;
saved.geneticOperationTotal = undefined;

let dexHostSelect = undefined
let dexSampleSelect = undefined
let geneticItemSelect = false


    document.getElementById("genetics-host-div").addEventListener("click", e => {

        if (saved.geneticOperation !== undefined) return

        document.getElementById(`pokedex-menu`).style.display = "flex"
        document.getElementById(`pokedex-menu`).style.zIndex = "200"

        dexHostSelect = true

        updatePokedex()

    })


    document.getElementById("genetics-sample-div").addEventListener("click", e => {

        if (saved.geneticOperation !== undefined) return

        document.getElementById(`pokedex-menu`).style.display = "flex"
        document.getElementById(`pokedex-menu`).style.zIndex = "200"

        dexSampleSelect = true

        updatePokedex()

    })


    document.getElementById("genetics-start").addEventListener("click", e => {

        if (saved.geneticOperation <= 1){


        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").innerHTML = `Operation finished!<br>Do you want to use a genetic-aiding item?`
        document.getElementById("tooltipMid").innerHTML = `The item will be consumed on use`
        document.getElementById("tooltipBottom").innerHTML = `

        <span style="display:flex; justify-content:center; align-items:center; width:100%">

        <div
        onClick = '
        saved.geneticOperation = undefined;
        setGeneticMenu("end");
        '
        style="cursor:pointer; font-size:2rem; width:40%"> Nope </div>


        <div onClick = '
        document.getElementById("item-menu").style.zIndex = "400";
        document.getElementById("item-menu").style.display = "flex";
        document.getElementById("item-menu-cancel").style.display = "inline";
        geneticItemSelect = true;
        bagCategory = "key";
        updateItemBag();
        closeTooltip()


        ' style="cursor:pointer; font-size:2rem; width:40%" id="prevent-tooltip-exit">Yeah!
        </div>

        </span>

        `


        openTooltip()


            return
        }

        if (saved.geneticOperation != undefined){


        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").innerHTML = `Are you sure you want to abort the operation?`
        document.getElementById("tooltipMid").innerHTML = `Nothing but time will be lost`
        document.getElementById("tooltipBottom").innerHTML = `<div onClick = "

        saved.geneticOperation = undefined;
        saved.geneticPokerus = false
        setGeneticMenu();
        closeTooltip()

        " style="cursor:pointer; font-size:2rem" id="prevent-tooltip-exit">Yeah!</div>`
        openTooltip()


            return
        }

        if (saved.geneticHost == undefined || saved.geneticSample == undefined) return
        setGeneticMenu("start")
        return

    })


saved.lastDailyReset = undefined
