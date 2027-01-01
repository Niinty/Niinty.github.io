// Chillmoon: início e fim de batalha, drops e time em campo.
function setWildPkmn(){

    barProgressWild = 0
    exploreCombatWildTurn = 1

    if (saved.currentArea == undefined) return

    document.getElementById(`team-indicator`).style.display = `none`
    document.getElementById(`spiraling-indicator`).style.display = `none`
    document.getElementById(`factory-indicator`).style.display = `none`
    document.getElementById(`training-indicator`).style.display = `none`
    document.getElementById(`raid-timer-indicator`).style.display = `none`

    wildPkmnHp = 0

    let spawnedPkmn;
    let maxTrainerSlot = 1
    let hpMultiplier = 2
    let randomMoves = [];

    if (saved.currentArea == areas.training.id) {

    document.getElementById(`training-indicator`).style.display = `flex`
    document.getElementById(`training-indicator-counter`).textContent = `Remaining: ${currentTrainingWave}`

    returnPkmnDivision(pkmn[saved.trainingPokemon])

    let areaDivision = numericDivision(returnPkmnDivision(pkmn[saved.trainingPokemon]))

    if (areas.training.tier==1) areaDivision++
    if (areas.training.tier>=3 && rng(0.8)) areaDivision--

    hpMultiplier = 3;
    if (areas.training.tier==2) hpMultiplier = 8;
    if (areas.training.tier==3) hpMultiplier = 18;

    areaDivision = numericDivision(areaDivision, "inverse")

    //attempts a safe approach
    spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],1), undefined, undefined, "training")
    if (pkmn[saved.trainingPokemon].type[1] != undefined && rng(0.5)) spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],2), undefined, undefined, "training")

    if (!pkmn[spawnedPkmn]) {
    areaDivision = numericDivision(areaDivision)
    areaDivision--
    areaDivision = numericDivision(areaDivision, "inverse")

    spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],1), undefined, undefined, "training")
    if (pkmn[saved.trainingPokemon].type[1] != undefined && rng(0.5)) spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],2), undefined, undefined, "training")
    }

    //if still cant, try to make it safe in one of the types
    if (!pkmn[spawnedPkmn]) {
    areaDivision = numericDivision(returnPkmnDivision(pkmn[saved.trainingPokemon]))
    areaDivision = numericDivision(areaDivision, "inverse")

    spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],1), undefined, undefined, "training")
    if (pkmn[saved.trainingPokemon].type[1] != undefined && rng(0.5)) spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],2), undefined, undefined, "training")
    }

    //if still cant, unsafe of same division, out of luck
    if (!pkmn[spawnedPkmn]) {
    areaDivision = numericDivision(returnPkmnDivision(pkmn[saved.trainingPokemon]))
    areaDivision = numericDivision(areaDivision, "inverse")

    spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],1))
    if (pkmn[saved.trainingPokemon].type[1] != undefined && rng(0.5)) spawnedPkmn = randomDivisionPkmn(areaDivision, typeWeak(pkmn[saved.trainingPokemon].type[0],pkmn[saved.trainingPokemon].type[1],2))
    }

    wildLevel = pkmn[saved.trainingPokemon].level
    if (areas.training.tier==2) wildLevel = pkmn[saved.trainingPokemon].level+10
    if (areas.training.tier==3) wildLevel = pkmn[saved.trainingPokemon].level+20

    const thresholds = [0, 10, 20, 30];
    for (let t of thresholds) {
        if (100 > t) {
            const moveId = learnPkmnMove(spawnedPkmn, 100, "wild");
            if (moveId && !randomMoves.includes(moveId)) {
                randomMoves.push(moveId);
            } else {
                randomMoves.push(undefined);
            }
        }
    }

    if (currentTrainingWave<=0) {  training[areas.training.currentTraining].effect(); metaEvento("treino"); leaveCombat(); setTrainingMenu(); return }

    } else if (saved.currentArea == areas.frontierSpiralingTower.id) {
    document.getElementById(`spiraling-indicator`).style.display = `flex`
    document.getElementById(`spiraling-highest-floor`).innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGIz3eBe9X"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M8 44h8m-4 0V4"/><path fill="#555555" d="M40 6H12v16h28l-4-8z"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGIz3eBe9X)"/></svg>Highest Floor: ${saved.maxSpiralFloor}`
    document.getElementById(`spiraling-current-floor`).textContent = `Floor: ${saved.currentSpiralFloor}`
    wildLevel = 98 + (2*saved.currentSpiralFloor)

    let divisionToUse = "C"
    if (rotationFrontierCurrent == 2) divisionToUse = "B"
    if (rotationFrontierCurrent == 3) divisionToUse = "A"
    if (rotationFrontierCurrent == 4) divisionToUse = "S"
    if (rotationFrontierCurrent == 4 && rng(0.5)) divisionToUse = "SS"

    spawnedPkmn = randomDivisionPkmn(divisionToUse, saved.currentSpiralingType, undefined, saved.currentSpiralFloor)

