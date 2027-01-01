// Chillmoon: presente misterioso, Wonder Trade, Daily Catch e passeio.
const mysteryGift = {
    effect: function() {
        const id = pkmn.kecleon.id
        if (pkmn[id].caught==0) givePkmn(pkmn[id],1)
        pkmn[id].shiny = true
        giveRibbon(pkmn[id],"souvenir")
      },
    duration: new Date(2026, 3 - 1, 20),
    info: `Long Press/Right click the present below to receive a gift Kecleon!<br>It will be shiny and carrying a Souvenir Ribbon`,
    icon: pkmn.kecleon.id
}

function numericDivision(letter,mod){
    if (mod=="inverse"){
    if (letter == 0) return "SSS"
    if (letter == 1) return "SSS"
    if (letter == 2) return "SS"
    if (letter == 3) return "S"
    if (letter == 4) return "A"
    if (letter == 5) return "B"
    if (letter == 6) return "C"
    if (letter == 7) return "D"
    else return "D"
    }
    if (letter == "SSS") return 1
    if (letter == "SS") return 2
    if (letter == "S") return 3
    if (letter == "A") return 4
    if (letter == "B") return 5
    if (letter == "C") return 6
    if (letter == "D") return 7
    else return 7
}


function returnDivisionStars(target, stat){

    let bonus = 0

    if (stat=="atk"){
        //if (target.bst.atk>target.bst.satk) bonus++
        if (target.bst.atk<target.bst.satk) bonus--
    }

    if (stat=="satk"){
        //if (target.bst.atk<target.bst.satk) bonus++
        if (target.bst.atk>target.bst.satk) bonus--
    }

    const division = returnPkmnDivision(target)

    return 4 + bonus

    /*if (division == "D" || division == "C") return 2 + bonus
    if (division == "B") return 3 + bonus
    if (division == "A") return 4 + bonus
    if (division == "S") return 5 + bonus
    if (division == "SS" || division == "SSS") return 6 + bonus*/


}


// Função para verificar se o Pokémon está sendo usado
function isPkmnEquipped(pkmnId) {
    // Verifica times ativos
    for (const slot in team) {
        if (team[slot].pkmn && team[slot].pkmn.id === pkmnId) return true;
    }
    // Verifica times de preview
    if (saved.previewTeams) {
        for (const t in saved.previewTeams) {
            for (const slot in saved.previewTeams[t]) {
                if (saved.previewTeams[t][slot].pkmn === pkmnId) return true;
            }
        }
    }
    // Verifica treinamento/genética
    if (saved.trainingPokemon === pkmnId) return true;
    if (saved.geneticHost === pkmnId || saved.geneticSample === pkmnId) return true;
    return false;
}

