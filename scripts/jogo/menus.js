// Chillmoon: troca de telas, mochila, VS e Frontier.
function switchMenu(id){

    document.getElementById(`pokedex-menu`).scrollTop = 0
    saved.currentAreaBuffer = undefined


    if (/vs|gyms|items|team|dex|dictionary|guide/.test(id) && saved.tutorialStep != "none") {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Termine o tutorial primeiro`
        openTooltip()
        return
    }

    if (id=="shop" && areas.vsGymLeaderBrock.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Vença Gym Leader Brock em Ginásios para desbloquear`
        openTooltip()
        return
    }

    if (id=="dimension" && areas.vsLegendTrainerBrendan.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Vença Legend Trainer Brendan no VS para desbloquear`
        openTooltip()
        return
    }

    if (id=="genetics" && areas.vsEliteFourLance.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Vença Elite Four Lance no VS para desbloquear`
        openTooltip()
        return
    }

    if (id=="training" && areas.vsGymLeaderMisty.defeated == false) {
        document.getElementById("tooltipTop").style.display = `none`
        document.getElementById("tooltipTitle").style.display = `none`
        document.getElementById("tooltipBottom").style.display = `none`
        document.getElementById("tooltipMid").innerHTML = `Vença Gym Leader Misty em Ginásios para desbloquear`
        openTooltip()
        return
    }


    if (id=="team") document.getElementById(`auto-build-button`).style.display = "none"
    else document.getElementById(`auto-build-button`).style.display = "flex"

    if (id=="team") document.getElementById(`pkmn-team-return`).style.display = "none"
    else document.getElementById(`pkmn-team-return`).style.display = "flex"


    if (id=="dex") document.getElementById(`pokedex-filters`).style.paddingTop = "6.5rem"
    else document.getElementById(`pokedex-filters`).style.paddingTop = "1rem"


    //if (id=="team") document.getElementById(`preview-team-exit`).textContent = "Save and exit"
    //else document.getElementById(`preview-team-exit`).textContent = "Save and go!"


    if (saved.tutorial && saved.tutorialStep === "intro") {saved.tutorialStep = "travel"; openTutorial()}

    document.getElementById(`explore-menu`).style.zIndex = "30"
    document.getElementById(`pokedex-menu`).style.zIndex = "30"
    document.getElementById(`item-menu`).style.zIndex = "30"
    document.getElementById(`vs-menu`).style.zIndex = "30"
    document.getElementById(`gyms-menu`).style.zIndex = "30"
    document.getElementById(`content-explore`).style.zIndex = "30"
    document.getElementById(`team-menu`).style.zIndex = "30"
    document.getElementById(`settings-menu`).style.zIndex = "30"
    document.getElementById(`guide-menu`).style.zIndex = "30"
    document.getElementById(`genetics-menu`).style.zIndex = "30"
    document.getElementById(`shop-menu`).style.zIndex = "30"
    document.getElementById(`training-menu`).style.zIndex = "30"
    document.getElementById(`dictionary-menu`).style.zIndex = "30"


    if (id==="travel") {

        if (saved.currentArea == areas.training.id) {openMenu(); return; }


        if (saved.currentArea==undefined) {
        document.getElementById(`explore-menu`).style.display = "flex"
        document.getElementById(`explore-menu`).style.zIndex = "40"
        setWildAreas()
        }

        else {
        document.getElementById(`content-explore`).style.display = "flex"
        document.getElementById(`content-explore`).style.zIndex = "40"
        }


    }

    if (id==="dex") {
        document.getElementById(`pokedex-menu`).style.display = "flex"
        document.getElementById(`pokedex-menu`).style.zIndex = "40"
        updatePokedex()
    }

    if (id==="dimension") {

        if (saved.currentArea!==undefined) {openMenu(); return; }


        document.getElementById(`dimension-menu`).style.display = "flex"
        document.getElementById(`dimension-menu`).style.zIndex = "40"
        updateMegaDimension()
    }

    if (id==="dictionary") {
        document.getElementById(`dictionary-menu`).style.display = "flex"
        document.getElementById(`dictionary-menu`).style.zIndex = "40"
        updateDictionary()
    }

    if (id==="training") {

        if (saved.currentArea!==undefined && saved.currentArea!= areas.training.id) {openMenu(); return; }

        if (saved.currentArea==undefined) {
        document.getElementById(`training-menu`).style.display = "flex"
        document.getElementById(`training-menu`).style.zIndex = "40"
        setTrainingMenu()
        }

        else {
        setTimeout(() => {
        document.getElementById(`content-explore`).style.display = "flex"
        document.getElementById(`content-explore`).style.zIndex = "40"
        }, 1);
        }


    }

    if (id==="shop") {
        document.getElementById(`shop-menu`).style.display = "flex"
        document.getElementById(`shop-menu`).style.zIndex = "40"
        updateItemShop()
    }

    if (id==="genetics") {
        document.getElementById(`genetics-menu`).style.display = "flex"
        document.getElementById(`genetics-menu`).style.zIndex = "40"
        setGeneticMenu()
    }

    if (id==="settings") {
        updateSettings()
        document.getElementById(`settings-menu`).style.display = "flex"
        document.getElementById(`settings-menu`).style.zIndex = "40"
    }

    if (id==="guide") {
        document.getElementById(`guide-menu`).style.display = "flex"
        document.getElementById(`guide-menu`).style.zIndex = "40"
    }

    if (id==="team") {

        if (saved.currentArea!==undefined) {openMenu(); return; }


        document.getElementById(`team-menu`).style.display = "flex"
        document.getElementById(`team-menu`).style.zIndex = "40"
        document.getElementById(`preview-team-exit`).style.display = "none"
        updatePreviewTeam()
    }

    if (id==="items") {
        document.getElementById(`item-menu`).style.display = "flex"
        document.getElementById(`item-menu`).style.zIndex = "40"
        updateItemBag()
    }

    if (id==="vs") {
        if (saved.currentArea!==undefined) {openMenu(); return; }
        document.getElementById(`vs-menu`).style.display = "flex"
        document.getElementById(`vs-menu`).style.zIndex = "40"
        updateVS()
    }

    if (id==="gyms") {
        if (saved.currentArea!==undefined) {openMenu(); return; }
        document.getElementById(`gyms-menu`).style.display = "flex"
        document.getElementById(`gyms-menu`).style.zIndex = "40"
        updateGyms()
    }


    /*

    //document.getElementById(`custom-challenges-menu`).style.zIndex = "30"


    if (id==="custom-challenges") {
        if (saved.currentArea!==undefined) {openMenu(); return; }
        document.getElementById(`custom-challenges-menu`).style.display = "flex"
        document.getElementById(`custom-challenges-menu`).style.zIndex = "40"
        if (typeof updateCustomChallenges === "function") updateCustomChallenges()
    }

    if (id!=="custom-challenges") document.getElementById(`custom-challenges-menu`).style.display = "none"


    */

    closeLegendsMenu()
    if (id!=="dictionary") document.getElementById(`dictionary-menu`).style.display = "none"
    if (id!=="items") document.getElementById(`item-menu`).style.display = "none"
    if (id!=="dex") document.getElementById(`pokedex-menu`).style.display = "none"
    if (id!=="travel") document.getElementById(`explore-menu`).style.display = "none"
     if (id!=="travel" && !areas[saved.currentArea]?.isLegendsBattle) document.getElementById(`content-explore`).style.display = "none"
    if (id!=="vs") document.getElementById(`vs-menu`).style.display = "none"
    if (id!=="gyms") document.getElementById(`gyms-menu`).style.display = "none"
    if (id!=="team") document.getElementById(`team-menu`).style.display = "none"
    if (id!=="settings") document.getElementById(`settings-menu`).style.display = "none"
    if (id!=="guide") document.getElementById(`guide-menu`).style.display = "none"
    if (id!=="genetics") document.getElementById(`genetics-menu`).style.display = "none"
    if (id!=="shop") document.getElementById(`shop-menu`).style.display = "none"
    if (id!=="training") document.getElementById(`training-menu`).style.display = "none"
    if (id!=="dimension") document.getElementById(`dimension-menu`).style.display = "none"


    openMenu()

    // Legends: restaura menu-button-parent que submenus escondem
    if (areas[saved.currentArea]?.isLegendsBattle) {
        document.getElementById("menu-button-parent").style.display = "flex";
        document.getElementById("menu-button").classList.remove("menu-button-open");
    }


}

