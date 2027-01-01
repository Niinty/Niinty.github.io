// PokeChill: Item database and held-item definitions.
const item = {}

item.blackBelt = {
    subtitle: `(Fighting)`,
    type: "held",
     evo: true,
    info: function() {return `If equipped: Boosts Fighting-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.blackGlasses = {
    subtitle: `(Dark)`,
    type: "held",
    info: function() {return `If equipped: Boosts Dark-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.charcoal = {
    subtitle: `(Fire)`,
    type: "held",
    info: function() {return `If equipped: Boosts Fire-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.dragonFang = {
    subtitle: `(Dragon)`,
    type: "held",
    evo: true,
    info: function() {return `If equipped: Boosts Dragon-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.fairyFeather = {
    subtitle: `(Fairy)`,
    type: "held",
    info: function() {return `If equipped: Boosts Fairy-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.hardStone = {
    subtitle: `(Rock)`,
    type: "held",
    info: function() {return `If equipped: Boosts Rock-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.magnet = {
    subtitle: `(Electric)`,
    type: "held",
    info: function() {return `If equipped: Boosts Electric-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.metalCoat = {
    subtitle: `(Steel)`,
    type: "held",
    evo: true,
    info: function() {return `If equipped: Boosts Steel-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.miracleSeed = {
    subtitle: `(Grass)`,
    type: "held",
    info: function() {return `If equipped: Boosts Grass-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.mysticWater = {
    subtitle: `(Water)`,
    type: "held",
    info: function() {return `If equipped: Boosts Water-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.neverMeltIce = {
    subtitle: `(Ice)`,
    type: "held",
    info: function() {return `If equipped: Boosts Ice-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.poisonBarb = {
    subtitle: `(Poison)`,
    type: "held",
    info: function() {return `If equipped: Boosts Poison-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.sharpBeak = {
    subtitle: `(Flying)`,
    type: "held",
    info: function() {return `If equipped: Boosts Flying-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.silkScarf = {
    subtitle: `(Normal)`,
    type: "held",
    info: function() {return `If equipped: Boosts Normal-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.silverPowder = {
    subtitle: `(Bug)`,
    type: "held",
    info: function() {return `If equipped: Boosts Bug-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.softSand = {
    subtitle: `(Ground)`,
    type: "held",
    info: function() {return `If equipped: Boosts Ground-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.spellTag = {
    subtitle: `(Ghost)`,
    type: "held",
    info: function() {return `If equipped: Boosts Ghost-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.twistedSpoon = {
    subtitle: `(Psychic)`,
    type: "held",
    info: function() {return `If equipped: Boosts Psychic-type move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.eviolite = {
    type: "held",
    info: function() {return `If equipped: If the Pokémon is not fully evolved, reduces damage taken by x${this.power().toFixed(2)}. Does not apply to final-stage Pokémon that have a Mega Evolution`},
    power : function() { return 1+(returnItemLevel(this.id)/5)}
}

item.lightClay = {
    type: "held",
    info: function() {return `If equipped: Extends positive buffs used by 1 turn and boosts damage dealt by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.06*returnItemLevel(this.id))}
}

item.mentalHerb = {
    type: "held",
    info: function() {return `If equipped: Shortens debuffs received by 1 turn and reduces damage taken by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.06*returnItemLevel(this.id))}
}

item.flameOrb = {
    type: "held",
    info: function() {return `If equipped: Boosts the user's damage by x${this.power().toFixed(2)}, but causes ${tagBurn}`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.toxicOrb = {
    type: "held",
    info: function() {return `If equipped: Boosts the user's damage by x${this.power().toFixed(2)}, but causes ${tagPoisoned}`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.choiceBand = {
    type: "held",
    info: function() {return `If equipped: Boosts the user's Attack by x${this.power().toFixed(2)}, but prevents switching`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.choiceSpecs = {
    type: "held",
    info: function() {return `If equipped: Boosts the user's Sp. Atk by x${this.power().toFixed(2)}, but prevents switching`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.lifeOrb = {
    type: "held",
    info: function() {return `If equipped: Boosts the user's damage by x${this.power().toFixed(2)}, but loses 1/12 of max HP each turn`},
    power : function() { return 1+(0.2*returnItemLevel(this.id))}
}

item.muscleBand = {
    type: "held",
    info: function() {return `If equipped: Boosts physical move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}
item.wiseGlasses = {
    type: "held",
    info: function() {return `If equipped: Boosts special move damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}
item.expertBelt = {
    type: "held",
    info: function() {return `If equipped: Super effective moves deal x${this.power().toFixed(2)} damage`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}
item.choiceScarf = {
    type: "held",
    info: function() {return `If equipped: Boosts attack speed by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.assaultVest = {
    type: "held",
    info: function() {return `If equipped: Boosts overall defense by x${this.power().toFixed(2)}, but the user can't use moves with 0 power`},
    power : function() { return 1+(0.2*returnItemLevel(this.id))}
}

item.clearAmulet = {
    type: "held",
    info: function() {return `If equipped: Shortens debuffs received by ${Math.floor(this.power())} turns`},
    power : function() { return 0.5+(0.5*returnItemLevel(this.id))}
}

item.ejectPack = {
    type: "held",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)}, but once all the user's moves are used, switches to the previous team member`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.ejectButton = {
    type: "held",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)}, but once all the user's moves are used, switches to the next team member`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.quickClaw = {
    type: "held",
    info: function() {return `If equipped: Moves that attack faster than normal run x${this.power().toFixed(2)} faster`},
    power : function() { return 1+(0.15*returnItemLevel(this.id))}
}

item.loadedDice = {
    type: "held",
    info: function() {return `If equipped: Multi-hit moves always hit the maximum number of times and deal x${this.power().toFixed(2)} more damage`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.metronome = {
    type: "held",
    info: function() {return `If equipped: Moves that grow stronger with more stacks deal x${this.power().toFixed(2)} more damage`},
    power : function() { return 1+(0.2*returnItemLevel(this.id))}
}

item.powerHerb = {
    type: "held",
    info: function() {return `If equipped: Moves with 0 power run x${this.power().toFixed(2)} faster`},
    power : function() { return 1+(0.2*returnItemLevel(this.id))}
}

item.luckyPunch = {
    type: "held",
    info: function() {return `If equipped: Moves affected by Iron Fist deal x${this.power().toFixed(2)} more damage, and their secondary effects trigger twice`},
    power : function() { return 1.1+(0.15*returnItemLevel(this.id))}
}

item.laggingTail = {
    type: "held",
    info: function() {return `If equipped: Moves that attack slower than normal deal x${this.power().toFixed(2)} more damage`},
    power : function() { return 1.1+(0.15*returnItemLevel(this.id))}
}

item.weaknessPolicy = {
    type: "held",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and raises Speed by 50% for 8 turns when hit by a Super Effective move`},
    power : function() { return 1+(0.06*returnItemLevel(this.id))}
}

item.heavyDutyBoots = {
    type: "held",
    info: function() {return `If equipped: Prevents Stealth Rock field damage and reduces damage taken by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.06*returnItemLevel(this.id))}
}

item.leftovers = {
    type: "held",
    info: function() {return `If equipped: Reduces the user's fatigue damage by x${this.power().toFixed(2)}`},
    power : function() { return 1+(0.2*returnItemLevel(this.id))}
}



item.bugGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Bug-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.darkGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Dark-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.dragonGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Dragon-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.electricGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Electric-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.fairyGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Fairy-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.fightingGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Fighting-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.fireGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Fire-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.flyingGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Flying-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.ghostGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Ghost-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.grassGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Grass-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.groundGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Ground-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.iceGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Ice-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.normalGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Normal-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.poisonGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Poison-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.psychicGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Psychic-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.rockGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Rock-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.steelGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Steel-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}

item.waterGem = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: Boosts damage dealt by x${this.power().toFixed(2)} and lets Water-type moves receive STAB`},
    power : function() { return 1+(0.1*returnItemLevel(this.id))}
}













item.luckIncense = {
    type: "held",
    info: function() {return `If equipped: Increases rare item drop weight by ${this.power()}%. Always applies to everyone, no matter who holds it`},
    power : function() { return 0.5+(0.5*returnItemLevel(this.id))}
}

item.pureIncense = {
    type: "held",
    info: function() {return `If equipped: Increases rare Pokémon weight by ${this.power()}%. Always applies to everyone, no matter who holds it`},
    power : function() { return 0.5+(0.5*returnItemLevel(this.id))}
}

item.luckyEgg = {
    type: "held",
    info: function() {return `If equipped: Increases experience gained by the Pokémon by ${this.power()}%`},
    power : function() { return 40+(10*returnItemLevel(this.id))}
}

item.shinyCharm = {
    type: "held",
    info: function() {return `If equipped: Increases the chance of finding a shiny wild Pokémon by ${this.power()}%. Always applies to everyone, no matter who holds it`},
    power : function() { return 0+(10*returnItemLevel(this.id))}
}


item.occaBerry = {
    subtitle: `(Fire)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Fire-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.passhoBerry = {
    subtitle: `(Water)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Water-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.wacanBerry = {
    subtitle: `(Electric)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Electric-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.rindoBerry = {
    subtitle: `(Grass)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Grass-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.yacheBerry = {
    subtitle: `(Ice)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Ice-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.chopleBerry = {
    subtitle: `(Fighting)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Fighting-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.kebiaBerry = {
    subtitle: `(Poison)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Poison-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.shucaBerry = {
    subtitle: `(Ground)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Ground-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.cobaBerry = {
    subtitle: `(Flying)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Flying-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.payapaBerry = {
    subtitle: `(Psychic)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Psychic-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.tangaBerry = {
    subtitle: `(Bug)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Bug-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.chartiBerry = {
    subtitle: `(Rock)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Rock-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.kasibBerry = {
    subtitle: `(Ghost)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Ghost-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.habanBerry = {
    subtitle: `(Dragon)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Dragon-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.colburBerry = {
    subtitle: `(Dark)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Dark-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.babiriBerry = {
    subtitle: `(Steel)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Steel-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}

item.roseliBerry = {
    subtitle: `(Fairy)`,
    type: "held",
    sort: "berry",
    info: function() {return `If equipped: Reduces super effective damage taken from Fairy-type moves by ${this.power()}%`},
    power : function() { return 30+(10*returnItemLevel(this.id))}
}


item.terrainExtender = {
    type: "held",
    info: function() {return `If equipped: Extends the duration of ${tagTrickRoom}, ${tagWeirdRoom}, ${tagCrossRoom}, ${tagLightScreen} and ${tagSafeguard} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.dampRock = {
    type: "held",
    info: function() {return `If equipped: Extends the weather duration of ${tagRainy} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.heatRock = {
    type: "held",
    info: function() {return `If equipped: Extends the weather duration of ${tagSunny} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.icyRock = {
    type: "held",
    info: function() {return `If equipped: Extends the weather duration of ${tagHail} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.smoothRock = {
    type: "held",
    info: function() {return `If equipped: Extends the weather duration of ${tagSandstorm} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.electricSeed = {
    type: "held",
    info: function() {return `If equipped: Extends the duration of ${tagElectricTerrain} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.grassySeed = {
    type: "held",
    info: function() {return `If equipped: Extends the duration of ${tagGrassyTerrain} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.mistySeed = {
    type: "held",
    info: function() {return `If equipped: Extends the duration of ${tagMistyTerrain} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}

item.foggySeed = {
    type: "held",
    info: function() {return `If equipped: Extends the weather duration of ${tagFoggy} by ${this.power()} turns`},
    power : function() { return 5+(2*returnItemLevel(this.id))}
}








item.bottleCap = {
    type: "key",
    info: function() {return `Obtained from trainers, gyms, legends, missions and achievements, from surplus items (20+ for equippable items) or traded for other currencies`},
}

item.goldenBottleCap = {
    type: "key",
    info: function() {return `Endgame currency: obtained at the Battle Frontier. Some event shops also sell it`},
}




item.timeCandy = {
    type: "key",
    usable: true,
    effect: function() {  if(afkSeconds<=0 && saved.currentArea!==areas.frontierSpiralingTower.id && saved.currentArea!==undefined) {afkSeconds += 10*60; this.got--; updateItemBag()} else {document.getElementById("tooltipTop").style.display = "none"; document.getElementById("tooltipMid").style.display = "none"; document.getElementById("tooltipBottom").innerHTML = `You can't do that right now`; openTooltip()}  },
    info: function() {return `Use: Advances battle time by 10 minutes. Must be used during a battle`},
}

item.timeCandyXL = {
    type: "key",
    usable: true,
    effect: function() {  if(afkSeconds<=0 && saved.currentArea!==areas.frontierSpiralingTower.id && saved.currentArea!==undefined) {afkSeconds += 30*60; this.got--; updateItemBag()} else {document.getElementById("tooltipTop").style.display = "none"; document.getElementById("tooltipMid").style.display = "none"; document.getElementById("tooltipBottom").innerHTML = `You can't do that right now`; openTooltip()}  },
    info: function() {return `Use: Advances battle time by 30 minutes. Must be used during a battle`},
}

item.festivalTicket = {
    type: "key",
    usable: true,
    effect: function() {
        seasonalSwitch() 
    },
    info: function() {return `Use: Activates a specific seasonal event for the next 10 days, replacing any event already running. That event's seasonal shop will not open`},
}






item.rareCandy = {
    type: 'key',
    itemToUse: true,
    info: function() {return `Use: Raises a Pokémon's level by 1`},
}

item.abilityPatch = {
    type: 'key',
    itemToUse: true,
    info: function() {return `Use: Rerolls a Pokémon's ability`},
}

item.abilityCapsule = {
    type: 'key',
    itemToUse: true,
    info: function() {return `Use: Unlocks a Pokémon's Hidden Ability`},
}

item.heartScale = {
    type: 'key',
    itemToUse: true,
    info: function() {return `Use: Relearns a previously learned move gained through genetic inheritance (except moves inherited with Lock Capsules)`},
}

item.energyRoot = {
    type: "key",
    usable: true,
    effect: function() {  if(saved.geneticOperation > 1) {afkSecondsGenetics += 30*60; this.got--; updateItemBag()} else {document.getElementById("tooltipTop").style.display = "none"; document.getElementById("tooltipMid").style.display = "none"; document.getElementById("tooltipBottom").innerHTML = `You can't do that right now`; openTooltip()}  },
    info: function() {return `Use: Advances a genetics operation by 30 minutes. Must be used while an operation is running`},
}

item.fashionCase = {
    type: 'key',
    usable: true,
    info: function() {return `Use: Gets a random Decor`},
    effect: function() {

    let pickedDecor = []

    for (const i in item){
        if (item[i].type !== "decor") continue
        if (item[i].rarity == undefined) continue
        if (item[i].rarity == "rare" && rng(0.1)) pickedDecor.push(i)
        if (item[i].rarity == "common") pickedDecor.push(i)
    }

    pickedDecor = arrayPick(pickedDecor)


        document.getElementById("tooltipTop").style.display = `inline`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").style.display = "inline"
        document.getElementById("tooltipTop").innerHTML = `<img src="img/decor/icon/${pickedDecor}.png" style="scale:2">`
        document.getElementById("tooltipMid").innerHTML = `
        <div class="genetics-overview-tags" >
        <div style="filter:hue-rotate(100deg)" >${format(pickedDecor)} Decor obtained!</div>
        </div>
        `

    item[pickedDecor].got++
    this.got--;
    updateItemBag()
    openTooltip()


    

    },
}



item.neutralMint = {
    type: 'key',
    itemToUse: true,
    info: function() {return `Use: Removes a Pokémon's nature (back to neutral)`},
}



item.autoRefightTicket = {
    type: "key",
    info: function() {return `Can be used to rematch battles automatically. Rematches don't run with the browser closed. Consumed when you win a battle`},
}

/** Insígnias de ginásio — ícone temporário: pikachuF (troque em img/pkmn/sprite ou itemIcon) */
//KANTO
item.gymBadgeBrock = {
    type: "key",
    itemIcon: "gymBadgeBrock",
    rename: "Boulder",
    subtitle: "(Gym)",
    info: function() {
        return `Get it by defeating Brock (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeMisty = {
    type: "key",
    itemIcon: "gymBadgeMisty",
    rename: "Cascade",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Misty (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeLtsurge = {
    type: "key",
    itemIcon: "gymBadgeLtsurge",
    rename: "Thunder",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Lt. Surge (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeErika = {
    type: "key",
    itemIcon: "gymBadgeErika",
    rename: "Rainbow",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Erika (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeKoga = {
    type: "key",
    itemIcon: "gymBadgeKoga",
    rename: "Soul",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Koga (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeSabrina = {
    type: "key",
    itemIcon: "gymBadgeSabrina",
    rename: "Marsh",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Sabrina (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeBlaine = {
    type: "key",
    itemIcon: "gymBadgeBlaine",
    rename: "Volcano",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Blaine (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}
item.gymBadgeGiovanni = {
    type: "key",
    itemIcon: "gymBadgeGiovanni",
    rename: "Earth",
    subtitle: "(Gym)",
    info: function() {
        return `Chance drop from Giovanni (rematch). Trade at the Poke-Mart for 1 Auto-Refight Ticket. (Owned: ${this.got})`
    },
}


//JOHTO













item.yellowApricorn = {
    type: "key",
    info: function() {return `Obtained from T3 and T4 raids. Traded at the Poke-Mart`},
}

item.pinkApricorn = {
    type: "key",
    info: function() {return `Obtained from T3 and T4 raids. Traded at the Poke-Mart`},
}

item.greenApricorn = {
    type: "key",
    info: function() {return `Obtained from T3 and T4 raids. Traded at the Poke-Mart`},
}

item.whiteApricorn = {
    type: "key",
    info: function() {return `Obtained from ★ and ★★ mega-dimension raids. Traded at the Poke-Mart`},
}

item.blackApricorn = {
    type: "key",
    info: function() {return `Earned through your adventures and battles!`},
}







item.megaShard = {
    type: "key",
    info: function() {return `Can be used to catch Pokémon in the Mega-Dimension. Expires when the current Mega-Dimension rotation ends`},
}

item.megaPiece = {
    type: "key",
    info: function() {return `Can be used to catch Pokémon in the Mega-Dimension. Expires when the current Mega-Dimension rotation ends`},
}

item.megaChunk = {
    type: "key",
    info: function() {return `Can be used to catch Pokémon in the Mega-Dimension. Expires when the current Mega-Dimension rotation ends`},
}

item.megaCluster = {
    type: "key",
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.primalEarth = {
    type: "key",
    rotation: 2,
    itemToUse : true,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}



item.articRock = {
    type: "key",
    rotation: 1,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.ancientOrchid = {
    type: "key",
    rotation: 2,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.futureDisk = {
    type: "key",
    rotation: 5,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.ancientKeystone = {
    type: "key",
    rotation: 3,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
    
}

item.steelKeystone = {
    type: "key",
    rotation: 3,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}


item.aetherKeycard = {
    type: "key",
    rotation: 4,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.wormholeResidue = {
    type: "key",
    rotation: 4,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.futureContraption = {
    type: "key",
    rotation: 5,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}


item.redChain = {
    type: "key",
    rotation: 6,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.wisdomPetal = {
    type: "key",
    rotation: 6,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.epochFeather = {
    type: "key",
    rotation: 1,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}

item.pokeflute = {
    type: "key",
    rotation: 1,
    info: function() {return `Can be used to catch event Pokémon. Expires when the event ends`},
}










item.oldGateau = {
    type: "key",
    event: `halloween`,
    info: function() {return `Event currency, found by defeating wild Pokémon. ${season[saved.currentSeason] ? `Expires in ${season[saved.currentSeason].end.day}/${season[saved.currentSeason].end.month}` : `Only appears during an event`}`},
}































item.hpUp = {
    subtitle: `(Hp)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's HP IV by 1`},
}

item.protein = {
    subtitle: `(Attack)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's Attack IV by 1`},
}

item.iron = {
    subtitle: `(Defense)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's Defense IV by 1`},
}

item.calcium = {
    subtitle: `(Special Attack)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's Sp. Atk IV by 1`},
}

item.zinc = {
    subtitle: `(Special Defense)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's Sp. Def IV by 1`},
}

item.carbos = {
    subtitle: `(Speed)`,
    type: 'key',
    vitamin: true,
    info: function() {return `Use: Raises a Pokémon's Speed IV by 1`},
}




item.waterStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.thunderStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.sunStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}

item.linkStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel4}+)`},
}

item.ovalStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.moonStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.leafStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.iceStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}

item.fireStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.duskStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}
item.dawnStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}

item.shinyStone = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel2}+)`},
}

item.oddRock = {
    evo: true,
    info: function() {return `Use: Evolves certain Pokémon (must be at level ${wildAreaLevel4}+)`},
}


item.everstone = {
    rename: `neverstone`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Rerolls the host Pokémon's ability, with a higher chance of uncommon and rare ones`},
}

item.powerAnklet = {
    subtitle: `(Speed)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the Speed IV`},
}

item.powerBand = {
    subtitle: `(Special Defense)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the Sp. Def IV`},
}

item.powerBelt = {
    subtitle: `(Defense)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the Defense IV`},
}

item.powerBracer = {
    subtitle: `(Attack)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the Attack IV`},
}

item.powerLens = {
    subtitle: `(Special Attack)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the Sp. Atk IV`},
}

item.powerWeight = {
    subtitle: `(Hp)`,
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Guarantees the chance to inherit the HP IV`},
}

item.machoBrace = {
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Multiplies the chance to inherit IVs by 10`},
}

item.lockCapsule = {
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Transfers the sample's equipped moves into the host's movepool. The host keeps its own equipped moves plus the new ones, but the sample loses its equipped moves. Needs at least one compatibility level and doesn't work on signature moves`},
}

item.destinyKnot = {
    type: "key",
    genetics: true,
    info: function() {return `Genetics aid item: Swaps the Pokémon's ability for the sample's. Needs at least one compatibility level and doesn't work on Hidden Abilities`},
}













item.abomasite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAbomasnow.id },
}

item.absolite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAbsol.id },
}

item.aerodactylite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAerodactyl.id },
}

item.aggronite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAggron.id },
}

item.alakazite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAlakazam.id },
}

item.altarianite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAltaria.id },
}

item.ampharosite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAmpharos.id },
}

item.audinite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaAudino.id },
}

item.banettite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBanette.id },
}

item.barbaracite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBarbaracle.id },
}

item.baxcaliburite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBaxcalibur.id },
}

item.beedrillite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBeedrill.id },
}