function formatarTempoRestante() {
    // 12 horas em milissegundos
    const dozeHoras = 43200000;
    const tempoPassado = Date.now() - saved.wonderTradeLastUsed;
    const tempoRestante = dozeHoras - tempoPassado;

    if (tempoRestante <= 0) return "00:00";

    const horas = Math.floor(tempoRestante / 3600000);
    const minutos = Math.floor((tempoRestante % 3600000) / 60000);
    const segundos = Math.floor((tempoRestante % 60000) / 1000);

    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

function wonderTrade() {

    // --- NOVA REGRA: Verifica se a oferta que está salva já venceu ---
    if (saved.wonderTradeOffered) {
        const dozeHoras = 43200000;
        const agora = Date.now();
        const periodoAtual = Math.floor(agora / dozeHoras);
        
        // Se não tivermos o registro de quando a oferta foi gerada, ou se o período virou:
        if (!saved.wonderTradeOfferPeriod || saved.wonderTradeOfferPeriod < periodoAtual) {
            // Invalida a oferta antiga!
            saved.wonderTradeOffered = false; 
            saved.wonderTradePlayerPkmn = null;
            saved.wonderTradeSystemPkmn = null;
            saved.wonderTradeShiny = false;
        }
    }

    checkWonderTradeReset();

    if (saved.wonderTradeClaimed) {
        const tempo = formatarTempoRestante();
        document.getElementById("wonder-menu").style.display = "flex";
        document.getElementById("wonder-text").innerHTML =
            `Wonder Trade is under maintenance! <br> Available in: <strong>${tempo}</strong>`;
        document.getElementById("wonder-pkmn").src = "img/icons/locked.png";

        let intervalo = setInterval(() => {
            if (document.getElementById("wonder-menu").style.display === "flex") {
                document.getElementById("wonder-text").innerHTML =
                    `Wonder Trade is under maintenance! <br> Available in: <strong>${formatarTempoRestante()}</strong>`;
            } else {
                clearInterval(intervalo);
            }
        }, 1000);

        return;
    }

    // Shiny nunca é pedido na troca: é raro demais para sair por engano
    const playerPool = Object.keys(pkmn).filter(i => pkmn[i].caught > 0 && !pkmn[i].shiny && !saved.favorites?.[i] && !isPkmnEquipped(i));

    let playerOffer = saved.wonderTradeOffered ? saved.wonderTradePlayerPkmn : null;
    let systemOffer = saved.wonderTradeOffered ? saved.wonderTradeSystemPkmn : null;
    let chosenShiny = saved.wonderTradeOffered ? saved.wonderTradeShiny : rng(1/512);

    // o pedido salvo só vale se o jogador ainda tiver aquele Pokémon (se ele estiver em uso, a oferta fica, mas não dá para aceitar)
    if (!playerOffer || !pkmn[playerOffer] || !(pkmn[playerOffer].caught > 0) || pkmn[playerOffer].shiny) playerOffer = arrayPick(playerPool);

    if (!playerOffer) {
        document.getElementById("wonder-menu").style.display = "flex";
        document.getElementById("wonder-text").innerHTML = "You have no Pokémon free to trade. Shiny Pokémon and Pokémon in a team, training or genetics are never asked for.";
        document.getElementById("wonder-pkmn").src = "img/icons/locked.png";
        return;
    }

    // o que chega é sempre um Pokémon que o jogador ainda não tem (enquanto existir algum). Lendários e míticos nunca vêm.
    const podeVir = i => i !== playerOffer && !!pkmn[i] && !pkmn[i].hidden && pkmn[i].tagObtainedIn !== "unobtainable"
        && !MYTHICAL_IDS.includes(i) && !LEGENDARY_IDS.includes(i) && !/^mega[A-Z]|^ultra[A-Z]|Gmax$|Primal$|Stellar$/.test(i);
    const todos = Object.keys(pkmn).filter(podeVir);
    const novos = todos.filter(i => !(pkmn[i].caught > 0));

    // uma oferta salva que já não vale (inclusive de antes desta regra) é sorteada de novo
    if (!systemOffer || !podeVir(systemOffer) || (pkmn[systemOffer].caught > 0 && novos.length)) {
        systemOffer = arrayPick(novos.length ? novos : todos) || "magikarp";
    }

    // divisões SS e SSS podem vir, mas nunca Shiny
    if (["SS", "SSS"].includes(returnPkmnDivision(pkmn[systemOffer]))) chosenShiny = false;

    saved.wonderTradeOffered = true;
    saved.wonderTradePlayerPkmn = playerOffer;
    saved.wonderTradeSystemPkmn = systemOffer;
    saved.wonderTradeShiny = chosenShiny;
    saved.wonderTradeOfferPeriod = Math.floor(Date.now() / 43200000);
    saveGame();

    const emUso = isPkmnEquipped(playerOffer);
    const favorito = saved.favorites?.[playerOffer];

    // a oferta vence na virada do próximo período de 12 horas
    function formatarTempoAteReset() {
        const restante = 43200000 - (Date.now() % 43200000);
        const h = String(Math.floor(restante / 3600000)).padStart(2, '0');
        const m = String(Math.floor((restante % 3600000) / 60000)).padStart(2, '0');
        const s = String(Math.floor((restante % 60000) / 1000)).padStart(2, '0');
        return `${h}:${m}:${s}`;
    }

    const tempoAteReset = formatarTempoAteReset();
    const resetLabel = `<div style="font-size:0.85rem; opacity:0.7; margin-bottom:0.5rem">
    Offers change in: <strong id="wonder-trade-countdown">${tempoAteReset}</strong>
</div>`;

    document.getElementById("tooltipTop").style.display = "none";
    document.getElementById("tooltipTitle").innerHTML = "Wonder Trade";
    document.getElementById("tooltipMid").innerHTML = `
        <div class="wonder-trade-confirmation">
            ${resetLabel}
            <div class="trade-preview">
                <div class="trade-side">
                    <img src="img/pkmn/sprite/${playerOffer}.png">
                    <span>${format(playerOffer)}<br><small>lvl ${pkmn[playerOffer].level}</small></span>
                </div>
                <div class="trade-arrow">⇄</div>
                <div class="trade-side">
                    <img src="img/pkmn/${chosenShiny ? "shiny" : "sprite"}/${systemOffer}.png">
                    <span>${format(systemOffer)}<br><small>lvl 1${chosenShiny ? " ✨ Shiny" : ""}</small></span>
                </div>
            </div>
            <p>${favorito ? `<strong>${format(playerOffer)}</strong> is a favorite. Unmark the star to trade.` : emUso ? `<strong>${format(playerOffer)}</strong> is in a team, training or genetics. Remove it to trade.` : `Trade <strong>${format(playerOffer)}</strong> for <strong>${format(systemOffer)}</strong>?`}</p>
        </div>
    `;

    // Atualiza o countdown enquanto o tooltip estiver aberto
    const wonderCountdownInterval = setInterval(() => {
        const el = document.getElementById('wonder-trade-countdown');
        if (!el) { clearInterval(wonderCountdownInterval); return; }
        const t = formatarTempoAteReset();
        if (t) el.textContent = t;
        else { el.textContent = 'soon'; clearInterval(wonderCountdownInterval); }
    }, 1000);

    document.getElementById("tooltipBottom").innerHTML = `
        <div class="trade-buttons">
            ${emUso || favorito ? "" : `<div onclick="performTrade('${playerOffer}', '${systemOffer}', ${chosenShiny})" class="custom-challenge-button" style="background:#60BE58">Accept</div>`}
            <div onclick="fecharEGuardar()" class="custom-challenge-button" style="background:#D3425F">Decline</div>
        </div>
    `;

    openTooltip();
}

function fecharWonderMenu() {
    document.getElementById("wonder-menu").style.display = "none";
}

    // Crie esta função auxiliar:
    function fecharEGuardar() {
        closeTooltip();
        // Garante que o estado de "oferecido" foi salvo no save do jogo
        saved.wonderTradeOffered = true;
        saveGame();
    }

    function updateWonderTradeUI() {
    const wonderButton = document.getElementById("menu-wonder-trade");
    if (!wonderButton) return;

    if (saved.wonderTradeClaimed) {
        // Bloqueia o ícone
        wonderButton.classList.add("menu-item-locked");
    } else {
        // Libera o ícone
        wonderButton.classList.remove("menu-item-locked");
    }
}


function currentDailyCatchHalfDay(){
    return Math.floor(Date.now() / (1000 * 60 * 60 * 12))
}

function isDailyCatchUnlocked(){
    return saved.tutorialStep === `none`
}

function isDailyCatchAvailable(){
    if (!isDailyCatchUnlocked()) return false
    const halfDayNumber = currentDailyCatchHalfDay()
    return saved.dailyCatchLastUsedHalfDay !== halfDayNumber
}

function hasAnyPokemonAtLevel(level){
    for (const i in pkmn){
        if (!pkmn[i]) continue
        if (pkmn[i].caught > 0 && typeof pkmn[i].level === `number` && pkmn[i].level >= level) return true
    }
    return false
}

function resetStoredDailyCatchIfExpired(){
    const halfDayNumber = currentDailyCatchHalfDay()
    if (saved.dailyCatchPokemonHalfDay !== halfDayNumber){
        saved.dailyCatchPokemon = undefined
        saved.dailyCatchPokemonHalfDay = undefined
        saved.dailyCatchAttempts = 0
        dailyCatchAttempts = 0
    }
}

function isMythicTradePokemon(poke) {
    // Agora a função valida diretamente a variável global
    if (typeof MYTHIC_TRADES === 'undefined') {
        console.warn("Mythic list not loaded, blocking mythics for safety.");
        return true; 
    }
    return MYTHIC_TRADES.some(trade => trade.pkmnId === poke);
}

function getStoredDailyCatchPokemon(){
    resetStoredDailyCatchIfExpired()
    if (!isDailyCatchAvailable()){
        if (dailyCatchStatusMessage && saved.dailyCatchPokemon) return saved.dailyCatchPokemon
        return undefined
    }
    if (isMythicTradePokemon(saved.dailyCatchPokemon)){
        saved.dailyCatchPokemon = undefined
        saved.dailyCatchPokemonHalfDay = undefined
        saved.dailyCatchAttempts = 0
        dailyCatchPokemon = undefined
        dailyCatchAttempts = 0
        return undefined
    }
    if (saved.dailyCatchPokemonHalfDay === currentDailyCatchHalfDay()) return saved.dailyCatchPokemon
    return undefined
}

function getDailyCatchRemainingText(){
    const ahora = Date.now()
    const halfDayNumber = Math.floor(ahora / (1000 * 60 * 60 * 12))
    const nextHalfDayStart = (halfDayNumber + 1) * (1000 * 60 * 60 * 12)
    const diff = nextHalfDayStart - ahora
    const horas = String(Math.floor(diff / 3600000)).padStart(2, '0')
    const minutos = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0')
    const segundos = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
    return `${horas}:${minutos}:${segundos}`
}

function getDailyCatchRank(poke){
    const pkmnData = pkmn[poke]
    const division = pkmnData ? returnPkmnDivision(pkmnData) : undefined
    if (division) {
        if (division === `D` || division === `C`) return `common`
        if (division === `B`) return `uncommon`
        if (division === `A`) return `rare`
        if ([`S`, `SS`, `SSS`, `SSS+`].includes(division)) return `legendary`
    }
    const bst = pkmnData?.bst
    if (!bst) return `common`
    const total = Object.values(bst).reduce((sum, value) => sum + (value || 0), 0)
    if (total >= 540) return `legendary`
    if (total >= 460) return `rare`
    if (total >= 380) return `uncommon`
    return `common`
}

function getDailyCatchChance(rank, ballId){
    const chances = {
        common: { pokeball: 0.5, greatball: 0.75, ultraball: 0.98, masterball: 1 },
        uncommon: { pokeball: 0.25, greatball: 0.55, ultraball: 0.85, masterball: 1 },
        rare: { pokeball: 0.05, greatball: 0.25, ultraball: 0.65, masterball: 1 },
        legendary: { pokeball: 0.005, greatball: 0.01, ultraball: 0.05, masterball: 1 },
    }
    return chances[rank]?.[ballId] ?? 0
}

function getDailyCatchRankWeight(rank){
    const weights = {
        common: 10,
        uncommon: 5,
        rare: 2,
        legendary: 1,
    }
    return weights[rank] ?? 1
}

function weightedPickByWeight(items){
    const totalWeight = items.reduce((sum, item) => sum + item.weight, 0)
    if (totalWeight <= 0) return undefined
    let threshold = Math.random() * totalWeight
    for (const item of items) {
        threshold -= item.weight
        if (threshold <= 0) return item
    }
    return items[items.length - 1]
}

function formatIvStat(stat){
    const labels = {
        hp: `HP`,
        atk: `Attack`,
        def: `Defense`,
        satk: `Sp. Atk`,
        sdef: `Sp. Def`,
        spe: `Speed`,
    }
    return labels[stat] ?? stat
}

function improveOwnedDailyCatchIv(poke){
    const ivs = pkmn[poke]?.ivs
    if (!ivs) return null
    const available = Object.keys(ivs).filter(stat => ivs[stat] < 6)
    if (available.length === 0) return null
    const stat = arrayPick(available)
    ivs[stat] = Math.min(6, ivs[stat] + 1)
    pkmn[poke].dictionaryTagIvSum = ivs.hp + ivs.atk + ivs.satk + ivs.spe + ivs.sdef + ivs.def
    return stat
}

function chooseDailyCatchPokemon(){
    const weightedPool = []
    const blockLegendary = !hasAnyPokemonAtLevel(50)
    for (const i in pkmn){
        if (pkmn[i].tagObtainedIn == `unobtainable`) continue
        if (pkmn[i].hidden == true) continue
        if (pkmn[i].tagObtainedIn === undefined) continue
        if (isMythicTradePokemon(i)) continue
        const rank = getDailyCatchRank(i)
        if (blockLegendary && rank === `legendary`) continue
        const weight = getDailyCatchRankWeight(rank)
        if (weight <= 0) continue
        weightedPool.push({ id: i, weight })
    }
    if (weightedPool.length == 0) return `magikarp`
    return weightedPickByWeight(weightedPool).id
}

function claimDailyCatch(){
    if (!isDailyCatchUnlocked()){
        document.getElementById(`tooltipMid`).innerHTML = `Complete the tutorial first to unlock the Daily Catch.`
        openTooltip()
        return
    }
    if (!isDailyCatchAvailable()){
        document.getElementById(`tooltipMid`).innerHTML = `Daily Catch is on cooldown. Wait ${getDailyCatchRemainingText()}`
        openTooltip()
        return
    }
    resetStoredDailyCatchIfExpired()
    dailyCatchStatusMessage = ""
    if (!saved.dailyCatchPokemon || saved.dailyCatchPokemonHalfDay !== currentDailyCatchHalfDay()){
        saved.dailyCatchPokemon = chooseDailyCatchPokemon()
        saved.dailyCatchPokemonHalfDay = currentDailyCatchHalfDay()
        saved.dailyCatchAttempts = 0
        dailyCatchAttempts = 0
    } else {
        dailyCatchAttempts = saved.dailyCatchAttempts ?? 0
    }

    // TRAVA DE SEGURANÇA IMEDIATA
    if (isMythicTradePokemon(saved.dailyCatchPokemon)) {
        console.warn("Mythic detected in Daily Catch, forcing reset.");
        saved.dailyCatchPokemon = undefined;
        saved.dailyCatchPokemonHalfDay = undefined;
        saved.dailyCatchAttempts = 0;
        saveGame();
        document.getElementById(`daily-catch-message`).textContent = "Error loading Pokémon. Try again.";
        return;
    }

    dailyCatchPokemon = saved.dailyCatchPokemon
    updateDailyCatchMenu()
    openMenu()
    document.getElementById(`daily-catch-menu`).style.display = `flex`
}

function updateDailyCatchMenu(){
    const menu = document.getElementById(`daily-catch-menu`)
    if (!menu) return
    resetStoredDailyCatchIfExpired()
    const available = isDailyCatchAvailable()
    const storedPoke = getStoredDailyCatchPokemon()
    if (available && !storedPoke){
        saved.dailyCatchPokemon = chooseDailyCatchPokemon()
        saved.dailyCatchPokemonHalfDay = currentDailyCatchHalfDay()
        saved.dailyCatchAttempts = 0
        dailyCatchAttempts = 0
    }
    dailyCatchPokemon = getStoredDailyCatchPokemon()
    dailyCatchAttempts = saved.dailyCatchAttempts ?? 0
    const triesLeft = DAILY_CATCH_MAX_ATTEMPTS - dailyCatchAttempts

    if (dailyCatchPokemon){
        const rank = getDailyCatchRank(dailyCatchPokemon)
        document.getElementById(`daily-catch-pkmn`).src = `img/pkmn/sprite/${dailyCatchPokemon}.png`
        document.getElementById(`daily-catch-pkmn-name`).textContent = format(dailyCatchPokemon)
        document.getElementById(`daily-catch-pkmn-rank`).textContent = `Rank: ${rank.charAt(0).toUpperCase() + rank.slice(1)}`
    } else {
        document.getElementById(`daily-catch-pkmn`).src = `img/icons/locked.png`
        document.getElementById(`daily-catch-pkmn-name`).textContent = ``
        document.getElementById(`daily-catch-pkmn-rank`).textContent = ``
    }

    //const defaultMessage = available ? `Escolha uma Poké Bola. ${triesLeft} ${triesLeft == 1 ? `try` : `tries`} left.` : `Daily Catch cooldown: ${getDailyCatchRemainingText()}`
    
    // DEPOIS:
    const alreadyCaught = dailyCatchPokemon && pkmn[dailyCatchPokemon]?.caught > 0
    const defaultMessage = available
        ? alreadyCaught
            ? `You already have ${format(dailyCatchPokemon)}! Using Poké Balls will improve one of its IVs. ${triesLeft} ${triesLeft == 1 ? `try` : `tries`} left.`
            : `Choose a Poké Ball. ${triesLeft} ${triesLeft == 1 ? `try` : `tries`} left.`
        : `Daily Catch cooldown: ${getDailyCatchRemainingText()}`
    
    
    document.getElementById(`daily-catch-message`).textContent = dailyCatchStatusMessage || defaultMessage
    document.querySelectorAll(`.daily-catch-ball-button`).forEach(button => {
        const ballId = button.dataset.ballId
        const count = item[ballId]?.got || 0
        button.innerHTML = `${button.dataset.ballLabel}\n(${count})`
        const disabled = !(count > 0 && available && triesLeft > 0)
        button.style.opacity = disabled ? `0.45` : `1`
        button.classList.toggle(`disabled`, disabled)
    })
    document.querySelectorAll(`.time-counter-daily`).forEach(el => {
        el.textContent = getDailyCatchRemainingText()
    })
}

function attemptDailyCatch(ballId){
    if (!isDailyCatchUnlocked()){
        document.getElementById(`daily-catch-message`).textContent = `Complete the tutorial first to unlock the Daily Catch.`
        return
    }
    if (!isDailyCatchAvailable()){
        claimDailyCatch()
        return
    }
    resetStoredDailyCatchIfExpired()
    if (!saved.dailyCatchPokemon || saved.dailyCatchPokemonHalfDay !== currentDailyCatchHalfDay()){
        saved.dailyCatchPokemon = chooseDailyCatchPokemon()
        saved.dailyCatchPokemonHalfDay = currentDailyCatchHalfDay()
        saved.dailyCatchAttempts = 0
    }
    dailyCatchPokemon = saved.dailyCatchPokemon
    dailyCatchAttempts = saved.dailyCatchAttempts ?? 0

    if (dailyCatchAttempts >= DAILY_CATCH_MAX_ATTEMPTS){
        document.getElementById(`daily-catch-message`).textContent = `No tries left. Wait ${getDailyCatchRemainingText()}`
        return
    }
    const ballItem = item[ballId]
    if (!ballItem || ballItem.got <= 0){
        document.getElementById(`daily-catch-message`).textContent = `You need at least one ${format(ballId)}.`
        return
    }
    ballItem.got--
    dailyCatchAttempts++
    saved.dailyCatchAttempts = dailyCatchAttempts

    const currentHalfDay = currentDailyCatchHalfDay()

    if (pkmn[dailyCatchPokemon].caught > 0){
        const improvedStat = improveOwnedDailyCatchIv(dailyCatchPokemon)
        if (improvedStat){
            document.getElementById(`daily-catch-message`).textContent = `You already have ${format(dailyCatchPokemon)}. The IV of ${formatIvStat(improvedStat)} went up by 1!`
        } else {
            document.getElementById(`daily-catch-message`).textContent = `You already have ${format(dailyCatchPokemon)} and its IVs are already maxed.`
        }
        if (dailyCatchAttempts >= DAILY_CATCH_MAX_ATTEMPTS){
            saved.dailyCatchLastUsedHalfDay = currentHalfDay
            saved.dailyCatchPokemon = undefined
            saved.dailyCatchPokemonHalfDay = undefined
            saved.dailyCatchAttempts = 0
            dailyCatchPokemon = undefined
            dailyCatchAttempts = 0
        }
        updateItemBag()
        updateDailyCatchMenu()
        return
    }

    const rank = getDailyCatchRank(dailyCatchPokemon)
    const chance = getDailyCatchChance(rank, ballId)
    const success = Math.random() < chance
    if (success || ballId === `masterball`){
        const caughtPokemon = dailyCatchPokemon
        givePkmn(pkmn[caughtPokemon], 1)
        saved.dailyCatchLastUsedHalfDay = currentHalfDay
        saved.dailyCatchAttempts = 0
        dailyCatchStatusMessage = `Congratulations! You caught ${format(caughtPokemon)} with ${format(ballId)}!`
        updateItemBag()
        updateDailyCatchMenu()
        return
    }
    const currentPoke = dailyCatchPokemon
    if (dailyCatchAttempts >= DAILY_CATCH_MAX_ATTEMPTS){
        saved.dailyCatchLastUsedHalfDay = currentHalfDay
        saved.dailyCatchAttempts = 0
        dailyCatchStatusMessage = `Not this time! You used every attempt. Come back in ${getDailyCatchRemainingText()}.`
    } else {
        dailyCatchStatusMessage = `Not this time! Tries left: ${DAILY_CATCH_MAX_ATTEMPTS - dailyCatchAttempts}.`
    }
    updateItemBag()
    updateDailyCatchMenu()
}


function claimMysteryGift(){


        if (areas.vsGymLeaderBrock.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Defeat Gym Leader Brock in Gyms to unlock`
        openTooltip()
        return
        }

    openMenu()
    document.getElementById("tooltipTop").innerHTML = `<img src="img/pkmn/shiny/${mysteryGift.icon}.png">`
    document.getElementById("tooltipTitle").innerHTML = `Mystery Gift`
    document.getElementById("tooltipMid").innerHTML = `${mysteryGift.info}<br>You have until ${mysteryGift.duration.toLocaleString("en-US", {month: "long",day: "numeric"})} to claim`
    document.getElementById("tooltipBottom").innerHTML = `<span data-pkmn-editor=${mysteryGift.icon} id="mystery-claim-button"><img src="img/items/gift.png" style="scale:4; image-rendering:pixelated; padding: 3rem 0; cursor:help"
    style="cursor:pointer; font-size:2rem" id="prevent-tooltip-exit"></span>`
    openTooltip()

    document.getElementById("mystery-claim-button").addEventListener("contextmenu", (e) => {
    mysteryGift.effect();
    saved.mysteryGiftClaimed = true
    });

}


setInterval(() => {
    pkmnWalk()
}, 500);

let walkingPkmn = []
function pkmnWalkCandidates(){
for (const i in pkmn) if (pkmn[i].caught>0) walkingPkmn.push(i)
}


function pkmnWalk(){


    if (saved.currentArea!==undefined) return


    if (walkingPkmn.length<5 && rng(0.9)) return
    if (walkingPkmn.length<20 && rng(0.8)) return
    if (walkingPkmn.length<100 && rng(0.5)) return
    if (walkingPkmn.length<200 && rng(0.3)) return
    if (walkingPkmn.length<300 && rng(0.2)) return
    if (walkingPkmn.length<400 && rng(0.1)) return

    const div = document.createElement(`div`)
    div.className = `pkmn-walk`


    const duration = random(5,25)

    if (rng(0.5)) div.style.scale = `-1 1`


    pickedPkmn = arrayPick(walkingPkmn)


    const now = new Date();
    if (now.getHours() === 20 && now.getMinutes() < 30) {
    if (rng(1/80)) pickedPkmn = `ufo`
    }

    if (pickedPkmn == undefined) return

    let shiny = `sprite`
    if (pkmn[pickedPkmn]?.shiny) shiny = `shiny`

    if (pickedPkmn !== `ufo`) div.style.pointerEvents = "none"
    if (pickedPkmn == `ufo`){
       div.addEventListener("click", e => {
            secretFight(areas.secretHumanoid.id);
        })
    }


    if (pkmn[pickedPkmn]?.type.includes("flying") || pickedPkmn == `ufo`){

    let position = random(5,50)
    div.style.top = `${position}%`
    div.style.zIndex = position-100
    const scale = random(0.5,1.5)


    div.innerHTML = `
    <img src="img/pkmn/${shiny}/${pickedPkmn}.png"
    style="
    animation: pkmn-active 0.5s infinite, pkmn-walk ${duration}s 1 linear; scale: -${scale} ${scale};
    "
    >
    `

    } else {
    if (rng(0.7)) return
    let position = random(70,90)
    div.style.top = `${position}%`
    div.style.zIndex = position-100

    div.innerHTML = `
    <img src="img/pkmn/${shiny}/${pickedPkmn}.png"
    style="
    animation: pkmn-active 0.5s infinite, pkmn-walk ${duration}s 1 linear;
    "
    >
    `

    }


    document.getElementById(`main-content`).appendChild(div)

    setTimeout(() => {
    div.remove()
    }, duration*1000);


}


let statPkmnTotal = 0
let statPkmnGot = 0
let statPkmnShinyGot = 0

function arceusCheck(){

    if (pkmn.arceus.movepool.length==0) pkmn.arceus.movepool.push(move.judgment.id)

    for (const i in pkmn) {
        if (pkmn[i].hidden) continue
        if (pkmn[i].tagObtainedIn == "unobtainable") continue
        statPkmnTotal++
        if (pkmn[i].caught==0) continue
        statPkmnGot++
        if (pkmn[i].shiny != true) continue
        statPkmnShinyGot++
    }

    if (statPkmnGot == statPkmnTotal) {
        pkmn.arceus.caught = 1
    } else {
        pkmn.arceus.caught = 0
        for (const i in saved.previewTeams) { //goodbye g
            for (const st in saved.previewTeams[i]){
            if (saved.previewTeams[i][st].pkmn == pkmn.arceus.id) saved.previewTeams[i][st].pkmn = undefined
            }
        }
    }

    if (statPkmnShinyGot == statPkmnTotal) {
        pkmn.arceus.shiny = true
    } else pkmn.arceus.shiny = undefined


}


function seasonalSwitch(){


    //document.getElementById("tooltipTop").innerHTML = `<img src="img/pkmn/shiny/${mysteryGift.icon}.png">`
    document.getElementById("tooltipTitle").innerHTML = `Select an event`
    document.getElementById("tooltipMid").innerHTML = `Choose the seasonal event to start. It lasts 10 days and replaces any event already running. That event's seasonal shop does not open`
    document.getElementById("tooltipBottom").innerHTML = `<div id="seasonal-pick-listing"></div>`
    openTooltip()


    for (const i in season){

        const div = document.createElement(`div`)

        div.className = `season-pick`

        div.style.filter = `hue-rotate(${season[i].hue}deg)`
        div.innerHTML = `
        <img style="filter:hue-rotate(-${season[i].hue}deg)" class="sprite-trim" src="img/pkmn/sprite/${season[i].icon.id}.png">
        <span>${season[i].name}</span>
        `

        document.getElementById(`seasonal-pick-listing`).appendChild(div)


        div.addEventListener("click", e => {

         closeTooltip()
         item.festivalTicket.got--
         updateItemBag()


         const endDate = new Date()
         endDate.setDate(endDate.getDate() + 10)

         saved.temporalSeason = {
            season: i,
            ate: endDate.getTime(),
            end: { month: endDate.getMonth() + 1, day: endDate.getDate() },
        }

        seasonCheck()
        changeTheme()


        })


    }


}


function seasonCheck() {

    let newSeason = false
    const now = new Date();
    const month = now.getMonth() + 1;  // to 1-indexed
    const day = now.getDate();
    const current = month * 100 + day;

    let matchedSeason = undefined;

    for (const [key, seasonData] of Object.entries(season)) {
        const start = seasonData.start.month * 100 + seasonData.start.day;
        const end = seasonData.end.month * 100 + seasonData.end.day;

        // year wraparound
        const inRange = end < start
            ? current >= start || current <= end
            : current >= start && current <= end;

        if (inRange) {
            if (saved.temporalSeason){
            delete saved.temporalSeason
            newSeason = true;
            }
            matchedSeason = key;
            break;  // Stop after finding a match
        }
    }

    // Check if season changed from undefined to something
    if (matchedSeason !== undefined && saved.ultimoEvento !== matchedSeason) {
        newSeason = true;
    }


    //temporal season check, for festive tickets
    if (saved.temporalSeason) {
        const endDate = saved.temporalSeason.end.month * 100 + saved.temporalSeason.end.day;

        // check if today is less than or equal to the end date
        if (Date.now() <= (saved.temporalSeason.ate || 0) && season[saved.temporalSeason.season]) {
            matchedSeason = saved.temporalSeason.season;
        } else {
            // temporal season has expired, remove it
            delete saved.temporalSeason;
        }
    }


    saved.currentSeason = matchedSeason;
    if (matchedSeason) saved.ultimoEvento = matchedSeason;

    if (newSeason) { //executes once per season, resets shop
        console.info(`${format(saved.currentSeason)} season started, shops restocked!`)
        shop.event1.stock = 20
        shop.event2.stock = 20
        shop.event3.stock = 100
        shop.event4.stock = 20
        shop.event5.stock = 10
        shop.event6.stock = 50
    }


    if (saved.currentSeason == undefined){
        item.oldGateau.got = 0
    }

    if (saved.halloweenThemeUnlocked == true) document.getElementById('settings-theme').innerHTML += '<option value="spooky">spooky</option>';


    if (saved.currentSeason !== undefined && saved.temporalSeason == undefined) {
    document.getElementById('shop-categories').innerHTML += `<div onclick="shopCategory = 'limited'; updateItemShop() "><img src="img/items/cherishball.png">Limited</div>`;
    }

}


function toggleFavorite(){
    saved.favorites ??= {}
    const fav = !saved.favorites[currentEditedPkmn]
    if (fav) saved.favorites[currentEditedPkmn] = true
    else delete saved.favorites[currentEditedPkmn]
    const estrela = document.querySelector("#pkmn-edit-favorite path")
    estrela.setAttribute("fill", fav ? "#FFD23F" : "none")
    estrela.setAttribute("stroke", fav ? "#FFD23F" : "currentColor")
    saveGame()
    updatePokedex()
}

function renamePokemon(){
    document.getElementById("tooltipTop").style.display = "none"
    document.getElementById("tooltipBottom").style.display = "none"
    document.getElementById("tooltipTitle").innerHTML = "Give it a nickname!"
    document.getElementById("tooltipMid").innerHTML = `
    <input id="team-name-field" type="text" maxlength="15" placeholder="${format(currentEditedPkmn)}">
    <span id="prevent-tooltip-exit"></span>
    `

    document.getElementById("team-name-field").addEventListener("keydown", e => {
        if (e.key === "Enter") {
        pkmn[currentEditedPkmn].nickname = document.getElementById("team-name-field").value


        if (currentEditedPkmn == pkmn.onix.id && ["crystal", "Crystal", "crystal onix", "Crystal Onix"].includes(document.getElementById("team-name-field").value)){
                secretFight(areas.secretOnix.id);
                document.getElementById("pkmn-editor").style.display = "none"
                document.getElementById("pokedex-menu").style.display = "none"
                document.getElementById(`pkmn-editor-current-moves`).innerHTML = ""

        }


        document.getElementById("team-name-field").blur()

        document.getElementById("pkmn-editor-nickname").textContent = pkmn[currentEditedPkmn].nickname

        if (saved.currentArea == undefined) updatePreviewTeam()


        closeTooltip()

        }
    });

    openTooltip()
}


saved.lastDimensionRotation = 1

function assignMegaDimension(){


    for (const i in areas){
        if (areas[i].type != "dimensionBlueprint") continue

        areas[`dimensionRaid`+areas[i].tier].difficulty = areas[i].difficulty
        areas[`dimensionRaid`+areas[i].tier].level = areas[i].level
        areas[`dimensionRaid`+areas[i].tier].team = areas[i].team
        areas[`dimensionRaid`+areas[i].tier].reward = areas[i].reward
        areas[`dimensionRaid`+areas[i].tier].icon = areas[i].icon


        areas[`dimensionRift`+areas[i].tier].fieldEffect = undefined
        areas[`dimensionRaid`+areas[i].tier].fieldEffect = areas[i].fieldEffect
        areas[`dimensionRaid`+areas[i].tier].skills = areas[i].skills

    }


    if (saved.lastDimensionRotation == rotationEventCurrent) return
    if (saved.lastDimensionRotation != rotationEventCurrent) { saved.lastDimensionRotation = rotationEventCurrent }


    item.megaShard.got = 0
    item.megaPiece.got = 0
    item.megaChunk.got = 0
    item.megaCluster.got = 0

    const allTypes = ['normal', 'fire', 'water', 'electric', 'grass', 'ice',
                      'fighting', 'poison', 'ground', 'flying', 'psychic',
                      'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];


    areas.dimensionRift1.spawns = {
        common : [pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))]],
    }

    areas.dimensionRift2.spawns = {
        common : [pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))]],
    }

    areas.dimensionRift3.spawns = {
        common : [pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))]],
    }

    areas.dimensionRift4.spawns = {
        common : [pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))], pkmn[randomDivisionPkmn("S",arrayPick(allTypes))]],
    }


    //}


}