for (let i = 0; i < 4; i++) {
    if (wildLevel > i * 10) {
        const moveKey = learnPkmnMoveSeeded(
            spawnedPkmn,
            100,
            "wild",
            saved.currentSpiralFloor + i,
            randomMoves
        );

        if (moveKey != null)
            randomMoves.push(moveKey);
    }
}

    hpMultiplier = 5 + Math.floor(saved.currentSpiralFloor / 3);

    } else if (saved.currentArea == areas.frontierBattleFactory.id) {
    document.getElementById(`factory-indicator`).style.display = `flex`
    document.getElementById(`factory-highest-score`).innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M5.25 4.593v8.903q.162-.053.34-.108c.761-.231 1.788-.488 2.66-.488c1.418 0 2.74.432 3.934.821l.049.016c1.245.406 2.358.763 3.517.763c.936 0 2.256-.36 3-.593V5.073c-.806.232-2.015.527-3 .527c-1.418 0-2.74-.432-3.934-.821l-.049-.016C10.522 4.357 9.41 4 8.25 4c-.652 0-1.51.178-2.248.375c-.287.076-.545.153-.752.218m0 10.488c.21-.075.479-.167.777-.258c.737-.224 1.586-.423 2.223-.423c1.16 0 2.272.357 3.517.763l.049.016c1.193.39 2.516.821 3.934.821c1.289 0 2.977-.507 3.648-.725c.522-.168.852-.653.852-1.177V4.759c0-.87-.85-1.448-1.642-1.208c-.781.237-1.99.549-2.858.549c-1.16 0-2.272-.357-3.517-.763l-.049-.016C10.991 2.931 9.668 2.5 8.25 2.5c-.858 0-1.874.222-2.635.425a21 21 0 0 0-1.337.408l-.021.008l-.006.002h-.002l.251.707l-.252-.706a.75.75 0 0 0-.498.706v16.7a.75.75 0 0 0 1.5 0z" clip-rule="evenodd"/><path fill="currentColor" d="M4.5 4.05s2.24-.8 3.75-.8c2.597 0 4.903 1.6 7.5 1.6c.99 0 2.295-.344 3.075-.581c.331-.1.675.145.675.49v9.339c0 .21-.132.399-.333.464c-.68.22-2.262.688-3.417.688c-2.597 0-4.903-1.6-7.5-1.6c-1.51 0-3.75.912-3.75.912z" opacity="0.5"/></svg>Highest Score: ${saved.maxFactoryScore}</div>`
    wildLevel = 100

    let divisionToUse = "C"
    if (rotationFrontierCurrent == 2) divisionToUse = "B"
    if (rotationFrontierCurrent == 3) divisionToUse = "A"
    if (rotationFrontierCurrent == 4) divisionToUse = "S"
    if (rotationFrontierCurrent == 4 && rng(0.5)) divisionToUse = "SS"

    spawnedPkmn = areas.frontierBattleFactory.icon.id

    randomMoves = [move.splash.id]

    hpMultiplier = 1000000;

    } else if (areas[saved.currentArea].trainer) {
        document.getElementById(`team-indicator-slot-1`).style.display = `none`;
        document.getElementById(`team-indicator-slot-2`).style.display = `none`;
        document.getElementById(`team-indicator-slot-3`).style.display = `none`;
        document.getElementById(`team-indicator-slot-4`).style.display = `none`;
        document.getElementById(`team-indicator-slot-5`).style.display = `none`;
        document.getElementById(`team-indicator-slot-6`).style.display = `none`;

        document.getElementById(`team-indicator-slot-1`).style.filter = `brightness(1)`
        document.getElementById(`team-indicator-slot-2`).style.filter = `brightness(1)`
        document.getElementById(`team-indicator-slot-3`).style.filter = `brightness(1)`
        document.getElementById(`team-indicator-slot-4`).style.filter = `brightness(1)`
        document.getElementById(`team-indicator-slot-5`).style.filter = `brightness(1)`
        document.getElementById(`team-indicator-slot-6`).style.filter = `brightness(1)`

        if (!areas[saved.currentArea].timed) document.getElementById(`team-indicator`).style.display = `flex`
        if (areas[saved.currentArea].timed) document.getElementById(`raid-timer-indicator`).style.display = `flex`
        document.getElementById(`team-indicator-slot-1`).style.display = `flex`
        if (areas[saved.currentArea].team.slot2) {document.getElementById(`team-indicator-slot-2`).style.display = `flex`; maxTrainerSlot = 2}
        if (areas[saved.currentArea].team.slot3) {document.getElementById(`team-indicator-slot-3`).style.display = `flex`; maxTrainerSlot = 3}
        if (areas[saved.currentArea].team.slot4) {document.getElementById(`team-indicator-slot-4`).style.display = `flex`; maxTrainerSlot = 4}
        if (areas[saved.currentArea].team.slot5) {document.getElementById(`team-indicator-slot-5`).style.display = `flex`; maxTrainerSlot = 5}
        if (areas[saved.currentArea].team.slot6) {document.getElementById(`team-indicator-slot-6`).style.display = `flex`; maxTrainerSlot = 6}

        if (currentTrainerSlot>1) document.getElementById(`team-indicator-slot-1`).style.filter = `brightness(0.5)`
        if (currentTrainerSlot>2) document.getElementById(`team-indicator-slot-2`).style.filter = `brightness(0.5)`
        if (currentTrainerSlot>3) document.getElementById(`team-indicator-slot-3`).style.filter = `brightness(0.5)`
        if (currentTrainerSlot>4) document.getElementById(`team-indicator-slot-4`).style.filter = `brightness(0.5)`
        if (currentTrainerSlot>5) document.getElementById(`team-indicator-slot-5`).style.filter = `brightness(0.5)`

        if (currentTrainerSlot>maxTrainerSlot) { //trainer won

            const trainerArea = areas[saved.currentArea]
            const isGymLeaderWin = trainerArea.isGym === true

            if (areas[saved.currentArea].type == "frontier" && areas[saved.currentArea].tier){

                saved.arenaCurrentTrainer++
                createArenaCards()

                if (saved.arenaActiveCard==1) {item.goldenBottleCap.got+=2; item.goldenBottleCap.newItem +=2; }
                if (saved.arenaActiveCard==2) {item.goldenBottleCap.got+=3; item.goldenBottleCap.newItem +=3; }
                if (saved.arenaActiveCard==3) {item.goldenBottleCap.got+=4; item.goldenBottleCap.newItem +=4; }

                if (item.battlePass.got>0) {item.goldenBottleCap.got+=3; item.goldenBottleCap.newItem +=3; }
            }

            if (!isGymLeaderWin && areas[saved.currentArea].reward){
            const rewards = areas[saved.currentArea].reward;
            for (const i of rewards) {
            if (item[i.id]!=undefined) {
                for (let n = 0; n < (areas[saved.currentArea].rewardQtd?.[i.id] || 1); n++) {
                let itemId = i.id
                if ((item[i.id].type=="held" && item[i.id].got>= 20 && item[i.id].heldBonusPkmn==undefined)
                || (item[i.id].heldBonusPkmn && pkmn[item[i.id].heldBonusPkmn()].caught==0 && item[i.id].got>= 21)
                || (item[i.id].heldBonusPkmn && pkmn[item[i.id].heldBonusPkmn()].caught>0 && item[i.id].got>= 20)
                ) itemId = item.bottleCap.id
                item[itemId].got++
                item[itemId].newItem++
                }
            }
            if (pkmn[i.id]!=undefined) {
                //pkmn[i.id].caught++
                pkmn[i.id].newPokemon = true
            }
            }
            }

            if (!isGymLeaderWin && areas[saved.currentArea].itemReward) { //new function
                const rewards = areas[saved.currentArea].itemReward;

                for (const key in rewards) {
                    const reward = rewards[key];
                    const rewardId = reward.item;
                    const amount = reward.amount || 1;

                    if (item[rewardId] !== undefined) {
                        for (let i = 0; i < amount; i++) {
                            let itemId = rewardId;

                            if ((item[rewardId].type === "held" && item[rewardId].got >= 20 && item[rewardId].heldBonusPkmn === undefined)
                                || (item[rewardId].heldBonusPkmn && pkmn[item[rewardId].heldBonusPkmn()].caught === 0 && item[rewardId].got >= 21)
                                || (item[rewardId].heldBonusPkmn && pkmn[item[rewardId].heldBonusPkmn()].caught > 0 && item[rewardId].got >= 20)
                            ) {
                                itemId = item.bottleCap.id;
                            }

                            item[itemId].got++;
                            item[itemId].newItem++;
                        }
                    }

                    if (pkmn[rewardId] !== undefined) {
                        pkmn[rewardId].newPokemon = true;
                    }
                }
            }


            //apricorn code
            if (areas[saved.currentArea].type == "event" && (areas[saved.currentArea].difficulty == tier3difficulty || areas[saved.currentArea].difficulty == tier4difficulty)){
            let itemToAdd = ""
            if (areas[saved.currentArea].ticketIndex==3 || areas[saved.currentArea].ticketIndex==6) itemToAdd = item.yellowApricorn.id
            if (areas[saved.currentArea].ticketIndex==4 || areas[saved.currentArea].ticketIndex==7) itemToAdd = item.pinkApricorn.id
            if (areas[saved.currentArea].ticketIndex==5 || areas[saved.currentArea].ticketIndex==8) itemToAdd = item.greenApricorn.id
            if (areas[saved.currentArea].difficulty == tier3difficulty && rng(0.20) || areas[saved.currentArea].difficulty == tier4difficulty){
                item[itemToAdd].got++
                item[itemToAdd].newItem++
            }
            }


            if (!isGymLeaderWin && areas[saved.currentArea].encounterEffect) areas[saved.currentArea].encounterEffect()

            if (areas[saved.currentArea].encounter && areas[saved.currentArea].unlockRequirement && !areas[saved.currentArea].unlockRequirement() ) saved.autoRefight = false
            if ( saved.currentArea == areas.training.id && /move|iv1|iv2|iv3/.test(areas.training.currentTraining) && training[areas.training.currentTraining].condition() != true ) saved.autoRefight = false

            metaEvento("treinador")
            if (isGymLeaderWin) metaEvento("ginasio")
            if (isGymLeaderWin) onGymLeaderDefeated(trainerArea)
            else areas[saved.currentArea].defeated = true;

            leaveCombat();
            wildPkmnHp = wildPkmnHpMax
            return
        }


        spawnedPkmn = areas[saved.currentArea].team.slot1.id; randomMoves = areas[saved.currentArea].team.slot1Moves
        if (areas[saved.currentArea].team.slot2 && currentTrainerSlot == 2) {spawnedPkmn = areas[saved.currentArea].team.slot2.id; randomMoves = areas[saved.currentArea].team.slot2Moves}
        if (areas[saved.currentArea].team.slot3 && currentTrainerSlot == 3) {spawnedPkmn = areas[saved.currentArea].team.slot3.id; randomMoves = areas[saved.currentArea].team.slot3Moves}
        if (areas[saved.currentArea].team.slot4 && currentTrainerSlot == 4) {spawnedPkmn = areas[saved.currentArea].team.slot4.id; randomMoves = areas[saved.currentArea].team.slot4Moves}
        if (areas[saved.currentArea].team.slot5 && currentTrainerSlot == 5) {spawnedPkmn = areas[saved.currentArea].team.slot5.id; randomMoves = areas[saved.currentArea].team.slot5Moves}
        if (areas[saved.currentArea].team.slot6 && currentTrainerSlot == 6) {spawnedPkmn = areas[saved.currentArea].team.slot6.id; randomMoves = areas[saved.currentArea].team.slot6Moves}

        if (areas[saved.currentArea].isGym) {
            wildLevel = getGymEffectiveLevel(areas[saved.currentArea])
            hpMultiplier = getGymEffectiveHpMultiplier(areas[saved.currentArea])
        } else {
            wildLevel = areas[saved.currentArea].level
            hpMultiplier = 4
        }


    }
    else if (areas[saved.currentArea]?.isLegendsBattle) {

        // ── LEGENDS: spawn fixo, nível fixo, sem aleatoriedade ──
        spawnedPkmn = areas[saved.currentArea].legendId;
        wildLevel   = areas[saved.currentArea].level;

        const legendThresholds = [0, 10, 20, 30];
        for (let t of legendThresholds) {
            if (wildLevel > t) {
                const moveId = learnPkmnMove(spawnedPkmn, wildLevel, "wild");
                if (moveId && !randomMoves.includes(moveId)) randomMoves.push(moveId);
                else randomMoves.push(undefined);
            }
        }

    } else {


    if (areas[saved.currentArea].level !== undefined) wildLevel = random(areas[saved.currentArea].level-9,areas[saved.currentArea].level)

    if (areas[saved.currentArea].spawns.common) spawnedPkmn = arrayPick(areas[saved.currentArea].spawns.common).id
    if (rng(0.08) && areas[saved.currentArea].spawns.uncommon) spawnedPkmn = arrayPick(areas[saved.currentArea].spawns.uncommon).id
    if (rng(0.01) && areas[saved.currentArea].spawns.rare) spawnedPkmn = arrayPick(areas[saved.currentArea].spawns.rare).id

    if (areas[saved.currentArea].spawns.common == undefined) spawnedPkmn = arrayPick(areas[saved.currentArea].spawns.rare).id

    // picks amount of moves based on level
const thresholds = [0, 10, 20, 30];
for (let t of thresholds) {
    if (wildLevel > t) {
        const moveId = learnPkmnMove(spawnedPkmn, wildLevel, "wild");
        if (moveId && !randomMoves.includes(moveId)) {
            randomMoves.push(moveId);
        } else {
            randomMoves.push(undefined);
        }
    }
}

    }

    saved.currentPkmn = spawnedPkmn

    if (areas[saved.currentArea].difficulty!=undefined) hpMultiplier = areas[saved.currentArea].difficulty

    //abilities
    if (testAbility(`active`,  ability.intimidate.id ) ) {wildBuffs.atkdown1 = 3; updateWildBuffs() }
    if (testAbility(`active`,  ability.dauntingLook.id ) ) {wildBuffs.satkdown1 = 3; updateWildBuffs() }

    document.getElementById("explore-wild-name").innerHTML = format(spawnedPkmn) + ` <span class="explore-pkmn-level" > lvl ${wildLevel} </span>`
    document.getElementById("explore-wild-sprite").src = `img/pkmn/sprite/${spawnedPkmn}.png`

    if (pkmn[spawnedPkmn].float) document.getElementById("explore-wild-sprite").classList.add(`floating-pkmn`)
    if (!pkmn[spawnedPkmn].float && document.getElementById("explore-wild-sprite").classList.contains(`floating-pkmn`)) document.getElementById("explore-wild-sprite").classList.remove(`floating-pkmn`)

    let hpStars = pkmn[spawnedPkmn].bst.hp
    if (saved.currentArea == areas.training.id) hpStars = returnDivisionStars(pkmn[spawnedPkmn])
    if (saved.currentArea == areas.training.id && pkmn[saved.trainingPokemon].type.includes("normal")) hpStars /= 1.5
    if (saved.currentArea == areas.training.id && pkmn[saved.trainingPokemon].type.includes("dragon")) hpStars /= 1.5

    if (  saved.gamemodHard == true && areas[saved.currentArea].type == "vs") hpMultiplier *= 2
    if (areas[saved.currentArea].type == "vs") hpMultiplier *= campaignFactor(areas[saved.currentArea].level) * (AJUSTE_CHEFE[saved.currentArea] || 1)

    wildPkmnHp =
    (100 + (hpStars * 30)
    * ( 1+(wildLevel * 0.2) )
    ) * hpMultiplier;

    if (areas[saved.currentArea].difficulty == tier1difficulty) wildPkmnHp = 45250
    if (areas[saved.currentArea].difficulty == tier2difficulty) wildPkmnHp = 139300
    if (areas[saved.currentArea].difficulty == tier3difficulty) wildPkmnHp = 398000
    if (areas[saved.currentArea].difficulty == tier4difficulty) wildPkmnHp = 1302000

    // ── LEGENDS: aplica multiplicador de HP sobre o valor base ──
    if (areas[saved.currentArea]?.isLegendsBattle) {
        wildPkmnHp *= areas[saved.currentArea].legendHpMultiplier;
    }

    wildPkmnHpMax = wildPkmnHp

    if (pkmn[saved.currentPkmn].temporalType!=undefined) pkmn[saved.currentPkmn].temporalType = undefined
    document.getElementById("explore-wild-sprite-data").dataset.pkmn = spawnedPkmn

    document.getElementById("explore-header-moves-wild").innerHTML = ""

// filtra undefined y los mueve al final
randomMoves = randomMoves.filter(m => m !== undefined).concat(randomMoves.filter(m => m === undefined));