item.blastoisinite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBlastoise.id },
}

item.blazikenite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaBlaziken.id },
}

item.cameruptite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaCamerupt.id },
}

item.charizarditeX = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaCharizardX.id },
}

item.charizarditeY = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaCharizardY.id },
}

item.diancite = {
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaDiancie.id },
}

item.heatranite = {
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaHeatran.id },
}

item.dragonitite = {
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaDragonite.id },
}

item.falinksite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaFalinks.id },
}

item.feralitite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaFeraligatr.id },
}

item.galladite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGallade.id },
}

item.garchompite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGarchomp.id },
}

item.glalitite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGlalie.id },
}

item.gardevoirite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGardevoir.id },
}

item.gengarite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGengar.id },
}

item.gyaradosite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaGyarados.id },
}

item.heracronite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaHeracross.id },
}

item.houndoominite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaHoundoom.id },
}

item.hawluchanite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaHawlucha.id },
}

item.kangaskhanite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaKangaskhan.id },
}

item.lopunnite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaLopunny.id },
}

item.lucarionite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaLucario.id },
}

item.lucarioniteZ = {

    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaLucarioZ.id },
}

item.manectite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaManectric.id },
}

item.mawilite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaMawile.id },
}

item.medichamite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaMedicham.id },
}