let bagCategory = 'held'
let tmToTeach = undefined
let memoryToTeach = undefined
let evoItemToUse = undefined
let vitaminToUse = undefined
let itemToUse = undefined

function getItemImageSrc(i) {
    return `img/items/${i}.png`;
}

function updateItemBag(){

    document.getElementById(`item-menu-list`).innerHTML = ""
    document.getElementById("pokedex-filters-remove").style.display = "none"
    document.getElementById("item-menu-cancel").style.display = "none"
    document.getElementById("item-menu-remove").style.display = "none"


    if (dexTeamSelect!==undefined) {
        document.getElementById("item-menu-cancel").style.display = "inline"
        document.getElementById("item-menu-remove").style.display = "inline"
    }

    for (const i in item) {

        if (!item[i].type?.includes(bagCategory) && ( bagCategory!="evo" || !item[i].evo ) && item[i].sort == undefined) continue
        if (item[i].sort && item[i].sort != bagCategory) continue
        //if (item[i].evo && bagCategory!== "key" && !item[i].type?.includes(bagCategory)) continue

        if (item[i].rotation && !Array.isArray(item[i].rotation) && item[i].rotation!== rotationEventCurrent) item[i].got=0
        if (item[i].rotation && Array.isArray(item[i].rotation) && !item[i].rotation.includes(rotationEventCurrent)) item[i].got=0

        //if (!rng(0.05)) continue
        if (item[i].got==0) continue


        const div = document.createElement(`div`)


        let subtitle = ""
        if (item[i].subtitle) subtitle = `<text style="opacity:0.6; margin-left:0.2rem">${item[i].subtitle}</text>`


        div.dataset.item = i
        if (item[i].type == "tm") div.innerHTML = `<img src="img/items/tm${format(move[item[i].move].type)}.png"> <span class="item-list-name">${format(i)} ${subtitle}<strong style="opacity:0.6; font-weight:200; white-space:nowrap; font-size:0.9rem; margin-left:0.2rem"> (${move[item[i].move].power} BP, ${format(move[item[i].move].split).slice(0, 3)})</strong> </span>  <span>x${item[i].got}</span>`
        else if (item[i].type == "memory") div.innerHTML = `<img src="img/items/${item[i].image}Memory.png"> <span class="item-list-name">${format(i)} ${subtitle}</span> <span>x${item[i].got}</span>`
        else if (item[i].type == "decor") div.innerHTML = `<img src="img/decor/${i}.png" style="scale:1; margin:0 -1rem"> <span class="item-list-name">${format(i)} ${subtitle}</span> <span>x${item[i].got}</span>`
        else div.innerHTML = `<img src="${getItemImageSrc(i)}"> <span class="item-list-name">${format(i)} ${subtitle}</span> <span>x${item[i].got}</span>`


        if (item[i].type == "tm" && dexTeamSelect==undefined) {

            div.addEventListener("click", e => {
            document.getElementById(`pokedex-menu`).style.display = "flex"
            document.getElementById(`pokedex-menu`).style.zIndex = "40"

            tmToTeach = item[i].move

            updatePokedex()

            document.getElementById("pokedex-filters-title").style.display = "flex"
            document.getElementById("pokedex-filters-cancel").style.display = "flex"
            document.getElementById("pokedex-filters-title").innerHTML = `Escolha um Pokémon para aprender ${format(item[i].move)}`
            document.getElementById("menu-button-parent").style.display = "none"
            document.getElementById(`item-menu`).style.display = "none"

            })
        }


        if (item[i].type == "memory" && dexTeamSelect==undefined) {

            div.addEventListener("click", e => {
            document.getElementById(`pokedex-menu`).style.display = "flex"
            document.getElementById(`pokedex-menu`).style.zIndex = "40"

            memoryToTeach = item[i].ability

            updatePokedex()

            document.getElementById("pokedex-filters-title").style.display = "flex"
            document.getElementById("pokedex-filters-cancel").style.display = "flex"
            document.getElementById("pokedex-filters-title").innerHTML = `Escolha um Pokémon para aprender ${format(item[i].ability)}`
            document.getElementById("menu-button-parent").style.display = "none"
            document.getElementById(`item-menu`).style.display = "none"

            })
        }


        if (item[i].usable) {
            div.addEventListener("click", e => {
            item[i].effect()
            })
        }


        if (item[i].evo && dexTeamSelect==undefined) {
            div.addEventListener("click", e => {
            document.getElementById(`pokedex-menu`).style.display = "flex"
            document.getElementById(`pokedex-menu`).style.zIndex = "40"

            evoItemToUse = item[i].id

            updatePokedex()

            document.getElementById("pokedex-filters-title").style.display = "flex"
            document.getElementById("pokedex-filters-cancel").style.display = "flex"
            document.getElementById("pokedex-filters-title").innerHTML = `Escolha um Pokémon para usar ${format(i)}`
            document.getElementById("menu-button-parent").style.display = "none"
            document.getElementById(`item-menu`).style.display = "none"

            })
        }


        if (item[i].vitamin && dexTeamSelect==undefined) {
            div.addEventListener("click", e => {
            document.getElementById(`pokedex-menu`).style.display = "flex"
            document.getElementById(`pokedex-menu`).style.zIndex = "40"

            vitaminToUse = item[i].id

            updatePokedex()

            document.getElementById("pokedex-filters-title").style.display = "flex"
            document.getElementById("pokedex-filters-cancel").style.display = "flex"
            document.getElementById("pokedex-filters-title").innerHTML = `Escolha um Pokémon para usar ${format(i)}`
            document.getElementById("menu-button-parent").style.display = "none"
            document.getElementById(`item-menu`).style.display = "none"

            })
        }


        if (item[i].itemToUse && dexTeamSelect==undefined) {
            div.addEventListener("click", e => {

            if (i == item.primalEarth.id) {
            document.getElementById(`item-menu`).style.display = "none"
                secretFight(areas.secretAerodactly.id);
                return
            }

            document.getElementById(`pokedex-menu`).style.display = "flex"
            document.getElementById(`pokedex-menu`).style.zIndex = "40"

            itemToUse = item[i].id

            updatePokedex()

            document.getElementById("pokedex-filters-title").style.display = "flex"
            document.getElementById("pokedex-filters-cancel").style.display = "flex"
            document.getElementById("pokedex-filters-title").innerHTML = `Escolha um Pokémon para usar ${format(i)}`
            document.getElementById("menu-button-parent").style.display = "none"
            document.getElementById(`item-menu`).style.display = "none"

            })
        }


    //called when switching team items
    if (dexTeamSelect != undefined) {
        document.getElementById("item-menu-cancel").style.display = "inline"
        document.getElementById("item-menu-remove").style.display = "inline"
        document.getElementById("pokedex-filters-remove").style.display = "flex"

        if (item[i].type !== "held") {
            if (item[i].heldBonusPower === undefined) continue;
            if (saved.previewTeams[saved.currentPreviewTeam][dexTeamSelect].pkmn!==item[i].heldBonusPkmn?.()) continue;
        }
              //prevents equipping duplicated items
        if (saved.previewTeams[saved.currentPreviewTeam].slot1.item == i) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot2.item == i) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot3.item == i) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot4.item == i) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot5.item == i) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot6.item == i) continue

        div.addEventListener("click", e => {
            saved.previewTeams[saved.currentPreviewTeam][dexTeamSelect].item = item[i].id
            updatePreviewTeam()
            updateItemBag()
            document.getElementById(`item-menu`).style.display = "none"
            document.getElementById(`item-menu`).style.zIndex = "30"
            document.getElementById(`team-menu`).style.display = "flex"
            dexTeamSelect = undefined
        })
    }


    if (geneticItemSelect == true) {

        document.getElementById("item-menu-cancel").style.display = "inline"
        if (item[i].genetics!=true) continue

        if (i == item.destinyKnot.id && currentGeneticsCompatibility<=1 ) continue
        if (i == item.lockCapsule.id && (currentGeneticsCompatibility<=1 || pkmn[saved.geneticSample].movepool.length<5) ) continue


        div.addEventListener("click", e => {
            document.getElementById("item-menu").style.display = "none"
            document.getElementById("item-menu").style.zIndex = "30"
            document.getElementById("item-menu-cancel").style.display = "none"
             item[i].got--

            saved.geneticOperation = undefined;
            setGeneticMenu("end", i);
            openTooltip()
            geneticItemSelect = false
        })


    }


        document.getElementById("item-menu-list").appendChild(div);

    }

}


