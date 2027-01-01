// Chillmoon: laço do jogo e cálculo de dano.
const STEP = 1000 / 60;
let lastDeltaTime = performance.now();
let accumulator = 0;
const MAX_STEPS_PER_FRAME = 5000;


function gameLoop(now) {
    let delta = now - lastDeltaTime;
    lastDeltaTime = now;

    if (delta > 250) delta = 250;

    accumulator += delta;

    let stepsExecuted = 0;


    // FAST FORWARD AFK
    while (
        (accumulator >= STEP || afkSeconds > 0) &&
        stepsExecuted < MAX_STEPS_PER_FRAME
    ) {

        exploreCombatPlayer();
        exploreCombatWild();


        // Execute once per second (every 60 steps = 1000ms)
        if (afkSeconds > 0 && stepsExecuted % 60 === 0 && areas[saved.currentArea]?.timed) {
            updateRaidTimer();
        }


        // use logic time
        if (afkSeconds > 0) {
        if (shouldCombatStop()==false) afkSeconds -= STEP / 1000;
        if (afkSeconds < 0) afkSeconds = 0;
        } else {
            accumulator -= STEP;
        }

        stepsExecuted++;


    }

    requestAnimationFrame(gameLoop);
}


const statusBuffs = ['burn', 'freeze', 'confused', 'paralysis', 'poisoned', 'sleep', 'embargo'];


let exploreActiveMember = 'slot1'
let exploreCombatPlayerTurn = 1
let barProgressPlayer = 0;
let nextMoveBoxPlayer;
let nextMovePlayer;
let moveTimerPlayer;
let barPlayer;
let embargoSlot = 1;
let zCrystalTurn = 0

