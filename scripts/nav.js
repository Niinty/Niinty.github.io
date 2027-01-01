// Navegação entre telas: um único botão "Voltar" que sobe um nível por vez.
const NAV_SCREENS = ["explore-menu", "vs-menu", "gyms-menu", "legends-menu", "item-menu", "team-menu",
    "pokedex-menu", "shop-menu", "training-menu", "genetics-menu", "dictionary-menu", "guide-menu", "settings-menu", "hub-menu"]

const navEl = id => document.getElementById(id)
const navShown = el => !!el && el.style.display !== "none" && getComputedStyle(el).display !== "none"

// Tela que está por cima das outras (maior z-index; no empate, a última no documento)
function navTopScreen() {
    return NAV_SCREENS.map(navEl).filter(navShown).sort((a, b) =>
        (Number(getComputedStyle(a).zIndex) || 0) - (Number(getComputedStyle(b).zIndex) || 0) ||
        (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1)).pop()
}

function navHideAll() {
    for (const id of NAV_SCREENS) {
        if (id === "legends-menu") closeLegendsMenu()
        else navEl(id).style.display = "none"
    }
}

function navGoBack() {
    const top = navTopScreen()
    if (!top) return

    // Sub-telas primeiro: escolha de Pokémon, escolha de item, categoria da loja, região dos lendários
    if (top.id === "pokedex-menu" && navShown(navEl("pokedex-filters-cancel"))) return navEl("pokedex-filters-cancel").click()
    if (top.id === "item-menu" && navShown(navEl("item-menu-cancel"))) return navEl("item-menu-cancel").click()
    if (top.id === "shop-menu" && shopCategory !== undefined) { shopCategory = undefined; return updateItemShop() }
    if (top.id === "legends-menu" && _legendsCurrentRegion) return openLegendsMenu()

    // Escolha aberta por cima de outra tela (ex.: Pokédex aberta pela Genética): fecha só a de cima
    const underneath = NAV_SCREENS.map(navEl).filter(el => el !== top && navShown(el))
    if (underneath.length) { top.style.display = "none"; return }

    // Volta para o início, ou para a batalha em andamento
    navHideAll()
    navEl("menu-button-parent").style.display = "flex"
    navEl("menu-button").classList.remove("menu-button-open")
    if (saved.currentArea !== undefined && !navShown(navEl("area-end"))) {
        navEl("content-explore").style.display = "flex"
        navEl("content-explore").style.zIndex = "40"
    }
}

;(function initNav() {
    const root = navEl("menu-button-parent").parentElement
    const button = document.createElement("button")
    button.id = "nav-back"
    button.type = "button"
    button.innerHTML = "&#8249; Voltar"
    button.addEventListener("click", navGoBack)
    root.appendChild(button)

    const sync = () => {
        const top = navTopScreen()
        // A seleção de time antes da batalha já tem o próprio botão de voltar
        const ownBack = top?.id === "team-menu" && navShown(navEl("preview-team-exit"))
        // A tela de fim de batalha cobre tudo e tem os próprios botões
        button.style.display = top && !ownBack && !navShown(navEl("area-end")) ? "block" : "none"
    }
    const watcher = new MutationObserver(sync)
    const watch = el => watcher.observe(el, { attributes: true, attributeFilter: ["style"] })
    for (const id of [...NAV_SCREENS, "preview-team-exit", "area-end"]) if (navEl(id)) watch(navEl(id))
    // A tela de Lendários é criada e removida na hora
    new MutationObserver(sync).observe(root, { childList: true })

    document.addEventListener("keydown", e => {
        if (e.key !== "Escape" || navEl("tooltipBackground").style.display === "flex") return
        if (button.style.display !== "none") navGoBack()
    })
    sync()
})()