function updateMegaDimension(tier){

    return;

    assignMegaDimension()

    areas.dimensionRift1.icon = arrayPick(areas.dimensionRift1.spawns.common)
    areas.dimensionRift2.icon = arrayPick(areas.dimensionRift2.spawns.common)
    areas.dimensionRift3.icon = arrayPick(areas.dimensionRift3.spawns.common)
    areas.dimensionRift4.icon = arrayPick(areas.dimensionRift4.spawns.common)


    if (tier==undefined) {


    document.getElementById("dimension-menu-header").innerHTML = `


    <div style="display:flex; gap:0.2rem" >
    <span >
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><path fill="currentColor" fill-rule="evenodd" d="M30.275 1.686C30.98.74 32.35.123 33.782.75c9.839 4.311 15.33 15.234 12.457 25.9c-3.02 11.213-14.599 17.852-25.85 14.853a16 16 0 0 1-3.925-1.632c.405 1 .888 2.025 1.46 3.011a3.11 3.11 0 0 1-.198 3.425c-.707.944-2.077 1.563-3.508.936c-9.838-4.311-15.33-15.234-12.457-25.9c3.02-11.213 14.6-17.852 25.85-14.853c1.41.376 2.725.93 3.925 1.632c-.405-1-.888-2.025-1.46-3.011a3.11 3.11 0 0 1 .199-3.425m-21.06 20.55a15.6 15.6 0 0 0 1.465 11.742l.02.13a33 33 0 0 0 .735 3.32a34.5 34.5 0 0 0 1.609 4.63c-6.276-4.187-9.482-12.02-7.42-19.674c2.442-9.068 11.82-14.465 20.957-12.03c6.302 1.68 10.026 8.115 8.343 14.362c-1.38 5.124-6.683 8.18-11.856 6.801a2 2 0 1 0-1.03 3.865c7.286 1.943 14.79-2.356 16.748-9.626a15.6 15.6 0 0 0-1.466-11.741l-.02-.13a26 26 0 0 0-.134-.75a36 36 0 0 0-.6-2.57a34.5 34.5 0 0 0-1.61-4.63c6.276 4.187 9.482 12.02 7.42 19.674c-2.442 9.068-11.82 14.464-20.957 12.029c-6.301-1.68-10.025-8.114-8.342-14.36c1.38-5.125 6.683-8.181 11.856-6.802a2 2 0 1 0 1.03-3.866c-7.287-1.942-14.79 2.357-16.749 9.627M24 30a6 6 0 1 0 0-12a6 6 0 0 0 0 12" clip-rule="evenodd"/></svg>

    Mega-Dimension
    </span>
    <span class="header-help" data-help="Dimension"><svg  style="opacity:0.8; pointer-events:none" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><g fill="currentColor"><g opacity="0.2"><path d="M12.739 17.213a2 2 0 1 1-4 0a2 2 0 0 1 4 0"/><path fill-rule="evenodd" d="M10.71 5.765c-.67 0-1.245.2-1.65.486c-.39.276-.583.597-.639.874a1.45 1.45 0 0 1-2.842-.574c.227-1.126.925-2.045 1.809-2.67c.92-.65 2.086-1.016 3.322-1.016c2.557 0 5.208 1.71 5.208 4.456c0 1.59-.945 2.876-2.169 3.626a1.45 1.45 0 1 1-1.514-2.474c.57-.349.783-.794.783-1.152c0-.574-.715-1.556-2.308-1.556" clip-rule="evenodd"/><path fill-rule="evenodd" d="M10.71 9.63c.8 0 1.45.648 1.45 1.45v1.502a1.45 1.45 0 1 1-2.9 0V11.08c0-.8.649-1.45 1.45-1.45" clip-rule="evenodd"/><path fill-rule="evenodd" d="M14.239 8.966a1.45 1.45 0 0 1-.5 1.99l-2.284 1.367a1.45 1.45 0 0 1-1.49-2.488l2.285-1.368a1.45 1.45 0 0 1 1.989.5" clip-rule="evenodd"/></g><path d="M11 16.25a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0"/><path fill-rule="evenodd" d="M9.71 4.065c-.807 0-1.524.24-2.053.614c-.51.36-.825.826-.922 1.308a.75.75 0 1 1-1.47-.297c.186-.922.762-1.696 1.526-2.236c.796-.562 1.82-.89 2.919-.89c2.325 0 4.508 1.535 4.508 3.757c0 1.292-.768 2.376-1.834 3.029a.75.75 0 0 1-.784-1.28c.729-.446 1.118-1.093 1.118-1.749c0-1.099-1.182-2.256-3.008-2.256m0 5.265a.75.75 0 0 1 .75.75v1.502a.75.75 0 1 1-1.5 0V10.08a.75.75 0 0 1 .75-.75" clip-rule="evenodd"/><path fill-rule="evenodd" d="M12.638 8.326a.75.75 0 0 1-.258 1.029l-2.285 1.368a.75.75 0 1 1-.77-1.287l2.285-1.368a.75.75 0 0 1 1.028.258" clip-rule="evenodd"/></g></svg></span>
    </div>

    <div class="rotation-timer" style="background:transparent; color:white; border-color:white">
    <strong><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6.94 2c.416 0 .753.324.753.724v1.46c.668-.012 1.417-.012 2.26-.012h4.015c.842 0 1.591 0 2.259.013v-1.46c0-.4.337-.725.753-.725s.753.324.753.724V4.25c1.445.111 2.394.384 3.09 1.055c.698.67.982 1.582 1.097 2.972L22 9H2v-.724c.116-1.39.4-2.302 1.097-2.972s1.645-.944 3.09-1.055V2.724c0-.4.337-.724.753-.724"/><path fill="currentColor" d="M22 14v-2c0-.839-.004-2.335-.017-3H2.01c-.013.665-.01 2.161-.01 3v2c0 3.771 0 5.657 1.172 6.828S6.228 22 10 22h4c3.77 0 5.656 0 6.828-1.172S22 17.772 22 14" opacity="0.5"/><path fill="currentColor" d="M18 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/></svg>
    Rotation ${rotationDimensionCurrent}/${rotationDimensionMax}</strong>
    <div class="time-counter-event" style="background:#9F50B5"></div>
    </div>
    `

    updateEventCounters()


    document.getElementById("dimension-listing").innerHTML = `
    <span id="dimension-portal-wrapper" ></span>
    `


    for (const i in areas){
        if (areas[i].type != "dimensionBlueprint") continue
        if (areas[i].rotation != rotationDimensionCurrent) continue


        const div = document.createElement("div")
        div.dataset.pkmn = areas[i].icon.id

        div.className = "dimension-pokemon"

        let dimensionIndicator = `<div style="filter:hue-rotate(100deg)" id="dimension-indicator">★</div>`
        if (areas[i].tier == 2) dimensionIndicator = `<div style="filter:hue-rotate(0deg)" id="dimension-indicator">★★</div>`
        if (areas[i].tier == 3) dimensionIndicator = `<div style="filter:hue-rotate(200deg)" id="dimension-indicator">★★★</div>`
        if (areas[i].tier == 4) dimensionIndicator = `<div style="filter:hue-rotate(300deg)" id="dimension-indicator">★★★★</div>`


        div.innerHTML = `

            ${dimensionIndicator}
            <img class="dimension-bhole" style="animation: rotate 20s infinite linear reverse; scale: 1.3;" src="img/icons/bhole.png">
            <img class="dimension-bhole" src="img/icons/bhole.png">
            <img class="dimension-sprite sprite-trim" src="img/pkmn/sprite/${areas[i].icon.id}.png">
            `

        document.getElementById("dimension-portal-wrapper").appendChild(div);


        div.addEventListener("click", e => {

            updateMegaDimension(areas[i].tier)


        })


    }


    } else { // update the areas on themselves


    document.getElementById("dimension-listing").innerHTML = ""


        for (const i in areas){
        if (areas[i].type != "dimensionBlueprint") continue
        if (areas[i].rotation != rotationDimensionCurrent) continue
        if (areas[i].tier != tier) continue


        const div = document.createElement("div")


        div.className = "dimension-pokemon"

        let dimensionIndicator = `<div style="filter:hue-rotate(100deg)" id="dimension-indicator">★</div>`
        if (areas[i].tier == 2) dimensionIndicator = `<div style="filter:hue-rotate(0deg)" id="dimension-indicator">★★</div>`
        if (areas[i].tier == 3) dimensionIndicator = `<div style="filter:hue-rotate(200deg)" id="dimension-indicator">★★★</div>`
        if (areas[i].tier == 4) dimensionIndicator = `<div style="filter:hue-rotate(300deg)" id="dimension-indicator">★★★★</div>`


        div.dataset.pkmn = areas[i].icon.id


        div.innerHTML = `


        <div class="dimension-info" data-skills="${i}">
        <svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="currentColor"><path d="m226.76 135.48l-66.94 24.34l-24.34 66.94a8 8 0 0 1-15 0l-24.3-66.94l-66.94-24.34a8 8 0 0 1 0-15l66.94-24.3l24.34-66.94a8 8 0 0 1 15 0l24.34 66.94l66.94 24.34a8 8 0 0 1-.04 14.96" opacity="0.2"/><path d="m229.5 113l-63.44-23.06L143 26.5a16 16 0 0 0-30 0L89.94 89.94L26.5 113a16 16 0 0 0 0 30l63.44 23.07L113 229.5a16 16 0 0 0 30 0l23.07-63.44L229.5 143a16 16 0 0 0 0-30m-72.42 39.3a8 8 0 0 0-4.78 4.78L128 223.9l-24.3-66.82a8 8 0 0 0-4.78-4.78L32.1 128l66.82-24.3a8 8 0 0 0 4.78-4.78L128 32.1l24.3 66.82a8 8 0 0 0 4.78 4.78L223.9 128Z"/></g></svg>
        </div>


        <div class="dimension-info" style="left:-3rem; background: rgb(117, 126, 207)" data-field-effects="${i}">
        <svg  xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g fill="currentColor"><path d="M224 92a68 68 0 0 1-68 68H76a44 44 0 1 1 14.2-85.66v.11A68.06 68.06 0 0 1 224 92" opacity="0.2"/><path d="m158.66 196.44l-32 48a8 8 0 1 1-13.32-8.88l32-48a8 8 0 0 1 13.32 8.88M232 92a76.08 76.08 0 0 1-76 76h-23.72l-29.62 44.44a8 8 0 1 1-13.32-8.88L113.05 168H76a52 52 0 0 1 0-104a53 53 0 0 1 8.92.76A76.08 76.08 0 0 1 232 92m-16 0a60.06 60.06 0 0 0-120-3.54a8 8 0 0 1-16-.92q.21-3.66.77-7.23A38 38 0 0 0 76 80a36 36 0 0 0 0 72h80a60.07 60.07 0 0 0 60-60"/></g></svg>
        </div>

            ${dimensionIndicator}
            <img class="dimension-bhole" style="animation: rotate 20s infinite linear reverse; scale: 1.3;" src="img/icons/bhole.png">
            <img class="dimension-bhole" src="img/icons/bhole.png">
            <img class="dimension-sprite sprite-trim" src="img/pkmn/sprite/${areas[i].icon.id}.png">
            `

        document.getElementById("dimension-listing").appendChild(div);


        }


    document.getElementById("dimension-listing").innerHTML += `<div class="dimension-return" onclick="updateMegaDimension()">
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGt9zVddCE"><path fill="#555555" fill-rule="evenodd" stroke="#fff" stroke-linejoin="round" stroke-width="4" d="M44 40.836q-7.34-8.96-13.036-10.168t-10.846-.365V41L4 23.545L20.118 7v10.167q9.523.075 16.192 6.833q6.668 6.758 7.69 16.836Z" clip-rule="evenodd"/></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGt9zVddCE)"/></svg>
    Go back
    </div>`


    for (const i in areas){
        if (areas[i].type != "dimension") continue
        if (areas[i].tier != tier) continue


        const divAreas = document.createElement("div");
        divAreas.className = "explore-ticket";

        if (areas[i].trainer) divAreas.dataset.trainer = i
        else divAreas.dataset.area = i


  let unlockRequirement = ""
        if (areas[i].unlockRequirement && !areas[i].unlockRequirement()) unlockRequirement =`<span class="ticket-unlock">

       <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M2 16c0-2.828 0-4.243.879-5.121C3.757 10 5.172 10 8 10h8c2.828 0 4.243 0 5.121.879C22 11.757 22 13.172 22 16s0 4.243-.879 5.121C20.243 22 18.828 22 16 22H8c-2.828 0-4.243 0-5.121-.879C2 20.243 2 18.828 2 16" opacity="0.5"/><path fill="currentColor" d="M6.75 8a5.25 5.25 0 0 1 10.5 0v2.004c.567.005 1.064.018 1.5.05V8a6.75 6.75 0 0 0-13.5 0v2.055a24 24 0 0 1 1.5-.051z"/></svg>
       <span>${areas[i].unlockDescription}</span>
       </span>`


        divAreas.innerHTML = `
                ${unlockRequirement}
                <span class="hitbox"></span>
                <div style="width: 100%;">
                <span class="explore-ticket-left">

                        <span style="font-size:1.2rem; color:white">${areas[i].name}</span>
                        <span><strong style="background:#9F50B5">Level: ${Math.max(1,areas[i].level-10)}-${areas[i].level}</strong><span></span></span>
                    </span>
                </div>
                <div style="width: 8rem;" class="explore-ticket-right">
                    <span class="explore-ticket-bg" style="background-image: url(img/bg/${areas[i].background}.png);"></span>
                    <img class="explore-ticket-sprite sprite-trim" style="z-index: 10;" src="img/pkmn/sprite/${areas[i].icon.id}.png">
                </div>
        `;


        document.getElementById("dimension-listing").appendChild(divAreas);


    if ( areas[i].unlockRequirement == undefined || areas[i].unlockRequirement() ) {
        divAreas.addEventListener("click", e => {

            saved.currentAreaBuffer = i
            document.getElementById(`preview-team-exit`).style.display = "flex"
            document.getElementById(`team-menu`).style.zIndex = `50`
            document.getElementById(`team-menu`).style.display = `flex`
            document.getElementById("menu-button-parent").style.display = "none"
            updatePreviewTeam()
            afkSeconds = 0
            //document.getElementById(`dimension-menu`).style.display = `none`

        })
        }


    }


    }


}