item.metagrossite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaMetagross.id },
}

item.mewtwoniteX = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaMewtwoX.id },
}

item.mewtwoniteY = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaMewtwoY.id },
}

item.pidgeotite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaPidgeot.id },
}

item.pyroarite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaPyroar.id },
}


item.pinsirite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaPinsir.id },
}


item.raichutiteX = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaRaichuX.id },
}

item.raichutiteY = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaRaichuY.id },
}

item.sablenite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSableye.id },
}



item.salamencite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSalamence.id },
}

item.sceptilite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSceptile.id },
}

item.scizorite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaScizor.id },
}

item.sharpedonite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSharpedo.id },
}

item.slowbronite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSlowbro.id },
}

item.steelixite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSteelix.id },
}

item.swampertite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaSwampert.id },
}

item.tyranitarite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaTyranitar.id },
}

item.venusaurite = {
    
    evo: true,
    info: function() {return `Use: Evolves a certain Pokémon<br>If equipped: Boosts damage dealt by ${format(this.heldBonusPkmn())} by x${this.heldBonusPower().toFixed(2)}`},
    heldBonusPower: function() { return 1.15+(0.1*returnItemLevel(this.id)) },
    heldBonusPkmn: function() { return pkmn.megaVenusaur.id },
}

















item.magazineSubscription = {
    type: "key",
    info: function() {return `Permanent Upgrade: Daily export rewards give an extra Fashion Case`},
}

