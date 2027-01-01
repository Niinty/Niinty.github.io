// Chillmoon: estado geral e funções utilitárias.
// PokeChill: Exploration menu and area selection logic.


saved.overrideBattleTimer = defaultPlayerMoveTimer
//let saved.overrideBattleTimer = defaultPlayerMoveTimer

saved.currentSeason = undefined

// Default fatigue multiplier: reduce fatigue by 15% (0.85)
// To change for testing, edit this value here.
let testFatigueMultiplier = 0.85

let team = {}

team.slot1 = { }
team.slot2 = { }
team.slot3 = { }
team.slot4 = { }
team.slot5 = { }
team.slot6 = { }

team.slot1.turn = 1
team.slot2.turn = 1
team.slot3.turn = 1
team.slot4.turn = 1
team.slot5.turn = 1
team.slot6.turn = 1

team.slot1.pkmn = undefined
team.slot2.pkmn = undefined
team.slot3.pkmn = undefined
team.slot4.pkmn = undefined
team.slot5.pkmn = undefined
team.slot6.pkmn = undefined

team.slot1.buffs = {}
team.slot2.buffs = {}
team.slot3.buffs = {}
team.slot4.buffs = {}
team.slot5.buffs = {}
team.slot6.buffs = {}

team.slot1.item = undefined
team.slot2.item = undefined
team.slot3.item = undefined
team.slot4.item = undefined
team.slot5.item = undefined
team.slot6.item = undefined


// --- FUNÇÃO QUE EXECUTA A TROCA (Chamada pelo botão "Aceitar") ---
function performTrade(playerOfferId, systemOfferId, isShiny) {
    closeTooltip();
    openMenu();

    // confere de novo na hora de aceitar (evita troca repetida ou de um Pokémon que entrou num time)
    if (saved.wonderTradeClaimed || !(pkmn[playerOfferId].caught > 0) || isPkmnEquipped(playerOfferId) || saved.favorites?.[playerOfferId]) return;

    pkmn[playerOfferId].caught = 0;
    const recebido = pkmn[systemOfferId];
    let texto;

    if (recebido.caught > 0) {
        // já tem a espécie (só acontece com a coleção quase completa): ganha um IV e, se vier Shiny, o brilho
        const baixos = Object.keys(recebido.ivs).filter(k => recebido.ivs[k] < 6);
        const iv = baixos.length ? arrayPick(baixos) : null;
        if (iv) recebido.ivs[iv]++;
        if (isShiny) recebido.shiny = true;
        texto = `Trade complete! Your ${format(systemOfferId)} ${iv ? "gained +1 IV" : "is already at max IVs"}${isShiny ? " and is now ✨ Shiny! ✨" : ""}!`;
    } else {
        givePkmn(recebido, 1);
        if (isShiny) recebido.shiny = true;
        texto = `Trade complete! You received a ${format(systemOfferId)}${isShiny ? " ✨ Shiny! ✨" : ""}!`;
    }

    document.getElementById("wonder-menu").style.display = "flex";
    document.getElementById("wonder-text").innerHTML = texto;
    document.getElementById("wonder-pkmn").src = `img/pkmn/${isShiny ? "shiny" : "sprite"}/${systemOfferId}.png`;

    // 3. Finaliza o processo de cooldown
    saved.wonderTradeOffered = false;
    saved.wonderTradePlayerPkmn = null;
    saved.wonderTradeSystemPkmn = null;
    saved.wonderTradeShiny = false;

    saved.wonderTradeClaimed = true;
    saved.wonderTradeLastUsed = Date.now();
    saveGame();
}

function rng(number){
    return Math.random() < number
}

function rngSeeded(number){
    return mulberry32(dailySeed)() < number;

}

function random(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function voidAnimation(divName, animationName) {
    const element = document.getElementById(divName);
    if (!element) return;

    element.style.animation = 'none';
    void element.offsetWidth;
    element.style.animation = `${animationName}`;
}

function format(input) {
    let str = String(input);
    if (move[input]?.rename) str = String(move[input].rename);
    if (pkmn[input]?.rename) str = String(pkmn[input].rename);
    if (ability[input]?.rename) str = String(ability[input].rename);
    if (item[input]?.name) str = String(item[input].name);
    if (item[input]?.rename) str = String(item[input].rename);
    if (field[input]?.rename) str = String(field[input].rename);

    str = str.replace(/hisuian/gi, 'hsn. ');
    str = str.replace(/alolan/gi, 'aln. ');

    return str
        .replace(/([a-z])([A-Z])/g, '$1 $2')
        .replace(/\b\w/g, c => c.toUpperCase())
        .replace(/Mega /gi, 'M. ');
}

function arrayPick(array, n = 1, seed) {
  if (!Array.isArray(array) || array.length === 0) return [];

  const rng = seed === undefined
    ? Math.random
    : seed;

  const count = Math.min(n, array.length);
  const pool = [...array];
  const picks = [];

  for (let i = 0; i < count; i++) {
    const index = Math.floor(rng() * pool.length);
    picks.push(pool[index]);
    pool.splice(index, 1);
  }

  return n === 1 ? picks[0] : picks;
}

function mulberry32(a) {
  return function() {
    a |= 0;
    a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function givePkmn(poke, level, evolvedFrom) {
    const finalLevel = level ?? 1;
    // a evolução mantém a natureza de quem evoluiu
    if (!poke.caught) poke.nature = evolvedFrom ? evolvedFrom.nature : randomNature()

    poke.caught++;
    poke.movepool = poke.movepool || [];
    poke.moves = poke.moves || { slot1: null, slot2: null, slot3: null, slot4: null };
    poke.newMoves = poke.newMoves || [];

    for (let lvl = 1; lvl <= finalLevel; lvl++) {
        if (lvl === 1 || lvl % 7 === 0) {
            const learntMove = learnPkmnMove(poke.id, lvl);
            if (!learntMove) continue;

            if (!poke.movepool.includes(learntMove)) {
                poke.movepool.push(learntMove);
            }
        }
    }

    const slots = ["slot1", "slot2", "slot3", "slot4"];
    const equippedMoves = Object.values(poke.moves).filter(m => m);
    const availableMoves = poke.movepool.filter(m => !equippedMoves.includes(m));

    let i = 0;
    for (const slot of slots) {
        if (!poke.moves[slot] && availableMoves[i]) {
            poke.moves[slot] = availableMoves[i];
            i++;
        }
    }

    poke.level = finalLevel;
    poke.ability = learnPkmnAbility(poke.id);

    updatePokedex();
}

saved.currentArea = undefined;
saved.currentAreaBuffer = undefined;
saved.currentPkmn;

let wildPkmnHp;
let wildPkmnHpMax;
let wildLevel = 0

let currentTrainerSlot = 1

let currentTrainingWave = 0

let dailyCatchPokemon
let dailyCatchAttempts = 0
let dailyCatchStatusMessage = ""
const DAILY_CATCH_MAX_ATTEMPTS = 3
