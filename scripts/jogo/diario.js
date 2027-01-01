// Chillmoon: telas Diário e Laboratório, e liberação gradual do menu.

let _hubModo = "diario"
let _hubAba = "missoes"

// telas abertas no meio de uma batalha escondem a área por baixo
function esconderBatalha() {
    if (saved.currentArea !== undefined && !areas[saved.currentArea]?.isLegendsBattle) document.getElementById("content-explore").style.display = "none"
}

const hubEl = () => document.getElementById("hub-menu")

function fecharHub() {
    if (hubEl()) hubEl().style.display = "none"
}

function abrirHub(modo) {
    _hubModo = modo
    navHideAll()
    if (document.getElementById("menu-button").classList.contains("menu-button-open")) openMenu()
    saved.currentAreaBuffer = undefined
    esconderBatalha()
    desenharHub()
    hubEl().style.display = "flex"
    hubEl().scrollTop = 0
}

function barra(feito, meta) {
    return `<div class="meta-barra"><i style="width:${Math.min(100, 100 * feito / meta)}%"></i></div>`
}

function cartaoMeta(texto, feito, meta, premio, pego, acao) {
    const pronto = feito >= meta
    return `<div class="meta-cartao${pego ? " pego" : ""}">
        <div><strong>${texto}</strong>${barra(feito, meta)}<small>${Math.min(feito, meta)}/${meta}</small><div class="meta-premio">${textoPremio(premio)}</div></div>
        ${pego ? "<b>✔</b>" : `<button type="button" ${pronto ? acao : "disabled"}>Pegar</button>`}</div>`
}

const EXTRAS = [
    { id: "menu-daily-catch", nome: "Captura Diária", livre: () => isDailyCatchAvailable(), trava: "Disponível de tempos em tempos, depois que você tiver um Pokémon forte" },
    { id: "menu-wonder-trade", nome: "Wonder Trade", livre: () => areas.vsMasterTrainerGeeta.defeated && !saved.wonderTradeClaimed, trava: "Libera ao vencer Master Trainer Geeta (uma troca por período)" },
    { id: "menu-mystery-gift", nome: "Mystery Gift", livre: () => areas.vsGymLeaderBrock.defeated && !saved.mysteryGiftClaimed && new Date() <= mysteryGift.duration, trava: "Sem presente disponível agora" },
    { id: "menu-export-reward", nome: "Bônus de Backup", livre: () => areas.vsGymLeaderBrock.defeated && !saved.claimedExportReward, trava: "Já recebido, ou ainda não liberado (vença Leader Brock)" },
]

const ABAS = {
    missoes() {
        const lista = missoesDoDia().map(x => cartaoMeta(x.texto, x.estado.feito, x.meta, x.premio, x.estado.pego, `data-missao="${x.id}"`)).join("")
        const torre = saved.torreRecorde ? `<p class="hub-nota">Recorde na Torre: andar ${saved.torreRecorde}. A cada 10 andares novos há um prêmio.</p>` : ""
        return `<p class="hub-nota">Três missões novas por dia.</p>${lista}${torre}`
    },
    marcos() {
        const m = metas().marcos
        const peso = x => m[x.id] ? 2 : x.feito >= x.meta ? 0 : 1
        return listaDeMarcos().sort((a, b) => peso(a) - peso(b) || (b.feito / b.meta) - (a.feito / a.meta))
            .map(x => cartaoMeta(x.texto, x.feito, x.meta, x.premio, m[x.id], `data-marco="${x.id}"`)).join("")
    },
    shiny() {
        const ids = Object.keys(pkmn).filter(i => pkmn[i].shiny && pkmn[i].caught > 0)
        const cacada = saved.cacada && areas[saved.cacada.area]
            ? `<p class="hub-nota">Corrente atual: ${format(saved.cacada.area)} · ${saved.cacada.n} vitórias</p>`
            : ""
        const grade = ids.length
            ? `<div class="album">${ids.map(i => `<div data-pkmn-editor="${i}"><img class="sprite-trim" src="img/pkmn/shiny/${i}.png" alt=""><small>${format(i)}</small></div>`).join("")}</div>`
            : `<p class="hub-nota">Nenhum Shiny ainda.</p>`
        return `<p class="hub-nota"><strong>${ids.length}</strong> Shiny na coleção. A chance é de 1/4096. Vencer 100 vezes seguidas na mesma área dá um segundo sorteio, e 300 vezes um terceiro. Sair ou ser derrotado quebra a corrente.</p>${cacada}${grade}`
    },
    extras() {
        return EXTRAS.map(x => {
            const livre = x.livre()
            return `<button type="button" class="hub-grande" data-extra="${x.id}"${livre ? "" : " disabled"}>${x.nome}${livre ? "" : `<small>${x.trava}</small>`}</button>`
        }).join("")
    },
}