item.battlePass = {
    type: "key",
    info: function() {return `Permanent Upgrade: Battle Frontier trainers give +3 extra Golden Bottle Caps`},
}

item.replicatorUpgradeS = {
    type: "key",
    info: function() {return `Permanent Upgrade: Cuts genetics operation time by 30 minutes (down to a minimum of 10 minutes)`},
}

item.replicatorUpgradeE = {
    type: "key",
    info: function() {return `Permanent Upgrade: Lets a host of division B or lower inherit ALL moves (including Signature and Egg moves). Needs at least two compatibility levels<br><br>Two or more identical Egg Moves passed this way cannot be on the same team unless the user has that move as an inherent Egg Move or Signature Move`},
}



item.mysteryEgg = {
    type: "key",
    info: function() {return `An unhatched egg. Leave combat to discover what is inside!`},
    hidden:true
}

item.tmDummy = {
    hidden:true
}

item.nothing = {
    hidden:true
}






item.buginiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Bug-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `bug`
}

item.darkiniumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Dark-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `dark`
}

item.dragoniumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Dragon-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `dragon`
}

item.electriumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Electric-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `electric`
}

item.fairiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Fairy-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `fairy`
}

item.fightiniumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Fighting-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `fighting`
}

item.firiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Fire-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `fire`
}