function updateVS() {


        document.getElementById("vs-selector").innerHTML = `
            <div style="background: #465f96; outline: solid 1px #3d61ff; color: white; z-index: 2;"  onclick="updateVS()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m10.618 15.27l.817.788q.242.242.565.242t.566-.242l.816-.789h1.08q.343 0 .575-.232t.232-.575v-1.08l.789-.816q.242-.243.242-.566t-.242-.565l-.789-.817v-1.08q0-.343-.232-.575t-.575-.232h-1.083l-.95-.945q-.183-.186-.427-.186t-.43.186l-.95.945H9.538q-.344 0-.576.232t-.232.576v1.08l-.789.816Q7.7 11.677 7.7 12t.242.566l.789.816v1.08q0 .343.232.575t.576.232zM9.066 19h-2.45q-.667 0-1.141-.475T5 17.386v-2.451l-1.79-1.803q-.237-.243-.349-.534t-.111-.594q0-.301.112-.596t.347-.538L5 9.066v-2.45q0-.667.475-1.141T6.615 5h2.451l1.803-1.79q.243-.237.534-.349t.594-.111q.301 0 .596.112t.538.347L14.934 5h2.45q.667 0 1.142.475T19 6.615v2.451l1.79 1.803q.237.243.349.534t.111.594q0 .301-.111.596t-.348.538L19 14.934v2.45q0 .667-.475 1.142t-1.14.474h-2.451l-1.803 1.79q-.243.237-.534.349t-.594.111q-.301 0-.596-.111t-.538-.348zm.433-1l2.059 2.058q.173.173.442.173t.442-.173L14.502 18h2.882q.27 0 .443-.173t.173-.442V14.5l2.058-2.059q.173-.173.173-.442t-.173-.442L18 9.498V6.617q0-.27-.173-.443T17.385 6H14.5l-2.059-2.058Q12.27 3.77 12 3.77t-.442.173L9.498 6H6.617q-.27 0-.443.173T6 6.616v2.883l-2.058 2.059q-.173.173-.173.442t.173.442L6 14.502v2.882q0 .27.173.443t.443.173zM12 12"/></svg>
            Treinadores</div>
            <div onclick="updateFrontier()">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M17 22H7a2 2 0 0 1-2-2v-8.818a.6.6 0 0 0-.1-.333L3.1 8.15a.6.6 0 0 1-.1-.333V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h2.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v5.218a.6.6 0 0 1-.1.333l-1.8 2.698a.6.6 0 0 0-.1.333V20a2 2 0 0 1-2 2Z"/></svg>
            Battle Frontier</div>
    `


    document.getElementById(`frontier-listing`).innerHTML = ""
    document.getElementById(`vs-listing`).innerHTML = ""

    document.getElementById("vs-menu-header").innerHTML = `

    <div style="display:flex; gap:0.2rem" >
    <span >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m10.618 15.27l.817.788q.242.242.565.242t.566-.242l.816-.789h1.08q.343 0 .575-.232t.232-.575v-1.08l.789-.816q.242-.243.242-.566t-.242-.565l-.789-.817v-1.08q0-.343-.232-.575t-.575-.232h-1.083l-.95-.945q-.183-.186-.427-.186t-.43.186l-.95.945H9.538q-.344 0-.576.232t-.232.576v1.08l-.789.816Q7.7 11.677 7.7 12t.242.566l.789.816v1.08q0 .343.232.575t.576.232zM9.066 19h-2.45q-.667 0-1.141-.475T5 17.386v-2.451l-1.79-1.803q-.237-.243-.349-.534t-.111-.594q0-.301.112-.596t.347-.538L5 9.066v-2.45q0-.667.475-1.141T6.615 5h2.451l1.803-1.79q.243-.237.534-.349t.594-.111q.301 0 .596.112t.538.347L14.934 5h2.45q.667 0 1.142.475T19 6.615v2.451l1.79 1.803q.237.243.349.534t.111.594q0 .301-.111.596t-.348.538L19 14.934v2.45q0 .667-.475 1.142t-1.14.474h-2.451l-1.803 1.79q-.243.237-.534.349t-.594.111q-.301 0-.596-.111t-.538-.348zm.433-1l2.059 2.058q.173.173.442.173t.442-.173L14.502 18h2.882q.27 0 .443-.173t.173-.442V14.5l2.058-2.059q.173-.173.173-.442t-.173-.442L18 9.498V6.617q0-.27-.173-.443T17.385 6H14.5l-2.059-2.058Q12.27 3.77 12 3.77t-.442.173L9.498 6H6.617q-.27 0-.443.173T6 6.616v2.883l-2.058 2.059q-.173.173-.173.442t.173.442L6 14.502v2.882q0 .27.173.443t.443.173zM12 12"/></svg>
    Treinadores VS
    </span>
    <span class="header-help" data-help="VS"><svg  style="opacity:0.8; pointer-events:none" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><g fill="currentColor"><g opacity="0.2"><path d="M12.739 17.213a2 2 0 1 1-4 0a2 2 0 0 1 4 0"/><path fill-rule="evenodd" d="M10.71 5.765c-.67 0-1.245.2-1.65.486c-.39.276-.583.597-.639.874a1.45 1.45 0 0 1-2.842-.574c.227-1.126.925-2.045 1.809-2.67c.92-.65 2.086-1.016 3.322-1.016c2.557 0 5.208 1.71 5.208 4.456c0 1.59-.945 2.876-2.169 3.626a1.45 1.45 0 1 1-1.514-2.474c.57-.349.783-.794.783-1.152c0-.574-.715-1.556-2.308-1.556" clip-rule="evenodd"/><path fill-rule="evenodd" d="M10.71 9.63c.8 0 1.45.648 1.45 1.45v1.502a1.45 1.45 0 1 1-2.9 0V11.08c0-.8.649-1.45 1.45-1.45" clip-rule="evenodd"/><path fill-rule="evenodd" d="M14.239 8.966a1.45 1.45 0 0 1-.5 1.99l-2.284 1.367a1.45 1.45 0 0 1-1.49-2.488l2.285-1.368a1.45 1.45 0 0 1 1.989.5" clip-rule="evenodd"/></g><path d="M11 16.25a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0"/><path fill-rule="evenodd" d="M9.71 4.065c-.807 0-1.524.24-2.053.614c-.51.36-.825.826-.922 1.308a.75.75 0 1 1-1.47-.297c.186-.922.762-1.696 1.526-2.236c.796-.562 1.82-.89 2.919-.89c2.325 0 4.508 1.535 4.508 3.757c0 1.292-.768 2.376-1.834 3.029a.75.75 0 0 1-.784-1.28c.729-.446 1.118-1.093 1.118-1.749c0-1.099-1.182-2.256-3.008-2.256m0 5.265a.75.75 0 0 1 .75.75v1.502a.75.75 0 1 1-1.5 0V10.08a.75.75 0 0 1 .75-.75" clip-rule="evenodd"/><path fill-rule="evenodd" d="M12.638 8.326a.75.75 0 0 1-.258 1.029l-2.285 1.368a.75.75 0 1 1-.77-1.287l2.285-1.368a.75.75 0 0 1 1.028.258" clip-rule="evenodd"/></g></svg></span>
    </div>


    `
    document.getElementById("vs-menu-header").style.backgroundImage = "url(img/bg/gym.png)"


    let firstOne = true

 for (const i in areas) {
    if (areas[i].type !== "vs") continue;
    if (areas[i].isGym) continue;
    if (areas[i].defeated) continue;


        const divAreas = document.createElement("div");
        divAreas.className = "explore-ticket ticket-event";


        if (firstOne) divAreas.dataset.trainer = i

        if (!firstOne) divAreas.style.cursor = "default"

        if (firstOne) {
        divAreas.addEventListener("click", e => {

            saved.currentAreaBuffer = i
            document.getElementById(`preview-team-exit`).style.display = "flex"
            document.getElementById(`team-menu`).style.zIndex = `50`
            document.getElementById(`team-menu`).style.display = `flex`
            document.getElementById("menu-button-parent").style.display = "none"
            updatePreviewTeam()
            afkSeconds = 0
                document.getElementById(`explore-menu`).style.display = `none`

        })
    }


           let nameTag = "";
       if (areas[i].encounterEffect) nameTag = `<svg class="event-icon" style="color:#465f96" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12.795 2h-2c-1.886 0-2.829 0-3.414.586c-.586.586-.586 1.528-.586 3.414v3.5h10V6c0-1.886 0-2.828-.586-3.414S14.681 2 12.795 2" opacity="0.5"/><path fill="currentColor" fill-rule="evenodd" d="M13.23 5.783a3 3 0 0 0-2.872 0L5.564 8.397A3 3 0 0 0 4 11.031v4.938a3 3 0 0 0 1.564 2.634l4.794 2.614a3 3 0 0 0 2.872 0l4.795-2.614a3 3 0 0 0 1.564-2.634V11.03a3 3 0 0 0-1.564-2.634zM11.794 10.5c-.284 0-.474.34-.854 1.023l-.098.176c-.108.194-.162.29-.246.354s-.19.088-.399.135l-.19.044c-.739.167-1.108.25-1.195.532c-.088.283.163.577.666 1.165l.13.152c.144.167.215.25.247.354s.022.215 0 .438l-.02.203c-.076.785-.114 1.178.116 1.352s.575.015 1.266-.303l.179-.082c.196-.09.294-.135.398-.135s.203.045.399.135l.179.082c.69.319 1.036.477 1.266.303s.192-.567.116-1.352l-.02-.203c-.022-.223-.033-.334 0-.438c.032-.103.103-.187.246-.354l.13-.152c.504-.588.755-.882.667-1.165c-.088-.282-.457-.365-1.194-.532l-.191-.044c-.21-.047-.315-.07-.399-.135c-.084-.064-.138-.16-.246-.354l-.098-.176c-.38-.682-.57-1.023-.855-1.023" clip-rule="evenodd"/></svg>`


       let fieldTag = ""
       if (areas[i].fieldEffect) fieldTag = `<strong style="font-size:1rem; background:#725AA4; margin-left:0.2rem">+ Field Effect</strong>`

        divAreas.className = `vs-card`
        divAreas.innerHTML = `
                        <span class="hitbox"></span>

                <img class="vs-card-flair" src="img/icons/pokeball.svg">
                <div class="vs-card-bg"></div>
                    <span class="explore-ticket-left" style="z-index: 2;">
                        <span id="trainer-name-${areas[i].name}" style="font-size:1.3rem">${areas[i].name}${nameTag}</span>
                        <span><strong style="font-size:1rem; background:#465f96">Nível ${Math.max(1,(areas[i].level))}</strong>${fieldTag}</span>
                    </span>
                <div>
                </div>
                <div class="vs-card-left">
                    <img id="trainer-image-${areas[i].name}" class="sprite-trim" src="img/trainers/${areas[i].sprite}.png">
                </div>
        `;


        if (firstOne && typeof LIBERA_VS !== "undefined" && LIBERA_VS[i]) divAreas.insertAdjacentHTML("beforeend", `<div class="vs-libera">Libera: ${LIBERA_VS[i].join(" · ")}</div>`)
        document.getElementById(`vs-listing`).appendChild(divAreas)

            if (!firstOne) {
            divAreas.style.filter = "brightness(0.3)"
            document.getElementById(`trainer-image-${areas[i].name}`).style.filter = "brightness(0)"
            document.getElementById(`trainer-name-${areas[i].name}`).innerHTML = "???"

        }
        firstOne = false


 }

 if (document.getElementById(`vs-listing`).innerHTML == "") document.getElementById(`vs-listing`).innerHTML = `<div style="display:flex; flex-direction:column; justify-content:center; align-items:center; background:#ECDEB7; border-radius:0.3rem; height:15rem; width:15rem; text-align:center"><img src="img/pkmn/sprite/pikachuRockstar.png">Todos os treinadores derrotados!<br><span style="font-size:0.9rem; opacity:0.7">Que tal a Battle Frontier?</span></div>`

}