// rellena hasta 4 movimientos
while (randomMoves.length < 4) randomMoves.push(undefined);

    for (let index = 0; index < randomMoves.length; index++) {
    const i = randomMoves[index];

    if (i === undefined) {
        const divMove = document.createElement("div");
        divMove.className = "pkmn-movebox";
        divMove.style.pointerEvents = "none";
        document.getElementById("explore-header-moves-wild").appendChild(divMove);
        continue;
    }

    let signatureIcon = ""
    if (move[i].moveset == undefined) signatureIcon = `<svg style="color:${returnTypeColor(move[i].type)}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M21.951 9.67a1 1 0 0 0-.807-.68l-5.699-.828l-2.548-5.164A.98.98 0 0 0 12 2.486v16.28l5.097 2.679a1 1 0 0 0 1.451-1.054l-.973-5.676l4.123-4.02a1 1 0 0 0 .253-1.025" opacity="0.5"/><path fill="currentColor" d="M11.103 2.998L8.555 8.162l-5.699.828a1 1 0 0 0-.554 1.706l4.123 4.019l-.973 5.676a1 1 0 0 0 1.45 1.054L12 18.765V2.503a1.03 1.03 0 0 0-.897.495"/></svg>`
    if (pkmn[saved.currentPkmn].eggMove?.id == i) signatureIcon = `<svg style="color:${returnTypeColor(move[i].type)}" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGVlQBebkA"><g fill="none"><path fill="#555555" fill-rule="evenodd" stroke="#fff" stroke-width="4" d="M24 44c10.252 0 16-6.954 16-18S31.132 4 24 4S8 14.954 8 26s5.748 18 16 18Z" clip-rule="evenodd"/><path fill="#fff" d="M21 38a3 3 0 1 0 0-6a3 3 0 0 0 0 6"/><path fill="#fff" fill-rule="evenodd" d="M16 29.668a2 2 0 1 0 0-4a2 2 0 0 0 0 4" clip-rule="evenodd"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGVlQBebkA)"/></svg>`
    if (move[i].restricted) signatureIcon += `<svg style="color:${returnTypeColor(move[i].type)}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12.832 21.801c3.126-.626 7.168-2.875 7.168-8.69c0-5.291-3.873-8.815-6.658-10.434c-.619-.36-1.342.113-1.342.828v1.828c0 1.442-.606 4.074-2.29 5.169c-.86.559-1.79-.278-1.894-1.298l-.086-.838c-.1-.974-1.092-1.565-1.87-.971C4.461 8.46 3 10.33 3 13.11C3 20.221 8.289 22 10.933 22q.232 0 .484-.015c.446-.056 0 .099 1.415-.185" opacity="0.5"/><path fill="currentColor" d="M8 18.444c0 2.62 2.111 3.43 3.417 3.542c.446-.056 0 .099 1.415-.185C13.871 21.434 15 20.492 15 18.444c0-1.297-.819-2.098-1.46-2.473c-.196-.115-.424.03-.441.256c-.056.718-.746 1.29-1.215.744c-.415-.482-.59-1.187-.59-1.638v-.59c0-.354-.357-.59-.663-.408C9.495 15.008 8 16.395 8 18.445"/></svg>`

    const divMove = document.createElement("div");
    divMove.className = "pkmn-movebox";
    divMove.style.borderColor = returnTypeColor(move[i].type);
    divMove.id = `pkmn-movebox-wild-${index+1}`;
    divMove.innerHTML =
        `<div id="pkmn-movebox-wild-${index+1}-bar"
              class="pkmn-movebox-progress"
              style="background: ${returnTypeColor(move[i].type)}"></div>
         <span>${format(i)}${signatureIcon}</span>
         <img style="background: ${returnTypeColor(move[i].type)}"
              src="img/icons/${move[i].type}.svg">`;

     divMove.dataset.move = i;

    document.getElementById("explore-header-moves-wild").appendChild(divMove);
    }

    voidAnimation(`explore-wild-sprite`,`wildPokemonSpawn 0.5s 1`)
    updateWildPkmn()
}

function updateItemsGot(){


    document.getElementById("explore-drops").innerHTML = ""

    for (const i in item) {


        if (item[i]?.hidden && i !== "mysteryEgg") continue
        if (!item[i]?.newItem) continue


        const divItem = document.createElement("div");
        divItem.className = "explore-item";
        divItem.id = `explore-item-${i}`;

        divItem.dataset.item = i

        if (item[i].type !== "tm") divItem.innerHTML = `<img src="img/items/${i}.png"> <span>x${item[i].newItem}</span>`;
        if (item[i].type == "tm") divItem.innerHTML = `<img src="img/items/tm${format(move[item[i].move].type)}.png"> <span>x${item[i].newItem}</span>`;


        document.getElementById("explore-drops").appendChild(divItem);


    }


}

saved.hasPayDayBeenUsed = false
saved.hasTeatimeBeenUsed = false


// tryDropMythicBall() — definida em scripts/mythicTrades.js

function dropItem(){

    if (saved.currentArea == undefined) return

    if ((areas[saved.currentArea]?.type === "wild" || saved.currentArea === areas.wildlifePark?.id)){
        if (rng(0.001)) { item.pokeball.newItem++; item.pokeball.got++; saveGame(); }
        if (rng(0.0001)) { item.greatball.newItem++; item.greatball.got++; saveGame(); }
        if (rng(0.00005)) { item.ultraball.newItem++; item.ultraball.got++; saveGame(); }
        if (rng(0.000005)) { item.masterball.newItem++; item.masterball.got++; saveGame(); }
    }

    let drop;
    drop = arrayPick(areas[saved.currentArea].drops?.common).id


    let rareDropChance = 0.02

     for (const slot in team) {

        if (team[slot].pkmn === undefined ) continue
        if (testAbility(slot, ability.pickPocket.id) ) rareDropChance += 0.01
        if (team[slot].item == item.luckIncense.id) rareDropChance += item.luckIncense.power()/100
     }

     if (saved.hasPayDayBeenUsed == true){
        rareDropChance += 0.01
     }


    if (areas[saved.currentArea].drops?.uncommon && rng(0.15)) drop = arrayPick(areas[saved.currentArea].drops?.uncommon).id
    if (areas[saved.currentArea].drops?.rare && rng(rareDropChance)) drop = arrayPick(areas[saved.currentArea].drops?.rare).id

    // A SUA NOVA CATEGORIA AQUI!
    if (areas[saved.currentArea].drops?.epic && rng(0.002)) drop = arrayPick(areas[saved.currentArea].drops?.epic).id

    if (drop == undefined) return
    if (drop == "nothing") return
    if (item[drop].type=="held" && item[drop].got>= 20) drop = item.bottleCap.id
    if (item[drop].type!=="held" && item[drop].evo && item[drop].got>= 10) drop = item.bottleCap.id


    //seasonal drops
    if (saved.currentSeason !== undefined) {
        if (rng(0.05)){
            let itemToDrop = item.oldGateau.id
            if (drop == itemToDrop) return
            item[itemToDrop].newItem ++
            item[itemToDrop].got ++
        }
    }


    if (drop == undefined) return
    if (drop == "nothing") return

    item[drop].newItem ++
    item[drop].got ++


    updateItemsGot()


}


function transition(){
    document.getElementById(`white-transition`).style.display = "flex"
    voidAnimation(`white-transition`, `transition 1s 1 linear`)
    setTimeout(() => {
    document.getElementById(`white-transition`).style.display = "none"
    }, 900);
}

saved.lastAreaJoined = undefined


function exitCombat(){


    for (const i in team){
    if (team[i].pkmn==undefined) continue
    if (pkmn[team[i].pkmn.id].typeTemp && !testAbility(i, ability.protean.id)) pkmn[team[i].pkmn.id].type = pkmn[team[i].pkmn.id].typeTemp
    if (team[i].damageDealt) team[i].damageDealt = 0
    }

    saved.autoRefight = false;
    afkSeconds = 0;
    storedAfkSeconds = 0
    if (saved.tutorial && saved.tutorialStep === "battleEnd") {saved.tutorialStep = "none"; openTutorial()}

    if ((areas[saved.lastAreaJoined].type == "dimension")) {
        updateMegaDimension()
        document.getElementById("dimension-menu").style.display = "flex"
    }


    // DEPOIS:
    voidAnimation("area-end","tooltipBoxAppear 0.2s reverse 1 ease-in");

        setTimeout(() => {
        document.getElementById("area-end").style.display = "none";
        if (areas[saved.lastAreaJoined]?.isLegendsBattle) {
            document.getElementById("explore-menu").style.display = "none";
            document.getElementById("menu-button-parent").style.display = "flex";  // ← ADICIONE
            document.getElementById("menu-button").classList.add("menu-button-open");
        }
    }, 150);

    saveGame()


}