item.flyiniumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Flying-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `flying`
}

item.ghostiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Ghost-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `ghost`
}

item.grassiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Grass-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `grass`
}

item.groundiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Ground-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `ground`
}

item.iciumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Ice-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `ice`
}

item.normaliumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Normal-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `normal`
}

item.poisoniumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Poison-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `poison`
}

item.psychiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Psychic-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `psychic`
}

item.rockiumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Rock-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `rock`
}

item.steeliumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Steel-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `steel`
}

item.wateriumZ = {
    type: "held",
    sort: "gem",
    info: function() {return `If equipped: No matter who holds it, every ${this.power()} turns, performs a coordinated Water-type attack if the holder has not fainted. Physical or special depends on the holder's higher stat (if equal it is random, but deals x1.25 more damage). The attack uses the holder's stats and type, but not its abilities or buffs. Only one Z Crystal can be equipped per team`},
    power : function() { return 20-(2*returnItemLevel(this.id))},
    zType: `water`
}




//normal
item.quickAttackTm  = {}
item.swiftTm  = {}
item.strengthTm  = {}
//fire
item.emberTm  = {}
item.incinerateTm = {}
item.flamethrowerTm = {}
//electric    
item.nuzzleTm = {}
item.thunderPunchTm = {}
item.thunderboltTm = {}
//ground
item.mudSlapTm = {}
item.bulldozeTm = {}
item.earthquakeTm = {}
//steel
item.bulletPunchTm = {}
item.metalClawTm = {}
item.flashCannonTm = {}
//flying
item.peckTm = {}
item.acrobaticsTm = {}
item.flyTm = {}
//poison
item.acidTm = {}
item.crossPoisonTm = {}
item.sludgeBombTm = {}
//ice
item.iceShardTm = {}
item.avalancheTm = {}
item.iceBeamTm = {}
//bug
item.twineedleTm = {}
item.bugBiteTm = {}
item.bugBuzzTm = {}
//water
item.waterGunTm = {}
item.waterPulseTm = {}
item.aquaTailTm = {}
//grass
item.leafageTm = {}
item.magicalLeafTm = {}
item.leafBladeTm = {}
//fighting
item.rockSmashTm = {}
item.forcePalmTm = {}
item.auraSphereTm = {}
//psychic
item.confusionTm = {}
item.psychoCutTm = {}
item.psychicTm = {}
//rock
item.rockThrowTm = {}
item.rockSlideTm = {}
item.powerGemTm = {}
//ghost
item.lickTm = {}
item.hexTm = {}
item.shadowBallTm = {}
//dragon
item.twisterTm = {}
item.dragonTailTm = {}
item.dragonRushTm = {}
item.dragonPulseTm = {}
//fighting
item.pursuitTm = {}
item.biteTm = {}
item.darkPulseTm = {}
//fairy
item.disarmingVoiceTm = {}
item.dazzlingGleamTm = {}
item.playRoughTm = {}