updateVS()

saved.lastFrontierRotation = undefined
saved.lastTowerRotation = undefined
saved.currentSpiralFloor = 1
saved.maxSpiralFloor = 1
saved.maxFactoryScore = 0
saved.spiralRewardsClaimed = 0
saved.factoryRewardsClaimed = 0
saved.currentSpiralingType = `normal`


function resetSpiralingTower(){

    if (saved.lastTowerRotation == rotationEventCurrent) return
    if (saved.lastTowerRotation != rotationEventCurrent) { saved.lastTowerRotation = rotationEventCurrent }

    saved.spiralRewardsClaimed = 0
    saved.factoryRewardsClaimed = 0
    saved.maxSpiralFloor = 1
    saved.currentSpiralingType = arrayPick([`normal`,`fire`,`water`,`grass`,`bug`,`poison`,`dark`,`ghost`,`psychic`,`fighting`,`flying`,`dragon`,`fairy`,`steel`,`ground`,`rock`,`electric`,`ice`])
    saved.maxFactoryScore = 0


    let divisionToUse = "C"
    if (rotationFrontierCurrent == 2) divisionToUse = "B"
    if (rotationFrontierCurrent == 3) divisionToUse = "A"
    if (rotationFrontierCurrent == 4) divisionToUse = "S"
    if (rotationFrontierCurrent == 4 && rng(0.5)) divisionToUse = "SS"


    //factory
    //prevents double weaknesses
    let selectedPokemon;
    let hasDoubleWeakness = true;
    const allTypes = ['normal', 'fire', 'water', 'electric', 'grass', 'ice',
                      'fighting', 'poison', 'ground', 'flying', 'psychic',
                      'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'];

    while (hasDoubleWeakness) {
        selectedPokemon = randomDivisionPkmn(divisionToUse, saved.currentSpiralingType);
        hasDoubleWeakness = false;

        for (const attackType of allTypes) {
            if (typeEffectiveness(attackType, pkmn[selectedPokemon].type) >= 2.25) {
                hasDoubleWeakness = true;
                break;
            }
        }
    }

    areas.frontierBattleFactory.icon = pkmn[selectedPokemon];

}