let lastCrossStab = undefined
const crossPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='white' fill-opacity='1'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`


function exploreCombatPlayer() {

    if (shouldCombatStop()) {
    //    requestAnimationFrame(exploreCombatPlayer)
        return;
    }

    let currentTurn = team[exploreActiveMember].turn

    //set parameters once
    if (nextMoveBoxPlayer != document.getElementById(`pkmn-movebox-slot${currentTurn}-team-${exploreActiveMember}`)) nextMoveBoxPlayer = document.getElementById(`pkmn-movebox-slot${currentTurn}-team-${exploreActiveMember}`);
    if (nextMovePlayer != nextMoveBoxPlayer?.dataset?.move) nextMovePlayer = nextMoveBoxPlayer?.dataset?.move;
    if (moveTimerPlayer != move[nextMovePlayer]?.timer) moveTimerPlayer = move[nextMovePlayer]?.timer;
    if (barPlayer != document.getElementById(`pkmn-movebox-slot${currentTurn}-team-${exploreActiveMember}-bar`)) barPlayer = document.getElementById(`pkmn-movebox-slot${currentTurn}-team-${exploreActiveMember}-bar`);

    //rotation reset
    if (currentTurn >= 5){
        team[exploreActiveMember].turn = 1;

        return;
    }

    // if it finds an undefined move
    if (!nextMovePlayer) {
        team[exploreActiveMember].turn++;
        lastCrossStab = undefined
        return;
    }


    //override battle timer (debug)
    if (saved.overrideBattleTimer != defaultPlayerMoveTimer && moveTimerPlayer != saved.overrideBattleTimer) moveTimerPlayer = saved.overrideBattleTimer


    //abilities

    if (testAbility(`active`, ability.prankster.id) && (move[nextMovePlayer].type == "dark" || move[nextMovePlayer].type == "ghost")) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.galeWings.id) && (move[nextMovePlayer].type == "flying" || move[nextMovePlayer].type == "bug")) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.neuroforce.id) && (move[nextMovePlayer].type == "psychic" || move[nextMovePlayer].type == "fairy")) moveTimerPlayer /= 1.5

    if (testAbility(`active`, ability.prankster.id) && testAbility(`active`, ability.gloomilate.id) && move[nextMovePlayer].type == "normal" ) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.galeWings.id) && testAbility(`active`, ability.aerilate.id) && move[nextMovePlayer].type == "normal" ) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.galeWings.id) && testAbility(`active`, ability.chrysilate.id) && move[nextMovePlayer].type == "normal" ) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.neuroforce.id) && testAbility(`active`, ability.espilate.id) && move[nextMovePlayer].type == "normal" ) moveTimerPlayer /= 1.5
    if (testAbility(`active`, ability.neuroforce.id) && testAbility(`active`, ability.pixilate.id) && move[nextMovePlayer].type == "normal" ) moveTimerPlayer /= 1.5


    if (testAbility(`active`, ability.cacophony.id) == true && move[nextMovePlayer].affectedBy?.includes(ability.cacophony.id) ) moveTimerPlayer /= 2
    if (testAbility(`active`, ability.cacophony.id) == "nerf" && move[nextMovePlayer].affectedBy?.includes(ability.cacophony.id) ) moveTimerPlayer /= 1.5

    if (testAbility(`active`, ability.dancer.id) == true && move[nextMovePlayer].affectedBy?.includes(ability.dancer.id) ) moveTimerPlayer /= 2
    if (testAbility(`active`, ability.dancer.id) == "nerf" && move[nextMovePlayer].affectedBy?.includes(ability.dancer.id) ) moveTimerPlayer /= 1.5


    if (testAbility(`active`, ability.windRider.id) == true && move[nextMovePlayer].affectedBy?.includes(ability.windRider.id) ) moveTimerPlayer /= 2
    if (testAbility(`active`, ability.windRider.id) == "nerf" && move[nextMovePlayer].affectedBy?.includes(ability.windRider.id) ) moveTimerPlayer /= 1.5

    if (testAbility(`active`, ability.iaido.id) == true && move[nextMovePlayer].affectedBy?.includes(ability.sharpness.id) ) moveTimerPlayer /= 2
    if (testAbility(`active`, ability.iaido.id) == "nerf" && move[nextMovePlayer].affectedBy?.includes(ability.sharpness.id) ) moveTimerPlayer /= 1.5


    if (team[exploreActiveMember].item == item.quickClaw.id && move[nextMovePlayer].affectedBy?.includes(ability.libero.id)) moveTimerPlayer /= item.quickClaw.power()
    if (team[exploreActiveMember].item == item.powerHerb.id && move[nextMovePlayer].power == 0) moveTimerPlayer /= item.powerHerb.power()

    if (areas[saved.currentArea].fieldEffect?.includes(field.averageTime.id)) {moveTimerPlayer = defaultPlayerMoveTimer}


    //buff modifiers
    if (team[exploreActiveMember].buffs?.paralysis > 0) moveTimerPlayer *=  1.75
    if (team[exploreActiveMember].buffs?.spedown1 > 0) moveTimerPlayer *= 1.5
    if (team[exploreActiveMember].buffs?.spedown2 > 0) moveTimerPlayer *= 1.75
    if (team[exploreActiveMember].buffs?.speup1 > 0) moveTimerPlayer /= 1.5
    if (team[exploreActiveMember].buffs?.speup2 > 0) moveTimerPlayer /= 1.75


    if (afkSeconds <= 0 && lastCrossStab!=undefined && lastCrossStab!=move[nextMovePlayer].type && /*pkmn[team[exploreActiveMember].pkmn.id].type.includes(move[nextMovePlayer].type) &&*/ move[nextMovePlayer].power>0 && barPlayer.style.backgroundImage != crossPattern && ( !testAbility(`active`, "ate") ||  move[nextMovePlayer].type!=="normal" ) ) barPlayer.style.backgroundImage = crossPattern


    /*if (afkSeconds > 0) { //afk time
        const increment = 100 / (
        (moveTimerPlayer * (Math.pow(0.9, pkmn[team[exploreActiveMember].pkmn.id].bst.spe) * Math.pow(0.95, pkmn[team[exploreActiveMember].pkmn.id].ivs.spe)))
        / (1000 / 60)
        );

        // Cada segundo AFK = 60 "ticks" de avance
        let ticks = afkSeconds * 60;

        // No pasarse del 100%
        const simulate = Math.min(ticks, Math.ceil((100 - barProgressPlayer) / increment));

        barProgressPlayer += simulate * increment;

        // Consumir segundos exactos en función de lo simulado
        afkSeconds -= simulate / 60;
    } else {
        barProgressPlayer += 100 * (team[exploreActiveMember].item == item.choiceScarf.id ? item.choiceScarf.power() : 1) / ((moveTimerPlayer * (Math.pow(0.9, pkmn[team[exploreActiveMember].pkmn.id].bst.spe) * Math.pow(0.95, pkmn[team[exploreActiveMember].pkmn.id].ivs.spe) )     ) / (1000 / 60));
        barPlayer.style.width = `${barProgressPlayer}%`;
    }*/

    if (afkSeconds > 0) { //afk time

    } else {
        barPlayer.style.width = `${barProgressPlayer}%`;
    }

    let speedStars = natureStars(pkmn[team[exploreActiveMember].pkmn.id], "spe")
    if (areas[saved.currentArea].id == areas.training.id) speedStars = returnDivisionStars(pkmn[team[exploreActiveMember].pkmn.id])


    let speedIvs = pkmn[team[exploreActiveMember].pkmn.id].ivs.spe
    if ( saved.gamemodIvs == true) speedIvs = 6

    if (areas[saved.currentArea].fieldEffect?.includes(field.trickField.id)) {speedStars = 7 - speedStars}
    if (saved.weatherTimer>0 && saved.weather=="trickRoom") {speedStars = 7 - speedStars}

        const scarf = team[exploreActiveMember].item == item.choiceScarf.id ? item.choiceScarf.power() : 1
        barProgressPlayer += 100 * scarf / ( (moveTimerPlayer * (Math.pow(0.9, speedStars) * Math.pow(0.95, speedIvs) )     ) / (1000 / 60));

    if (barProgressPlayer < 99) {
        //requestAnimationFrame(exploreCombatPlayer)
        return
    } else {

        barProgressPlayer = 0
        if (afkSeconds <= 0) voidAnimation(`pkmn-movebox-slot${currentTurn}-team-${exploreActiveMember}`, "moveboxFire 1 0.3s");

        team[exploreActiveMember].turn++;


        barPlayer.style.width = `0%`;

        //on move execution
        let totalPower = 0
        const attacker = pkmn[ team[exploreActiveMember].pkmn.id ]
        const defender = pkmn[ saved.currentPkmn ]


        let nextMove = move[nextMovePlayer]
        if (nextMove.id == move.sketch.id) nextMove =  move[ attacker.moves.slot1  ]
        if (nextMove.id == move.metronome.id) {
            const allMoves = []
            for (const moves in move){
                allMoves.push(move[moves].id)
            }

            const selectedMove = arrayPick(allMoves,1)
            console.info(`Metronome casts: `+format(selectedMove))
            nextMove =  move[ selectedMove  ]
        }
        if (nextMove.id == move.meFirst.id) nextMove =  move[ document?.getElementById(`pkmn-movebox-wild-1`).dataset.move  ]
        if (nextMove.id == move.embargo.id) embargoSlot = team[exploreActiveMember].turn -1


        if (nextMove.castEffect) nextMove.castEffect()


        let movePower = nextMove.power


        if (nextMove.powerMod) movePower *= nextMove.powerMod()


        //abilities
        if (testAbility(`active`, ability.technician.id) && movePower<=60 ) movePower *= 1.5

        if (testAbility(`active`, ability.ironFist.id) && nextMove.affectedBy?.includes(ability.ironFist.id) ) movePower *= 1.5
        if (testAbility(`active`, ability.strongJaw.id) && nextMove.affectedBy?.includes(ability.strongJaw.id) ) movePower *= 2
        if (testAbility(`active`, ability.toughClaws.id) && nextMove.affectedBy?.includes(ability.toughClaws.id) ) movePower *= 2
        if (testAbility(`active`, ability.sharpness.id) && nextMove.affectedBy?.includes(ability.sharpness.id) ) movePower *= 1.5
        if (testAbility(`active`, ability.megaLauncher.id) && nextMove.affectedBy?.includes(ability.megaLauncher.id) ) movePower *= 1.5
        if (testAbility(`active`, ability.metalhead.id) && nextMove.affectedBy?.includes(ability.metalhead.id) ) movePower *= 1.5


        if (testAbility(`active`, ability.reckless.id) && nextMove.timer>defaultPlayerMoveTimer ) movePower *= 1.5
        if (testAbility(`active`, ability.libero.id) && nextMove.timer<defaultPlayerMoveTimer ) movePower *= 2


        let multihit = 1
        if (nextMove.multihit) multihit = random(nextMove.multihit[0], nextMove.multihit[1])
        if (nextMove.multihit && testAbility(`active`, ability.skillLink.id)) multihit = nextMove.multihit[1]
        if (nextMove.multihit && team[exploreActiveMember].item == item.loadedDice.id) multihit = nextMove.multihit[1]
        movePower *= multihit


        let mimicHasBeenUsed = false
        if (nextMove.id == move.mimic.id) {
            nextMove = move[ document?.getElementById(`pkmn-movebox-wild-1`).dataset.move  ]
            movePower = move[ document?.getElementById(`pkmn-movebox-wild-1`).dataset.move  ].power
            mimicHasBeenUsed = true
        }

        if (team[exploreActiveMember].item == item.assaultVest.id && nextMove.power==0) nextMove = move.splash


        if (nextMove.split == 'physical') {


            let attackerStars = natureStars(attacker, "atk")
            if (areas[saved.currentArea].id == areas.training.id) attackerStars = returnDivisionStars(attacker, "atk")
            if (saved.weatherTimer>0 && saved.weather=="weirdRoom") attackerStars = Math.max(defender.bst.atk-2,1)

            let defenderStars = defender.bst.def
            if (areas[saved.currentArea].id == areas.training.id) defenderStars = returnDivisionStars(defender)
            //if (saved.weatherTimer>0 && saved.weather=="weirdRoom") defenderStars = Math.max(defenderStars-3,1)

            totalPower =
            ( movePower + Math.max(0, ( (attackerStars * 30) * Math.pow(1.1, attacker.ivs.atk) ) - (defenderStars * 30) )  )
            * ( 1+(attacker.level * 0.1) )
            * 1;

            if ( saved.gamemodIvs == true) {
            totalPower =
            ( movePower + Math.max(0, ( (attackerStars * 30) * Math.pow(1.1, 6) ) - (defenderStars * 30) )  )
            * ( 1+(attacker.level * 0.1) )
            * 1;
            }


        }


        if (nextMove.split == 'special') {

            let attackerStars = natureStars(attacker, "satk")
            if (areas[saved.currentArea].id == areas.training.id) attackerStars = returnDivisionStars(attacker, "satk")
            if (saved.weatherTimer>0 && saved.weather=="weirdRoom") attackerStars = Math.max(defender.bst.satk-2,1)

            let defenderStars = defender.bst.sdef
            if (areas[saved.currentArea].id == areas.training.id) defenderStars = returnDivisionStars(defender)
            //if (saved.weatherTimer>0 && saved.weather=="weirdRoom") defenderStars = Math.max(defenderStars-3,1)

            totalPower =
            ( movePower + Math.max(0, ( (attackerStars * 30) * Math.pow(1.1, attacker.ivs.satk) ) - (defenderStars * 30) )  )
            * ( 1+(attacker.level * 0.1) )
            * 1;

            if ( saved.gamemodIvs == true) {
            totalPower =
            ( movePower + Math.max(0, ( (attackerStars * 30) * Math.pow(1.1, 6) ) - (defenderStars * 30) )  )
            * ( 1+(attacker.level * 0.1) )
            * 1;
            }

        }


        //buffs
        if (nextMove.split == 'special') {
            if (team[exploreActiveMember].buffs?.satkup1 > 0) totalPower *=1.5
            if (team[exploreActiveMember].buffs?.satkup2 > 0) totalPower *=2

            if (team[exploreActiveMember].buffs?.satkdown1 > 0) totalPower /=1.5
            if (team[exploreActiveMember].buffs?.satkdown2 > 0) totalPower /=2

            if (team[exploreActiveMember].buffs?.poisoned > 0 && !testAbility(`active`, ability.guts.id) ) totalPower /=1.5


         if ( testAbility(`active`,  ability.unaware.id) == false ){

            if (wildBuffs.sdefup1 > 0) totalPower /=1.5
            if (wildBuffs.sdefup2 > 0) totalPower /=2

            if (wildBuffs.sdefdown1 > 0) totalPower *=1.5
            if (wildBuffs.sdefdown2 > 0) totalPower *=2

         }


        }

        if (nextMove.split == 'physical') {
            if (team[exploreActiveMember].buffs?.atkup1 > 0) totalPower *=1.5
            if (team[exploreActiveMember].buffs?.atkup2 > 0) totalPower *=2

            if (team[exploreActiveMember].buffs?.atkdown1 > 0) totalPower /=1.5
            if (team[exploreActiveMember].buffs?.atkdown2 > 0) totalPower /=2

            if (team[exploreActiveMember].buffs?.burn > 0 && !testAbility(`active`, ability.guts.id) ) totalPower /=1.5

         if ( testAbility(`active`,  ability.unaware.id ) == false ){

            if (wildBuffs.defup1 > 0) totalPower /=1.5
            if (wildBuffs.defup2 > 0) totalPower /=2

            if (wildBuffs.defdown1 > 0) totalPower *=1.5
            if (wildBuffs.defdown2 > 0) totalPower *=2


         }

        }


        let moveType = nextMove.type
        if (testAbility(`active`, ability.normalize.id) && moveType!=="normal") {moveType = "normal"; totalPower*=1.3}

        if (testAbility(`active`, ability.ferrilate.id) && moveType=="normal") {moveType = "steel"; totalPower*=1.3}
        if (testAbility(`active`, ability.glaciate.id) && moveType=="normal") {moveType = "ice"; totalPower*=1.3}
        if (testAbility(`active`, ability.terralate.id) && moveType=="normal") {moveType = "ground"; totalPower*=1.3}
        if (testAbility(`active`, ability.toxilate.id) && moveType=="normal") {moveType = "poison"; totalPower*=1.3}
        if (testAbility(`active`, ability.hydrolate.id) && moveType=="normal") {moveType = "water"; totalPower*=1.3}
        if (testAbility(`active`, ability.pyrolate.id) && moveType=="normal") {moveType = "fire"; totalPower*=1.3}
        if (testAbility(`active`, ability.chrysilate.id) && moveType=="normal") {moveType = "bug"; totalPower*=1.3}
        if (testAbility(`active`, ability.galvanize.id) && moveType=="normal") {moveType = "electric"; totalPower*=1.3}
        if (testAbility(`active`, ability.gloomilate.id) && moveType=="normal") {moveType = "dark"; totalPower*=1.3}
        if (testAbility(`active`, ability.espilate.id) && moveType=="normal") {moveType = "psychic"; totalPower*=1.3}
        if (testAbility(`active`, ability.aerilate.id) && moveType=="normal") {moveType = "flying"; totalPower*=1.3}
        if (testAbility(`active`, ability.pixilate.id) && moveType=="normal") {moveType = "fairy"; totalPower*=1.3}
        if (testAbility(`active`, ability.dragonMaw.id) && moveType=="normal") {moveType = "dragon"; totalPower*=1.3}
        if (testAbility(`active`, ability.verdify.id) && moveType=="normal") {moveType = "grass"; totalPower*=1.3}


        if (testAbility(`active`, ability.protean.id)) pkmn[team[exploreActiveMember].pkmn.id].type = [moveType]


        //stab
        let stabBonus = 1.5
        if (testAbility(`active`,  ability.adaptability.id )) stabBonus += 0.2
        if (attacker.type.length==1 ) stabBonus += 0.2

        if (attacker.type.includes(moveType)) totalPower *=stabBonus
        if (!attacker.type.includes(moveType) && team[exploreActiveMember].item?.split('Gem')[0] === moveType ) totalPower *=stabBonus //type gems


        if (areas[saved.currentArea].fieldEffect?.includes(field.wonderWard.id) && typeEffectiveness(moveType, pkmn[saved.currentPkmn].type) <= 1) totalPower *= 0.2


        //type effectiveness
        let typeMultiplier = typeEffectiveness(moveType, pkmn[saved.currentPkmn].type)


        if (areas[saved.currentArea].fieldEffect?.includes(field.ironBody.id) && typeEffectiveness(moveType, pkmn[saved.currentPkmn].type)>1) typeMultiplier = 1


        if ( testAbility(`active`, ability.scrappy.id) && pkmn[saved.currentPkmn].type.includes("ghost") && (moveType == 'fighting' || moveType == 'normal')  ) typeMultiplier=1
        if ( testAbility(`active`, ability.tintedLens.id) && (typeMultiplier <1 && typeMultiplier>0) ) typeMultiplier=1
        if ( testAbility(`active`, ability.noGuard.id) && typeMultiplier == 0 ) typeMultiplier=1

        if ( testAbility(`active`, ability.thousandArms.id)) typeMultiplier=1.5

        if (defender.temporalType) {
            if (typeEffectiveness(moveType, defender.temporalType)>1) typeMultiplier *= 1.25
            if (typeEffectiveness(moveType, defender.temporalType)<1) typeMultiplier *= 0.75
        }

        if ( nextMove.id == move.freezeDry.id && pkmn[saved.currentPkmn].type.includes("water") ) typeMultiplier *= 1.5

        if (totalPower > 0 && nextMove.power > 0) mostrarEficacia(typeMultiplier)


        totalPower *= typeMultiplier


        let crossPowerBonus = 1.3

        if ( testAbility(`active`, ability.ambidextrous.id)) crossPowerBonus+= 0.3
        if ( testAbility(`active`, ability.treasureOfRuin.id)) crossPowerBonus+= 0.5

        //on successful cross move
        if (lastCrossStab!=undefined && lastCrossStab!=move[nextMovePlayer].type && /*pkmn[team[exploreActiveMember].pkmn.id].type.includes(move[nextMovePlayer].type) &&*/ move[nextMovePlayer].power>0 && ( !testAbility(`active`, "ate") ||  move[nextMovePlayer].type!=="normal" ) ) {
            totalPower *= crossPowerBonus
            if (saved.weatherTimer>0 && saved.weather=="crossRoom") totalPower *= 1.3
        }

        if (nextMove.power>0) lastCrossStab = nextMove.type

        if (mimicHasBeenUsed==true) totalPower *= 2


        //items
        if (team[exploreActiveMember].item == item.blackBelt.id && moveType == 'fighting') totalPower *= item.blackBelt.power()
        if (team[exploreActiveMember].item == item.blackGlasses.id && moveType == 'dark') totalPower *= item.blackGlasses.power()
        if (team[exploreActiveMember].item == item.charcoal.id && moveType == 'fire') totalPower *= item.charcoal.power()
        if (team[exploreActiveMember].item == item.dragonFang.id && moveType == 'dragon') totalPower *= item.dragonFang.power()
        if (team[exploreActiveMember].item == item.fairyFeather.id && moveType == 'fairy') totalPower *= item.fairyFeather.power()
        if (team[exploreActiveMember].item == item.hardStone.id && moveType == 'rock') totalPower *= item.hardStone.power()
        if (team[exploreActiveMember].item == item.magnet.id && moveType == 'electric') totalPower *= item.magnet.power()
        if (team[exploreActiveMember].item == item.metalCoat.id && moveType == 'steel') totalPower *= item.metalCoat.power()
        if (team[exploreActiveMember].item == item.miracleSeed.id && moveType == 'grass') totalPower *= item.miracleSeed.power()
        if (team[exploreActiveMember].item == item.mysticWater.id && moveType == 'water') totalPower *= item.mysticWater.power()
        if (team[exploreActiveMember].item == item.neverMeltIce.id && moveType == 'ice') totalPower *= item.neverMeltIce.power()
        if (team[exploreActiveMember].item == item.poisonBarb.id && moveType == 'poison') totalPower *= item.poisonBarb.power()
        if (team[exploreActiveMember].item == item.sharpBeak.id && moveType == 'flying') totalPower *= item.sharpBeak.power()
        if (team[exploreActiveMember].item == item.silkScarf.id && moveType == 'normal') totalPower *= item.silkScarf.power()
        if (team[exploreActiveMember].item == item.silverPowder.id && moveType == 'bug') totalPower *= item.silverPowder.power()
        if (team[exploreActiveMember].item == item.softSand.id && moveType == 'ground') totalPower *= item.softSand.power()
        if (team[exploreActiveMember].item == item.spellTag.id && moveType == 'ghost') totalPower *= item.spellTag.power()
        if (team[exploreActiveMember].item == item.twistedSpoon.id && moveType == 'psychic') totalPower *= item.twistedSpoon.power()

        if (team[exploreActiveMember].item == item.lightClay.id) totalPower *= item.lightClay.power()
        if (team[exploreActiveMember].item == item.weaknessPolicy.id) totalPower *= item.weaknessPolicy.power()

        if (team[exploreActiveMember].item == item.flameOrb.id) {totalPower *= item.flameOrb.power(); moveBuff("wild",'burn',"self",2)}
        if (team[exploreActiveMember].item == item.toxicOrb.id) {totalPower *= item.toxicOrb.power(); moveBuff("wild",'poisoned',"self",2)}

        if (team[exploreActiveMember].item == item.choiceSpecs.id && nextMove.split == 'special') totalPower *= item.choiceSpecs.power()
        if (team[exploreActiveMember].item == item.choiceBand.id && nextMove.split == 'physical') totalPower *= item.choiceBand.power()

        if (team[exploreActiveMember].item == item.lifeOrb.id) totalPower *= item.lifeOrb.power()
        if (team[exploreActiveMember].item == item.muscleBand.id && nextMove.split == 'physical') totalPower *= item.muscleBand.power()
        if (team[exploreActiveMember].item == item.wiseGlasses.id && nextMove.split == 'special') totalPower *= item.wiseGlasses.power()
        if (team[exploreActiveMember].item == item.expertBelt.id && typeEffectiveness(moveType, pkmn[saved.currentPkmn].type) > 1) totalPower *= item.expertBelt.power()
        if (team[exploreActiveMember].item == item.ejectButton.id) totalPower *= item.ejectButton.power()
        if (team[exploreActiveMember].item == item.ejectPack.id) totalPower *= item.ejectPack.power()

        if (team[exploreActiveMember].item == item.loadedDice.id && nextMove.affectedBy?.includes(ability.skillLink.id)) totalPower *= item.loadedDice.power()
        if (team[exploreActiveMember].item == item.luckyPunch.id && nextMove.affectedBy?.includes(ability.ironFist.id)) totalPower *= item.luckyPunch.power()
        if (team[exploreActiveMember].item == item.metronome.id && nextMove.buildup !== undefined) totalPower *= item.metronome.power()
        if (team[exploreActiveMember].item == item.laggingTail.id && nextMove.affectedBy?.includes(ability.reckless.id)) totalPower *= item.laggingTail.power()

        if (team[exploreActiveMember].item?.endsWith('Gem')) totalPower *= item[team[exploreActiveMember].item].power()


        //held items w specific damage bonus
        if (item[team[exploreActiveMember].item]?.heldBonusPkmn && item[team[exploreActiveMember].item].heldBonusPkmn() == team[exploreActiveMember].pkmn.id) totalPower *= item[team[exploreActiveMember].item].heldBonusPower()

        if (nextMove.power === 0) totalPower = 0

        if (areas[saved.currentArea].id != areas.training.id && totalPower>0){
        if (team[exploreActiveMember].buffs?.confused>0 && rng(0.5)) totalPower = 1
        if (team[exploreActiveMember].buffs?.paralysis>0 && rng(0.25)) totalPower = 1
        if (team[exploreActiveMember].buffs?.freeze>0 ) totalPower = 1
        if (team[exploreActiveMember].buffs?.sleep>0 ) totalPower = 1
        }


        //abilities
        const below50hp = pkmn[team[exploreActiveMember].pkmn.id]?.playerHp < (pkmn[team[exploreActiveMember].pkmn.id]?.playerHpMax * 0.5);
        if (below50hp && testAbility(`active`, ability.overgrow.id) && moveType == 'grass' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.blaze.id) && moveType == 'fire' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.swarm.id) && moveType == 'bug' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.torrent.id) && moveType == 'water' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.bastion.id) && moveType == 'steel' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.average.id) && moveType == 'normal' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.resolve.id) && moveType == 'fighting' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.mistify.id) && moveType == 'psychic' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.hexerei.id) && moveType == 'ghost' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.glimmer.id) && moveType == 'fairy' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.skyward.id) && moveType == 'flying' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.draconic.id) && moveType == 'dragon' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.noxious.id) && moveType == 'poison' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.solid.id) && moveType == 'rock' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.rime.id) && moveType == 'ice' ) totalPower *= 1.3
        if (below50hp && testAbility(`active`, ability.voltage.id) && moveType == 'electric' ) totalPower *= 1.3

        if ( testAbility(`active`, ability.rivalry.id) && pkmn[saved.currentPkmn].type.some(t => pkmn[team[exploreActiveMember].pkmn.id].type.includes(t)) ) totalPower *= 1.5

        if (testAbility(`active`, ability.sheerForce.id) && nextMove.hitEffect && !nextMove.unaffectedBy?.includes(ability.sheerForce.id) ) totalPower *= 1.25

        if (testAbility(`active`, ability.hugePower.id) && nextMove.split == 'physical') totalPower *= 2

        if (testAbility(`active`, ability.toxicBoost.id) && team[exploreActiveMember].buffs?.poisoned>0 ) totalPower *= 1.2
        if (testAbility(`active`, ability.flareBoost.id) && team[exploreActiveMember].buffs?.burn>0 ) totalPower *= 1.2
        if (testAbility(`active`, ability.merciless.id) == true && statusBuffs.some(b => wildBuffs[b] > 0) ) totalPower *= 1.5
        if (testAbility(`active`, ability.merciless.id) == "nerf" && statusBuffs.some(b => wildBuffs[b] > 0) ) totalPower *= 1.35

        if (team[exploreActiveMember].item == undefined && testAbility(`active`,  ability.unburden.id )) team[exploreActiveMember].buffs.speup1 = 10


        if (testAbility(`active`, ability.supremeOverlord.id)) {
            let overlordBoost = 1
            for (const member in team) {
                if (team[member].pkmn==undefined) continue
                if (pkmn[team[member].pkmn.id].playerHp<=0) overlordBoost += 0.15
            }
            totalPower *= overlordBoost
        }

        if (testAbility(`active`, ability.gorillaTactics.id) == true) totalPower *= 1.5
        if (testAbility(`active`, ability.gorillaTactics.id) == "nerf") totalPower *= 1.35


        if ( ( testAbility(`active`,  ability.quarkDrive.id) && saved.weatherTimer>0 && saved.weather=="electricTerrain" )
        || ( testAbility(`active`,  ability.protosynthesis.id) && saved.weatherTimer>0 && saved.weather=="sunny" ) ){
            if (returnHighestStat(team[exploreActiveMember].pkmn)=="spe") moveBuff("wild",'speup1',"self")
            if (returnHighestStat(team[exploreActiveMember].pkmn)=="atk") moveBuff("wild",'atkup1',"self")
            if (returnHighestStat(team[exploreActiveMember].pkmn)=="def") moveBuff("wild",'defup1',"self")
            if (returnHighestStat(team[exploreActiveMember].pkmn)=="satk") moveBuff("wild",'satkup1',"self")
            if (returnHighestStat(team[exploreActiveMember].pkmn)=="sdef") moveBuff("wild",'sdefup1',"self")
        }

        if (testAbility(`active`, ability.parentalBond.id)) totalPower *= 1.5


        let zTotalPower = 0
        for (const member in team) {
            if (team[member].pkmn==undefined) continue
            if (testAbility(member, ability.soulAsterism.id) && moveType == 'ghost') totalPower *= 1.1
            if (testAbility(member, ability.darkAura.id) && moveType == 'dark') totalPower *= 1.1


            if (team[member].item && item[team[member].item].zType) {
                zCrystalTurn++


            //z move executed
            if (zCrystalTurn == item[team[member].item].power()){
                zCrystalTurn = 0


            if (afkSeconds<10){
            const heldItem = document.getElementById(`team-${member}-held-item`)
            heldItem.style.animation = 'none'
            void heldItem.offsetWidth
            heldItem.style.animation = 'z-move 0.3s 1'
            }


            const zUser = team[member].pkmn
            let zPower = 30
            let zTyping = item[team[member].item].zType

            let zSplit = `physical`
            let zPhysStars = natureStars(zUser, "atk")
            let zSpaStars = natureStars(zUser, "satk")

            if (zPhysStars<zSpaStars) zSplit = `special`
            if (zPhysStars==zSpaStars) zSplit = `random`


            if (zSplit == "physical" || (zSplit == "random" && rng(0.5)) ){
            zTotalPower =
            ( zPower + Math.max(0, ( (zUser.bst.atk * 30) * Math.pow(1.1, zUser.ivs.atk) ) - (defender.bst.def * 30) )  )
            * ( 1+(zUser.level * 0.1) )
            * 1;


            if (wildBuffs.defup1 > 0) zTotalPower /=1.5
            if (wildBuffs.defup2 > 0) zTotalPower /=2

            if (wildBuffs.defdown1 > 0) zTotalPower *=1.5
            if (wildBuffs.defdown2 > 0) zTotalPower *=2


            } else {
            zTotalPower =
            ( zPower + Math.max(0, ( (zUser.bst.satk * 30) * Math.pow(1.1, zUser.ivs.satk) ) - (defender.bst.sdef * 30) )  )
            * ( 1+(zUser.level * 0.1) )
            * 1;

            if (wildBuffs.sdefup1 > 0) zTotalPower /=1.5
            if (wildBuffs.sdefup2 > 0) zTotalPower /=2

            if (wildBuffs.sdefdown1 > 0) zTotalPower *=1.5
            if (wildBuffs.sdefdown2 > 0) zTotalPower *=2


            }

            zTotalPower *= 8

            if (zUser.type.includes(zTyping)) zTotalPower *= 1.5


            if (areas[saved.currentArea].fieldEffect?.includes(field.wonderWard.id) && typeEffectiveness(zTyping, pkmn[saved.currentPkmn].type) <= 1) zTotalPower *= 0.2


            let zTypeMultiplier = typeEffectiveness(zTyping, pkmn[saved.currentPkmn].type)
            if (areas[saved.currentArea].fieldEffect?.includes(field.ironBody.id) && typeEffectiveness(zTyping, pkmn[saved.currentPkmn].type)>1) zTypeMultiplier = 1

            zTotalPower *= zTypeMultiplier


            if (team[member].damageDealt==undefined||team[member].damageDealt==NaN) team[member].damageDealt = 0
            team[member].damageDealt += Math.min(zTotalPower, wildPkmnHp)


            if (zSplit == `random`) zTotalPower *= 1.25

            if (afkSeconds<10){
            console.info(`Z-move executed: Dealt ${zTotalPower.toFixed(0)} damage`)
            if (zUser.type.includes(zTyping)) console.info(`- Z-move stab multiplier: Yes (x1.5)`)
            if (zSplit == `random`) console.info(`- Z-move random split bonus: Yes (x1.25)`)
            console.info(`- Z-move enemy type multiplier: ${zTypeMultiplier}`)
            }

            }

            }

        }


        //weather

        if (saved.weatherTimer>0 && saved.weather=="sunny" && moveType == 'fire') totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="sunny" && moveType == 'water') totalPower /= 1.5
        if (saved.weatherTimer>0 && saved.weather=="rainy" && moveType == 'water') totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="rainy" && moveType == 'fire') totalPower /= 1.5
        if (saved.weatherTimer>0 && saved.weather=="sandstorm" && (moveType == 'rock' || moveType == 'ground') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="hail" &&  moveType == 'ice' ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="foggy" && (moveType == 'ghost' || moveType == 'dark') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="electricTerrain" && (moveType == 'electric' || moveType == 'steel') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="mistyTerrain" && (moveType == 'fairy' || moveType == 'psychic') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="grassyTerrain" && (moveType == 'grass' || moveType == 'bug') ) totalPower *= 1.5


        if (saved.weatherTimer>0 && saved.weather=="trickRoom") totalPower *= Math.pow(1.07,7 - pkmn[team[exploreActiveMember].pkmn.id].bst.spe)


        if (saved.weatherTimer>0){
        if (testAbility("active", ability.chlorophyll.id)  && saved.weather == "sunny") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.slushRush.id ) && saved.weather == "hail") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.swiftSwim.id ) && saved.weather == "rainy") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.sandRush.id)  && saved.weather == "sandstorm") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.moltShed.id)  && saved.weather == "grassyTerrain") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.faeRush.id)  && saved.weather == "mistyTerrain") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.hyperconductor.id)  && saved.weather == "electricTerrain") {moveBuff("wild",'speup1',"self")}
        if (testAbility("active", ability.intangible.id)  && saved.weather == "foggy") {moveBuff("wild",'speup1',"self")}

        if (testAbility("active", ability.solarPower.id ) && saved.weather == "sunny") {moveBuff("wild",'satkup1',"self")}
        if (testAbility("active", ability.iceBody.id ) && saved.weather == "hail") {moveBuff("wild",'defup1',"self")}
        if (testAbility("active", ability.rainDish.id ) && saved.weather == "rainy") {moveBuff("wild",'satkup1',"self")}
        if (testAbility("active", ability.sandForce.id ) && saved.weather == "sandstorm") {moveBuff("wild",'atkup1',"self")}
        }


        const hasAnyStatus = statusBuffs.some(
        buff => team[exploreActiveMember].buffs[buff] > 0
        );

        if (hasAnyStatus) {
        if (testAbility("active",  ability.marvelScale.id) ) moveBuff("wild",'defup1',"self")
        if (testAbility("active",  ability.livingShield.id) ) moveBuff("wild",'sdefup1',"self")
        if (testAbility("active",  ability.guts.id) ) moveBuff("wild",'atkup1',"self")
        if (testAbility("active",  ability.brittleArmor.id) ) moveBuff("wild",'satkup1',"self")
        }

        if (attacker.shiny==true) totalPower *= SHINY_POWER


        //fieldEffects
        if (areas[saved.currentArea].fieldEffect?.includes(field.serendipity.id) && nextMove.hitEffect) {nextMove.hitEffect("wild")}

        if (areas[saved.currentArea].fieldEffect?.includes(field.heavyWeather.id) && saved.weatherTimer>0) {
        if (saved.weather=="sunny" && !attacker.type.includes("fire") ) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="rainy" && !attacker.type.includes("water") ) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="sandstorm" && (!attacker.type.includes("rock") && !attacker.type.includes("ground"))) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="hail" && !attacker.type.includes("ice") ) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="foggy" && (!attacker.type.includes("ghost") && !attacker.type.includes("dark"))) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="electricTerrain" && (!attacker.type.includes("electric") && !attacker.type.includes("steel"))) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="mistyTerrain" && (!attacker.type.includes("fairy") && !attacker.type.includes("psychic"))) attacker.playerHp -= attacker.playerHpMax/15
        if (saved.weather=="grassyTerrain" && (!attacker.type.includes("grass") && !attacker.type.includes("bug"))) attacker.playerHp -= attacker.playerHpMax/15
        }


        if (areas[saved.currentArea].fieldEffect?.includes(field.weakeningCurse.id) && nextMove.split == 'physical') totalPower *= 0.5
        if (areas[saved.currentArea].fieldEffect?.includes(field.fatiguingCurse.id) && nextMove.split == 'special') totalPower *= 0.5


        if (team[exploreActiveMember].damageDealt==undefined||team[exploreActiveMember].damageDealt==NaN) team[exploreActiveMember].damageDealt = 0
        team[exploreActiveMember].damageDealt += Math.min(totalPower, wildPkmnHp)

        totalPower += zTotalPower

        if (saved.currentArea == areas.frontierBattleFactory.id) {

            let divisionMult = 1

            if (rotationFrontierCurrent == 1)  divisionMult = 1.25
            if (rotationFrontierCurrent == 3)  divisionMult = 0.75
            if (rotationFrontierCurrent == 4)  divisionMult = 0.5

            battleFactoryScore += Math.ceil(  (totalPower*divisionMult)  /100)


            if (battleFactoryScore>saved.maxFactoryScore) {
            saved.maxFactoryScore = battleFactoryScore
            document.getElementById(`factory-highest-score`).innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" fill-rule="evenodd" d="M5.25 4.593v8.903q.162-.053.34-.108c.761-.231 1.788-.488 2.66-.488c1.418 0 2.74.432 3.934.821l.049.016c1.245.406 2.358.763 3.517.763c.936 0 2.256-.36 3-.593V5.073c-.806.232-2.015.527-3 .527c-1.418 0-2.74-.432-3.934-.821l-.049-.016C10.522 4.357 9.41 4 8.25 4c-.652 0-1.51.178-2.248.375c-.287.076-.545.153-.752.218m0 10.488c.21-.075.479-.167.777-.258c.737-.224 1.586-.423 2.223-.423c1.16 0 2.272.357 3.517.763l.049.016c1.193.39 2.516.821 3.934.821c1.289 0 2.977-.507 3.648-.725c.522-.168.852-.653.852-1.177V4.759c0-.87-.85-1.448-1.642-1.208c-.781.237-1.99.549-2.858.549c-1.16 0-2.272-.357-3.517-.763l-.049-.016C10.991 2.931 9.668 2.5 8.25 2.5c-.858 0-1.874.222-2.635.425a21 21 0 0 0-1.337.408l-.021.008l-.006.002h-.002l.251.707l-.252-.706a.75.75 0 0 0-.498.706v16.7a.75.75 0 0 0 1.5 0z" clip-rule="evenodd"/><path fill="currentColor" d="M4.5 4.05s2.24-.8 3.75-.8c2.597 0 4.903 1.6 7.5 1.6c.99 0 2.295-.344 3.075-.581c.331-.1.675.145.675.49v9.339c0 .21-.132.399-.333.464c-.68.22-2.262.688-3.417.688c-2.597 0-4.903-1.6-7.5-1.6c-1.51 0-3.75.912-3.75.912z" opacity="0.5"/></svg>Highest Score: ${saved.maxFactoryScore}</div>`
            }
            document.getElementById(`factory-current-score`).innerHTML = `Score: ${battleFactoryScore}`
        }


        totalPower *= auraFactor(team[exploreActiveMember].pkmn.id, saved.currentPkmn);
        wildPkmnHp -= totalPower;


        if ( testAbility(`active`,  ability.magicGuard.id ) == false ){


        let dotDamage = 50
        if (areas[saved.currentArea]?.trainer || saved.currentArea == areas.frontierSpiralingTower.id) dotDamage = 12


        if (areas[saved.currentArea].id != areas.training.id) {


        if (team[exploreActiveMember].buffs?.burn>0 && !testAbility(`active`, ability.flareBoost.id)) {attacker.playerHp -=  attacker.playerHpMax/dotDamage;}
        if (team[exploreActiveMember].buffs?.poisoned>0  && !testAbility(`active`, ability.toxicBoost.id)) {attacker.playerHp -=  attacker.playerHpMax/dotDamage;}


        }


        }

        if (team[exploreActiveMember].item == item.lifeOrb.id) {attacker.playerHp -=  attacker.playerHpMax/12;}


        for (const i in team[exploreActiveMember].buffs){
            if (team[exploreActiveMember].buffs[i]>0) team[exploreActiveMember].buffs[i] -= 1
        }


        if (testAbility(`active`, ability.moody.id)) {
        let picked = arrayPick(["atkup2","satkup2","defup2","sdefup2","speup2"],2)

        if (testAbility(`active`, ability.stoned.id)) {
        team[exploreActiveMember].buffs[picked[0]] = 2
        team[exploreActiveMember].buffs[picked[1]] = 2
        } else {
        team[exploreActiveMember].buffs[picked[0]] = 1
        team[exploreActiveMember].buffs[picked[1]] = 1
        }

        }


        saved.weatherTimer--
        saved.weatherCooldown--


        for (let i = 0; i < multihit; i++) {

        if (!(team[exploreActiveMember].buffs?.freeze>0 || team[exploreActiveMember].buffs?.sleep>0)){
        if (testAbility(`active`,  ability.sheerForce.id ) == false || ( testAbility(`active`, ability.sheerForce.id ) && (totalPower==0 || nextMove.unaffectedBy?.includes(ability.sheerForce.id) )  )){
        if (nextMove.hitEffect && (typeEffectiveness(moveType, pkmn[saved.currentPkmn].type)!= 0 || totalPower==0 || testAbility(`active`,  ability.noGuard.id ))) {
            nextMove.hitEffect("wild")


            if (team[exploreActiveMember].item == item.luckyPunch.id && nextMove.affectedBy?.includes(ability.ironFist.id)) nextMove.hitEffect("wild")

            if (testAbility(`active`, ability.sereneGrace.id) && !nextMove.unaffectedBy?.includes(ability.sereneGrace.id) && nextMove.hitEffect) nextMove.hitEffect("wild")
            if (testAbility(`active`, ability.parentalBond.id) && !nextMove.unaffectedBy?.includes(ability.parentalBond.id) && nextMove.hitEffect) nextMove.hitEffect("wild")


        }
        }
        }


        }


        updateTeamBuffs()
        updateWildBuffs()
        updateWildPkmn();


        const fractionDamage = ( 100 + ((attacker.bst.hp * 30) * Math.pow(1.15, attacker.ivs.hp)) + ((attacker.bst.def * 15) * Math.pow(1.15, attacker.ivs.def)) + ((attacker.bst.sdef * 15) * Math.pow(1.15, attacker.ivs.sdef)) )
        let fatigueDamage = attacker.playerHpMax/fractionDamage

        if (team[exploreActiveMember].item == item.leftovers.id) fatigueDamage /= item.leftovers.power();

        if (testAbility(`active`, ability.stamina.id)) fatigueDamage /= 2;

        if (  saved.gamemodAfk == true) fatigueDamage /= 3


        if (areas[saved.currentArea]?.trainer || areas[saved.currentArea]?.type == "frontier") fatigueDamage = 0
        if (saved.currentArea == areas.training.id) fatigueDamage = 0


        if (saved.currentArea == areas.frontierBattleFactory.id) fatigueDamage = attacker.playerHpMax/15

        // Apply default fatigue multiplier (reduce fatigue by 25%)
        if (typeof testFatigueMultiplier === 'number') fatigueDamage *= testFatigueMultiplier

        attacker.playerHp -= fatigueDamage
        updateTeamPkmn()


        if (team[exploreActiveMember].turn>=5){
        if (team[exploreActiveMember].item == item.ejectButton.id) {team[exploreActiveMember].turn=1; switchMemberNext(); return}
        if (team[exploreActiveMember].item == item.ejectPack.id) {team[exploreActiveMember].turn=1; switchMemberNext(-1); return}
        }

    }

 //requestAnimationFrame(exploreCombatPlayer)
}