//shop


item.tackleTm = {}
item.leerTm = {}


item.bulkUpTm = {}
item.thunderWaveTm = {}
item.toxicTm = {}
item.willOWispTm = {}

item.calmMindTm = {}
item.sunnyDayTm = {}
item.rainDanceTm = {}

item.crunchTm = {}
item.xScissorTm = {}
item.moonblastTm = {}

item.fireBlastTm = {}
item.hydroPumpTm = {}
item.thunderTm = {}
item.hyperBeamTm = {}

//frontier
item.swaggerTm = {}
item.ironDefenseTm = {}
item.feintAttackTm = {}
item.chillingWaterTm = {}
item.silverWindTm = {}
item.knockOffTm = {}
item.ominousWindTm = {}
item.flameChargeTm = {}
item.acidSprayTm = {}

item.hailTm = {}
item.fogTm = {}
item.sandstormTm = {}
item.electricTerrainTm = {}
item.mistyTerrainTm = {}
item.grassyTerrainTm = {}

item.nastyPlotTm = {}
item.swordsDanceTm = {}
item.voltSwitchTm = {}
item.uTurnTm = {}

item.chargeBeamTm = {}
item.dischargeTm = {}
item.scorchingSandsTm = {}
item.airShlashTm = {rename:`airSlashTm`}
item.poisonJabTm = {}
item.liquidationTm = {}
item.energyBallTm = {}
item.skyUppercutTm = {}
item.dracoMeteorTm = {}
item.spiritBreakTm = {}




item.trickRoomTm = {}
item.crossRoomTm = {}
item.weirdRoomTm = {}
item.safeguardTm = {}
item.lightScreenTm = {}



//memory

item.hydratationMemory = {rename:`hydrationMemory`}
item.sandVeilMemory = {}
item.snowCloakMemory = {}
item.marvelScaleMemory = {}
item.livingShieldMemory = {}
item.bigPecksMemory = {}
item.hyperCutterMemory = {}
item.synchronizeMemory = {}
item.iceBodyMemory = {}

item.rainDishMemory = {}
item.solarPowerMemory = {}
item.sandForceMemory = {}
item.scrappyMemory = {}

item.strongJawMemory = {}
item.toughClawsMemory = {}
item.ironFistMemory = {}
item.magicGuardMemory = {}

item.pickPocketMemory = {}







//decor


item.blueBarrette = { type: "decor", rarity: `common`} 
item.pinkBarrette = { type: "decor", rarity: `common`} 
item.greenBarrette = { type: "decor", rarity: `common`} 

item.blueFlower = { type: "decor", rarity: `common` } 
item.purpleFlower = { type: "decor", rarity: `common` } 
item.redFlower = { type: "decor", rarity: `common` } 

item.blueBalloon = { type: "decor", rarity: `common` } 
item.redBalloon = { type: "decor", rarity: `common` } 
item.greenBalloon = { type: "decor", rarity: `common` } 

item.professorHat = { type: "decor", rarity: `common` } 
item.academicHat = { type: "decor", rarity: `common` } 

item.redBall = { type: "decor", rarity: `common` } 
item.greenBall = { type: "decor", rarity: `common` } 
item.blueBall = { type: "decor", rarity: `common` } 

item.redHeaddress = { type: "decor", rarity: `common` } 
item.purpleHeaddress = { type: "decor", rarity: `common` } 
item.tealHeaddress = { type: "decor", rarity: `common` } 

item.blackTie = { type: "decor", rarity: `common` } 
item.whiteTie = { type: "decor", rarity: `common` } 
item.stripedTie = { type: "decor", rarity: `common` } 
item.greenTie = { type: "decor", rarity: `common` } 
item.orangeTie = { type: "decor", rarity: `common` } 
item.blueTie = { type: "decor", rarity: `common` } 

item.blackBowtie = { type: "decor", rarity: `common` } 
item.pinkBowtie = { type: "decor", rarity: `common` } 
item.blueBowtie = { type: "decor", rarity: `common` } 
item.yellowBowtie = { type: "decor", rarity: `common` } 

item.tealHeadband = { type: "decor", rarity: `common` } 
item.greenHeadband = { type: "decor", rarity: `common` } 
item.yellowHeadband = { type: "decor", rarity: `common` } 

item.blackScarf = { type: "decor", rarity: `common` } 
item.whiteScarf = { type: "decor", rarity: `common` } 
item.redScarf = { type: "decor", rarity: `common` } 
item.blueScarf = { type: "decor", rarity: `common` } 

item.yellowStar = { type: "decor", rarity: `common` } 
item.tealStar = { type: "decor", rarity: `common` } 
item.redStar = { type: "decor", rarity: `common` } 

item.blackMoustache = { type: "decor", rarity: `common` } 
item.whiteMoustache = { type: "decor", rarity: `common` } 

item.microphone = { type: "decor", rarity: `common` } 
item.oldUmbrella = { type: "decor", rarity: `common` } 
item.coloredParasol = { type: "decor", rarity: `common` } 
item.pokeballFlag = { type: "decor", rarity: `common` } 
item.pokeball = { type: "key", itemIcon: "pokeball", name: "Poke Ball", info: function(){ return `Poke Ball used in the Daily Catch event.` } }
item.greatball = { type: "key", itemIcon: "greatball", name: "Great Ball", info: function(){ return `Poke Ball used in the Daily Catch event. Catches better than the Poke Ball.` } }
item.ultraball = { type: "key", itemIcon: "ultraball", name: "Ultra Ball", info: function(){ return `Poke Ball used in the Daily Catch event. Catches better than the Great Ball.` } }
item.masterball = { type: "key", itemIcon: "masterball", name: "Master Ball", info: function(){ return `Poke Ball used in the Daily Catch event. Guaranteed catch!` } }
item.googlySpecs = { type: "decor", rarity: `common` } 
item.topHat = { type: "decor", rarity: `common` } 
item.gentlemanHat = { type: "decor", rarity: `common` } 
item.silverTiara = { type: "decor", rarity: `common` } 