function leaveCombat(){


    //if (areas[saved.currentArea].hpPercentage) {
    if (areas[saved.currentArea]?.hpPercentage && !areas[saved.currentArea]?.isLegendsBattle) {
        const percent = (wildPkmnHp / wildPkmnHpMax) * 100;
        areas[saved.currentArea].hpPercentage = percent

        //if wasnt killed, consume entry item
        if (areas[saved.currentArea].hpPercentage>0 && areas[saved.currentArea].encounterEffect) areas[saved.currentArea].encounterEffect()

        //if killed, reset
        if (areas[saved.currentArea].hpPercentage<=0) areas[saved.currentArea].hpPercentage = 100
    }


    document.getElementById("area-rejoin").style.display = "flex"
    if ((areas[saved.currentArea].type == "vs" || areas[saved.currentArea].type == "frontier") && areas[saved.currentArea].defeated) document.getElementById("area-rejoin").style.display = "none"
    if (areas[saved.currentArea].id == areas.training.id && (training[areas.training.currentTraining].condition && training[areas.training.currentTraining].condition()!=true) ) document.getElementById("area-rejoin").style.display = "none"
    if ( areas[saved.currentArea].unlockRequirement && !areas[saved.currentArea].unlockRequirement() ) document.getElementById("area-rejoin").style.display = "none"
    //Remove o fight again do Gym
    if ( areas[saved.currentArea].isGym ) document.getElementById("area-rejoin").style.display = "none"

    if (saved.tutorial && saved.tutorialStep === "battle") {saved.tutorialStep = "battleEnd"; openTutorial()}

    saved.lastAreaJoined = saved.currentArea
    saved.currentAreaBuffer = undefined
    currentTrainerSlot = 1
    if (storedAfkSeconds<30) transition()
    exploreCombatWildTurn = 0


    for (const buff in wildBuffs){ if ( wildBuffs[buff]>0) wildBuffs[buff] = 0 }
    saved.weatherCooldown = 0
    saved.weatherTimer = 0

    for (const i in team[exploreActiveMember].buffs){
    if (team[exploreActiveMember].buffs[i]>0) team[exploreActiveMember].buffs[i] = 0
    }

    updateTeamBuffs()
    updateWildBuffs()


    if (document.getElementById(`menu-button`).classList.contains(`menu-button-open`)) openMenu()

    document.getElementById("area-end").style.display = "flex"
    document.getElementById("explore-drops").innerHTML = ""
    document.getElementById(`content-explore`).style.display = "none"
    voidAnimation("area-end","bg-horizontal 600s infinite")

    if (saved.currentArea == areas.training.id) {
        document.getElementById("training-menu").style.display = "flex"
        setTrainingMenu()


    } else if (areas[saved.currentArea].type == "vs" || areas[saved.currentArea].type == "frontier") {
        if (areas[saved.currentArea].isGym) {
            document.getElementById("gyms-menu").style.display = "flex"
        } else {
            document.getElementById("vs-menu").style.display = "flex"
            if (areas[saved.currentArea].type == "frontier") updateFrontier()
            }
        } else  document.getElementById("explore-menu").style.display = "flex"

    if (areas[saved.currentArea].trainer) {
        if (areas[saved.currentArea].isGym) updateGyms()
        else updateVS()
    }


    let noItems = true
    let noPkmn = true

    if (storedAfkSeconds==0) document.getElementById("area-end-item-list").innerHTML = ""
    if (storedAfkSeconds==0) document.getElementById("area-end-pkmn-list").innerHTML = "";
    document.getElementById("area-end-item-title").innerHTML = "Itens novos!"
    if (item.mysteryEgg?.newItem) item.mysteryEgg.newItem = 0


    //spiraling tower rewards
    if (saved.currentSpiralFloor!==1 && (saved.currentSpiralFloor == saved.maxSpiralFloor)) {
        const totalRewardsEarned = Math.floor(saved.maxSpiralFloor / 1)
        const rewardsToGive = totalRewardsEarned - saved.spiralRewardsClaimed
        if (saved.currentSpiralFloor>29) {
            for (const slot in team) {
                if (team[slot].pkmn == undefined) continue
                giveRibbon(team[slot].pkmn, "tower1")
                pkmn[team[slot].pkmn.id].recordSpiraling = Math.max(saved.currentSpiralFloor, pkmn[team[slot].pkmn.id].recordSpiraling || 0)
            }
        }
        for (let i = 0; i < rewardsToGive; i++) {
            const currentRewardCount = saved.spiralRewardsClaimed + i

            const rewards = []
            for (const i in spiralingRewards) {
                if (spiralingRewards[i].rarity === 2 && rng(0.3)) continue
                if (spiralingRewards[i].rarity === 3 && rng(0.6)) continue
                if (spiralingRewards[i].rarity === 4 && rng(0.8)) continue
                rewards.push(spiralingRewards[i].item)
            }
            const rewardId = arrayPick(rewards)


            if (currentRewardCount < 50){
                item.goldenBottleCap.newItem+=2
                item.goldenBottleCap.got+=2

            item[rewardId].newItem++
            item[rewardId].got++
            }
        }
        saved.spiralRewardsClaimed += rewardsToGive
    }

    if (saved.currentArea == areas.frontierSpiralingTower.id){ //text
        const div = document.createElement("span");
        if (saved.spiralRewardsClaimed >= 50) {
            setTimeout(() => {
                div.innerHTML = `Não há mais recompensas. Que tal bater seu recorde?`
                document.getElementById("area-end-moves-title").appendChild(div);
                document.getElementById("area-end-moves-title").style.display = "flex"
            }, 1);
        }
    }


    //battle factory rewards
    const minimumScore = 1000
    if (battleFactoryScore !== 0 && (battleFactoryScore == saved.maxFactoryScore)) {
        const scoreThreshold = 200

        if (saved.maxFactoryScore >= minimumScore) {
            const totalRewardsEarned = Math.floor((saved.maxFactoryScore - minimumScore) / scoreThreshold)
            const rewardsToGive = totalRewardsEarned - (saved.factoryRewardsClaimed || 0)

            for (let i = 0; i < rewardsToGive; i++) {
                const currentRewardCount = (saved.factoryRewardsClaimed || 0) + i

                const rewards = []
                for (const i in spiralingRewards) {
                    if (spiralingRewards[i].rarity === 2 && rng(0.3)) continue
                    if (spiralingRewards[i].rarity === 3 && rng(0.6)) continue
                    if (spiralingRewards[i].rarity === 4 && rng(0.8)) continue
                    rewards.push(spiralingRewards[i].item)
                }
                const rewardId = arrayPick(rewards)
                if (currentRewardCount < 30){
                    item[rewardId].newItem++
                    item[rewardId].got++
                }
                if (currentRewardCount < 100){
                    item.goldenBottleCap.newItem++
                    item.goldenBottleCap.got++
                }
            }

            saved.factoryRewardsClaimed = (saved.factoryRewardsClaimed || 0) + rewardsToGive
        }
    }
    if (saved.currentArea == areas.frontierBattleFactory.id){
        const scoreThreshold = 200
        const minimumScore = 1000

        const div = document.createElement("span");
        if (battleFactoryScore < minimumScore){
            setTimeout(() => {
                div.innerHTML = `Faça pelo menos ${minimumScore} pontos para ganhar recompensas`
                document.getElementById("area-end-moves-title").appendChild(div);
                document.getElementById("area-end-moves-title").style.display = "flex"
            }, 1);
        } else if (saved.factoryRewardsClaimed >= 100) {
            setTimeout(() => {
                div.innerHTML = `Não há mais recompensas. Que tal bater seu recorde?`
                document.getElementById("area-end-moves-title").appendChild(div);
                document.getElementById("area-end-moves-title").style.display = "flex"
            }, 1);
        } else {
            const totalRewardsEarned = Math.floor((saved.maxFactoryScore - minimumScore) / scoreThreshold)
            const nextRewardThreshold = minimumScore + (scoreThreshold * (totalRewardsEarned + 1))
            const div2 = document.createElement("span");
            setTimeout(() => {
                div2.innerHTML = `Next reward at ${nextRewardThreshold} score`
                document.getElementById("area-end-moves-title").appendChild(div2);
                document.getElementById("area-end-moves-title").style.display = "flex"
            }, 1);
        }
    }


    //new items
    for (const i in item) {
        if (item[i].hidden) continue
        if (!item[i].newItem) continue

        const divItem = document.createElement("div");
        divItem.className = "area-end-item";
        divItem.dataset.item = i
        if (item[i].type !== "tm") divItem.innerHTML = `<img src="img/items/${i}.png"><span>+${item[i].newItem}</span>`;
        if (item[i].type == "tm") divItem.innerHTML = `<img src="img/items/tm${format(move[item[i].move].type)}.png"><span>+${item[i].newItem}</span>`;
        document.getElementById("area-end-item-list").appendChild(divItem);

        item[i].newItem = 0;
        noItems = false;
    }

    //new pokemon
    let rarePkmnChance = 0.01
    let shinyPkmnChance = 1/4096
    let shinyPkmnChanceEncounter = 1/4096
    for (const slot in team) {

        if (team[slot].pkmn === undefined ) continue
        if (team[slot].item == item.pureIncense.id) rarePkmnChance += item.pureIncense.power()/100
        if (team[slot].item == item.shinyCharm.id) shinyPkmnChance *= (item.shinyCharm.power() /100) +1
        if (team[slot].item == item.shinyCharm.id) shinyPkmnChanceEncounter *= (item.shinyCharm.power() /100) +1
        if (testAbility(slot, ability.goodAsGold.id) ) shinyPkmnChance *= 1.025
        if (testAbility(slot, ability.goodAsGold.id) ) shinyPkmnChanceEncounter *= 1.025
    }

    if (saved.hasTeatimeBeenUsed == true){
        rarePkmnChance += 0.01
     }

    
     // DEPOIS:
    if (item.mysteryEgg.got>0 && areas[saved.currentArea].spawns!=undefined && !areas[saved.currentArea]?.isLegendsBattle) {//wild
    //if (item.mysteryEgg.got>0 && areas[saved.currentArea].spawns!=undefined) {//wild


    for (let i = 0; i < item.mysteryEgg.got; i++) {
    let hatchedPkmn ;


    if (areas[saved.currentArea].spawns.common) hatchedPkmn = arrayPick(areas[saved.currentArea].spawns.common).id
    if (areas[saved.currentArea].spawns.uncommon && rng(0.08)) hatchedPkmn = arrayPick(areas[saved.currentArea].spawns.uncommon).id
    if (areas[saved.currentArea].spawns.rare && rng(rarePkmnChance)) hatchedPkmn = arrayPick(areas[saved.currentArea].spawns.rare).id

    if (areas[saved.currentArea].spawns.common == undefined) hatchedPkmn = arrayPick(areas[saved.currentArea].spawns.rare).id
    // cada ovo de Unown pode trazer qualquer letra
    if (hatchedPkmn === "unownA") hatchedPkmn = arrayPick(Object.keys(pkmn).filter(k => k.startsWith("unown")))


    let divTag = ""

    for (const iv in pkmn[hatchedPkmn].ivs){
        const ivId = pkmn[hatchedPkmn].ivs[iv]
        //let maxIv = 3
        let newIv = 0

        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (rng(0.10)) newIv++
        if (newIv>6) newIv = 6

        if (newIv>ivId) {
            pkmn[hatchedPkmn].ivs[iv] = newIv
             divTag = `<span>Ivs Up!</span>`
            pkmn[hatchedPkmn].dictionaryTagIvSum = pkmn[hatchedPkmn].ivs.hp + pkmn[hatchedPkmn].ivs.atk + pkmn[hatchedPkmn].ivs.satk + pkmn[hatchedPkmn].ivs.spe + pkmn[hatchedPkmn].ivs.sdef + pkmn[hatchedPkmn].ivs.def

        }
    }

    if (pkmn[hatchedPkmn].caught === 0) { //first time got
        const newMove = learnPkmnMove(hatchedPkmn,1)
        pkmn[hatchedPkmn].movepool.push(newMove)
        pkmn[hatchedPkmn].moves.slot1 = newMove
        pkmn[hatchedPkmn].ability = learnPkmnAbility(pkmn[hatchedPkmn].id)
        pkmn[hatchedPkmn].nature ||= randomNature()
        divTag = `<span>Novo!</span>`
    }


    if (rng(shinyPkmnChance) && pkmn[hatchedPkmn].shiny!=true){ //shiny
        pkmn[hatchedPkmn].shiny = true
        divTag = `<span>✦Shiny✦!</span>`
    }

    if (pkmn[hatchedPkmn].shiny==true && giveStarsign(hatchedPkmn,`check`) != "complete" && rng(1/8042)){ //starsign
        giveStarsign(hatchedPkmn)
        divTag = `<span>☉Signed☉!</span>`
    }


    const divPkmn = document.createElement("div");
    divPkmn.dataset.pkmnEditor = hatchedPkmn

    pkmn[hatchedPkmn].caught++
    metaEvento("obter")

    if (saved.hideGotPkmn == "true" && divTag=="") continue

    divPkmn.innerHTML = `<img class="sprite-trim" src="img/pkmn/sprite/${hatchedPkmn}.png">`+divTag;
    if (divTag == `<span>✦Shiny✦!</span>`) { divPkmn.innerHTML = `<img class="sprite-trim" src="img/pkmn/shiny/${hatchedPkmn}.png">`+divTag; divPkmn.className = "drop-shiny" }
    document.getElementById("area-end-pkmn-list").appendChild(divPkmn);

    noPkmn = false
    }

    }


    for (const i in pkmn) { // if new pokemon via trainer reward
    if (pkmn[i].newPokemon !== true) continue


    let divTag = ""

    for (const iv in pkmn[i].ivs){
        const ivId = pkmn[i].ivs[iv]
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
            pkmn[i].ivs[iv] = newIv
             divTag = `<span>Iv's Up!</span>`
            pkmn[i].dictionaryTagIvSum = pkmn[i].ivs.hp + pkmn[i].ivs.atk + pkmn[i].ivs.satk + pkmn[i].ivs.spe + pkmn[i].ivs.sdef + pkmn[i].ivs.def

        }
    }

    if (pkmn[i].caught === 0) { //first time got
        const newMove = learnPkmnMove(i,1)
        pkmn[i].movepool.push(newMove)
        pkmn[i].moves.slot1 = newMove
        pkmn[i].ability = learnPkmnAbility(pkmn[i].id)
        pkmn[i].nature ||= randomNature()
        divTag = `<span>Novo!</span>`
    }
        
    // Define a chance: olha para o post-it do Pokémon. Se tiver fromGym, usa 5%. Se não, usa o padrão.
    // O jogo olha se o Pokémon tem o nosso carimbo
    const chanceFinalShiny = pkmn[i].isGymReward ? (1/512) : shinyPkmnChanceEncounter * multiplicadorCacada();

    // Roda a roleta
    if (rng(chanceFinalShiny) || pkmn[i].shiny === true){ 
        pkmn[i].shiny = true;
        divTag = `<span>✦Shiny✦!</span>`;
    }

    // Limpa o carimbo para que o Pokémon fique normal na sua Box
    pkmn[i].isGymReward = undefined;

    if (pkmn[i].shiny==true && giveStarsign(i,`check`) != "complete" && rng(1/8042)){ //starsign
        giveStarsign(i)
        divTag = `<span>☉Signed☉!</span>`
    }


    const divPkmn = document.createElement("div");
    divPkmn.dataset.pkmnEditor = i


    pkmn[i].caught++
    metaEvento("obter")
    pkmn[i].newPokemon = undefined


    if (areas[saved.currentArea]?.encounter == true && saved.hideGotPkmn == "true" && divTag=="") continue
    noPkmn = false


    divPkmn.innerHTML = `<img class="sprite-trim" src="img/pkmn/sprite/${i}.png">`+divTag;
    if (divTag == `<span>✦Shiny✦!</span>`) { divPkmn.innerHTML = `<img class="sprite-trim" src="img/pkmn/shiny/${i}.png">`+divTag; divPkmn.className = "drop-shiny" }
    document.getElementById("area-end-pkmn-list").appendChild(divPkmn);


    }


    document.getElementById("area-end-moves-title").style.display = "none"
    document.getElementById("area-end-moves-title").innerHTML = ""
    for (i in pkmn) {//new moves notification
        if (pkmn[i].newMoves.length == 0) continue

        const div = document.createElement("span");
        div.innerHTML = `${format(i)} aprendeu ${joinWithAnd(pkmn[i].newMoves)}!`

        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        pkmn[i].newMoves = [];
    }

    for (i in pkmn) {//new pokemon notification
        if (pkmn[i].newEvolution !== true) continue


        const div = document.createElement("span");
        div.innerHTML = `${format(i)} foi desbloqueado!`

        document.getElementById("area-end-moves-title").appendChild(div);
        document.getElementById("area-end-moves-title").style.display = "flex"
        pkmn[i].newEvolution = undefined;
    }


    document.getElementById("area-end-pkmn-list").style.display = "flex"
    document.getElementById("area-end-item-list").style.display = "flex"
    document.getElementById("area-end-pkmn-title").style.display = "flex"
    document.getElementById("area-end-item-title").style.display = "flex"

    if (noPkmn) document.getElementById("area-end-pkmn-title").style.display = "none"
    if (noPkmn) document.getElementById("area-end-pkmn-list").style.display = "none"
    if (noItems) document.getElementById("area-end-item-title").style.display = "none"
    if (noItems) document.getElementById("area-end-item-list").style.display = "none"
    if (noItems && noPkmn) {
        document.getElementById("area-end-item-title").innerHTML = "Nenhum item ou Pokémon novo :("
        if (saved.currentArea == areas.training.id) document.getElementById("area-end-item-title").innerHTML = `<div style="display:flex; flex-direction:column; width: 100%; height:auto; justify-content:center; align-items:center; flex-shrink:0; text-align:center">O treino falhou :(<br><br>Fortaleça mais o seu Pokémon:<br> <div class="genetics-overview-tags" > <div style="filter:hue-rotate(0deg)">Use golpes com vantagem de tipo</div> <div style="filter:hue-rotate(0deg)">Use golpes que combinem com seus atributos (Físico/Especial)</div> <div style="filter:hue-rotate(0deg)">Use golpes que aumentem os atributos certos</div> <div style="filter:hue-rotate(0deg)">Unlock a Hidden Ability</div> <div style="filter:hue-rotate(0deg)">Get a better Ability</div> <div style="filter:hue-rotate(0deg)">Melhore os atributos na Genética</div> </div></div>`
        document.getElementById("area-end-item-title").style.display = "flex"
    }

    //if (areas[saved.currentArea]?.trainer && areas[saved.currentArea]?.defeated) document.getElementById("area-end-item-title").innerHTML = "Rewards have been automatically added"


    document.getElementById("area-refight").style.display = "none"
    if ( areas[saved.currentArea]?.isLegendsBattle ) {
            if (item.bottleCap.got >= 1) {
            document.getElementById("area-refight").style.display = "flex"
            document.getElementById("area-refight").innerHTML = `
            <svg style="margin-right:0.3rem" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path fill="currentColor" fill-rule="evenodd" d="M10.797 2.482a.61.61 0 0 1 0 .866L9.44 4.705h.924c1.393 0 2.305.572 2.845 1.343c.515.736.651 1.593.651 2.153c0 .561-.136 1.418-.651 2.154c-.54.77-1.452 1.342-2.845 1.342c-.948 0-1.695-.48-2.295-1.08c-.584-.584-1.093-1.347-1.56-2.046l-.019-.03c-.49-.734-.936-1.4-1.425-1.889c-.481-.48-.935-.721-1.429-.721c-1.01 0-1.54.39-1.84.82c-.327.466-.43 1.05-.43 1.45s.103.985.43 1.451c.3.43.83.82 1.84.82c.512 0 .982-.259 1.482-.775a.613.613 0 0 1 .88.852c-.612.632-1.379 1.148-2.362 1.148c-1.393 0-2.305-.571-2.845-1.342C.276 9.619.14 8.762.14 8.2s.137-1.418.651-2.153c.54-.77 1.452-1.343 2.845-1.343c.948 0 1.695.48 2.295 1.08c.584.585 1.093 1.348 1.56 2.047l.019.03c.49.734.936 1.4 1.425 1.889c.481.48.935.721 1.429.721c1.01 0 1.54-.39 1.84-.82c.327-.466.43-1.05.43-1.45s-.103-.986-.43-1.451c-.3-.43-.83-.82-1.84-.82H7.961a.613.613 0 0 1-.433-1.046L9.93 2.482a.61.61 0 0 1 .866 0" clip-rule="evenodd"/></svg>
            Revanche automática <span>(Costs <img src="img/items/bottleCap.png"> 01 Bottle Caps — possui ${item.bottleCap.got})</span>
            `
        }
    } else if ( item.autoRefightTicket.got>0 && areas[saved.currentArea].type!="vs" && areas[saved.currentArea].type!="frontier" && areas[saved.currentArea].id != "training" && areas[saved.currentArea].encounter != true ) {
        document.getElementById("area-refight").style.display = "flex"
        document.getElementById("area-refight").innerHTML = `
        <svg style="margin-right:0.3rem" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path fill="currentColor" fill-rule="evenodd" d="M10.797 2.482a.61.61 0 0 1 0 .866L9.44 4.705h.924c1.393 0 2.305.572 2.845 1.343c.515.736.651 1.593.651 2.153c0 .561-.136 1.418-.651 2.154c-.54.77-1.452 1.342-2.845 1.342c-.948 0-1.695-.48-2.295-1.08c-.584-.584-1.093-1.347-1.56-2.046l-.019-.03c-.49-.734-.936-1.4-1.425-1.889c-.481-.48-.935-.721-1.429-.721c-1.01 0-1.54.39-1.84.82c-.327.466-.43 1.05-.43 1.45s.103.985.43 1.451c.3.43.83.82 1.84.82c.512 0 .982-.259 1.482-.775a.613.613 0 0 1 .88.852c-.612.632-1.379 1.148-2.362 1.148c-1.393 0-2.305-.571-2.845-1.342C.276 9.619.14 8.762.14 8.2s.137-1.418.651-2.153c.54-.77 1.452-1.343 2.845-1.343c.948 0 1.695.48 2.295 1.08c.584.585 1.093 1.348 1.56 2.047l.019.03c.49.734.936 1.4 1.425 1.889c.481.48.935.721 1.429.721c1.01 0 1.54-.39 1.84-.82c.327-.466.43-1.05.43-1.45s-.103-.986-.43-1.451c-.3-.43-.83-.82-1.84-.82H7.961a.613.613 0 0 1-.433-1.046L9.93 2.482a.61.61 0 0 1 .866 0" clip-rule="evenodd"/></svg>
        Revanche automática <span> (precisa de um <img src="img/items/autoRefightTicket.png"> Auto-Refight Ticket)</span>
        `

    }
    if ( areas[saved.currentArea].encounter && areas[saved.currentArea].unlockRequirement && areas[saved.currentArea].unlockRequirement()) {
        document.getElementById("area-refight").style.display = "flex"
        document.getElementById("area-refight").innerHTML = `
        <svg style="margin-right:0.3rem" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path fill="currentColor" fill-rule="evenodd" d="M10.797 2.482a.61.61 0 0 1 0 .866L9.44 4.705h.924c1.393 0 2.305.572 2.845 1.343c.515.736.651 1.593.651 2.153c0 .561-.136 1.418-.651 2.154c-.54.77-1.452 1.342-2.845 1.342c-.948 0-1.695-.48-2.295-1.08c-.584-.584-1.093-1.347-1.56-2.046l-.019-.03c-.49-.734-.936-1.4-1.425-1.889c-.481-.48-.935-.721-1.429-.721c-1.01 0-1.54.39-1.84.82c-.327.466-.43 1.05-.43 1.45s.103.985.43 1.451c.3.43.83.82 1.84.82c.512 0 .982-.259 1.482-.775a.613.613 0 0 1 .88.852c-.612.632-1.379 1.148-2.362 1.148c-1.393 0-2.305-.571-2.845-1.342C.276 9.619.14 8.762.14 8.2s.137-1.418.651-2.153c.54-.77 1.452-1.343 2.845-1.343c.948 0 1.695.48 2.295 1.08c.584.585 1.093 1.348 1.56 2.047l.019.03c.49.734.936 1.4 1.425 1.889c.481.48.935.721 1.429.721c1.01 0 1.54-.39 1.84-.82c.327-.466.43-1.05.43-1.45s-.103-.986-.43-1.451c-.3-.43-.83-.82-1.84-.82H7.961a.613.613 0 0 1-.433-1.046L9.93 2.482a.61.61 0 0 1 .866 0" clip-rule="evenodd"/></svg>
        Revanche automática <span> (Wont use <img src="img/items/autoRefightTicket.png"> Auto-Refight Tickets)</span>
        `
    }

    if (  saved.currentArea == areas.training.id && /move|iv1|iv2|iv3/.test(areas.training.currentTraining) && training[areas.training.currentTraining].condition() == true ) {
        document.getElementById("area-refight").style.display = "flex"
        document.getElementById("area-refight").innerHTML = `
        <svg style="margin-right:0.3rem" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 14 14"><path fill="currentColor" fill-rule="evenodd" d="M10.797 2.482a.61.61 0 0 1 0 .866L9.44 4.705h.924c1.393 0 2.305.572 2.845 1.343c.515.736.651 1.593.651 2.153c0 .561-.136 1.418-.651 2.154c-.54.77-1.452 1.342-2.845 1.342c-.948 0-1.695-.48-2.295-1.08c-.584-.584-1.093-1.347-1.56-2.046l-.019-.03c-.49-.734-.936-1.4-1.425-1.889c-.481-.48-.935-.721-1.429-.721c-1.01 0-1.54.39-1.84.82c-.327.466-.43 1.05-.43 1.45s.103.985.43 1.451c.3.43.83.82 1.84.82c.512 0 .982-.259 1.482-.775a.613.613 0 0 1 .88.852c-.612.632-1.379 1.148-2.362 1.148c-1.393 0-2.305-.571-2.845-1.342C.276 9.619.14 8.762.14 8.2s.137-1.418.651-2.153c.54-.77 1.452-1.343 2.845-1.343c.948 0 1.695.48 2.295 1.08c.584.585 1.093 1.348 1.56 2.047l.019.03c.49.734.936 1.4 1.425 1.889c.481.48.935.721 1.429.721c1.01 0 1.54-.39 1.84-.82c.327-.466.43-1.05.43-1.45s-.103-.986-.43-1.451c-.3-.43-.83-.82-1.84-.82H7.961a.613.613 0 0 1-.433-1.046L9.93 2.482a.61.61 0 0 1 .866 0" clip-rule="evenodd"/></svg>
        Revanche automática <span> (Wont use <img src="img/items/autoRefightTicket.png"> Auto-Refight Tickets)</span>
        `
    }


    saved.hasPayDayBeenUsed = false
    saved.hasTeatimeBeenUsed = false


    item.mysteryEgg.got = 0
    item.mysteryEgg.newItem = 0


    if (areas[saved.currentArea].encounter && areas[saved.currentArea].unlockRequirement && !areas[saved.currentArea].unlockRequirement() ) {
        afkSeconds = 0
        saved.autoRefight = false
    }

    if (  saved.currentArea == areas.training.id && /move|iv1|iv2|iv3/.test(areas.training.currentTraining) && training[areas.training.currentTraining].condition() != true ) {
        afkSeconds = 0
        saved.autoRefight = false
    }


    if (saved.autoRefight == true) storedAfkSeconds = afkSeconds
    afkSeconds = 0

    const wasLegendsBattle = areas[saved.currentArea]?.isLegendsBattle;
    saved.currentArea = undefined

    if (wasLegendsBattle) {
        areas[saved.lastAreaJoined].hpPercentage = undefined;
        
        // --- NOVA LÓGICA DE AUTO-REFIGHT PARA LEGENDS ---
        if (saved.autoRefight == true) {
            // Tenta cobrar 1 Bottle Cap para iniciar a PRÓXIMA batalha automática
            if (item.bottleCap.got >= 1) {
                item.bottleCap.got -= 1;
                rejoinArea();
            } else {
                // Acabaram os Bottle Caps, interrompe o loop automático
                saved.autoRefight = false; 
            }
        } else {
            saved.autoRefight = false;
        }

        saveGame();
    } else {
        setWildAreas()
        if (saved.autoRefight == true) {
            rejoinArea()
        }
        saveGame()
    }


}