function createFrontierTrainers(){ //fix by enyxiel

    if (saved.lastFrontierRotation == rotationWildCurrent) return
    if (saved.lastFrontierRotation != rotationWildCurrent) { saved.lastFrontierRotation = rotationWildCurrent }


    saved.arenaCurrentTrainer = 1

const trainers = [];

for (const i in areas) {
  if (areas[i].type !== "frontier") continue;
  areas[i].tier = undefined
  areas[i].team = undefined
  areas[i].defeated = undefined
  areas[i].difficulty = undefined
  areas[i].reward = undefined
  areas[i].itemReward = undefined
  areas[i].level = undefined
  areas[i].fieldEffect = undefined
}

for (const i in areas) {
  if (areas[i].type !== "frontier") continue;
  if (areas[i].league !== rotationFrontierCurrent) continue;
  trainers.push(areas[i]);
}

for (let i = trainers.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [trainers[i], trainers[j]] = [trainers[j], trainers[i]];
}

trainers.slice(0, 5).forEach((area, index) => {
  area.tier = index + 1;
});


for (const i in areas) {
  if (areas[i].type !== "frontier") continue;
  if (areas[i].tier == undefined) continue;

  areas[i].background = "tower"

  /*
  if (areas[i].tier==1) areas[i].level = 100
  if (areas[i].tier==2) areas[i].level = 120
  if (areas[i].tier==3) areas[i].level = 130
  if (areas[i].tier==4) areas[i].level = 150

  if (areas[i].tier==1) areas[i].difficulty = 8
  if (areas[i].tier==2) areas[i].difficulty = 10
  if (areas[i].tier==3) areas[i].difficulty = 15
  if (areas[i].tier==4) areas[i].difficulty = 20
  */

  if (areas[i].tier==1) areas[i].itemReward = { 1 : { item: arrayPick(exclusiveFrontierPkmn).id, amount: 1 } };
  if (areas[i].tier==2) areas[i].itemReward = { 1 : { item: arrayPick(exclusiveFrontierPkmn).id, amount: 1 } };
  if (areas[i].tier==3) areas[i].itemReward = { 1 : { item: arrayPick(exclusiveFrontierPkmn).id, amount: 1 } };
  if (areas[i].tier==4) areas[i].itemReward = { 1 : { item: arrayPick(exclusiveFrontierPkmn).id, amount: 1 } };
  if (areas[i].tier==5) areas[i].itemReward = { 1 : { item: arrayPick(exclusiveFrontierPkmn).id, amount: 1 } };

  let divisionToUse = "C"
  if (rotationFrontierCurrent == 2) divisionToUse = "B"
  if (rotationFrontierCurrent == 3) divisionToUse = "A"
  if (rotationFrontierCurrent == 4) divisionToUse = "S"
  if (rotationFrontierCurrent == 4 && rng(0.5)) divisionToUse = "SS"

  let pkmn1 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing)]
  let pkmn2 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1?.id])]
  let pkmn3 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1?.id, pkmn2?.id])]
  let pkmn4 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1?.id, pkmn2?.id, pkmn3?.id])]
  let pkmn5 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1?.id, pkmn2?.id, pkmn3?.id, pkmn4?.id])]
  let pkmn6 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1?.id, pkmn2?.id, pkmn3?.id, pkmn4?.id, pkmn5?.id])]


  //this is a safefail if they dont find adequate pokemon
  if (rotationFrontierCurrent == 3) divisionToUse = "B"
  if (rotationFrontierCurrent == 4) divisionToUse = "S"

  if (pkmn1 == undefined) pkmn1 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing)]
  if (pkmn2 == undefined) pkmn2 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1])]
  if (pkmn3 == undefined) pkmn3 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2])]
  if (pkmn4 == undefined) pkmn4 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3])]
  if (pkmn5 == undefined) pkmn5 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3, pkmn4])]
  if (pkmn6 == undefined) pkmn6 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3, pkmn4, pkmn5])]


  if (rotationFrontierCurrent == 4) divisionToUse = "A" //fallback for division 4
  if (pkmn1 == undefined) pkmn1 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing)]
  if (pkmn2 == undefined) pkmn2 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1])]
  if (pkmn3 == undefined) pkmn3 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2])]
  if (pkmn4 == undefined) pkmn4 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3])]
  if (pkmn5 == undefined) pkmn5 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3, pkmn4])]
  if (pkmn6 == undefined) pkmn6 = pkmn[randomDivisionPkmn(divisionToUse, areas[i].typing, [pkmn1, pkmn2, pkmn3, pkmn4, pkmn5])]

 areas[i].team = {}
  areas[i].team.slot1 = pkmn1
  areas[i].team.slot1Moves = generateMoves(pkmn1.id);
  areas[i].team.slot2 = pkmn2;
  areas[i].team.slot2Moves = generateMoves(pkmn2.id);
  areas[i].team.slot3 = pkmn3;
  areas[i].team.slot3Moves = generateMoves(pkmn3.id);
  areas[i].team.slot4 = pkmn4;
  areas[i].team.slot4Moves = generateMoves(pkmn4.id);
  areas[i].team.slot5 = pkmn5;
  areas[i].team.slot5Moves = generateMoves(pkmn5.id);
  areas[i].team.slot6 = pkmn6;
  areas[i].team.slot6Moves = generateMoves(pkmn6.id);


}

}

function generateMoves(id) {
    const moves = [];
    for (let j = 0; j < 4; j++) {
        moves.push(learnPkmnMove(id, 100, "wild", moves));
    }
    return moves;
}


    createArenaCards()



function randomDivisionPkmn(division, type, exclude, seed, mod) {
  const selection = [];

  const rng = seed === undefined
    ? undefined
    : mulberry32(seed);


  for (const i in pkmn) {
    if (returnPkmnDivision(pkmn[i]) !== division) continue;
    if (!pkmn[i].type.includes(type)) continue;
    if (i.includes("unown")) continue;
    if (exclude && exclude.includes(pkmn[i].id)) continue;

    if (mod=="training") {

        if ( typeEffectiveness([ pkmn[i].type[1] ], pkmn[saved.trainingPokemon].type) > 1 ) continue
        if ( typeEffectiveness([ pkmn[i].type[0] ], pkmn[saved.trainingPokemon].type) > 1 ) continue

        if ( typeEffectiveness([ pkmn[saved.trainingPokemon].type[0] ], [ pkmn[i].type[0] ]) < 1 ) continue
        if ( typeEffectiveness([ pkmn[saved.trainingPokemon].type[0] ], [ pkmn[i].type[1] ]) < 1 ) continue

        if ( typeEffectiveness([ pkmn[saved.trainingPokemon].type[1] ], [ pkmn[i].type[0] ]) < 1 ) continue
        if ( typeEffectiveness([ pkmn[saved.trainingPokemon].type[1] ], [ pkmn[i].type[1] ]) < 1 )continue

    }

    selection.push(i);
  }


  return rng === undefined
    ? arrayPick(selection)
    : arrayPick(selection, undefined, rng);
}


const spiralingRewards = {
    1 : {item: item.abilityPatch.id, rarity: 1},
    2 : {item: item.abilityCapsule.id, rarity: 2},
    4 : {item: item.timeCandy.id, rarity: 3},
    6 : {item: item.energyRoot.id, rarity: 3},
    3 : {item: item.destinyKnot.id, rarity: 4},
    5 : {item: item.timeCandyXL.id, rarity: 4},
    7 : {item: item.autoRefightTicket.id, rarity: 4},
}