//laços, fitas, flores, chapéus e outros enfeites
item.redRibbon = { type: "decor", rarity: `common` }
item.blueRibbon = { type: "decor", rarity: `common` }
item.pinkRibbon = { type: "decor", rarity: `common` }
item.purpleRibbon = { type: "decor", rarity: `common` }
item.goldRibbon = { type: "decor", rarity: `rare` }
item.whiteRibbon = { type: "decor", rarity: `common` }
item.blackRibbon = { type: "decor", rarity: `common` }
item.greenRibbon = { type: "decor", rarity: `common` }
item.goldMedal = { type: "decor", rarity: `rare` }
item.silverMedal = { type: "decor", rarity: `common` }
item.sakuraBlossom = { type: "decor", rarity: `common` }
item.sunflowerPin = { type: "decor", rarity: `common` }
item.daisyPin = { type: "decor", rarity: `common` }
item.flowerCrown = { type: "decor", rarity: `rare` }
item.heartGlasses = { type: "decor", rarity: `common` }
item.starGlasses = { type: "decor", rarity: `rare` }
item.coolShades = { type: "decor", rarity: `common` }
item.partyHat = { type: "decor", rarity: `common` }
item.festivalHat = { type: "decor", rarity: `common` }
item.santaHat = { type: "decor", rarity: `rare` }
item.strawHat = { type: "decor", rarity: `common` }
item.trainerCap = { type: "decor", rarity: `common` }
item.headphones = { type: "decor", rarity: `common` }
item.angelHalo = { type: "decor", rarity: `rare` }
item.devilHorns = { type: "decor", rarity: `rare` }
item.bellCollar = { type: "decor", rarity: `common` }
item.neckBandana = { type: "decor", rarity: `common` }
item.luckyClover = { type: "decor", rarity: `common` }
item.heartPin = { type: "decor", rarity: `common` }
item.bigStar = { type: "decor", rarity: `rare` }
item.thunderBadge = { type: "decor", rarity: `rare` }
item.snowflakePin = { type: "decor", rarity: `common` }
item.butterflyClip = { type: "decor", rarity: `rare` }
item.cherryPin = { type: "decor", rarity: `common` }
item.pumpkinPal = { type: "decor", rarity: `common` }
item.giftBox = { type: "decor", rarity: `common` }
item.monocle = { type: "decor", rarity: `common` }

//rare decor
item.frillyApron = { type: "decor", rarity: `rare` } 
item.chefHat = { type: "decor", rarity: `rare` } 
item.fluffyBeard = { type: "decor", rarity: `rare` } 
item.hummingNote = { type: "decor", rarity: `rare` } 
item.prettyDewdrop = { type: "decor", rarity: `rare` } 
item.spotlight = { type: "decor", rarity: `rare` } 
item.glitterPowder = { type: "decor", rarity: `rare` } 
item.confetti = { type: "decor", rarity: `rare` } 
item.comet = { type: "decor", rarity: `rare` } 
item.gorgeousSpecs = { type: "decor", rarity: `rare` } 
item.mysticSmoke = { type: "decor", rarity: `rare` } 













item.flashHerbaMemory = { rarity: "common", }
item.flashFaeMemory = { rarity: "common", }
item.flashPsychaMemory = { rarity: "common", }
item.flashCryoMemory = { rarity: "common", }
item.flashVenumMemory = { rarity: "common", }
item.flashUmbraMemory = { rarity: "common", }
item.flashPyroMemory = { rarity: "common", }
item.flashAquaMemory = { rarity: "common", }
item.flashElectroMemory = { rarity: "common", }
item.liberoMemory = { rarity: "common", }
item.recklessMemory = { rarity: "common", }
item.filterMemory = { rarity: "common", }
item.justifiedMemory = { rarity: "common", }
item.angerPointMemory = { rarity: "common", }
item.sharpnessMemory = { rarity: "common", }
item.gutsMemory = { rarity: "common", }
item.multiscaleMemory = { rarity: "common", }
item.noGuardMemory = { rarity: "common",  typings : ["fighting"] }
item.ambidextrousMemory = { rarity: "common",  typings : ["bug"] }
item.adaptabilityMemory = { rarity: "common",  typings : ["normal"] }
item.thickFatMemory = { rarity: "common", }
item.levitateMemory = { rarity: "common", }
item.sheerForceMemory = { rarity: "common", }
item.strategistMemory = { rarity: "common", }
item.moxieMemory = { rarity: "common", }
item.unburdenMemory = { rarity: "common", }
item.dauntingLookMemory = { rarity: "common", }
item.intimidateMemory = { rarity: "common", }
item.sandRushMemory = { rarity: "common", }
item.swiftSwimMemory = { rarity: "common", }
item.slushRushMemory = { rarity: "common", }
item.moltShedMemory = { rarity: "common", }
item.faeRushMemory = { rarity: "common", }
item.hyperconductorMemory = { rarity: "common", }
item.intangibleMemory = { rarity: "common", }
item.climaTactMemory = { rarity: "common", }
item.spikyPeltMemory = { rarity: "common", }
item.blackPeltMemory = { rarity: "common", }
item.pixiePeltMemory = { rarity: "common", rename:`fuzzyPeltMemory`}
item.fieryPeltMemory = { rarity: "common", }
item.moistPeltMemory = { rarity: "common", }
item.icyPeltMemory = { rarity: "common", }
item.sandyPeltMemory = { rarity: "common", }
item.grassyPeltMemory = { rarity: "common", }