function desenharHub() {
    const el = hubEl()
    if (_hubModo === "lab") {
        const genetica = areas.vsEliteFourLance.defeated
        el.innerHTML = `<div class="hub-titulo">Laboratório</div><div class="hub-lista">
            <button type="button" class="hub-grande" data-lab="training">Treino<small>Fortaleça um Pokémon: nível, IVs, golpes e Hidden Ability</small></button>
            <button type="button" class="hub-grande" data-lab="genetics">${genetica ? "" : "🔒 "}Genética<small>${genetica ? "Combine dois Pokémon para melhorar um deles" : "Libera ao vencer Elite Four Lance no VS"}</small></button></div>`
    } else {
        const nomes = { eventos: "Eventos", missoes: "Missões", conquistas: "Conquistas", marcos: "Marcos", shiny: "Álbum Shiny", extras: "Extras" }
        el.innerHTML = `<div class="hub-titulo">Diário</div>
            <div class="hub-abas">${Object.entries(nomes).map(([id, n]) => `<button type="button" data-aba="${id}"${id === _hubAba ? ` class="ativa"` : ""}>${n}</button>`).join("")}</div>
            <div class="hub-lista">${ABAS[_hubAba]()}</div>`
    }
    el.querySelectorAll("[data-aba]").forEach(b => b.onclick = () => { _hubAba = b.dataset.aba; desenharHub() })
    el.querySelectorAll("[data-missao]").forEach(b => b.onclick = () => { pegarMissao(b.dataset.missao); desenharHub() })
    el.querySelectorAll("[data-marco]").forEach(b => b.onclick = () => { pegarMarco(b.dataset.marco); desenharHub() })
    el.querySelectorAll("[data-lab]").forEach(b => b.onclick = () => {
        if (b.dataset.lab === "training" && saved.currentArea !== undefined && saved.currentArea !== areas.training.id) return aviso("Termine a batalha antes de treinar")
        switchMenu(b.dataset.lab)
        // switchMenu alterna o menu: aqui ele já estava fechado, então fecha de novo
        if (document.getElementById("menu-button").classList.contains("menu-button-open")) openMenu()
    })
    el.querySelectorAll("[data-extra]").forEach(b => b.onclick = () => { fecharHub(); document.getElementById(b.dataset.extra).click() })
}

// ---- Menu: só aparece o que já foi liberado ----
const LIBERACOES = [
    { id: "menu-item-shop", nome: "Loja", livre: () => areas.vsGymLeaderBrock.defeated, como: "vença Leader Brock em Ginásios" },
    { id: "menu-item-lab", nome: "Laboratório", livre: () => areas.vsGymLeaderMisty.defeated, como: "vença Leader Misty em Ginásios" },
    { id: "menu-item-legends", nome: "Lendários", livre: () => regiaoCompleta("kanto") || item.blackApricorn.got > 0 || Object.values(saved.legendsData || {}).some(l => l.unlockedAt || l.defeatCount > 0), como: "complete as insígnias de Kanto" },
]

function atualizarLiberacoes() {
    const jaVistos = saved.liberados
    saved.liberados ??= []
    let proxima
    for (const l of LIBERACOES) {
        const livre = !!l.livre()
        document.getElementById(l.id).style.display = livre ? "" : "none"
        if (!livre) { proxima ??= l; continue }
        if (!saved.liberados.includes(l.id)) {
            saved.liberados.push(l.id)
            // save antigo: não avisa o que o jogador já tinha
            if (jaVistos) aviso(`Novo no menu: ${l.nome}!`)
        }
    }
    const dica = document.getElementById("menu-proximo")
    dica.textContent = proxima ? `Para liberar ${proxima.nome}: ${proxima.como}` : ""
    const pendentes = premiosParaPegar()
    document.getElementById("menu-diario-aviso").textContent = pendentes ? String(pendentes) : ""
}

const _openMenuBase = openMenu
openMenu = function () {
    _openMenuBase()
    atualizarLiberacoes()
}

const _switchMenuBase = switchMenu
switchMenu = function (id) {
    fecharHub()
    _switchMenuBase(id)
}

const _openLegendsBase = openLegendsMenu
openLegendsMenu = function () {
    fecharHub()
    _openLegendsBase()
    esconderBatalha()
}