function updateFrontier() {


        if (areas.vsTeamLeaderGiovanni.defeated != true){

        document.getElementById("tooltipTop").style.display = "none"
        document.getElementById("tooltipBottom").style.display = "none"
        document.getElementById("tooltipTitle").style.display = "none"
        document.getElementById("tooltipMid").innerHTML = `Vença o Team Leader Giovanni no VS para desbloquear`
        openTooltip()
        return

    }


    createFrontierTrainers()
    resetSpiralingTower()
    document.getElementById(`frontier-listing`).innerHTML = ""

        document.getElementById("vs-selector").innerHTML = `
            <div   onclick="updateVS()">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="m10.618 15.27l.817.788q.242.242.565.242t.566-.242l.816-.789h1.08q.343 0 .575-.232t.232-.575v-1.08l.789-.816q.242-.243.242-.566t-.242-.565l-.789-.817v-1.08q0-.343-.232-.575t-.575-.232h-1.083l-.95-.945q-.183-.186-.427-.186t-.43.186l-.95.945H9.538q-.344 0-.576.232t-.232.576v1.08l-.789.816Q7.7 11.677 7.7 12t.242.566l.789.816v1.08q0 .343.232.575t.576.232zM9.066 19h-2.45q-.667 0-1.141-.475T5 17.386v-2.451l-1.79-1.803q-.237-.243-.349-.534t-.111-.594q0-.301.112-.596t.347-.538L5 9.066v-2.45q0-.667.475-1.141T6.615 5h2.451l1.803-1.79q.243-.237.534-.349t.594-.111q.301 0 .596.112t.538.347L14.934 5h2.45q.667 0 1.142.475T19 6.615v2.451l1.79 1.803q.237.243.349.534t.111.594q0 .301-.111.596t-.348.538L19 14.934v2.45q0 .667-.475 1.142t-1.14.474h-2.451l-1.803 1.79q-.243.237-.534.349t-.594.111q-.301 0-.596-.111t-.538-.348zm.433-1l2.059 2.058q.173.173.442.173t.442-.173L14.502 18h2.882q.27 0 .443-.173t.173-.442V14.5l2.058-2.059q.173-.173.173-.442t-.173-.442L18 9.498V6.617q0-.27-.173-.443T17.385 6H14.5l-2.059-2.058Q12.27 3.77 12 3.77t-.442.173L9.498 6H6.617q-.27 0-.443.173T6 6.616v2.883l-2.058 2.059q-.173.173-.173.442t.173.442L6 14.502v2.882q0 .27.173.443t.443.173zM12 12"/></svg>
            Treinadores</div>
            <div style="background: #964646ff; outline: solid 1px #ff3d3dff; color: white; z-index: 2;" onclick="updateFrontier()">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M17 22H7a2 2 0 0 1-2-2v-8.818a.6.6 0 0 0-.1-.333L3.1 8.15a.6.6 0 0 1-.1-.333V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h2.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v5.218a.6.6 0 0 1-.1.333l-1.8 2.698a.6.6 0 0 0-.1.333V20a2 2 0 0 1-2 2Z"/></svg>
            Battle Frontier</div>
    `


    document.getElementById(`vs-listing`).innerHTML = ""


    const cupsvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 16c-5.76 0-6.78-5.74-6.96-10.294c-.051-1.266-.076-1.9.4-2.485c.475-.586 1.044-.682 2.183-.874A26.4 26.4 0 0 1 12 2c1.784 0 3.253.157 4.377.347c1.139.192 1.708.288 2.184.874s.45 1.219.4 2.485C18.781 10.26 17.761 16 12.001 16" opacity="0.5"/><path fill="currentColor" d="m17.64 12.422l2.817-1.565c.752-.418 1.128-.627 1.336-.979C22 9.526 22 9.096 22 8.235v-.073c0-1.043 0-1.565-.283-1.958s-.778-.558-1.768-.888L19 5l-.017.085q-.008.283-.022.621c-.088 2.225-.377 4.733-1.32 6.716M5.04 5.706c.087 2.225.376 4.733 1.32 6.716l-2.817-1.565c-.752-.418-1.129-.627-1.336-.979S2 9.096 2 8.235v-.073c0-1.043 0-1.565.283-1.958s.778-.558 1.768-.888L5 5l.017.087q.008.281.022.62"/><path fill="currentColor" fill-rule="evenodd" d="M5.25 22a.75.75 0 0 1 .75-.75h12a.75.75 0 0 1 0 1.5H6a.75.75 0 0 1-.75-.75" clip-rule="evenodd"/><path fill="currentColor" d="M15.458 21.25H8.542l.297-1.75a1 1 0 0 1 .98-.804h4.361a1 1 0 0 1 .98.804z" opacity="0.5"/><path fill="currentColor" d="M12 16q-.39 0-.75-.034v2.73h1.5v-2.73A8 8 0 0 1 12 16"/></svg>`

    let divisionText = ``
    if (rotationFrontierCurrent==1) divisionText = `<span style="font-size: 1.5rem; padding:0">${cupsvg}Little Cup${cupsvg}</span><div>${returnDivisionLetter("C")} division and below only</div>`
    if (rotationFrontierCurrent==2) divisionText = `<span style="font-size: 1.5rem; padding:0">${cupsvg}Great League${cupsvg}</span><div>${returnDivisionLetter("B")} division and below only</div>`
    if (rotationFrontierCurrent==3) divisionText = `<span style="font-size: 1.5rem; padding:0">${cupsvg}Ultra League${cupsvg}</span><div>${returnDivisionLetter("A")} division and below only</div>`
    if (rotationFrontierCurrent==4) divisionText = `<span style="font-size: 1.5rem; padding:0">${cupsvg}Master League${cupsvg}</span><div>${returnDivisionLetter("SSS")} division and below only</div>`


    document.getElementById(`frontier-listing`).innerHTML = `<div class="frontier-league">${divisionText}</div>`


    document.getElementById("vs-menu-header").innerHTML = `


    <div style="display:flex; gap:0.2rem" >
    <span >
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M17 22H7a2 2 0 0 1-2-2v-8.818a.6.6 0 0 0-.1-.333L3.1 8.15a.6.6 0 0 1-.1-.333V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h2.8a.6.6 0 0 1 .6.6v1.8a.6.6 0 0 0 .6.6h2.8a.6.6 0 0 0 .6-.6V2.6a.6.6 0 0 1 .6-.6h1.8a.6.6 0 0 1 .6.6v5.218a.6.6 0 0 1-.1.333l-1.8 2.698a.6.6 0 0 0-.1.333V20a2 2 0 0 1-2 2Z"/></svg>
    VS Frontier
    </span>
    <span class="header-help" data-help="Frontier"><svg  style="opacity:0.8; pointer-events:none" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><g fill="currentColor"><g opacity="0.2"><path d="M12.739 17.213a2 2 0 1 1-4 0a2 2 0 0 1 4 0"/><path fill-rule="evenodd" d="M10.71 5.765c-.67 0-1.245.2-1.65.486c-.39.276-.583.597-.639.874a1.45 1.45 0 0 1-2.842-.574c.227-1.126.925-2.045 1.809-2.67c.92-.65 2.086-1.016 3.322-1.016c2.557 0 5.208 1.71 5.208 4.456c0 1.59-.945 2.876-2.169 3.626a1.45 1.45 0 1 1-1.514-2.474c.57-.349.783-.794.783-1.152c0-.574-.715-1.556-2.308-1.556" clip-rule="evenodd"/><path fill-rule="evenodd" d="M10.71 9.63c.8 0 1.45.648 1.45 1.45v1.502a1.45 1.45 0 1 1-2.9 0V11.08c0-.8.649-1.45 1.45-1.45" clip-rule="evenodd"/><path fill-rule="evenodd" d="M14.239 8.966a1.45 1.45 0 0 1-.5 1.99l-2.284 1.367a1.45 1.45 0 0 1-1.49-2.488l2.285-1.368a1.45 1.45 0 0 1 1.989.5" clip-rule="evenodd"/></g><path d="M11 16.25a1.25 1.25 0 1 1-2.5 0a1.25 1.25 0 0 1 2.5 0"/><path fill-rule="evenodd" d="M9.71 4.065c-.807 0-1.524.24-2.053.614c-.51.36-.825.826-.922 1.308a.75.75 0 1 1-1.47-.297c.186-.922.762-1.696 1.526-2.236c.796-.562 1.82-.89 2.919-.89c2.325 0 4.508 1.535 4.508 3.757c0 1.292-.768 2.376-1.834 3.029a.75.75 0 0 1-.784-1.28c.729-.446 1.118-1.093 1.118-1.749c0-1.099-1.182-2.256-3.008-2.256m0 5.265a.75.75 0 0 1 .75.75v1.502a.75.75 0 1 1-1.5 0V10.08a.75.75 0 0 1 .75-.75" clip-rule="evenodd"/><path fill-rule="evenodd" d="M12.638 8.326a.75.75 0 0 1-.258 1.029l-2.285 1.368a.75.75 0 1 1-.77-1.287l2.285-1.368a.75.75 0 0 1 1.028.258" clip-rule="evenodd"/></g></svg></span>
    </div>

    <div style="display:flex; gap:0.2rem">
    <div class="rotation-timer">
    <strong><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6.94 2c.416 0 .753.324.753.724v1.46c.668-.012 1.417-.012 2.26-.012h4.015c.842 0 1.591 0 2.259.013v-1.46c0-.4.337-.725.753-.725s.753.324.753.724V4.25c1.445.111 2.394.384 3.09 1.055c.698.67.982 1.582 1.097 2.972L22 9H2v-.724c.116-1.39.4-2.302 1.097-2.972s1.645-.944 3.09-1.055V2.724c0-.4.337-.724.753-.724"/><path fill="currentColor" d="M22 14v-2c0-.839-.004-2.335-.017-3H2.01c-.013.665-.01 2.161-.01 3v2c0 3.771 0 5.657 1.172 6.828S6.228 22 10 22h4c3.77 0 5.656 0 6.828-1.172S22 17.772 22 14" opacity="0.5"/><path fill="currentColor" d="M18 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/></svg>
    Rotação ${rotationFrontierCurrent}/${rotationFrontierMax}</strong>
    <div class="time-counter-event"></div>
    </div>

    <div class="rotation-timer">
    <strong><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M6.94 2c.416 0 .753.324.753.724v1.46c.668-.012 1.417-.012 2.26-.012h4.015c.842 0 1.591 0 2.259.013v-1.46c0-.4.337-.725.753-.725s.753.324.753.724V4.25c1.445.111 2.394.384 3.09 1.055c.698.67.982 1.582 1.097 2.972L22 9H2v-.724c.116-1.39.4-2.302 1.097-2.972s1.645-.944 3.09-1.055V2.724c0-.4.337-.724.753-.724"/><path fill="currentColor" d="M22 14v-2c0-.839-.004-2.335-.017-3H2.01c-.013.665-.01 2.161-.01 3v2c0 3.771 0 5.657 1.172 6.828S6.228 22 10 22h4c3.77 0 5.656 0 6.828-1.172S22 17.772 22 14" opacity="0.5"/><path fill="currentColor" d="M18 17a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m-5 4a1 1 0 1 1-2 0a1 1 0 0 1 2 0m0-4a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/></svg>
    Trainer Reset</strong>
    <div class="time-counter-daily"></div>
    </div>
    </div>

    `

    updateEventCounters()
    updateDailyCounters()
    document.getElementById("vs-menu-header").style.backgroundImage = "url(img/bg/tower.png)"


    //battle tower
    const spiral = document.createElement("div");
    divisionText = `C`
    if (rotationFrontierCurrent==2) divisionText = `B`
    if (rotationFrontierCurrent==3) divisionText = `A`
    if (rotationFrontierCurrent==4) divisionText = `S`

    spiral.className = "explore-ticket frontier-ticket";
    spiral.innerHTML = `
        <span class="hitbox"></span>
        <div style="width: 100%;">
        <svg class="frontier-flair" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"><path fill="currentColor" d="M19.025 13.988A84 84 0 0 1 17.937 10h-3.844a88 88 0 0 1-1.182 3.978h-.236c-.262 0-.472.193-.472.434v1.76l-.076.236l-.03.092a618 618 0 0 0-.77 2.381A58 58 0 0 1 7 29h-.49c-.28 0-.51.226-.51.5s.23.5.51.5h5.98c.28 0 .51-.226.51-.5s-.23-.5-.51-.5h-.413a4.004 4.004 0 0 1 3.928-3.188A4.004 4.004 0 0 1 19.933 29h-.424c-.28 0-.509.226-.509.5s.23.5.51.5h5.98c.28 0 .51-.226.51-.5s-.23-.5-.51-.5H25a57 57 0 0 1-2.13-4.395q-.275-.634-.544-1.28a92 92 0 0 1-1.813-4.753l-.019-.054A115 115 0 0 1 20 17.074l-.01-2.652c.01-.24-.2-.434-.462-.434zm-2.275-.004v-2.535a86 86 0 0 0 .702 2.536zm-2.271-.004c.274-.864.535-1.713.771-2.541v2.543zm4.52 2.52h-5.796v-1.521l5.789.008zM13.632 18h1.617v.99zm-1.189 5.5l2.806-1.714V23.5zm4.306-1.72l2.808 1.72H16.75zM10.614 25h2.734a5.5 5.5 0 0 0-2.35 2.51h-1.55q.613-1.244 1.166-2.51m11.927 2.51h-1.549A5.52 5.52 0 0 0 18.636 25h2.76c.373.86.755 1.701 1.145 2.51m-3.344-8.135c.311.878.637 1.758.975 2.63l-2.637-1.615zm-6.45-.047l1.719 1.053l-2.636 1.61q.494-1.325.917-2.663M16.75 18h1.613l-1.613.985zm.733-10a32 32 0 0 1-.355-2h-2.222a22 22 0 0 1-.333 2zm-2.484-4H17l.003-1.007A1.02 1.02 0 0 0 16.005 2h-.01a1 1 0 0 0-1 .993z"/></svg>
        <span class="explore-ticket-left">
        <span style="font-size:1.2rem">Battle Tower</span>
        <span><strong style="background:#964646ff">Highest Reached Floor: ${saved.maxSpiralFloor}</strong><span></span></span>
        </span>
        </div>
        <div style="width: 8rem;" class="explore-ticket-right">
        <span class="explore-ticket-bg" style="background-image: url(img/bg/${areas.frontierSpiralingTower.background}.png);"></span>
        <img class="explore-ticket-sprite sprite-trim" style="z-index: 10;" src="img/pkmn/sprite/${randomDivisionPkmn(divisionText,saved.currentSpiralingType)}.png">
        </div>
    `;
    document.getElementById("frontier-listing").appendChild(spiral);
    spiral.dataset.help = "Spiral"
    spiral.addEventListener("click", e => {
        saved.currentAreaBuffer = areas.frontierSpiralingTower.id
        document.getElementById(`preview-team-exit`).style.display = "flex"
        document.getElementById(`team-menu`).style.zIndex = `50`
        document.getElementById(`team-menu`).style.display = `flex`
        document.getElementById("menu-button-parent").style.display = "none"
        updatePreviewTeam()
        afkSeconds = 0
        document.getElementById(`explore-menu`).style.display = `none`
    })


    //battle factory
    const factory = document.createElement("div");
    factory.className = "explore-ticket frontier-ticket";
    factory.style.filter = "hue-rotate(200deg)"
    factory.innerHTML = `
        <span class="hitbox"></span>
        <div style="width: 100%;">
        <svg class="frontier-flair" xmlns="http://www.w3.org/2000/svg" width="24" height="25" viewBox="0 0 24 25"><path fill="currentColor" d="M4.253 5.397a1.492 1.492 0 0 0 2.23-1.288h1.5a1.492 1.492 0 0 0 2.231 1.288l.75 1.298c.417-.233.916-.387 1.424-.478q-.046-.135-.12-.264l-.759-1.313a1.49 1.49 0 0 0-2.025-.553A1.49 1.49 0 0 0 7.992 2.61H6.476c-.82 0-1.485.66-1.492 1.478a1.49 1.49 0 0 0-2.026.553L2.2 5.953c-.41.71-.17 1.616.534 2.031a1.49 1.49 0 0 0-.534 2.031l.758 1.313c.41.71 1.314.955 2.026.553c.006.618.388 1.147.928 1.368c-.003-.571.14-1.15.447-1.68l.068-.118a1.494 1.494 0 0 0-2.174-.88l-.75-1.299c.985-.576.985-2 0-2.576z"/><path fill="currentColor" d="M7.234 9.484a1.5 1.5 0 1 0 0-3a1.5 1.5 0 0 0 0 3"/><path fill="currentColor" fill-rule="evenodd" d="M11.64 15.11a3.065 3.065 0 1 1 6.13 0a3.065 3.065 0 0 1-6.13 0m3.066-1.564a1.565 1.565 0 1 0 0 3.13a1.565 1.565 0 0 0 0-3.13" clip-rule="evenodd"/><path fill="currentColor" fill-rule="evenodd" d="M7.658 17.903a1.833 1.833 0 0 1 .671-2.505a.333.333 0 0 0 0-.576a1.833 1.833 0 0 1-.67-2.504l1.106-1.916a1.833 1.833 0 0 1 2.503-.67a.332.332 0 0 0 .499-.288c0-1.012.82-1.833 1.832-1.833h2.213c1.013 0 1.833.821 1.833 1.833c0 .256.277.416.498.288a1.83 1.83 0 0 1 2.503.67l1.107 1.918a1.83 1.83 0 0 1-.67 2.502a.332.332 0 0 0 0 .576a1.833 1.833 0 0 1 .67 2.503l-1.105 1.916a1.833 1.833 0 0 1-2.504.671a.333.333 0 0 0-.5.288c0 1.013-.82 1.833-1.832 1.833H13.6a1.833 1.833 0 0 1-1.833-1.832a.333.333 0 0 0-.5-.288a1.833 1.833 0 0 1-2.503-.671zm1.421-1.206a.333.333 0 0 0-.122.456l1.106 1.915c.092.16.295.214.455.122c1.221-.705 2.749.176 2.749 1.587c0 .183.149.332.333.332h2.212a.333.333 0 0 0 .333-.333c0-1.41 1.527-2.292 2.749-1.587c.16.092.363.037.455-.122l1.106-1.916a.333.333 0 0 0-.122-.454c-1.221-.705-1.222-2.468 0-3.174a.33.33 0 0 0 .121-.453l-1.107-1.917a.33.33 0 0 0-.454-.122c-1.221.706-2.748-.177-2.748-1.587a.333.333 0 0 0-.333-.333H13.6a.33.33 0 0 0-.332.333c0 1.41-1.527 2.292-2.749 1.586a.333.333 0 0 0-.454.122l-1.106 1.916a.333.333 0 0 0 .122.455c1.222.705 1.22 2.47 0 3.174" clip-rule="evenodd"/></svg>
        <span class="explore-ticket-left">
        <span style="font-size:1.2rem">Battle Factory</span>
        <span><strong style="background:#964646ff">Highest Score: ${saved.maxFactoryScore}</strong><span></span></span>
        </span>
        </div>
        <div style="width: 8rem;" class="explore-ticket-right">
        <span class="explore-ticket-bg" style=filter:hue-rotate(-200deg); "background-image: url(img/bg/${areas.frontierBattleFactory.background}.png);"></span>
        <img class="explore-ticket-sprite sprite-trim" style="z-index: 10;  filter:hue-rotate(-200deg)" src="img/pkmn/sprite/${areas.frontierBattleFactory.icon.id}.png">
        </div>
    `;
    document.getElementById("frontier-listing").appendChild(factory);
    factory.dataset.help = "BattleFactory"
    factory.addEventListener("click", e => {
        saved.currentAreaBuffer = areas.frontierBattleFactory.id
        battleFactoryScore = 0
        document.getElementById(`preview-team-exit`).style.display = "flex"
        document.getElementById(`team-menu`).style.zIndex = `50`
        document.getElementById(`team-menu`).style.display = `flex`
        document.getElementById("menu-button-parent").style.display = "none"
        updatePreviewTeam()
        afkSeconds = 0
        document.getElementById(`explore-menu`).style.display = `none`
    })


    //battle arena
    const arena = document.createElement("div");
    arena.className = "explore-ticket frontier-ticket";
    arena.style.filter = "hue-rotate(100deg)"
    arena.innerHTML = `
        <span class="hitbox"></span>
        <div style="width: 100%;">
        <svg class="frontier-flair" <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3.604 7.197l7.138-3.109a.96.96 0 0 1 1.27.527l4.924 11.902a1 1 0 0 1-.514 1.304L9.285 20.93a.96.96 0 0 1-1.271-.527L3.09 8.5a1 1 0 0 1 .514-1.304zM15 4h1a1 1 0 0 1 1 1v3.5M20 6q.396.168.768.315a1 1 0 0 1 .53 1.311L19 13"/></svg>
        <span class="explore-ticket-left">
        <span style="font-size:1.2rem">Battle Arena</span>
        <span><strong style="background:#964646ff">Defeated: ${saved.arenaCurrentTrainer-1}/5</strong><span></span></span>
        </span>
        </div>
        <div style="width: 8rem;" class="explore-ticket-right">
        <span class="explore-ticket-bg" style=" filter:hue-rotate(-100deg); background-image: url(img/bg/gym.png); "></span>
        <img class="explore-ticket-sprite sprite-trim" style="z-index: 10;  filter:hue-rotate(-100deg)" src="img/pkmn/sprite/pikachu.png">
        </div>
    `;

    document.getElementById("frontier-listing").appendChild(arena);
    arena.dataset.help = "BattleArena"
    arena.addEventListener("click", e => {
    tooltipData('arenaPreview', undefined)
    })


 //if (document.getElementById(`vs-listing`).innerHTML == "") document.getElementById(`vs-listing`).innerHTML = `<div style="display:flex; flex-direction:column; justify-content:center; align-items:center; background:#ECDEB7; border-radius:0.3rem; height:15rem; width:15rem; text-align:center"><img src="img/pkmn/sprite/pikachuRockstar.png">Todos os treinadores derrotados!<br><span style="font-size:0.9rem; opacity:0.7">Que tal a Battle Frontier?</span></div>`


}