//has
item.stonedMemory = { typings : ["rock"], rarity: "rare" }
item.staminaMemory = { typings : ["fighting"], rarity: "rare" }
item.gooeyMemory = { typings : ["poison"], rarity: "rare" }
item.shieldsDownMemory = { typings : ["steel"], rarity: "rare" }
item.costarMemory = { typings : ["fairy"], rarity: "rare" }
item.purifyingSaltMemory = { typings : ["rock"], rarity: "rare" }
item.scorchMemory = { typings : ["fire"], rarity: "rare" }
item.corrosionMemory = { typings : ["poison"], rarity: "rare" }
item.megaLauncherMemory = { typings : ["electric"], rarity: "rare" }
item.metalheadMemory = { typings : ["steel"], rarity: "rare" }
item.moodyMemory = { typings : ["normal"], rarity: "rare" }
item.mercilessMemory = { typings : ["dark"], rarity: "rare" }
item.colorSporeMemory = { typings : ["grass"], rarity: "rare" }
item.sandStreamMemory = { typings : ["ground"], rarity: "rare" }
item.snowWarningMemory = { typings : ["ice"], rarity: "rare" }
item.somberFieldMemory = { typings : ["dark"], rarity: "rare" }


//white exclusive
item.dancerMemory = { typings : ["fighting"], rarity: "white" }
item.cacophonyMemory = { typings : ["normal"], rarity: "white" }
item.windRiderMemory = { typings : ["flying"], rarity: "white" }
item.gorillaTacticsMemory = { typings : ["fighting"], rarity: "white" }
item.imposterMemory = { typings : ["dark"], rarity: "white" }
item.drizzleMemory = { typings : ["water"], rarity: "white" }
item.droughtMemory = { typings : ["fire"], rarity: "white" }
item.electricSurgeMemory = { typings : ["electric"], rarity: "white" }
item.grassySurgeMemory = { typings : ["grass"], rarity: "white" }
item.mistySurgeMemory = { typings : ["psychic"], rarity: "white" }
item.ferrilateMemory = { typings : ["steel"], rarity: "white" }
item.glaciateMemory = { typings : ["ice"], rarity: "white" }
item.terralateMemory = { typings : ["ground"], rarity: "white" }
item.toxilateMemory = { typings : ["poison"], rarity: "white" }
item.hydrolateMemory = { typings : ["water"], rarity: "white" }
item.pyrolateMemory = { typings : ["fire"], rarity: "white" }
item.chrysilateMemory = { typings : ["bug"], rarity: "white" }
item.galvanizeMemory = { typings : ["electric"], rarity: "white" }
item.gloomilateMemory = { typings : ["dark"], rarity: "white" }
item.espilateMemory = { typings : ["psychic"], rarity: "white" }
item.aerilateMemory = { typings : ["flying"], rarity: "white" }
item.pixilateMemory = { typings : ["fairy"], rarity: "white" }
item.verdifyMemory = { typings : ["grass"], rarity: "white" }
item.dragonMawMemory = { typings : ["dragon"], rarity: "white" }
item.iaidoMemory = { typings : ["steel"], rarity: "white" }




/*
item.blackCape = { type: "decor" } 
item.crown = { type: "decor" } 
item.determination = { type: "decor" } 
item.pinkHeartBalloon = { type: "decor" } 
item.silverTiara = { type: "decor" } 
*/

item.wealthyCoins = { type: "decor"} 
item.witchyHat = { type: "decor"} 


for (const i in item){
    item[i].id = i
    item[i].newItem = 0
    item[i].got = 0
}

//tms
for (const i in item){
    if (i.endsWith("Tm")) {
        item[i].move = i.slice(0, -2); 
        item[i].type = "tm";
        
        item[i].info = function () { return `Use: Teaches the move <span data-move="${move[item[i].move].id}" ><span  style="color:white;cursor:help;padding: 0.1rem 0.7rem; border-radius: 0.2rem; font-size:1.1rem; width: auto; background: ${returnTypeColor(move[item[i].move].type)}">${format(move[item[i].move].id)}</span></span> for Pokémon ${joinWithOr(move[item[i].move].moveset)}`}        
    }

    if (i.endsWith("Memory")) {
        item[i].ability = i.slice(0, -6); 
        item[i].type = "memory";
        
        item[i].image = "dark"
        

        if (item[i].typings && item[i].typings[0]!="normal") item[i].image = item[i].typings[0]
        else if (item[i].typings== undefined && ability[item[i].ability].type[0]!="all" && ability[item[i].ability].type[0]!="normal") item[i].image = ability[item[i].ability].type[0]

        if (item[i].typings!=undefined) item[i].info = function () { return `Use: Teaches the ability <span data-ability="${ability[item[i].ability].id}" ><span  style="color:white;cursor:help;padding: 0.1rem 0.7rem; border-radius: 0.2rem; font-size:1.1rem; width: auto; background: ${returnTypeColor(item[i].image)}">${format(ability[item[i].ability].id)}</span></span> for Pokémon ${joinWithOr(item[i].typings)}`}        
        else item[i].info = function () { return `Use: Teaches the ability <span data-ability="${ability[item[i].ability].id}" ><span  style="color:white;cursor:help;padding: 0.1rem 0.7rem; border-radius: 0.2rem; font-size:1.1rem; width: auto; background: ${returnTypeColor(item[i].image)}">${format(ability[item[i].ability].id)}</span></span> for Pokémon ${joinWithOr(ability[item[i].ability].type)}`}        
    }

    if (item[i].type == "decor") {
    item[i].itemToUse =  true,
    item[i].info = function () { return `Use: Unlocks this cosmetic for a chosen Pokémon`}
    }        

}

function joinWithOr(list) {
    if (list.includes("all")) return "all";

    const formatted = list.map(x => format(x));
    const len = formatted.length;

    if (len === 0) return "";
    if (len === 1) return formatted[0];
    if (len === 2) return `${formatted[0]} ou ${formatted[1]}`;

    return `${formatted.slice(0, -1).join(", ")}, ou ${formatted[len - 1]}`;
}

function joinWithAnd(list) {
    if (list.includes("all")) return "all";

    const formatted = list.map(x => format(x));
    const len = formatted.length;

    if (len === 0) return "";
    if (len === 1) return formatted[0];
    if (len === 2) return `${formatted[0]} e ${formatted[1]}`;

    return `${formatted.slice(0, -1).join(", ")}, e ${formatted[len - 1]}`;
}