function typeEffectiveness(attacking, defending) {
  const effective = 1.5, resist = 0.5;
  const chart = {
    normal:  { rock: resist, ghost: 0, steel: resist },
    fire:    { fire: resist, water: resist, grass: effective, ice: effective, bug: effective, rock: resist, dragon: resist, steel: effective },
    water:   { fire: effective, water: resist, grass: resist, ground: effective, rock: effective, dragon: resist },
    electric:{ water: effective, electric: resist, grass: resist, ground: 0, flying: effective, dragon: resist },
    grass:   { fire: resist, water: effective, grass: resist, poison: resist, ground: effective, flying: resist, bug: resist, rock: effective, dragon: resist, steel: resist },
    ice:     { fire: resist, water: resist, grass: effective, ice: resist, ground: effective, flying: effective, dragon: effective, steel: resist },
    fighting:{ normal: effective, ice: effective, rock: effective, dark: effective, steel: effective, poison: resist, flying: resist, psychic: resist, bug: resist, fairy: resist, ghost: 0 },
    poison:  { grass: effective, fairy: effective, poison: resist, ground: resist, rock: resist, ghost: resist, steel: 0 },
    ground:  { fire: effective, electric: effective, grass: resist, poison: effective, flying: 0, bug: resist, rock: effective, steel: effective },
    flying:  { electric: resist, grass: effective, fighting: effective, bug: effective, rock: resist, steel: resist },
    psychic: { fighting: effective, poison: effective, psychic: resist, dark: 0, steel: resist },
    bug:     { fire: resist, grass: effective, fighting: resist, poison: resist, flying: resist, psychic: effective, ghost: resist, dark: effective, steel: resist, fairy: resist },
    rock:    { fire: effective, ice: effective, fighting: resist, ground: resist, flying: effective, bug: effective, steel: resist },
    ghost:   { normal: 0, psychic: effective, ghost: effective, dark: resist },
    dragon:  { dragon: effective, steel: resist, fairy: 0 },
    dark:    { fighting: resist, psychic: effective, ghost: effective, dark: resist, fairy: resist },
    steel:   { fire: resist, water: resist, electric: resist, ice: effective, rock: effective, steel: resist, fairy: effective },
    fairy:   { fire: resist, fighting: effective, poison: resist, dragon: effective, dark: effective, steel: resist }
  };

  let result = defending.reduce((mul, defType) => mul * (chart[attacking]?.[defType] ?? 1), 1);


  const noImmunities =
    saved.currentArea == areas.frontierSpiralingTower.id ||
    saved.currentArea == areas.training.id;

  const fieldNoMercyActive = areas[saved.currentArea]?.fieldEffect?.includes(
    field.noMercy.id,
  );
  //epic code by otpoke
  if (result == 0) {
    if (noImmunities || fieldNoMercyActive) {
      // For cases that immunity is overwritten with 0.5, recalc Type-Effectiveness instead of unconditionally setting to 0.5
      result = defending.reduce((mul, defType) => {
        let eff = chart[attacking]?.[defType] ?? 1;
        if (eff == 0) eff = 0.5;
        return mul * eff;
      }, 1);
    }
  }


  if (areas[saved.currentArea]?.fieldEffect?.includes(field.reverseField.id)) {
    if (result == 0.75) result = 1.25
    else if (result == 0.5) result = 1.5
    else if (result == 1.5) result = 0.75
    else if (result == 2.25) result = 0.5
    else if (result == 0.25) result = 2.25
  }


  return result
}