storedAfkSeconds = 0 //this is used above

saved.autoRefight = false

function autoRefight(){

    // Legends: custa 01 Bottle Caps
    if (areas[saved.lastAreaJoined]?.isLegendsBattle) {
        if (item.bottleCap.got < 1) return
        item.bottleCap.got -= 1
        saveGame()
    }

    saved.autoRefight = true;
    rejoinArea()

}


function rejoinArea(){


    if (saved.currentArea == saved.lastAreaJoined) return


    saved.currentArea = saved.lastAreaJoined

    for (const i in team){
    if (team[i].pkmn==undefined) continue
    team[i].damageDealt = 0
    }


    if (storedAfkSeconds>30){ //if the player is auto-refighting


        afkSeconds = storedAfkSeconds


        if (saved.tutorial && saved.tutorialStep === "battleEnd") {saved.tutorialStep = "none"; openTutorial()}

        saved.currentArea = saved.lastAreaJoined

        document.getElementById(`explore-menu`).style.display = `none`
        document.getElementById(`vs-menu`).style.display = `none`
        document.getElementById(`training-menu`).style.display = `none`

        document.getElementById(`area-end`).style.display = `none`;
        document.getElementById("content-explore").style.display = "flex"
        document.getElementById("menu-button-parent").style.display = "flex"

        initialiseArea()
        saveGame()


        return

    }


    voidAnimation(`explore-transition`, `exploreTransition 1s 1`)
    document.getElementById(`explore-transition`).style.display = `flex`

    setTimeout(() => {

                afkSeconds = storedAfkSeconds

            if (saved.tutorial && saved.tutorialStep === "battleEnd") {saved.tutorialStep = "none"; openTutorial()}

            saved.currentArea = saved.lastAreaJoined

                document.getElementById(`explore-menu`).style.display = `none`
                document.getElementById(`vs-menu`).style.display = `none`
                document.getElementById(`training-menu`).style.display = `none`

                document.getElementById(`area-end`).style.display = `none`;
                document.getElementById("content-explore").style.display = "flex"
                document.getElementById("menu-button-parent").style.display = "flex"

        initialiseArea()
                saveGame()

    }, 500);


}