updateMegaDimension()


window.addEventListener('beforeunload', function(event) {

    if (afkSeconds > 10 && areas[saved.currentArea] != undefined){
        event.preventDefault();
        event.returnValue = '';
        return ''; // Add this for older Firefox versions
    }

});


window.addEventListener('load', function() {


    checkWonderTradeReset();


    loadGame();

    // Calcula quanto tempo passou com o jogo fechado/aba morta
    if (saved.lastFrameRecorded) {
        const timeOffline = (Date.now() - saved.lastFrameRecorded) / 1000;
        // Evita bugar se o tempo for negativo por alguma loucura do relógio
        if (timeOffline > 0) {
            afkSeconds += timeOffline;
            // genética e curry também andam com o jogo fechado
            afkSecondsGenetics += timeOffline;
            if (saved.curry?.time > 0) saved.curry.time = Math.max(0, saved.curry.time - timeOffline);
        }
    }
    saved.lastFrameRecorded = Date.now();

    getSeed();
    seasonCheck();


    if (saved.shopApricornMemoryRotationWhite == undefined) {
            saved.lastShopApricornReset = 100
    updateItemShop()
    }

    //this safefail prevents loading into unexistiing areas
    if (!areas[saved.currentArea]) saved.currentArea = undefined
    if (saved.lastCurryRotation == undefined) saved.lastCurryRotation = 100

    if (saved.currentArea !== undefined) {
        document.getElementById("team-preview").innerHTML = ""
        document.getElementById("content-explore").style.display = "flex"
        initialiseArea()
        updateItemsGot()
    }
    updateItemShop()
    requestAnimationFrame(gameLoop);


    if (saved.firstTimePlaying){
            newGameIntro()
            createArenaCards()
    }

    setTimeout(() => {
        saveGame()
    }, 5000);


    changeTheme()


    updateGameVersion()
    // recarregar depois da primeira luta deixava o tutorial preso na tela e o menu travado
    if (saved.tutorialStep === "battleEnd") saved.tutorialStep = "none"
    openTutorial()

    saved.lastExportReset ??= Date.now();
    saved.currentPreviewNumber ??= 1;
    saved.weatherCooldown ??= 0

    saved.wonderTradeClaimed ??= false;
    saved.dailyCatchLastUsedHalfDay ??= undefined;
    saved.dailyCatchPokemon ??= undefined;
    saved.dailyCatchPokemonHalfDay ??= undefined;
    saved.dailyCatchAttempts ??= 0;

    requestAnimationFrame(loop);

    changeTeamNames()

    setSearchTags()

    assignPokerus()
    resetDailyTimers()

    pkmnWalkCandidates()
    arceusCheck()
    
    assignShopApricorn()


    updateFamilyStarsign()

    if (saved.arenaCard1 == undefined) createArenaCards()
});

function checkWonderTradeReset() {
    // 12 horas em milissegundos
    const dozeHoras = 43200000;
    const agora = Date.now();

    // Verifique se o lastUsed existe. Se não existir, crie-o.
    if (!saved.wonderTradeLastUsed) { saved.wonderTradeClaimed = false; return; }

    if (agora - saved.wonderTradeLastUsed >= dozeHoras) {
        // Tempo expirou — reseta independente de ter aceitado ou recusado
        saved.wonderTradeClaimed = false;
        saved.wonderTradeOffered = false;
        saved.wonderTradePlayerPkmn = null;
        saved.wonderTradeSystemPkmn = null;
        saved.wonderTradeShiny = false;
        saved.wonderTradeLastUsed = null;
        saveGame();
    }
}

// troca a oferta do Wonder Trade quando o período vira
setInterval(checkWonderTradeReset, 60000); // Checa o Wonder Trade a cada 1 minuto