function typeWeak(myType1, myType2 = null, ranking = 1) { //ts was made by gpt ask him about it
  const allTypes = [
    'normal', 'fire', 'water', 'electric', 'grass', 'ice',
    'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
    'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
  ];

  const myTypes = myType2 ? [myType1, myType2] : [myType1];

  const typeScores = [];

  for (const enemyType of allTypes) {
    const damages = myTypes.map(type => typeEffectiveness(type, [enemyType]));
    const avgDamage = damages.reduce((a, b) => a + b, 0) / damages.length;
    const maxDamage = Math.max(...damages);
    const minDamage = Math.min(...damages);

    const enemyDamageToMe = typeEffectiveness(enemyType, myTypes);

    let score = 0;

    if (minDamage <= 0.5) {
      score -= 100;
    }

    if (avgDamage === 0) {
      score -= 2000;
    } else if (maxDamage >= 1.5) {
      score += 150 * avgDamage;
    } else if (avgDamage === 1) {
      score += 100;
    } else {
      score += 50 * avgDamage;
    }

    if (enemyDamageToMe === 0) {
      score += 200;
    } else if (enemyDamageToMe <= 0.5) {
      score += 150;
    } else if (enemyDamageToMe === 1) {
      score += 50;
    } else if (enemyDamageToMe >= 1.5) {
      score -= 150;
    }

    typeScores.push({
      type: enemyType,
      score: score,
      avgDamage: avgDamage,
      maxDamage: maxDamage,
      minDamage: minDamage,
      defensiveMultiplier: enemyDamageToMe
    });
  }

  typeScores.sort((a, b) => b.score - a.score);

  const index = ranking - 1;
  if (index >= 0 && index < typeScores.length) {
    return typeScores[index].type;
  }

  return null;
}