let skillEnemyTriggers = {1:false,2:false,3:false,4:false}

function updateWildPkmn(){

    if (saved.currentArea === undefined) return

    let respawnTimer = 1000
    if (saved.overrideBattleTimer != defaultPlayerMoveTimer) respawnTimer = 1

    if (afkSeconds>0) respawnTimer = 0 //woomp woomp


    const percent = (wildPkmnHp / wildPkmnHpMax) * 100;


const hpBars = [
  { el: document.getElementById("exploe-wild-hp"), color: null}, // dynamic
  { el: document.getElementById("exploe-wild-hp-2"), color: "rgb(134, 141, 238)"},
  { el: document.getElementById("exploe-wild-hp-3"), color: "rgb(238, 236, 134)"},
  { el: document.getElementById("exploe-wild-hp-4"), color: "rgb(238, 134, 134)"},
];

let activeBars = 1;

if (areas[saved.currentArea].encounter) {
  if (areas[saved.currentArea].difficulty == tier2difficulty) activeBars = 2;
  if (areas[saved.currentArea].difficulty == tier3difficulty) activeBars = 3;
  if (areas[saved.currentArea].difficulty == tier4difficulty) activeBars = 4;
}

const segment = 100 / activeBars;

// loop from top bar → base bar
for (let i = activeBars - 1; i >= 0; i--) {
  const bar = hpBars[i].el;

  bar.style.display = "flex";

  const start = segment * i;
  const end = start + segment;

  if (percent > start) {
    bar.style.width =
      percent >= end ? "100%" : ((percent - start) / segment) * 100 + "%";
  } else {
    bar.style.width = "0%";


    if (areas[saved.currentArea]?.skills != undefined){
    if (bar == document.getElementById("exploe-wild-hp-4") && skillEnemyTriggers[1] == false) {
    if (areas[saved.currentArea]?.skills[1] != undefined) skill[areas[saved.currentArea].skills[1]].effect()
    skillEnemyTriggers[1] = true
    }


    if (bar == document.getElementById("exploe-wild-hp-3") && skillEnemyTriggers[2] == false) {
    if (areas[saved.currentArea]?.skills[2] != undefined) skill[areas[saved.currentArea].skills[2]].effect()
    skillEnemyTriggers[2] = true
    }

    if (bar == document.getElementById("exploe-wild-hp-2") && skillEnemyTriggers[3] == false) {
    if (areas[saved.currentArea]?.skills[3] != undefined) skill[areas[saved.currentArea].skills[3]].effect()
    skillEnemyTriggers[3] = true
    }
    }


  }

  // fixed colors for hp2, hp3...
  if (hpBars[i].color) {
    bar.style.background = hpBars[i].color;
  }
}

// hide unused bars
for (let i = activeBars; i < hpBars.length; i++) {
  hpBars[i].el.style.display = "none";
}


    if (percent <= 0) { //on wild death enemy kill


    if (afkSeconds>0) afkSeconds-- //account for the lack of timer respawn


    if (saved.currentArea == areas.training.id) {
    currentTrainingWave--
    document.getElementById(`training-indicator-counter`).textContent = `Remaining: ${currentTrainingWave}`
    }


    if (saved.currentArea == areas.frontierSpiralingTower.id) {
    saved.currentSpiralFloor++
    saved.maxSpiralFloor = Math.max(saved.maxSpiralFloor,saved.currentSpiralFloor)
    torreSubiu(saved.currentSpiralFloor)
    document.getElementById(`spiraling-current-floor`).textContent = `Floor: ${saved.currentSpiralFloor}`
    document.getElementById(`spiraling-highest-floor`).innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGIz3eBe9X"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M8 44h8m-4 0V4"/><path fill="#555555" d="M40 6H12v16h28l-4-8z"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGIz3eBe9X)"/></svg>Highest Floor: ${saved.maxSpiralFloor}`
    }

    //abilities
    if (testAbility(`active`,  ability.moxie.id)) moveBuff("wild",'atkup1','self')
    if (testAbility(`active`,  ability.strategist.id)) moveBuff("wild",'satkup1','self')
    if (testAbility(`active`,  ability.speedBoost.id)) moveBuff("wild",'speup1','self')

    if (testAbility(`active`,  ability.beastBoost.id)){
        if (returnHighestStat(team[exploreActiveMember].pkmn)=="spe") moveBuff("wild",'speup1','self')
        if (returnHighestStat(team[exploreActiveMember].pkmn)=="atk") moveBuff("wild",'atkup1','self')
        if (returnHighestStat(team[exploreActiveMember].pkmn)=="def") moveBuff("wild",'defup1','self')
        if (returnHighestStat(team[exploreActiveMember].pkmn)=="satk") moveBuff("wild",'satkup1','self')
        if (returnHighestStat(team[exploreActiveMember].pkmn)=="sdef") moveBuff("wild",'sdefup1','self')
    }


    if (rng(1/100000)) giveRibbon(team[exploreActiveMember].pkmn, "smile")


    for (const buff in wildBuffs){ if ( wildBuffs[buff]>0) wildBuffs[buff] = 0 }
    updateWildBuffs()

    // Loot ao derrotar inimigo: itens do mapa (regras antigas) + pokebolas míticas (exceto Treino)
    if (saved.currentArea && areas[saved.currentArea]) {
        if (rng(0.30) && !areas[saved.currentArea]?.trainer && saved.currentArea != areas.frontierSpiralingTower.id && saved.currentArea != areas.training.id) {
            dropItem()
        }
        if (tryDropMythicBall()) updateItemsGot()
        selvagemDerrotado()
    }
    //document.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}-bar`).style.transition = "0s linear"
    //document.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}-bar`).style.width = "0%";

    document.getElementById("exploe-wild-hp").style.width = "0%";
    voidAnimation(`explore-wild-sprite`,`wildPokemonDown ${respawnTimer+1}s 1`)


    let baseExpGain = 34/2
    if (areas[saved.currentArea]?.trainer || saved.currentArea == areas.frontierSpiralingTower.id || saved.currentArea == areas.training.id) baseExpGain = 0

    let expGained = 0
    if ( wildLevel > (pkmn[ team[exploreActiveMember].pkmn.id ].level-10) ) { expGained = baseExpGain ;}
    if (wildLevel >= pkmn[ team[exploreActiveMember].pkmn.id ].level + 5) { expGained = baseExpGain*3 }
    if (wildLevel >= pkmn[ team[exploreActiveMember].pkmn.id ].level + 10) { expGained = baseExpGain*6 }
    if (wildLevel >= pkmn[ team[exploreActiveMember].pkmn.id ].level + 20) { expGained = baseExpGain*12 }
    if (wildLevel >= pkmn[ team[exploreActiveMember].pkmn.id ].level + 40) { expGained = baseExpGain*64 }
    if (wildLevel >= pkmn[ team[exploreActiveMember].pkmn.id ].level + 50) { expGained = baseExpGain*128 }
    if (pkmn[ team[exploreActiveMember].pkmn.id ].level==100) expGained = 0


    if (team[exploreActiveMember].item==="luckyEgg") expGained *= (item.luckyEgg.power() /100) +1
    pkmn[ team[exploreActiveMember].pkmn.id ].exp += expGained

    for (const i in team) {
    if (team[i].pkmn === undefined) continue
    if (i == undefined) continue
    if (exploreActiveMember == i) continue

    expGained = 0
    if (wildLevel > (pkmn[ team[i].pkmn.id ].level-10) ) { expGained = baseExpGain ;}
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 5) { expGained = baseExpGain*3 }
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 10) { expGained = baseExpGain*6 }
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 20) { expGained = baseExpGain*12 }
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 30) { expGained = baseExpGain*32 }
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 40) { expGained = baseExpGain*64 }
    if (wildLevel >= pkmn[ team[i].pkmn.id ].level + 50) { expGained = baseExpGain*128 }
    if ( pkmn[ team[i].pkmn.id ].level == 100) expGained = 0

    if (team[i].item==="luckyEgg") expGained *= (item.luckyEgg.power() /100) +1

    pkmn[ team[i].pkmn.id ].exp+= expGained/2

    }


    updateTeamBuffs()
    updateTeamExp()


    if (areas[saved.currentArea]?.trainer) currentTrainerSlot++

    const capturedArea = saved.currentArea;  // ← captura antes do timeout
    
        setTimeout(() => {

        // ── LEGENDS: não respawna, chama encounterEffect e sai ──
        if (areas[capturedArea]?.isLegendsBattle) {
            if (saved.currentArea !== capturedArea) return; // ← área mudou, ignora
            if (areas[capturedArea].encounterEffect) areas[capturedArea].encounterEffect();
            areas[capturedArea].defeated = true;
            leaveCombat();
            return;
        }

        setWildPkmn()
    document.getElementById("exploe-wild-hp").style.transition = "0s"
    document.getElementById("exploe-wild-hp").style.width = percent + "%";
    setTimeout(() => {
            document.getElementById("exploe-wild-hp").style.transition = "0.5s"
    }, respawnTimer/5);
    updateWildPkmn()
    }, respawnTimer);


    }


}


