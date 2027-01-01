// Comemoração de Shiny: qualquer Pokémon que virar Shiny (ovo, prêmio, Wonder Trade,
// Genética...) é percebido no momento de salvar e ganha uma revelação em tela cheia.
const SHINY_POWER = 1.35 // bônus de dano de um Shiny em batalha (usado em os arquivos de scripts/jogo)
const shinyQueue = []

function scanNewShinies() {
    const owned = Object.keys(pkmn).filter(id => pkmn[id].shiny === true)
    // primeiro uso neste save: só registra os que já existem, sem comemorar
    if (!Array.isArray(saved.shinySeen)) { saved.shinySeen = owned; return }
    const fresh = owned.filter(id => !saved.shinySeen.includes(id))
    if (!fresh.length) return
    for (const id of fresh) { saved.shinySeen.push(id); shinyQueue.push({ id, number: saved.shinySeen.length }) }
    if (!document.getElementById("shiny-reveal")) showNextShiny()
}

function shinyName(id) {
    return pkmn[id].rename ? format(pkmn[id].rename) : format(id)
}

function showNextShiny() {
    const next = shinyQueue.shift()
    if (!next) return

    const stars = Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2
        const dist = 110 + (i % 3) * 45
        return `<i style="--x:${Math.round(Math.cos(angle) * dist)}px;--y:${Math.round(Math.sin(angle) * dist)}px;--d:${(i % 7) * 0.12}s">✦</i>`
    }).join("")

    const screen = document.createElement("div")
    screen.id = "shiny-reveal"
    screen.setAttribute("role", "dialog")
    screen.innerHTML = `
        <div class="shiny-flash"></div>
        <div class="shiny-rays"></div>
        <div class="shiny-title">✦ SHINY! ✦</div>
        <div class="shiny-stage">${stars}<img src="img/pkmn/shiny/${next.id}.png" alt=""></div>
        <div class="shiny-name">${shinyName(next.id)}</div>
        <div class="shiny-info">Um encontro de 1 em 4096. Seu <b>${next.number}º Shiny</b>!</div>
        <div class="shiny-bonus">+${Math.round((SHINY_POWER - 1) * 100)}% de dano em batalha</div>
        <button type="button">Incrível!</button>`

    screen.querySelector("button").addEventListener("click", () => {
        screen.remove()
        showNextShiny()
    })
    document.body.appendChild(screen)
    playShinyChime()
    navigator.vibrate?.([60, 40, 60, 40, 180])
}

// brilho sonoro gerado na hora (sem arquivo de áudio)
function playShinyChime() {
    try {
        const ctx = playShinyChime.ctx ||= new (window.AudioContext || window.webkitAudioContext)()
        ctx.resume()
        const notes = [1046.5, 1318.5, 1568, 2093, 1568, 2093, 2637]
        notes.forEach((freq, i) => {
            const t = ctx.currentTime + i * 0.085
            const osc = ctx.createOscillator(), gain = ctx.createGain()
            osc.type = "triangle"
            osc.frequency.value = freq
            gain.gain.setValueAtTime(0.0001, t)
            gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02)
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45)
            osc.connect(gain).connect(ctx.destination)
            osc.start(t)
            osc.stop(t + 0.5)
        })
    } catch (e) { /* sem áudio: a comemoração visual basta */ }
}