function returnTypeMultipliers(pkmn) {
    const types = [
        "normal","fire","water","electric","grass","ice","fighting","poison",
        "ground","flying","psychic","bug","rock","ghost","dragon","dark","steel","fairy"
    ];

    //array for sorting
    const multipliers = types.map(attackingType => {
        return {
            type: attackingType,
            multiplier: typeEffectiveness(attackingType, pkmn.type)
        };
    });

    multipliers.sort((a, b) => b.multiplier - a.multiplier);

    return multipliers.map(({type, multiplier}) => {
        if(multiplier === 1) return ''; //ignores neutral
        const color = returnTypeColor(type);
        return `<div style="
            background-color:${color};
            color:#fff;
            padding:4px 8px;
            margin:2px;
            border-radius:4px;
            display:inline-block;
        ">
            ${type} x${multiplier}
        </div>`;
    }).join('');
}




let exploreCombatWildTurn = 1
let barProgressWild = 0;
let nextMoveBoxWild;
let nextMoveWild;
let moveTimerWild;
let barWild;


function exploreCombatWild() {

    if (shouldCombatStop()) {
        //requestAnimationFrame(exploreCombatWild)
        return;
    }

    //set parameters once
    if (nextMoveBoxWild != document?.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}`)) nextMoveBoxWild = document?.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}`);
    if (nextMoveWild != nextMoveBoxWild?.dataset?.move) nextMoveWild = nextMoveBoxWild?.dataset?.move;
    if (moveTimerWild != move[nextMoveWild]?.timer) moveTimerWild = move[nextMoveWild]?.timer;
    if (barWild != document.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}-bar`)) barWild = document.getElementById(`pkmn-movebox-wild-${exploreCombatWildTurn}-bar`)

    //end of move rotation
    if (!nextMoveWild) {
        exploreCombatWildTurn = 1;
        //requestAnimationFrame(exploreCombatWild)
        return;
    }

    //override battle timer (debug)
    if (saved.overrideBattleTimer != defaultPlayerMoveTimer && moveTimerWild != saved.overrideBattleTimer) moveTimerWild = saved.overrideBattleTimer

    if (areas[saved.currentArea].fieldEffect?.includes(field.averageTime.id)) {moveTimerWild = defaultPlayerMoveTimer}


    //buff modifiers
    if (wildBuffs.paralysis > 0) moveTimerWild = move[nextMoveWild]?.timer * 1.75
    if (wildBuffs.spedown1 > 0) moveTimerWild = move[nextMoveWild]?.timer * 1.5
    if (wildBuffs.spedown2 > 0) moveTimerWild = move[nextMoveWild]?.timer * 1.75
    if (wildBuffs.speup1 > 0) moveTimerWild = move[nextMoveWild]?.timer / 1.5
    if (wildBuffs.speup2 > 0) moveTimerWild = move[nextMoveWild]?.timer / 1.75


    //afk time
    /*
    if (afkSeconds > 0) {
        const increment = 100 / (
        (moveTimerWild * Math.pow(0.9, pkmn[saved.currentPkmn].bst.spe))
        / (1000 / 60)
        );

        // Cada segundo AFK = 60 "ticks" de avance
        let ticks = afkSeconds * 60;

        // No pasarse del 100%
        const simulate = Math.min(ticks, Math.ceil((100 - barProgressWild) / increment));

        barProgressWild += simulate * increment;

        // Consumir segundos exactos en función de lo simulado
        afkSeconds -= simulate / 60;
    } else {
        barProgressWild += 100 / ((moveTimerWild * Math.pow(0.9, pkmn[saved.currentPkmn].bst.spe)) / (1000 / 60));
        barWild.style.width = `${barProgressWild}%`;
    }*/


    if (afkSeconds > 0) { //afk time

    } else {
        barWild.style.width = `${barProgressWild}%`;
    }

    let speedStars = pkmn[saved.currentPkmn].bst.spe
    if (areas[saved.currentArea].id == areas.training.id) speedStars = returnDivisionStars(pkmn[saved.currentPkmn])
    if (areas[saved.currentArea].fieldEffect?.includes(field.trickField.id)) {speedStars = 7 - speedStars}
    if (saved.weatherTimer>0 && saved.weather=="trickRoom") {speedStars = 7 - speedStars}

    barProgressWild += 100 / ((moveTimerWild * Math.pow(0.9, speedStars)) / (1000 / 60));


    if (barProgressWild < 99) {
        //requestAnimationFrame(exploreCombatWild)
        return
    } else {

        barProgressWild = 0
        if (afkSeconds <= 0) voidAnimation(`pkmn-movebox-wild-${exploreCombatWildTurn}`, "moveboxFire 1 0.3s");

        if (wildBuffs.embargo>0 && embargoSlot == (exploreCombatWildTurn)) {


        exploreCombatWildTurn++;
        if (exploreCombatWildTurn >= 5) exploreCombatWildTurn = 1;
        barWild.style.width = `0%`;

        return
        }


        exploreCombatWildTurn++;
        if (exploreCombatWildTurn >= 5) exploreCombatWildTurn = 1;
        barWild.style.width = `0%`;


        //move execution

        let totalPower = 0


        if (move[nextMoveWild].split == 'physical') {


            let attackerStars = pkmn[ saved.currentPkmn ].bst.atk
            if (areas[saved.currentArea].id == areas.training.id) attackerStars = returnDivisionStars(pkmn[ saved.currentPkmn ])
            //if (saved.weatherTimer>0 && saved.weather=="weirdRoom") attackerStars = Math.max(attackerStars-3,1)

            let defenderStars = natureStars(pkmn[ team[exploreActiveMember].pkmn.id ], "def")
            if (areas[saved.currentArea].id == areas.training.id) defenderStars = returnDivisionStars(pkmn[ saved.currentPkmn ])
            if (saved.weatherTimer>0 && saved.weather=="weirdRoom") defenderStars = Math.max(pkmn[ saved.currentPkmn ].bst.def-2,1)

            totalPower =
            ( move[nextMoveWild].power + Math.max(0, (attackerStars * 30) - (  (defenderStars * 30) * Math.pow(1.1, pkmn[ team[exploreActiveMember].pkmn.id ].ivs.def)  ) )  )
            * ( 1+(wildLevel * 0.1) )
            * 1;


            if ( saved.gamemodIvs == true) {
            totalPower =
            ( move[nextMoveWild].power + Math.max(0, (attackerStars * 30) - ( (defenderStars * 30 ) * Math.pow(1.1, 6)  ) )  )
            * ( 1+(wildLevel * 0.1) )
            * 1;
            }

        }

        if (move[nextMoveWild].split == 'special') {


            let attackerStars = pkmn[ saved.currentPkmn ].bst.satk
            if (areas[saved.currentArea].id == areas.training.id) attackerStars = returnDivisionStars(pkmn[ saved.currentPkmn ])
            //if (saved.weatherTimer>0 && saved.weather=="weirdRoom") attackerStars = Math.max(attackerStars-3,1)

            let defenderStars = natureStars(pkmn[ team[exploreActiveMember].pkmn.id ], "sdef")
            if (areas[saved.currentArea].id == areas.training.id) defenderStars = returnDivisionStars(pkmn[ saved.currentPkmn ])
            if (saved.weatherTimer>0 && saved.weather=="weirdRoom") defenderStars = Math.max(pkmn[ saved.currentPkmn ].bst.sdef-2,1)

            totalPower =
            ( move[nextMoveWild].power + Math.max(0, (attackerStars * 30) - (  (defenderStars * 30) * Math.pow(1.1, pkmn[ team[exploreActiveMember].pkmn.id ].ivs.sdef)  ) )  )
            * ( 1+(wildLevel * 0.1) )
            * 1;

            if ( saved.gamemodIvs == true) {
            totalPower =
            ( move[nextMoveWild].power + Math.max(0, (attackerStars * 30) - ( (defenderStars * 30 ) * Math.pow(1.1, 6)  ) )  )
            * ( 1+(wildLevel * 0.1) )
            * 1;
            }

        }


        //buffs
        if (move[nextMoveWild].split == 'special') {
            if (wildBuffs.satkup1 > 0) totalPower *=1.5
            if (wildBuffs.satkup2 > 0) totalPower *=2

            if (wildBuffs.satkdown1 > 0) totalPower /=1.5
            if (wildBuffs.satkdown2 > 0) totalPower /=2

            if (wildBuffs.poisoned > 0) totalPower /=1.5


            if (team[exploreActiveMember].buffs?.sdefup1 > 0) totalPower /=1.5
            if (team[exploreActiveMember].buffs?.sdefup2 > 0) totalPower /=2

            if (team[exploreActiveMember].buffs?.sdefdown1 > 0) totalPower *=1.5
            if (team[exploreActiveMember].buffs?.sdefdown2 > 0) totalPower *=2
        }

        if (move[nextMoveWild].split == 'physical') {
            if (wildBuffs.atkup1 > 0) totalPower *=1.5
            if (wildBuffs.atkup2 > 0) totalPower *=2

            if (wildBuffs.atkdown1 > 0) totalPower /=1.5
            if (wildBuffs.atkdown2 > 0) totalPower /=2

            if (wildBuffs.burn > 0) totalPower /=1.5


            if (team[exploreActiveMember].buffs?.defup1 > 0) totalPower /=1.5
            if (team[exploreActiveMember].buffs?.defup2 > 0) totalPower /=2

            if (team[exploreActiveMember].buffs?.defdown1 > 0) totalPower *=1.5
            if (team[exploreActiveMember].buffs?.defdown2 > 0) totalPower *=2
        }


        let superEffective = false
        if (typeEffectiveness(move[nextMoveWild].type, pkmn[team[exploreActiveMember].pkmn.id].type) > 1) superEffective = true

        //stab
        if (pkmn[saved.currentPkmn].type.includes(move[nextMoveWild].type)) totalPower *=1.5

        //type effectiveness
        let typeMultiplier = typeEffectiveness(move[nextMoveWild].type, pkmn[team[exploreActiveMember].pkmn.id].type)

        //numbers fresh out of my ass idk
        if (typeMultiplier==1.5 && testAbility(`active`,  ability.filter.id ) ) typeMultiplier = 1.25
        if (typeMultiplier==2.25 && testAbility(`active`,  ability.filter.id ) ) typeMultiplier = 1.65

        if (typeMultiplier>1 && move[nextMoveWild].power>0 && testAbility(`active`,  ability.angerPoint.id ) ) moveBuff("wild",'atkup2',"self")
        if (typeMultiplier>1 && move[nextMoveWild].power>0 && testAbility(`active`,  ability.justified.id ) ) moveBuff("wild",'satkup2',"self")
        if (typeMultiplier>1 && move[nextMoveWild].power>0 && team[exploreActiveMember].item == item.weaknessPolicy.id ) moveBuff("wild",'speup1',"self",8)


        if (saved.weatherTimer>0 && saved.weather=="lightScreen" && typeMultiplier>1) typeMultiplier = 1
        if (testAbility(`active`,  ability.shieldsDown.id ) && typeMultiplier>1) typeMultiplier = 1


        totalPower *= typeMultiplier


        if (team[exploreActiveMember].item == item.occaBerry.id && move[nextMoveWild].type == 'fire' && superEffective) {totalPower /= (item.occaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.passhoBerry.id && move[nextMoveWild].type == 'water' && superEffective) {totalPower /= (item.passhoBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.wacanBerry.id && move[nextMoveWild].type == 'electric' && superEffective) {totalPower /= (item.wacanBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.rindoBerry.id && move[nextMoveWild].type == 'grass' && superEffective) {totalPower /= (item.rindoBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.yacheBerry.id && move[nextMoveWild].type == 'ice' && superEffective) {totalPower /= (item.yacheBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.chopleBerry.id && move[nextMoveWild].type == 'fighting' && superEffective) {totalPower /= (item.chopleBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.kebiaBerry.id && move[nextMoveWild].type == 'poison' && superEffective) {totalPower /= (item.kebiaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.shucaBerry.id && move[nextMoveWild].type == 'ground' && superEffective) {totalPower /= (item.shucaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.cobaBerry.id && move[nextMoveWild].type == 'flying' && superEffective) {totalPower /= (item.cobaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.payapaBerry.id && move[nextMoveWild].type == 'psychic' && superEffective) {totalPower /= (item.payapaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.tangaBerry.id && move[nextMoveWild].type == 'bug' && superEffective) {totalPower /= (item.tangaBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.chartiBerry.id && move[nextMoveWild].type == 'rock' && superEffective) {totalPower /= (item.chartiBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.kasibBerry.id && move[nextMoveWild].type == 'ghost' && superEffective) {totalPower /= (item.kasibBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.habanBerry.id && move[nextMoveWild].type == 'dragon' && superEffective) {totalPower /= (item.habanBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.colburBerry.id && move[nextMoveWild].type == 'dark' && superEffective) {totalPower /= (item.colburBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.babiriBerry.id && move[nextMoveWild].type == 'steel' && superEffective) {totalPower /= (item.babiriBerry.power() /100) +1}
        if (team[exploreActiveMember].item == item.roseliBerry.id && move[nextMoveWild].type == 'fairy' && superEffective) {totalPower /= (item.roseliBerry.power() /100) +1}

        if (team[exploreActiveMember].item == item.eviolite.id && pkmn[team[exploreActiveMember].pkmn.id].evolve !== undefined && ( pkmn[team[exploreActiveMember].pkmn.id].evolve()[1].pkmn.id.slice(0, 4) !== "mega" || team[exploreActiveMember].pkmn.id == pkmn.bayleef.id) )
        {totalPower /= item.eviolite.power();}

        if (team[exploreActiveMember].item == item.assaultVest.id) totalPower /= item.assaultVest.power();

        if (team[exploreActiveMember].item == item.mentalHerb.id) totalPower /= item.mentalHerb.power()
        if (team[exploreActiveMember].item == item.heavyDutyBoots.id) totalPower /= item.heavyDutyBoots.power()

        if (move[nextMoveWild].power === 0) totalPower = 0

        if (wildBuffs.confused>0 && rng(0.5)) totalPower = 0
        if (wildBuffs.paralysis>0 && rng(0.25)) totalPower = 0
        if (wildBuffs.freeze>0 ) totalPower = 0
        if (wildBuffs.sleep>0 ) totalPower = 0


        //abilities
        if (testAbility(`active`,  ability.grabGuard.id ) && move[nextMoveWild].type == 'fighting') totalPower /= 2
        if (testAbility(`active`,  ability.waterGuard.id ) && move[nextMoveWild].type == 'water') totalPower /= 2
        if (testAbility(`active`,  ability.flameGuard.id ) && move[nextMoveWild].type == 'fire') totalPower /= 2
        if (testAbility(`active`,  ability.curseGuard.id ) && move[nextMoveWild].type == 'ghost') totalPower /= 2
        if (testAbility(`active`,  ability.poisonGuard.id ) && move[nextMoveWild].type == 'poison') totalPower /= 2
        if (testAbility(`active`,  ability.iceGuard.id ) && move[nextMoveWild].type == 'ice') totalPower /= 2
        if (testAbility(`active`,  ability.psychicGuard.id ) && move[nextMoveWild].type == 'psychic') totalPower /= 2
        if (testAbility(`active`,  ability.fairyGuard.id ) && move[nextMoveWild].type == 'fairy') totalPower /= 2
        if (testAbility(`active`,  ability.leafGuard.id ) && move[nextMoveWild].type == 'grass') totalPower /= 2
        if (testAbility(`active`,  ability.plainGuard.id ) && move[nextMoveWild].type == 'normal') totalPower /= 2
        if (testAbility(`active`,  ability.sinisterGuard.id ) && move[nextMoveWild].type == 'dark') totalPower /= 2
        if (testAbility(`active`,  ability.steelGuard.id ) && move[nextMoveWild].type == 'steel') totalPower /= 2
        if (testAbility(`active`,  ability.dragonGuard.id ) && move[nextMoveWild].type == 'dragon') totalPower /= 2
        if (testAbility(`active`,  ability.rockGuard.id ) && move[nextMoveWild].type == 'rock') totalPower /= 2
        if (testAbility(`active`,  ability.groundGuard.id ) && move[nextMoveWild].type == 'ground') totalPower /= 2
        if (testAbility(`active`,  ability.flyingGuard.id ) && move[nextMoveWild].type == 'flying') totalPower /= 2
        if (testAbility(`active`,  ability.bugGuard.id ) && move[nextMoveWild].type == 'bug') totalPower /= 2

        let nullified = false

        if (testAbility(`active`,  ability.voltAbsorb.id  )&& move[nextMoveWild].type == 'electric') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.waterAbsorb.id ) && move[nextMoveWild].type == 'water') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.flareAbsorb.id ) && move[nextMoveWild].type == 'fire') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.curseAbsorb.id  )&& move[nextMoveWild].type == 'ghost') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.poisonAbsorb.id  )&& move[nextMoveWild].type == 'poison') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.frostAbsorb.id  )&& move[nextMoveWild].type == 'ice') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.psychicAbsorb.id  )&& move[nextMoveWild].type == 'psychic') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.lightAbsorb.id  )&& move[nextMoveWild].type == 'fairy') {totalPower = 0; nullified = true}
        if (testAbility(`active`,  ability.growthAbsorb.id  )&& move[nextMoveWild].type == 'grass') {totalPower = 0; nullified = true}


        if (testAbility(`active`,  ability.flashElectro.id  )&& move[nextMoveWild].type == 'electric') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashAqua.id ) && move[nextMoveWild].type == 'water') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashPyro.id ) && move[nextMoveWild].type == 'fire') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashUmbra.id  )&& move[nextMoveWild].type == 'ghost') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashVenum.id  )&& move[nextMoveWild].type == 'poison') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashCryo.id  )&& move[nextMoveWild].type == 'ice') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashPsycha.id  )&& move[nextMoveWild].type == 'psychic') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashFae.id  )&& move[nextMoveWild].type == 'fairy') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}
        if (testAbility(`active`,  ability.flashHerba.id  )&& move[nextMoveWild].type == 'grass') {totalPower = 0; moveBuff("wild",'speup1',"self"); nullified = true}

        if (testAbility(`active`,  ability.static.id ) && rng(0.15)) moveBuff("wild","paralysis")
        if (testAbility(`active`,  ability.flameBody.id ) && rng(0.15)) moveBuff("wild","burn")
        if (testAbility(`active`,  ability.poisonPoint.id ) && rng(0.15)) moveBuff("wild","poisoned")
        if (testAbility(`active`,  ability.strangeCharm.id  )&& rng(0.15)) moveBuff("wild","confused")
        if (testAbility(`active`,  ability.effectSpore.id ) && rng(0.05)) moveBuff("wild","sleep")
        if (testAbility(`active`,  ability.glacialBody.id ) && rng(0.05)) moveBuff("wild","freeze")

        if (testAbility(`active`,  ability.gooey.id )) moveBuff("wild","spedown1")

        const below50hp = pkmn[team[exploreActiveMember].pkmn.id]?.playerHp < (pkmn[team[exploreActiveMember].pkmn.id]?.playerHpMax * 0.5);
        if (!below50hp && testAbility(`active`,  ability.multiscale.id )) totalPower /= 2

        if (testAbility(`active`,  ability.levitate.id ) && move[nextMoveWild].type==="ground") totalPower = 0
        if (testAbility(`active`,  ability.thickFat.id ) && (move[nextMoveWild].type==="fire" || move[nextMoveWild].type==="ice") ) totalPower /= 2

        for (const slot in team){
            if (testAbility(slot, ability.purifyingSalt.id) && move[nextMoveWild].type == 'ghost' ) totalPower /= 1.25
        }

        //weather

        if (saved.weatherTimer>0 && saved.weather=="sunny" && move[nextMoveWild].type == 'fire') totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="sunny" && move[nextMoveWild].type == 'water') totalPower /= 1.5
        if (saved.weatherTimer>0 && saved.weather=="rainy" && move[nextMoveWild].type == 'water') totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="rainy" && move[nextMoveWild].type == 'fire') totalPower /= 1.5
        if (saved.weatherTimer>0 && saved.weather=="sandstorm" && (move[nextMoveWild].type == 'rock' || move[nextMoveWild].type == 'ground') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="hail" &&  move[nextMoveWild].type == 'ice' ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="foggy" && (move[nextMoveWild].type == 'ghost' || move[nextMoveWild].type == 'dark') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="electricTerrain" && (move[nextMoveWild].type == 'electric' || move[nextMoveWild].type == 'steel') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="mistyTerrain" && (move[nextMoveWild].type == 'fairy' || move[nextMoveWild].type == 'psychic') ) totalPower *= 1.5
        if (saved.weatherTimer>0 && saved.weather=="grassyTerrain" && (move[nextMoveWild].type == 'grass' || move[nextMoveWild].type == 'bug') ) totalPower *= 1.5

        if (saved.weatherTimer>0 && saved.weather=="trickRoom" ) totalPower *= Math.pow(1.07,7 - pkmn[saved.currentPkmn].bst.spe)


        if (testAbility(`active`,  ability.wonderGuard.id) && typeMultiplier<=1) totalPower*=0.2


        totalPower *= auraFactor(saved.currentPkmn, team[exploreActiveMember].pkmn.id) * enemyDamageFactor(areas[saved.currentArea]);
        pkmn[ team[exploreActiveMember].pkmn.id ].playerHp -= totalPower;

        let dotDamage = 5
        if (areas[saved.currentArea]?.trainer || saved.currentArea == areas.frontierSpiralingTower.id || saved.currentArea == areas.training.id) dotDamage = 12
        if (areas[saved.currentArea]?.encounter) dotDamage = 100
        if (areas[saved.currentArea]?.difficulty >= tier4difficulty) dotDamage = 150
        if (areas[saved.currentArea]?.difficulty >= tier4difficulty && areas[saved.currentArea]?.type == "dimension") dotDamage = 200
        if (areas[saved.currentArea]?.difficulty >= tier4difficulty && areas[saved.currentArea]?.type == "dimension" &&  (   areas[saved.currentArea]?.tier == 3 || areas[saved.currentArea]?.tier == 4    )) dotDamage = 400


        if (wildBuffs.burn>0 && testAbility("active",  ability.scorch.id) == true ) dotDamage /= 2
        if (wildBuffs.burn>0 && testAbility("active",  ability.scorch.id) == "nerf" ) dotDamage /= 1.5

        if (wildBuffs.poisoned>0 && testAbility("active",  ability.corrosion.id) == true ) dotDamage /= 2
        if (wildBuffs.poisoned>0 && testAbility("active",  ability.corrosion.id) == "nerf" ) dotDamage /= 1.5


        if (saved.currentArea == areas.frontierBattleFactory.id){ wildBuffs.poisoned = 0; wildBuffs.burn = 0; }


        if (wildBuffs.burn>0 ) team[exploreActiveMember].damageDealt +=  Math.min(wildPkmnHpMax/dotDamage)
        if (wildBuffs.poisoned>0 ) team[exploreActiveMember].damageDealt +=  Math.min(wildPkmnHpMax/dotDamage)

        if (wildBuffs.burn>0 ) {wildPkmnHp -=  wildPkmnHpMax/dotDamage ; updateWildPkmn()}
        if (wildBuffs.poisoned>0 ) {wildPkmnHp -=  wildPkmnHpMax/dotDamage ; updateWildPkmn()}

        for (const buff in wildBuffs){
            if ( wildBuffs[buff]>0) wildBuffs[buff]--
        }

        if (wildBuffs.freeze==0 && wildBuffs.sleep==0 ){
        if (move[nextMoveWild].hitEffect && nullified == false && ( typeEffectiveness(move[nextMoveWild].type, pkmn[team[exploreActiveMember].pkmn.id].type)!= 0 || totalPower==0 ) ) move[nextMoveWild].hitEffect("player")
        }

        //can be optimised
        updateWildBuffs()
        updateTeamBuffs()
        updateTeamPkmn()
    }

 //requestAnimationFrame(exploreCombatWild)
}