function giveRibbon(target, id){

    const poke = pkmn[target.id]

    if (poke.ribbons == undefined) poke.ribbons = []
    if (poke.ribbons.includes(id)) return
    poke.ribbons.push(id)

}


function returnTypeColor(type) {
    switch(type) {
        case "bug": return "#92BD2D";
        case "dark": return "#595761";
        case "dragon": return "#0C6AC8";
        case "electric": return "#F2D94E";
        case "fairy": return "#EF90E6";
        case "fighting": return "#D3425F";
        case "fire": return "#FBA64C";
        case "flying": return "#A1BBEC";
        case "ghost": return "#5F6DBC";
        case "grass": return "#60BE58";
        case "ground": return "#DA7C4D";
        case "ice": return "#76D1C1";
        case "normal": return "#A0A29F";
        case "poison": return "#B763CF";
        case "psychic": return "#FA8582";
        case "rock": return "#C9BC8A";
        case "steel": return "#5795A3";
        case "water": return "#539DDF";
        default: return "#000000";
    }
}

saved.playerPkmnHp = 1
let playerPkmnHpMax = 1

let cancelCurrentPlayerAttack = false


function openMenu(){
    // 1. Verifica se o tempo já passou toda vez que o menu abre
    checkWonderTradeReset();

    // 2. Agora aplica a lógica visual baseada no estado ATUAL
    const wonderButton = document.getElementById("menu-wonder-trade");
    if (wonderButton) {
        if (saved.wonderTradeClaimed) {
            wonderButton.classList.add("menu-item-locked");
        } else {
            wonderButton.classList.remove("menu-item-locked");
        }
    }

    if (saved.firstTimePlaying){
        if (pkmn.litten.caught==0 && pkmn.turtwig.caught==0 && pkmn.froakie.caught==0){
        navigator.brave?.isBrave?.().then(esBrave => {
        if (esBrave) alert("Desative o Brave Shield para o jogo funcionar!");
        });
        }

    }


    if (saved.curry && saved.curry.time>0) {
        document.getElementById(`curry-timer`).style.display = "flex"
    }


    if (saved.mysteryGiftClaimed == true) document.getElementById(`menu-mystery-gift`).style.display = "none"
    const today = new Date();
    if (today > mysteryGift.duration) document.getElementById(`menu-mystery-gift`).style.display = "none"

    if (!saved.claimedExportReward) {document.getElementById(`menu-export-reward`).style.display = "flex"} else document.getElementById(`menu-export-reward`).style.display = "none"


    saved.currentAreaBuffer = undefined

    if (areas.vsEliteFourLance.defeated == false)  {document.getElementById(`menu-item-genetics`).className = `menu-item menu-item-locked`}
    else {document.getElementById(`menu-item-genetics`).className = `menu-item`}

    if (areas.vsMasterTrainerGeeta.defeated == false)  {document.getElementById(`menu-wonder-trade`).className = `menu-item menu-item-locked`}
    else {document.getElementById(`menu-wonder-trade`).className = `menu-item`}

    if (isDailyCatchAvailable()) {document.getElementById(`menu-daily-catch`).className = `menu-item`} else {document.getElementById(`menu-daily-catch`).className = `menu-item menu-item-locked`}

    //if (areas.vsLegendTrainerBrendan.defeated == false)  {document.getElementById(`menu-dimension`).className = `menu-item menu-item-locked`}
    //else {document.getElementById(`menu-dimension`).className = `menu-item`}


    if (areas.vsGymLeaderMisty.defeated == false)  {document.getElementById(`menu-item-training`).className = `menu-item menu-item-locked`}
    else {document.getElementById(`menu-item-training`).className = `menu-item`}

    if (areas.vsGymLeaderBrock.defeated == false)  {
        document.getElementById(`menu-item-shop`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-export-reward`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-mystery-gift`).className = `menu-item menu-item-locked`
    }
    else {
        document.getElementById(`menu-item-shop`).className = `menu-item`
        document.getElementById(`menu-export-reward`).className = `menu-item`
        document.getElementById(`menu-mystery-gift`).className = `menu-item`
    }

    if (saved.tutorialStep != "none")  {
        document.getElementById(`menu-item-vs`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-gyms`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-items`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-team`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-dex`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-guide`).className = `menu-item menu-item-locked`
        document.getElementById(`menu-item-dictionary`).className = `menu-item menu-item-locked`
    }
    else {
        document.getElementById(`menu-item-vs`).className = `menu-item`
        document.getElementById(`menu-item-gyms`).className = `menu-item`
        document.getElementById(`menu-item-items`).className = `menu-item`
        document.getElementById(`menu-item-team`).className = `menu-item`
        document.getElementById(`menu-item-dex`).className = `menu-item`
        document.getElementById(`menu-item-guide`).className = `menu-item`
        document.getElementById(`menu-item-dictionary`).className = `menu-item`
    }


    if (saved.currentArea!==undefined){
        document.getElementById(`menu-item-vs`).style.filter = "brightness(0.6)"
        document.getElementById(`menu-item-gyms`).style.filter = "brightness(0.6)"
        document.getElementById(`menu-item-team`).style.filter = "brightness(0.6)"
        document.getElementById(`menu-item-training`).style.filter = "brightness(0.6)"
       // document.getElementById(`menu-dimension`).style.filter = "brightness(0.6)"
    } else {
        document.getElementById(`menu-item-vs`).style.filter = "brightness(1)"
        document.getElementById(`menu-item-gyms`).style.filter = "brightness(1)"
        document.getElementById(`menu-item-team`).style.filter = "brightness(1)"
        document.getElementById(`menu-item-training`).style.filter = "brightness(1)"
        //document.getElementById(`menu-dimension`).style.filter = "brightness(1)"
    }

    if (saved.currentArea == areas.training.id) {
        document.getElementById(`menu-item-travel`).style.filter = "brightness(0.6)"
        document.getElementById(`menu-item-training`).style.filter = "brightness(1)"
    } else document.getElementById(`menu-item-travel`).style.filter = "brightness(1)"


    if (document.getElementById(`menu-button`).classList.contains(`menu-button-open`)) {
    document.getElementById(`menu-button`).classList.remove(`menu-button-open`)
    document.getElementById(`curry-timer`).style.display = "none"
    return
    }
    document.getElementById(`menu-button`).classList.add(`menu-button-open`)


}


function updateTeamItems(){


    for (const slot in team) {

        if (team[slot].item === undefined) {
            if (document.getElementById(`team-${slot}-held-item`)) document.getElementById(`team-${slot}-held-item`).innerHTML = ""
            continue
        }

        const div = document.createElement("img");
        if (document.getElementById(`team-${slot}-held-item`)) document.getElementById(`team-${slot}-held-item`).dataset.item = team[slot].item
        div.src = `img/items/${team[slot].item}.png`;
        if (document.getElementById(`team-${slot}-held-item`)) document.getElementById(`team-${slot}-held-item`).appendChild(div);

    };

}


function updateTeamExp(){


for (const i in team) {

    if (team[i].pkmn === undefined) continue

    const percent = ((pkmn[ team[i].pkmn.id ].exp + 1) / 100 ) * 100;

    document.getElementById(`explore-${i}-exp`).style.width = percent + "%";
    if (pkmn[ team[i].pkmn.id ].level>=100) document.getElementById(`explore-${i}-exp`).style.width = "100%";


    if (pkmn[ team[i].pkmn.id ].exp>=100){ // on level up


        if (pkmn[ team[i].pkmn.id ].level % 7 === 0) {//every 7 levels, learn move

            const learntMove = learnPkmnMove(pkmn[ team[i].pkmn.id ].id, pkmn[ team[i].pkmn.id ].level)

            if (learntMove !== undefined) {

            pkmn[ team[i].pkmn.id ].movepool.push(learntMove)
            if (pkmn[ team[i].pkmn.id ].moves.slot2 === null || pkmn[ team[i].pkmn.id ].moves.slot2 === undefined) pkmn[ team[i].pkmn.id ].moves.slot2 = learntMove //fix
            else if (pkmn[ team[i].pkmn.id ].moves.slot3 === null || pkmn[ team[i].pkmn.id ].moves.slot3 === undefined) pkmn[ team[i].pkmn.id ].moves.slot3 = learntMove
            else if (pkmn[ team[i].pkmn.id ].moves.slot4 === null || pkmn[ team[i].pkmn.id ].moves.slot4 === undefined) pkmn[ team[i].pkmn.id ].moves.slot4 = learntMove

            pkmn[ team[i].pkmn.id ].newMoves.push(learntMove)

            setPkmnTeam()

            }


        }


        pkmn[ team[i].pkmn.id ].exp -= 100
        pkmn[ team[i].pkmn.id ].level++
        document.getElementById(`explore-${i}-lvl`).innerHTML = `lvl ${pkmn[ team[i].pkmn.id ].level}`
        updateTeamExp()


        if (pkmn[ team[i].pkmn.id ].evolve && pkmn[team[i].pkmn.id].evolve()[1].level>0){ // if it evolves by level up

        if (pkmn[ team[i].pkmn.id ].level >= pkmn[team[i].pkmn.id].evolve()[1].level && pkmn[ pkmn[team[i].pkmn.id].evolve()[1].pkmn.id ].caught===0) {

                givePkmn(pkmn[ pkmn[team[i].pkmn.id].evolve()[1].pkmn.id ],1, pkmn[team[i].pkmn.id])

        }

        }


    }


}


}


function updateTeamPkmn(){


    for (const i in team) {


    if (team[i].pkmn === undefined) continue

    if (!document.getElementById(`explore-${i}-hp`)) continue


    const percent = (pkmn[ team[i].pkmn.id ].playerHp / pkmn[ team[i].pkmn.id ].playerHpMax) * 100;
    if (percent > 60) document.getElementById(`explore-${i}-hp`).style.background = "rgb(130, 211, 130)"
    if (percent < 60) document.getElementById(`explore-${i}-hp`).style.background = "rgba(221, 168, 99, 1)"
    if (percent < 30) document.getElementById(`explore-${i}-hp`).style.background = "rgba(219, 112, 112, 1)"

    document.getElementById(`explore-${i}-hp`).style.width = percent + "%";


    if (pkmn[ team[i].pkmn.id ].playerHp <= 0) { //on player death
        document.getElementById(`explore-${i}-hp`).style.width = "0%";
        document.getElementById(`explore-team-member-${i}-sprite`).style.filter = "grayscale(1)";
        document.getElementById(`explore-team-member-${i}-sprite`).style.animation = "none";
        document.getElementById(`explore-${i}-member`).classList.add('member-inactive');
    }

    if (pkmn[ team[exploreActiveMember].pkmn.id ].playerHp <= 0) {


        for (const i in team[exploreActiveMember].buffs){
            if (team[exploreActiveMember].buffs[i]>0) team[exploreActiveMember].buffs[i] = 0
        } updateTeamBuffs()

        cancelCurrentPlayerAttack = true
        team[exploreActiveMember].turn = 1


        //if (team?.slot6?.pkmn?.id !== undefined) if (pkmn[ team?.slot6?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot6`
        //if (team?.slot5?.pkmn?.id !== undefined) if (pkmn[ team?.slot5?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot5`
        //if (team?.slot4?.pkmn?.id !== undefined) if (pkmn[ team?.slot4?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot4`
        //if (team?.slot3?.pkmn?.id !== undefined) if (pkmn[ team?.slot3?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot3`
        //if (team?.slot2?.pkmn?.id !== undefined) if (pkmn[ team?.slot2?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot2`
        //if (team?.slot1?.pkmn?.id !== undefined) if (pkmn[ team?.slot1?.pkmn?.id ].playerHp > 0) exploreActiveMember = `slot1`


        document.getElementById(`explore-${exploreActiveMember}-member`).classList.remove('member-inactive')

        if ( saved.gamemodNuzlocke == true && areas[saved.currentArea]?.type == "vs") pkmn[ team[exploreActiveMember].pkmn.id ].nuzlocked = true

        switchMemberNext()


        for (const slot in team) {
        if (testAbility(slot, ability.powerOfAlchemy.id)) pkmn[team[slot].pkmn.id].abilityTemp = pkmn[ team[i].pkmn.id ].ability
        }


        //exploreCombatPlayer()

    }


    }


        if ( saved.currentArea !== undefined &&
        (team?.slot6?.pkmn?.id === undefined || pkmn[ team.slot6.pkmn?.id ].playerHp <= 0) &&
        (team?.slot5?.pkmn?.id === undefined || pkmn[ team.slot5.pkmn?.id ].playerHp <= 0) &&
        (team?.slot4?.pkmn?.id === undefined || pkmn[ team.slot4.pkmn?.id ].playerHp <= 0) &&
        (team?.slot3?.pkmn?.id === undefined || pkmn[ team.slot3.pkmn?.id ].playerHp <= 0) &&
        (team?.slot2?.pkmn?.id === undefined || pkmn[ team.slot2.pkmn?.id ].playerHp <= 0) &&
        (team?.slot1?.pkmn?.id === undefined || pkmn[ team.slot1.pkmn?.id ].playerHp <= 0))
        {


        leaveCombat();

        if (saved.autoRefight == true) {
            if (areas[saved.currentArea].encounter!=true && saved.currentArea != areas.training.id && item.autoRefightTicket.got>0) item.autoRefightTicket.got--
            if (areas[saved.currentArea].encounter!=true && saved.currentArea != areas.training.id && item.autoRefightTicket.got<1) saved.autoRefight = false
        }

        }


}


