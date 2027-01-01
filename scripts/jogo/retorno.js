// Chillmoon: retorno ao jogador — golpe super efetivo, motivo da derrota e resumo do tempo fora.

// ---- Efetividade do golpe ----
let _ultimaEficacia = 0

function mostrarEficacia(multiplicador) {
    if (afkSeconds > 0 || multiplicador === 1 || Date.now() - _ultimaEficacia < 700) return
    const sprite = document.getElementById("explore-wild-sprite")
    if (!sprite || !sprite.offsetParent) return
    _ultimaEficacia = Date.now()
    const el = document.createElement("div")
    const [classe, texto] = multiplicador > 1 ? ["forte", "Super effective!"] : multiplicador > 0 ? ["fraco", "Not very effective"] : ["nulo", "Doesn't affect"]
    el.className = `eficacia ${classe}`
    el.textContent = texto
    const r = sprite.getBoundingClientRect()
    el.style.left = `${r.left + r.width / 2}px`
    el.style.top = `${r.top + 8}px`
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 900)
}

// ---- Motivo da derrota ----
function motivoDaDerrota() {
    const vivos = Object.values(team).filter(s => s.pkmn && s.pkmn.playerHp > 0).length
    if (vivos > 0 || !(wildPkmnHp > 0)) return null
    const area = areas[saved.currentArea]
    const inimigo = saved.currentPkmn
    if (!pkmn[inimigo] || !area || saved.currentArea === areas.training.id
        || saved.currentArea === areas.frontierSpiralingTower.id || saved.currentArea === areas.frontierBattleFactory.id) return null
    const tipos = pkmn[inimigo].type
    const fortes = Object.keys(typeNames()).filter(t => typeEffectiveness(t, tipos) > 1)
    const nivelTime = Object.values(team).filter(s => s.pkmn).map(s => s.pkmn.level)
    const media = Math.round(nivelTime.reduce((a, b) => a + b, 0) / (nivelTime.length || 1))
    return { inimigo, tipos, fortes, nivel: wildLevel, media, vida: Math.ceil(100 * wildPkmnHp / wildPkmnHpMax) }
}

function typeNames() {
    return { normal: 1, fire: 1, water: 1, grass: 1, electric: 1, ice: 1, fighting: 1, poison: 1, ground: 1,
        flying: 1, psychic: 1, bug: 1, rock: 1, ghost: 1, dragon: 1, dark: 1, steel: 1, fairy: 1 }
}

function mostrarDerrota(d) {
    let el = document.getElementById("area-end-derrota")
    if (!el) {
        el = document.createElement("div")
        el.id = "area-end-derrota"
        const fim = document.getElementById("area-end")
        fim.insertBefore(el, fim.firstChild)
    }
    el.style.display = d ? "flex" : "none"
    if (!d) return
    const etiqueta = t => `<b style="background:${returnTypeColor(t)}">${format(t)}</b>`
    const conselhos = []
    if (d.fortes.length) conselhos.push(`Use moves ${d.fortes.slice(0, 4).map(etiqueta).join(" ")}`)
    if (d.nivel > d.media + 5) conselhos.push(`Raise your team's level: yours is at ${d.media}, the opponent at ${d.nivel}`)
    if (areas.vsGymLeaderMisty.defeated) conselhos.push("Train your team at the Lab: IVs and Hidden Ability change the fight a lot")
    conselhos.push("Swap items and moves, or lead with whoever lasts longer")
    el.innerHTML = `<strong>Your team was defeated</strong>
        <div><img class="sprite-trim" src="img/pkmn/sprite/${d.inimigo}.png" alt=""><span>${format(d.inimigo)} ${d.tipos.map(etiqueta).join(" ")}<br>was left with ${d.vida}% HP</span></div>
        <ul>${conselhos.map(c => `<li>${c}</li>`).join("")}</ul>`
}

const _leaveCombatBase = leaveCombat
leaveCombat = function () {
    const derrota = saved.currentArea !== undefined ? motivoDaDerrota() : null
    if (derrota) saved.autoRefight = false
    _leaveCombatBase()
    saved.cacada = undefined // sair ou perder quebra a corrente
    mostrarDerrota(derrota)
}

// ---- Resumo do que aconteceu enquanto o jogador estava fora ----
let _fora = null

function fotografia() {
    let itens = 0, capturas = 0
    for (const i in item) if (i !== "mysteryEgg") itens += item[i].got || 0
    for (const i in pkmn) capturas += (pkmn[i].caught || 0) + (pkmn[i].newPokemon ? 1 : 0)
    return { itens, capturas, derrotas: metas().total.derrotar || 0, andar: saved.torreRecorde || 0 }
}

function comecouAusencia(segundos) {
    if (segundos < 60 || saved.currentArea === undefined) return
    if (_fora) _fora.segundos += segundos
    else _fora = { segundos, antes: fotografia() }
}

function conferirAusencia() {
    if (!_fora || (afkSeconds > 1 && saved.currentArea !== undefined)) return
    const depois = fotografia()
    const partes = []
    const dif = k => depois[k] - _fora.antes[k]
    if (dif("derrotas") > 0) partes.push(`${dif("derrotas")} Pokémon defeated`)
    if (dif("itens") > 0) partes.push(`+${dif("itens")} itens`)
    if (dif("capturas") > 0) partes.push(`+${dif("capturas")} Pokémon`)
    const min = Math.round(_fora.segundos / 60)
    const tempo = min >= 60 ? `${Math.floor(min / 60)}h ${min % 60}min` : `${min} min`
    if (partes.length) {
        const el = document.createElement("div")
        el.id = "resumo-fora"
        el.innerHTML = `<div><strong>While you were away (${tempo})</strong>${partes.map(p => `<p>${p}</p>`).join("")}<button type="button">Continue</button></div>`
        el.querySelector("button").onclick = () => el.remove()
        document.getElementById("resumo-fora")?.remove()
        document.body.appendChild(el)
    }
    _fora = null
}

setInterval(conferirAusencia, 1000)