saved.lastFrameRecorded = Date.now();
saved.lastExportReset ??= Date.now();

let afkSeconds = 0;
let afkSecondsGenetics = 0;

function loop() {
    const timeNow = Date.now();
    const elapsed = (timeNow - saved.lastFrameRecorded) / 1000;
    saved.lastFrameRecorded = timeNow;

    afkSecondsGenetics += elapsed;

    if (saved.curry && saved.curry.time>-1){
        saved.curry.time -= elapsed
        document.getElementById(`curry-timer`).innerHTML = `<img src="img/items/friedFood.png"> ${returnHMS(saved.curry.time).replace("0h", "")}`


    }

    if (elapsed > 0.1) {
        afkSeconds += elapsed;
        if (typeof comecouAusencia === "function") comecouAusencia(elapsed);

        /*
        const elapsedDifference = (timeNow - saved.lastExportReset) / 1000;

        if (elapsedDifference >= 43200) {

            saved.lastExportReset = timeNow;
        }*/

    }

    requestAnimationFrame(loop);
}


saved.arenaCard1 = undefined
saved.arenaCard2 = undefined
saved.arenaCard3 = undefined
saved.arenaActiveCard = 1
saved.arenaCurrentTrainer = 1


    function returnFieldHue(id){
        if (field[id].tier==2) return 100
        if (field[id].tier==4) return 200
        if (field[id].tier==3) return 300
    }