document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
});



function returnPkmnTypes(id){
    let html = pkmn[id].type.filter(t => t != undefined).map(t => `<div style="background:${returnTypeColor(t)}">${format(t)}</div>`).join("")
    const aura = AURA[pkmn[id].rarity]
    if (aura) html += `<div class="aura-chip aura-${pkmn[id].rarity}" title="Causa ${Math.round((aura.deals-1)*100)}% mais dano e recebe ${Math.round((1-aura.takes)*100)}% menos">✦ ${aura.name}</div>`
    return html
}




function returnStatDotsBase(id, stat){
    const val = pkmn[id].bst[stat];
    const max = 6;
    const filled = Array(val).fill("★").map(star => `<span style="color:#29A1E5">${star}</span>`).join(" ");
    const empty  = Array(max - val).fill("·").map(dot => `<span>${dot}</span>`).join(" ");
    if (val === max) return filled;
    return `${filled}${empty ? ' ' + empty : ''}`;
}

function returnStatDots(id, stat){
    let val = pkmn[id].bst[stat];
    const max = 6;
    const pokemonNature = pkmn[id].nature;

    // Check if this stat is affected by nature
    let natureModifier = 0;
    natureModifier = natureMod(pokemonNature, stat);

    // Apply nature modifier to display value (without modifying original bst)
    val = val + natureModifier;

    // Clamp value between 0 and max
    val = Math.max(0, Math.min(max, val));

    if (val === 0) {
        return Array(max).fill('<span>·</span>').join("");
    }

    // Build the stars
    let stars = '';

    if (natureModifier !== 0 && val > 0) {
        // Regular stars (all but last)
        const regularStars = val > 1 ? Array(val - 1).fill('<span style="color:#29A1E5">★</span>').join("") : '';

        // Last star colored by nature
        const natureColor = natureModifier > 0 ? '#82dba4' : '#e060b6';
        const lastStar = `<span style="color:${natureColor}">★</span>`;

        stars = regularStars + lastStar;
    } else {
        // No nature modifier, all stars are blue
        stars = Array(val).fill('<span style="color:#29A1E5">★</span>').join("");
    }

    const empty = Array(max - val).fill('<span>·</span>').join("");

    if (val === max) return stars;
    return stars + empty;
}


function returnIVDots(id, stat){
    const val = Math.min(pkmn[id].ivs[stat],6);
    const max = 6;

    const filled = Array(val).fill('<span style="color:#F4607C">★</span>').join("");
    const empty  = Array(max - val).fill('<span>·</span>').join("");
    if (val === max) return filled;
    return filled + empty;
}


function returnItemLevel(id, mod) {

    let level;
    if (item[id].got >= 20) level = 5;
    else if (item[id].got >= 15) level = 4;
    else if (item[id].got >= 10) level = 3;
    else if (item[id].got >= 5) level = 2;
    else level = 1;

    if (mod == "left") {
        if (level === 5) return "(nível máximo)";

        let nextThreshold;
        if (level === 1) nextThreshold = 5;
        else if (level === 2) nextThreshold = 10;
        else if (level === 3) nextThreshold = 15;
        else if (level === 4) nextThreshold = 20;

        let left = nextThreshold - item[id].got;
        return `(faltam ${left} para o próximo nível)`;
    }

    if (mod == "stars") {
        if (level === 1) return `<span style="color:#4fffa7ff">✦</span>✦✦✦✦`;
        else if (level === 2) return `<span style="color:#4fffa7ff">✦✦</span>✦✦✦`;
        else if (level === 3) return `<span style="color:#4fffa7ff">✦✦✦</span>✦✦`;
        else if (level === 4) return `<span style="color:#4fffa7ff">✦✦✦✦</span>✦`;
        else if (level === 5) return `<span style="color:#4fffa7ff">✦✦✦✦✦</span>`;
    }

    return level;
}


function shouldCombatStop(){

    if (document.getElementById(`tooltipBackground`).style.display === "flex") return true
    if (document.getElementById(`pkmn-editor`).style.display === "flex") return true
    //if (document.getElementById(`team-menu`).style.display === "flex") return true
    //if (document.getElementById(`item-menu`).style.display === "flex") return true
    //if (document.getElementById(`pokedex-menu`).style.display === "flex") return true
    if (document.getElementById(`team-menu`).style.display === "flex") return true
    if (wildLevel===0 && !areas[saved.currentArea]?.isLegendsBattle) return true
    if (wildPkmnHp<0) return true
    if (saved.currentArea === undefined) return true
    return false

}