function pickArenaCard(number){


    document.getElementById(`arena-card-1`).className = `arena-card`
    document.getElementById(`arena-card-2`).className = `arena-card`
    document.getElementById(`arena-card-3`).className = `arena-card`

    document.getElementById(`arena-card-`+number).classList.add("active-arena-card")

    saved.arenaActiveCard = number


}


function createArenaCards() {


    let fieldt1 = []
    let fieldt2 = []
    let fieldt3 = []
    let fieldt4 = []


    for (const i in field) {
        if (field[i].chance==undefined || ( field[i].chance && rng(field[i].chance) )) {
        if (field[i].tier==1) fieldt1.push(i)
        if (field[i].tier==2) fieldt2.push(i)
        if (field[i].tier==3) fieldt3.push(i)
        if (field[i].tier==4) fieldt4.push(i)
        }

    }

    saved.arenaCard1 = [arrayPick(fieldt2,1)]
    if (rng(0.5)) saved.arenaCard1 = [arrayPick(fieldt1,1)]


    saved.arenaCard2 = [arrayPick(fieldt2,1), arrayPick(fieldt3,1)]


    saved.arenaCard3 = [arrayPick(fieldt1,1), arrayPick(fieldt3,1), arrayPick(fieldt4,1)]
    if (rng(0.5)) saved.arenaCard3 = [...arrayPick(fieldt2,2), arrayPick(fieldt4,1)]


}


saved.weather = undefined
saved.weatherTimer = 0
saved.weatherCooldown = 0
