// Chillmoon: Pokédex, filtros e tags.
function resetPokedexFilters(){
    tagSystemTagSearch = []


    document.getElementById("pokedex-search").value = ""
    //document.getElementById("pokedex-filter-tag").value = "all";
    document.getElementById("pokedex-filter-type").value = "all";
    document.getElementById("pokedex-filter-type-2").value = "all";
    document.getElementById("pokedex-filter-level").value = "all";
    document.getElementById("pokedex-filter-division").value = "all";
    document.getElementById("pokedex-filter-evolution").value = "all";
    document.getElementById("pokedex-filter-ability").value = "all";
    document.getElementById("pokedex-filter-shiny").value = "all";
    document.getElementById("pokedex-filter-signature").value = "all";
    document.getElementById("pokedex-filter-ribbon").value = "all";

    document.getElementById("pokedex-filter-pokerus").value = "all";
}


document.getElementById("pokedex-sort-filter").addEventListener("change", e => {
  updatePokedex()
});

document.getElementById("pokedex-search").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    let searchValue = document.getElementById("pokedex-search").value.trim()
    document.getElementById("pokedex-search").blur()

    if (searchValue === "") {
      searchedPkmn = []
      updatePokedex()
      return
    }

    searchValue = searchValue.replace(/\s+or\s+/gi, ' | ')

    let allTerms = searchValue.split(/\s+/).filter(t => t !== '')
    let includeTerms = []
    let excludeTerms = []
    let numericFilters = [] // NEW: Store numeric comparisons

    allTerms.forEach(term => {
      // NEW: Check for numeric comparison operators
      const numericMatch = term.match(/^(ivsum|dictionaryTagIvSum)([><=]+)(\d+)$/i)
      if (numericMatch) {
        numericFilters.push({
          field: numericMatch[1].toLowerCase(),
          operator: numericMatch[2],
          value: parseInt(numericMatch[3])
        })
      } else if (term.startsWith('!')) {
        excludeTerms.push(term.substring(1))
      } else {
        includeTerms.push(term)
      }
    })

    let results = []

    // Get base results from Fuse search
    if (includeTerms.length === 0 && excludeTerms.length > 0) {
      results = fusePkmn.getIndex().docs.map(item => ({ item }))
    } else if (includeTerms.length > 0) {
      let includeQuery = includeTerms.join(' ')

      if (includeQuery.includes('|')) {
        // or filter
        results = fusePkmn.search(includeQuery)
      } else if (includeTerms.length === 1) {
        // no filter
        results = fusePkmn.search(includeTerms[0])
      } else {
        // and filter
        let allTermResults = includeTerms.map(term => {
          return new Set(fusePkmn.search(term).map(r => r.item))
        })

        let items = Array.from(allTermResults[0]).filter(item => {
          return allTermResults.every(termSet => termSet.has(item))
        })

        results = items.map(item => ({ item }))
      }
    } else {
      // NEW: If only numeric filters, start with all Pokemon
      results = fusePkmn.getIndex().docs.map(item => ({ item }))
    }

    // NEW: Apply numeric filters
    if (numericFilters.length > 0) {
      results = results.filter(result => {
        return numericFilters.every(filter => {
          const value = result.item.dictionaryTagIvSum || 0

          switch(filter.operator) {
            case '>': return value > filter.value
            case '<': return value < filter.value
            case '>=': return value >= filter.value
            case '<=': return value <= filter.value
            case '=':
            case '==': return value === filter.value
            default: return true
          }
        })
      })
    }

    //this dumbaah code expands the search to families during x conditions
    let shouldExpandFamilies = true;

        if (numericFilters.length > 0) {
      shouldExpandFamilies = false;
    }

    if (results.length > 0 && includeTerms.length > 0) {
      let hasAbilityMatch = false;
      let hasMoveMatch = false;
      const sampleSize = Math.min(3, results.length);
      for (let i = 0; i < sampleSize; i++) {
        const item = results[i].item;
        includeTerms.forEach(term => {
          const lowerTerm = term.toLowerCase();
          if (item.ability && item.ability.toLowerCase().includes(lowerTerm)) hasAbilityMatch = true;
          if (item.hiddenAbility && item.hiddenAbility.id && item.hiddenAbility.id.toLowerCase().includes(lowerTerm)) hasAbilityMatch = true;
          if (item.movepool && item.movepool.some(move => move.toLowerCase().includes(lowerTerm))) hasMoveMatch = true;
        });
      }

      if (hasAbilityMatch || hasMoveMatch) {
        shouldExpandFamilies = false;
      }
    }

    let expandedResults = new Set();

    if (shouldExpandFamilies) {
      results.forEach(result => {
        const family = getEvolutionFamily(result.item);
        family.forEach(member => {
          // only add if the member exists in the current fusePkmn index
          const memberInIndex = fusePkmn.getIndex().docs.find(doc => doc === member);
          if (memberInIndex) {
            expandedResults.add(member);
          }
        });
      });
      results = Array.from(expandedResults).map(item => ({ item }));
    } else {
      //dont expand family
      expandedResults = new Set(results.map(r => r.item));
      results = Array.from(expandedResults).map(item => ({ item }));
    }

    results = Array.from(expandedResults).map(item => ({ item }))

    // exclusions
    if (excludeTerms.length > 0) {
      let excludeSets = excludeTerms.map(term => {
        return new Set(fusePkmn.search(term).map(r => r.item))
      })

      let items = results.map(r => r.item).filter(item => {
        return !excludeSets.some(excludeSet => excludeSet.has(item))
      })

      results = items.map(item => ({ item }))
    }

    searchedPkmn = results
    updatePokedex()
  }
});


let fusePkmn;
let searchedPkmn = []


function updatePokedex(){

    if (document.getElementById(`pokedex-menu`).style.display!=="flex") return

    document.getElementById(`pokedex-list`).innerHTML = ""
    document.getElementById("pokedex-filters-title").style.display = "none"
    document.getElementById("pokedex-filters-cancel").style.display = "none"
    document.getElementById("pokedex-filters-remove").style.display = "none"


    if (dexTeamSelect != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-remove").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to add to the team`
    }

    if (tmToTeach != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to teach ${format(tmToTeach)}`
    }

    if (memoryToTeach != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to teach ${format(memoryToTeach)}`
    }

    if (evoItemToUse != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to use the ${format(evoItemToUse)}`
    }

    if (vitaminToUse != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to use the ${format(vitaminToUse)}`
    }

    if (itemToUse != undefined) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to use the ${format(itemToUse)}`
    }

    if (dexHostSelect == true) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Choose the host Pokémon`
    }

    if (dexTrainSelect == true) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Select a Pokemon to train`
    }

    if (dexSampleSelect == true) {
        document.getElementById("pokedex-filters-title").style.display = "flex"
        document.getElementById("pokedex-filters-cancel").style.display = "flex"
        document.getElementById("pokedex-filters-title").innerHTML = `Choose the sample Pokémon`
    }

    let totalPokemon = 0
    let gotPokemon = 0
    let sortedPokemon = []


    //create an array, used for sorting
    for (const i in pkmn) {
        //filters
        if (pkmn[i].ability == undefined) pkmn[i].ability = learnPkmnAbility(pkmn[i].id)
        if (document.getElementById(`pokedex-filter-type`).value !== "all" && !pkmn[i].type.includes(document.getElementById(`pokedex-filter-type`).value)) continue
        if (document.getElementById(`pokedex-filter-type-2`).value !== "all" && !pkmn[i].type.includes(document.getElementById(`pokedex-filter-type-2`).value)) continue
        if (document.getElementById(`pokedex-filter-level`).value !== "all" && !( pkmn[i].level <= (document.getElementById(`pokedex-filter-level`).value) &&  pkmn[i].level >= (document.getElementById(`pokedex-filter-level`).value-19) )    ) continue
        if (document.getElementById(`pokedex-filter-ability`).value !== "all" && document.getElementById(`pokedex-filter-ability`).value!=4 && ability[pkmn[i].ability].rarity !=  document.getElementById(`pokedex-filter-ability`).value   ) continue
        if (document.getElementById(`pokedex-filter-ability`).value == "4" && (pkmn[i].hiddenAbilityUnlocked == true ||  pkmn[i].hiddenAbility==undefined) ) continue


        if (document.getElementById(`pokedex-filter-division`).value !== "all" && returnPkmnDivision(pkmn[i]) !=  document.getElementById(`pokedex-filter-division`).value   ) continue
        //if (document.getElementById(`pokedex-filter-tag`).value !== "all" && document.getElementById(`pokedex-filter-tag`).value !== "none" && pkmn[i].tag!==document.getElementById(`pokedex-filter-tag`).value ) continue
        //if (document.getElementById(`pokedex-filter-tag`).value == "none" && pkmn[i].tag!=undefined ) continue
        if (document.getElementById(`pokedex-filter-ribbon`).value !== "all" && pkmn[i].ribbons==undefined ) continue
        //if (document.getElementById(`pokedex-filter-tag`).value !== "hidden" && pkmn[i].tag=="hidden" ) continue

        if (document.getElementById(`pokedex-filter-signature`).value == "false" && pkmn[i].signature==undefined ) continue
        if (document.getElementById(`pokedex-filter-signature`).value == "egg" && pkmn[i].eggMove==undefined ) continue

        if (document.getElementById(`pokedex-filter-shiny`).value == "true" && pkmn[i].shiny != true) continue
        if (document.getElementById(`pokedex-filter-shiny`).value == "false" && pkmn[i].shiny == true) continue
        if (document.getElementById(`pokedex-filter-shiny`).value == "sign" && (pkmn[i].starsignList == undefined || pkmn[i].shiny != true || giveStarsign(i,"check") == "complete") ) continue
        if (document.getElementById(`pokedex-filter-shiny`).value == "signall" && giveStarsign(i,"check") != "complete") continue


        if (tagSystemTagSearch.length > 0) { //tag system
        if (!pkmn[i].tagList || pkmn[i].tagList.length === 0) continue;

        const hasMatchingTag = pkmn[i].tagList.some(pkmnTag =>
            tagSystemTagSearch.some(searchTag =>
                pkmnTag.name === searchTag.name && pkmnTag.color === searchTag.color
            )
        );
        if (!hasMatchingTag) continue;
        }


        let missingEvolution = false;
        let missingLevelEvolution = false;
        if (pkmn[i].evolve !== undefined) {
        for (const evo in pkmn[i]?.evolve()) {
        if ( pkmn[i].evolve()[evo].pkmn.caught==0 ) missingEvolution = true
        if ( pkmn[i].evolve()[evo].pkmn.caught==0 ) {
            missingEvolution = true
            // Check for uncaught level-based evolutions
            if ( pkmn[i].evolve()[evo].level !== undefined ) missingLevelEvolution = true
        }

        }
        }


        if (document.getElementById(`pokedex-filter-evolution`).value !== "all" && !missingEvolution  ) continue

        if (document.getElementById(`pokedex-filter-evolution`).value == "level-only" && !missingLevelEvolution  ) continue


        if (pkmn[i].caught==0 && pkmn[i].tagObtainedIn == "unobtainable") continue

        totalPokemon++

        if (pkmn[i].caught==0) continue

        if (areas[saved.currentAreaBuffer]?.type=="frontier" && rotationFrontierCurrent===1 && (returnPkmnDivision(pkmn[i])!="C" &&  returnPkmnDivision(pkmn[i])!="D")) continue
        if (areas[saved.currentAreaBuffer]?.type=="frontier" && rotationFrontierCurrent===2 && (returnPkmnDivision(pkmn[i])!="B" && returnPkmnDivision(pkmn[i])!="C" &&  returnPkmnDivision(pkmn[i])!="D")) continue
        if (areas[saved.currentAreaBuffer]?.type=="frontier" && rotationFrontierCurrent===3 && (returnPkmnDivision(pkmn[i])!="A" && returnPkmnDivision(pkmn[i])!="B" && returnPkmnDivision(pkmn[i])!="C" &&  returnPkmnDivision(pkmn[i])!="D")) continue

        // 1. Verifique se o Pokémon foi capturado
        if (pkmn[i].caught == 0) continue;

        // 2. ADICIONE AQUI O FILTRO DE POKERUS:
        const pokerusFilter = document.getElementById("pokedex-filter-pokerus");
        if (pokerusFilter && pokerusFilter.value === "true" && pkmn[i].pokerus !== true) {
            continue; // Pula este Pokémon se o filtro estiver ligado e ele não tiver o vírus
        }

        // 3. Agora sim, incrementa os contadores e adiciona na lista
        totalPokemon++;
        if (pkmn[i].caught == 0) continue; // Pula não capturados
        
        gotPokemon++;
        sortedPokemon.push(pkmn[i]);
    }


    const sort = document.getElementById("pokedex-sort-filter").value
if (sort !== "default") {
    sortedPokemon.sort((b, a) => {
        
        if (sort === "level")
            return a.level - b.level
        
        if (sort === "overall") {
        const statList = ["hp", "atk", "def", "satk", "sdef", "spe"]
        const aTotal = statList.reduce((sum, stat) => sum + ((a.bst[stat] * 30) * Math.pow(1.1, a.ivs[stat])), 0)
        const bTotal = statList.reduce((sum, stat) => sum + ((b.bst[stat] * 30) * Math.pow(1.1, b.ivs[stat])), 0)
        return aTotal - bTotal
        }
        
        if (sort.endsWith("Total")) {
            const stat = sort.replace("Total", "")
            const aTotal = ((a.bst[stat] * 30) * Math.pow(1.1, a.ivs[stat]))
            const bTotal = ((b.bst[stat] * 30) * Math.pow(1.1, b.ivs[stat]))
            return aTotal - bTotal
        }
        
        if (sort.endsWith("Bst")) {
            const stat = sort.replace("Bst", "")
            return a.bst[stat] - b.bst[stat]
        }
        
        if (sort.endsWith("Iv")) {
            const stat = sort.replace("Iv", "")
            return a.ivs[stat] - b.ivs[stat]
        }
        return 0
    })
}


fusePkmn = new Fuse(sortedPokemon, {
    keys: [ { name: 'name', getFn: obj => obj.id }, 'type', "level", `ability`, `hiddenAbility.id`, `eggMove.id`, `movepool`,'tagShiny','tagPokerus', "tagSignature"],
    threshold: 0.1,
    useExtendedSearch: true,
    ignoreLocation: true,
    minMatchCharLength: 1
})


if (document.getElementById("pokedex-search").value!="") {
    sortedPokemon = searchedPkmn.map(r => r.item);
}


 // shitty hack, refilter after search
    if (sort !== "default") {
        sortedPokemon.sort((b, a) => {
            if (sort === "level")
                return a.level - b.level
            if (sort.endsWith("Total")) {
                const stat = sort.replace("Total", "")
                const aTotal = ((a.bst[stat] * 30) * Math.pow(1.1, a.ivs[stat]))
                const bTotal = ((b.bst[stat] * 30) * Math.pow(1.1, b.ivs[stat]))
                return aTotal - bTotal
            }
            if (sort.endsWith("Bst")) {
                const stat = sort.replace("Bst", "")
                return a.bst[stat] - b.bst[stat]
            }
            if (sort.endsWith("Iv")) {
                const stat = sort.replace("Iv", "")
                return a.ivs[stat] - b.ivs[stat]
            }
            return 0
        })
    }


    for (const p of sortedPokemon) {

        const div = document.createElement(`div`)

        const i = p.id

        div.dataset.pkmnEditor = i
        if (saved.gamemodNuzlocke == true && pkmn[i].nuzlocked == true) continue

        let nameMarks = ""
        let markColor = "#FF4671" //default shiny star color
        /*
        if (pkmn[i].tag=="red") markColor = `#FF4942`
        if (pkmn[i].tag=="orange") markColor = `#FFAD42`
        if (pkmn[i].tag=="yellow") markColor = `#FFFF5E`
        if (pkmn[i].tag=="green") markColor = `#4F9E3A`
        if (pkmn[i].tag=="lime") markColor = `#A8EA6B`
        if (pkmn[i].tag=="blue") markColor = `#5454FF`
        if (pkmn[i].tag=="teal") markColor = `#6BEAA4`
        if (pkmn[i].tag=="pink") markColor = `pink`
        if (pkmn[i].tag=="magenta") markColor = `#CA478F`
        */

        if (saved.favorites?.[i]) nameMarks += `<strong style="color:#FFD23F; margin-left:0.2rem">★</strong>`
        if (pkmn[i].shiny) nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">✦</strong>`


        /*
        else{
        if (pkmn[i].tag=="red") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="orange") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="yellow") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="green") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="lime") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="blue") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="teal") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="pink") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        if (pkmn[i].tag=="magenta") nameMarks += `<strong style="color:${markColor}; margin-left:0.2rem">⬤</strong>`
        }
        */


        if (pkmn[i].pokerus==true) nameMarks += `<strong style="color:${returnTypeColor("poison")}; margin-left:0.2rem; transform:translateY(8%)"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14"><path fill="currentColor" fill-rule="evenodd" d="M8.793.365a.75.75 0 0 1 .806.69c.042.55.225 1.33.645 2.429c1.29.492 2.132.657 2.681.656a.75.75 0 0 1 .003 1.5c-.567 0-1.245-.113-2.068-.36c.21.825.274 1.549.199 2.198c-.121 1.045-.592 1.816-1.218 2.442c-.732.731-1.647 1.236-2.933 1.248a.75.75 0 1 1-.015-1.5c.524-.005.937-.126 1.296-.339L4.4 5.539a2.4 2.4 0 0 0-.318.963c-.078.67.055 1.603.6 2.964c.61 1.526.882 2.667.88 3.54a.75.75 0 0 1-1.5-.002c.001-.549-.163-1.392-.656-2.68c-1.059-.405-1.82-.59-2.368-.641a.75.75 0 1 1 .14-1.494a8.4 8.4 0 0 1 1.613.338c-.21-.825-.274-1.548-.199-2.198c.121-1.045.592-1.815 1.218-2.441c.769-.77 1.735-1.281 3.11-1.247a.75.75 0 0 1-.037 1.5c-.586-.015-1.036.108-1.422.338l3.79 3.79a2.4 2.4 0 0 0 .319-.963c.077-.671-.055-1.604-.6-2.964c-.53-1.327-.803-2.356-.866-3.17a.75.75 0 0 1 .69-.807" clip-rule="evenodd"/></svg></strong>`


        div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span><img class="sprite-trim" src="img/pkmn/sprite/${i}.png">`
        if (pkmn[i].shiny) div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span> <img class="sprite-trim" src="img/pkmn/shiny/${i}.png">`
        if (pkmn[i].shiny && pkmn[i].shinyDisabled == true) div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span><img class="sprite-trim" src="img/pkmn/sprite/${i}.png">`


        if (pkmn[i].starsign){
        div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span><img style="filter:hue-rotate(${starsign[pkmn[i].starsign].hue}deg)" class="sprite-trim" src="img/pkmn/sprite/${i}.png">`
        if (pkmn[i].shiny) div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span> <img style="filter:hue-rotate(${starsign[pkmn[i].starsign].hue}deg)" class="sprite-trim" src="img/pkmn/shiny/${i}.png">`
        if (pkmn[i].shiny && pkmn[i].shinyDisabled == true) div.innerHTML = `<span style="display:flex; white-space:nowrap">lvl ${pkmn[i].level} ${nameMarks}</span><img style="filter:hue-rotate(${starsign[pkmn[i].starsign].hue}deg)" class="sprite-trim" src="img/pkmn/sprite/${i}.png">`
        }


        if (dexTeamSelect!==undefined) { //preview team display
            document.getElementById(`pokedex-filters-cancel`).style.display = "flex"
        }


        if (tmToTeach != undefined) {

        //filter pokemon by being able to learn
        if (!move[tmToTeach].moveset.includes("all") &&  !move[tmToTeach].moveset.some(t => pkmn[i].type.includes(t))) continue;

        //filter pokemon out that already have the move
        if (pkmn[i].movepool.includes(tmToTeach)) continue;
            div.addEventListener("click", e => {
                pkmn[i].movepool.push(move[tmToTeach].id)
                item[tmToTeach+"Tm"].got--
                updateItemBag()
                exitTmTeaching()
            })
        }


        if (memoryToTeach != undefined) {

        //filter pokemon by being able to learn
        if (item[memoryToTeach+"Memory"].typings == undefined && !ability[memoryToTeach].type.includes("all") &&  !ability[memoryToTeach].type.some(t => pkmn[i].type.includes(t))) continue;
        if (item[memoryToTeach+"Memory"].typings != undefined && !item[memoryToTeach+"Memory"].typings.some(t => pkmn[i].type.includes(t))) continue;

        //filter pokemon out that already have the move
        if (pkmn[i].ability == memoryToTeach) continue;


            div.addEventListener("click", e => {
                pkmn[i].ability = memoryToTeach
                item[memoryToTeach+"Memory"].got--
                updateItemBag()
                exitTmTeaching()
            })
        }


        if (evoItemToUse != undefined ) {

            //sketch ahh code but i think it works

            if (pkmn[i].evolve==undefined) continue

            let hidePkmn = true

            for (const evo in pkmn[i].evolve()) {

            if (pkmn[i].evolve()[evo].item !== undefined && pkmn[i].evolve()[evo].item.id === evoItemToUse) hidePkmn = false

            if (pkmn[i].evolve()[evo]?.item?.id==undefined) continue
            if (item[pkmn[i].evolve()[evo]?.item.id]?.id !== evoItemToUse) continue


            if (pkmn[ pkmn[i].evolve()[evo].pkmn.id ].caught!=0)  hidePkmn = true

            let levelToEvolve = wildAreaLevel2
            if (evoItemToUse === "linkStone") levelToEvolve = wildAreaLevel4
            if (evoItemToUse === "oddRock") levelToEvolve = wildAreaLevel4
            if (pkmn[i].evolve()[evo].pkmn.id.slice(0, 4) === "mega") levelToEvolve = 100

            if (pkmn[i].level<levelToEvolve) hidePkmn = true


            div.addEventListener("click", e => {
                givePkmn(pkmn[ pkmn[i].evolve()[evo].pkmn.id ],1, pkmn[i])
                item[evoItemToUse].got--
                document.getElementById("tooltipTop").style.display = "none"
                document.getElementById("tooltipMid").style.display = "none"
                document.getElementById("tooltipBottom").innerHTML = `${format(pkmn[ pkmn[i].evolve()[evo].pkmn.id ].id)} has been unlocked!`
                openTooltip()
                updateItemBag()

                exitTmTeaching()
         })

         }

         if (hidePkmn) continue


        }


        if (vitaminToUse != undefined) {


            if (vitaminToUse === "hpUp" && pkmn[i].ivs.hp >= 6) continue
            if (vitaminToUse === "protein" && pkmn[i].ivs.atk >= 6) continue
            if (vitaminToUse === "iron" && pkmn[i].ivs.def >= 6) continue
            if (vitaminToUse === "calcium" && pkmn[i].ivs.satk >= 6) continue
            if (vitaminToUse === "zinc" && pkmn[i].ivs.sdef >= 6) continue
            if (vitaminToUse === "carbos" && pkmn[i].ivs.spe >= 6) continue

                div.addEventListener("click", e => {

                let statToRise;
                if (vitaminToUse === "hpUp") statToRise = "hp"
                if (vitaminToUse === "protein") statToRise = "atk"
                if (vitaminToUse === "iron") statToRise = "def"
                if (vitaminToUse === "calcium") statToRise = "satk"
                if (vitaminToUse === "zinc") statToRise = "sdef"
                if (vitaminToUse === "carbos") statToRise = "spe"

                pkmn[i].ivs[statToRise]++
                item[vitaminToUse].got--
                pkmn[i].dictionaryTagIvSum = pkmn[i].ivs.hp + pkmn[i].ivs.atk + pkmn[i].ivs.satk + pkmn[i].ivs.spe + pkmn[i].ivs.sdef + pkmn[i].ivs.def
                updatePokedex()

                if (item[vitaminToUse].got<=0){
                updateItemBag()
                exitTmTeaching()
                }

         })


        }

        if (itemToUse != undefined) {


            if (itemToUse == item.rareCandy.id){
                if (pkmn[i].level >= 100) continue

                div.addEventListener("click", e => {

                pkmn[i].level++
                let learntMove = learnPkmnMove(pkmn[i].id, pkmn[i].level)
                if (learntMove != undefined) {
                if (pkmn[ i ].level % 7 === 0) pkmn[ i ].movepool.push(learntMove)


        //this really should be a function huh
        if (pkmn[ i ].evolve && pkmn[i].evolve()[1].level>0){ // if it evolves by level up
        if (pkmn[ i ].level >= pkmn[i].evolve()[1].level && pkmn[ pkmn[i].evolve()[1].pkmn.id ].caught===0) {
        givePkmn(pkmn[ pkmn[i].evolve()[1].pkmn.id ],1, pkmn[i])
        }
        }


                }


                item.rareCandy.got--
                updatePokedex()


                if (item.rareCandy.got<=0){
                updateItemBag()
                exitTmTeaching()
                }
                })

            }

            if (itemToUse == item.heartScale.id){
                if (pkmn[i].movepoolMemory == undefined || pkmn[i].movepoolMemory.length==0) continue

                div.addEventListener("click", e => {


                document.getElementById("tooltipBottom").style.display = "none"
                document.getElementById("tooltipTitle").innerHTML = `Select move to remember`
                document.getElementById("tooltipTop").style.display = "none"
                document.getElementById("tooltipMid").innerHTML = `
                <div id="remember-movelist"></div>
                `
                openTooltip()

                let noMoves = true

                for (const e of pkmn[i].movepoolMemory){

                if (pkmn[i].movepool.includes(e)) continue

                const movediv = document.createElement(`div`)
                movediv.innerHTML = format(e)
                movediv.className = `remember-move`
                movediv.style.borderColor = returnTypeColor(move[e].type)
                document.getElementById(`remember-movelist`).appendChild(movediv)


                movediv.addEventListener("click", event => {


                pkmn[i].movepool.push(e)


                closeTooltip()
                item.heartScale.got--
                updateItemBag()
                exitTmTeaching()


                })

                noMoves = false


                }

                if (noMoves) document.getElementById("tooltipMid").innerHTML = `
                No new moves to remember
                `


                /*
                pkmn[i].level++
                let learntMove = learnPkmnMove(pkmn[i].id, pkmn[i].level)
                if (learntMove != undefined) {
                if (pkmn[ i ].level % 7 === 0) pkmn[ i ].movepool.push(learntMove)
                }


                item.rareCandy.got--
                updatePokedex()


                if (item.rareCandy.got<=0){
                updateItemBag()
                exitTmTeaching()

                }
                */
                })

            }


            if (itemToUse == item.neutralMint.id){
                if (pkmn[i].nature == undefined) continue

                div.addEventListener("click", e => {

                pkmn[i].nature = undefined
                item.neutralMint.got--
                updatePokedex()


                if (item.neutralMint.got<=0){
                updateItemBag()
                exitTmTeaching()
                }
                })

            }


            if (itemToUse == item.abilityCapsule.id){
                if (pkmn[i].hiddenAbility == undefined) continue
                if (pkmn[i].hiddenAbilityUnlocked == true) continue

                div.addEventListener("click", e => {

                pkmn[i].hiddenAbilityUnlocked = true
                item.abilityCapsule.got--
                updatePokedex()


                if (item.abilityCapsule.got<=0){
                updateItemBag()
                exitTmTeaching()
                }
                })

            }


            if (item[itemToUse].type == "decor"){

                if (pkmn[i].decorOwned?.includes(itemToUse)) continue

                div.addEventListener("click", e => {

                if (pkmn[i].decorOwned == undefined) pkmn[i].decorOwned = []
                pkmn[i].decorOwned.push(itemToUse)

                item[itemToUse].got--
                updatePokedex()


                if (item[itemToUse].got<=0){
                updateItemBag()
                exitTmTeaching()
                }
                })

            }


            if (itemToUse == item.abilityPatch.id){

                div.addEventListener("click", e => {

                const newAbility = learnPkmnAbility(i)
                pkmn[i].ability = newAbility

                item.abilityPatch.got--

                document.getElementById("tooltipTitle").innerHTML = `New ability!`
                document.getElementById("tooltipTop").style.display = "none"
                document.getElementById("tooltipMid").innerHTML = `<div class="genetics-overview-tags"><div style="filter:hue-rotate(0deg)">★ ${format(newAbility)}</div></div>`
                if (ability[newAbility].rarity===2) document.getElementById("tooltipMid").innerHTML = `<div class="genetics-overview-tags"><div style="filter:hue-rotate(100deg)">★ ${format(newAbility)} (Uncommon!)</div></div>`
                if (ability[newAbility].rarity===3) document.getElementById("tooltipMid").innerHTML = `<div class="genetics-overview-tags"><div style="filter:hue-rotate(200deg)">★ ${format(newAbility)} (Rare!)</div></div>`

                document.getElementById("tooltipBottom").style.display = "none"
                openTooltip()


                if (item.abilityPatch.got<=0){
                updateItemBag()
                exitTmTeaching()
                }
                })

            }


        }

    if (dexTeamSelect != undefined) { //called when switching team member

        //this prevents already equipped pokemon to be equipped again
        if (saved.previewTeams[saved.currentPreviewTeam].slot1.pkmn == pkmn[i].id) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot2.pkmn == pkmn[i].id) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot3.pkmn == pkmn[i].id) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot4.pkmn == pkmn[i].id) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot5.pkmn == pkmn[i].id) continue
        if (saved.previewTeams[saved.currentPreviewTeam].slot6.pkmn == pkmn[i].id) continue

        div.addEventListener("click", e => {
            saved.previewTeams[saved.currentPreviewTeam][dexTeamSelect].pkmn = pkmn[i].id
            updatePreviewTeam()
            document.getElementById(`pokedex-menu`).style.zIndex = "30"
            document.getElementById(`team-menu`).style.zIndex = "50"
            document.getElementById(`team-menu`).style.display = "flex"
            updateItemBag()
            document.getElementById(`pokedex-menu`).style.display = "none"
            document.getElementById(`pokedex-menu`).style.zIndex = "30"
            dexTeamSelect = undefined
        })

    }


        if (dexHostSelect == true) {

            if (pkmn[i].level!=100) continue
            if (i == "ditto") continue //gotcha
            if (pkmn[i].id == saved.geneticSample) continue


            div.addEventListener("click", e => {

                saved.geneticHost = pkmn[i].id


                document.getElementById(`pokedex-menu`).style.display = "none"
                document.getElementById(`pokedex-menu`).style.zIndex = "30"


                dexHostSelect = undefined
                setGeneticMenu()
            })

        }


        if (dexTrainSelect == true) {

            if (pkmn[i].id == saved.trainingPokemon) continue
            if (i == "ditto") continue //gotcha 2.0


            div.addEventListener("click", e => {

                saved.trainingPokemon = pkmn[i].id


                document.getElementById(`pokedex-menu`).style.display = "none"
                document.getElementById(`pokedex-menu`).style.zIndex = "30"


                dexTrainSelect = undefined
                setTrainingMenu()
            })

        }


        if (dexSampleSelect == true) {


            if (pkmn[i].id == saved.geneticHost) continue


            div.addEventListener("click", e => {

                saved.geneticSample = pkmn[i].id


                document.getElementById(`pokedex-menu`).style.display = "none"
                document.getElementById(`pokedex-menu`).style.zIndex = "30"


                dexSampleSelect = undefined
                setGeneticMenu()
            })

        }


        document.getElementById("pokedex-list").appendChild(div);

    }


    document.getElementById(`pokedex-total`).innerHTML = `Caught: ${gotPokemon}/${totalPokemon}`
    if (gotPokemon == totalPokemon) {document.getElementById(`pokedex-total`).style.background = "rgba(187, 146, 85, 1)";     document.getElementById(`pokedex-total`).innerHTML = `Caught: ${gotPokemon}/${totalPokemon} <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"><defs><mask id="SVGIz3eBe9X"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path d="M8 44h8m-4 0V4"/><path fill="#555555" d="M40 6H12v16h28l-4-8z"/></g></mask></defs><path fill="currentColor" d="M0 0h48v48H0z" mask="url(#SVGIz3eBe9X)"/></svg>`
}
    else document.getElementById(`pokedex-total`).style.background = "rgba(91, 114, 163, 1)"

    document.getElementById(`pokedex-total`).style.display = "flex"
    if (document.getElementById(`pokedex-filter-level`).value !== "all") document.getElementById(`pokedex-total`).style.display = "none"
    //if (document.getElementById(`pokedex-filter-tag`).value !== "all") document.getElementById(`pokedex-total`).style.display = "none"
    if (document.getElementById(`pokedex-filter-ability`).value !== "all") document.getElementById(`pokedex-total`).style.display = "none"
    if (document.getElementById(`pokedex-filter-evolution`).value !== "all") document.getElementById(`pokedex-total`).style.display = "none"
    if (document.getElementById("pokedex-search").value!="") document.getElementById(`pokedex-total`).style.display = "none"

}


document.addEventListener('click', (event) => {
  const pkmnElement = event.target.closest('[data-pkmn-editor]');

  if (pkmnElement && pkmnElement.closest('#pokedex-list')) {
    if (document.getElementById(`pokedex-filters-cancel`).style.display !== "none") return
    if (document.getElementById(`pokedex-filters-title`).style.display !== "none") return
    tooltipData('pkmnEditor', pkmnElement.dataset.pkmnEditor);
  }
});


function tagMenuAssign(){
    document.getElementById("tooltipTop").style.display = `none`
    document.getElementById("tooltipTitle").style.display = `none`
    document.getElementById("tooltipBottom").style.display = "none"
    document.getElementById("tooltipMid").innerHTML = `<div id="tag-listing"></div>`
    document.getElementById("tooltipMid").style.display = "flex"
    openTooltip()

    // Initialize tagList if it doesn't exist
    if (!pkmn[currentEditedPkmn].tagList) {
        pkmn[currentEditedPkmn].tagList = [];
    }


    // Check if there are no tags available
    if (!saved.tagSystemTags || saved.tagSystemTags.length === 0) {
        document.getElementById("tag-listing").innerHTML = 'No tags created yet';
        return;
    }


    saved.tagSystemTags.forEach((i, index) => {
        const div = document.createElement(`div`)

        // Check if this tag is already assigned by comparing name (or use id if available)
        const isActive = pkmn[currentEditedPkmn].tagList.some(tag =>
            tag.name === i.name && tag.color === i.color
        );
        div.className = isActive ? `tag-system-tag` : `tag-system-tag tag-system-inactive`

        div.style.color = i.color
        div.style.outlineColor = i.color
        div.innerHTML = `${i.icon}${i.name}`
        document.getElementById(`tag-listing`).appendChild(div)

        div.addEventListener('click', (event) => {
            // Toggle the class
            if (div.className === `tag-system-tag tag-system-inactive`) {
                div.className = `tag-system-tag`
                // Add tag object to the list
                const alreadyExists = pkmn[currentEditedPkmn].tagList.some(tag =>
                    tag.name === i.name && tag.color === i.color
                );
                if (!alreadyExists) {
                    pkmn[currentEditedPkmn].tagList.push(i);
                }
            } else {
                div.className = `tag-system-tag tag-system-inactive`
                // Remove tag object from the list
                const tagIndex = pkmn[currentEditedPkmn].tagList.findIndex(tag =>
                    tag.name === i.name && tag.color === i.color
                );
                if (tagIndex > -1) {
                    pkmn[currentEditedPkmn].tagList.splice(tagIndex, 1);
                }
            }
            updateEditorTags()
        });
    });
}


function updateEditorTags(){
    if (pkmn[currentEditedPkmn].tagList?.length > 0) {
        document.getElementById(`tag-system-editor-tags`).innerHTML = `` // Has tags, show nothing
    } else {
        document.getElementById(`tag-system-editor-tags`).innerHTML = `Click here to add tags` // No tags, show prompt
        return
    }

    const maxTags = 7;
    const tagsToShow = pkmn[currentEditedPkmn].tagList.slice(0, maxTags);
    const hasMoreTags = pkmn[currentEditedPkmn].tagList.length > maxTags;

    tagsToShow.forEach((i, index) => {
        document.getElementById(`tag-system-editor-tags`).innerHTML += `<span style="color:${i.color}">${i.icon}</span>`
    });

    if (hasMoreTags) {
        const remainingCount = pkmn[currentEditedPkmn].tagList.length - maxTags;
        document.getElementById(`tag-system-editor-tags`).innerHTML += `<span style="color:#999"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M5 10c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2m14 0c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2m-7 0c-1.1 0-2 .9-2 2s.9 2 2 2s2-.9 2-2s-.9-2-2-2"/></svg></span>`
    }
}


// Create the array outside the function
let tagSystemTagSearch = [];

function tagMenu(){


    tagSystemTagSearch = []
    updatePokedex()

    document.getElementById("tooltipTop").style.display = `none`
    document.getElementById("tooltipTitle").style.display = `none`
    document.getElementById("tooltipBottom").style.display = "flex"
    document.getElementById("tooltipBottom").innerHTML = `<div class="tag-button" onclick="tagMenuCreate()"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><circle cx="12" cy="12" r="9" fill="currentColor" fill-opacity="0.25"/><path stroke="currentColor" stroke-linecap="square" stroke-linejoin="round" stroke-width="1.2" d="M12 8v8m4-4H8"/></g></svg>Create tag</div>`
    document.getElementById("tooltipMid").innerHTML = `<div id="tag-listing"></div>`
    document.getElementById("tooltipMid").style.display = "flex"
    openTooltip()

    saved.tagSystemTags.forEach((i, index) => {
        const div = document.createElement(`div`)

        // Start with inactive class
        div.className = `tag-system-tag tag-system-inactive`

        div.style.color = i.color
        div.style.outlineColor = i.color
        const removeButton = `<svg class="tag-system-tag-remove" onclick="tagMenuRemove(${index})" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 4c-4.41 0-8 3.59-8 8s3.59 8 8 8s8-3.59 8-8s-3.59-8-8-8m5 11.59L15.59 17L12 13.41L8.41 17L7 15.59L10.59 12L7 8.41L8.41 7L12 10.59L15.59 7L17 8.41L13.41 12z" opacity="0.3"/><path fill="currentColor" d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10s10-4.47 10-10S17.53 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8s8 3.59 8 8s-3.59 8-8 8m3.59-13L12 10.59L8.41 7L7 8.41L10.59 12L7 15.59L8.41 17L12 13.41L15.59 17L17 15.59L13.41 12L17 8.41z"/></svg>`
        div.innerHTML = `${i.icon}${i.name}${removeButton}`
        document.getElementById(`tag-listing`).appendChild(div)

        // Add click event to toggle active/inactive
        div.addEventListener('click', (event) => {
            // Don't toggle if clicking the remove button
            if (event.target.closest('.tag-system-tag-remove')) return;

            // Toggle the class
            if (div.className === `tag-system-tag tag-system-inactive`) {
                div.className = `tag-system-tag`
                // Add tag object to search array
                if (!tagSystemTagSearch.includes(i)) {
                    tagSystemTagSearch.push(i);
                }
            } else {
                div.className = `tag-system-tag tag-system-inactive`
                // Remove tag object from search array
                const tagIndex = tagSystemTagSearch.indexOf(i);
                if (tagIndex > -1) {
                    tagSystemTagSearch.splice(tagIndex, 1);
                }
            }

            updatePokedex()
        });
    });
}


function tagMenuRemove(id){
    document.getElementById("tooltipBottom").style.display = "none"
    document.getElementById("tooltipMid").innerHTML = `<div id="remove-tag-menu" style="display:flex; flex-direction:column">Are you sure you want to delete this tag? It will be removed from all Pokemon</div>`
    const div = document.createElement(`div`)
    div.className = `tag-system-tag`
    div.style.color = saved.tagSystemTags[id].color
    div.style.outlineColor = saved.tagSystemTags[id].color
    div.innerHTML = `${saved.tagSystemTags[id].icon}${saved.tagSystemTags[id].name}`
    document.getElementById(`remove-tag-menu`).appendChild(div)
    document.getElementById(`remove-tag-menu`).innerHTML+= `<div class="tag-system-delete" onclick="tagMenuRemoveConfirm(${id})">Delete tag</div>`
}

function tagMenuRemoveConfirm(id){
    const tagToRemove = saved.tagSystemTags[id];

    // Remove the tag from all Pokemon
    for (const i in pkmn) {
        if (pkmn[i].tagList && pkmn[i].tagList.length > 0) {
            // Filter out the tag that matches the one being deleted
            pkmn[i].tagList = pkmn[i].tagList.filter(tag =>
                !(tag.name === tagToRemove.name && tag.color === tagToRemove.color)
            );
        }
    }

    // Remove the tag from the saved tags list
    saved.tagSystemTags.splice(id, 1);

    // Reopen the tag menu
    tagMenu();
}

function tagMenuCreate(){

    document.getElementById("tooltipBottom").style.display = "none"


    document.getElementById("tooltipMid").innerHTML = `
        <div class="tag-system-container">
        <div class="tag-system-form-section">
            <div class="tag-system-form-group">
                <label for="tag-system-tagName">Tag Name</label>
                <input type="text" id="tag-system-tagName" placeholder="Enter tag name...">
            </div>

            <div class="tag-system-form-group">
                <label>Select Icon</label>
                <div class="tag-system-icon-grid" id="tag-system-iconGrid"></div>
            </div>

            <div class="tag-system-form-group">
                <label for="tag-system-tagColor">Tag Color</label>
                <div class="tag-system-color-picker-wrapper">
                    <input type="color" id="tag-system-tagColor" value="#667eea">
                    <span class="tag-system-color-value" id="tag-system-colorValue">#667eea</span>
                </div>
            </div>

            <button class="tag-system-save-btn" onclick="tagSystemSaveTag()">Save Tag</button>
        </div>
    </div>
    `

        tagSystemInitIconGrid();

        // Update color value display
        document.getElementById('tag-system-tagColor').addEventListener('input', (e) => {
            document.getElementById('tag-system-colorValue').textContent = e.target.value;
        });


}


        const tagSystemIcons = [
            { name: 'star', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>' },
            { name: 'heart', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>' },
            { name: 'bookmark', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>' },
            { name: 'tag', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>' },
            { name: 'flag', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path><line x1="4" y1="22" x2="4" y2="15"></line></svg>' },
            { name: 'circle', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>' },
            { name: 'square', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>' },
            { name: 'check', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>' },
            { name: 'lightning', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>' },
            { name: 'code', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>' },
            { name: 'folder', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>' },
            { name: 'music', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>' }
        ];


        // Store tags
        saved.tagSystemTags = [];
        let tagSystemSelectedIcon = null;

        // Initialize icon grid
        function tagSystemInitIconGrid() {
            const iconGrid = document.getElementById('tag-system-iconGrid');
            tagSystemIcons.forEach((icon, index) => {
                const iconDiv = document.createElement('div');
                iconDiv.className = 'tag-system-icon-option';
                iconDiv.innerHTML = icon.svg;
                iconDiv.onclick = () => tagSystemSelectIcon(index);
                iconGrid.appendChild(iconDiv);
            });
        }

        // Select icon
        function tagSystemSelectIcon(index) {
            document.querySelectorAll('.tag-system-icon-option').forEach(el => el.classList.remove('tag-system-selected'));
            document.querySelectorAll('.tag-system-icon-option')[index].classList.add('tag-system-selected');
            tagSystemSelectedIcon = tagSystemIcons[index];
        }


        // Save tag
        function tagSystemSaveTag() {


            const tagName = document.getElementById('tag-system-tagName').value.trim();
            const tagColor = document.getElementById('tag-system-tagColor').value;

            if (!tagName) {
                alert('Please enter a tag name');
                return;
            }

            if (!tagSystemSelectedIcon) {
                alert('Please select an icon');
                return;
            }

            const newTag = {
                name: tagName,
                color: tagColor,
                icon: tagSystemSelectedIcon.svg
            };

            saved.tagSystemTags.push(newTag);


            tagMenu()


            //tagSystemRenderTags();
            //tagSystemResetForm();
        }

        // Render tags
        function tagSystemRenderTags() {
            const tagsList = document.getElementById('tag-system-tagsList');

            if (saved.tagSystemTags.length === 0) {
                tagsList.innerHTML = '<div class="tag-system-empty-state">No tags created yet. Create your first tag above!</div>';
                return;
            }

            tagsList.innerHTML = saved.tagSystemTags.map(tag => `
                <div class="tag-system-tag" style="background-color: ${tag.color}">
                    ${tag.icon}
                    <span>${tag.name}</span>
                </div>
            `).join('');
        }

        // Reset form
        /*
        function tagSystemResetForm() {
            document.getElementById('tag-system-tagName').value = '';
            document.getElementById('tag-system-tagColor').value = '#667eea';
            document.getElementById('tag-system-colorValue').textContent = '#667eea';
            document.querySelectorAll('.tag-system-icon-option').forEach(el => el.classList.remove('tag-system-selected'));
            tagSystemSelectedIcon = null;
        }
        */

        // Initialize


function exitTmTeaching(mod){ //what a fucking disgrace of a code i wrote here

                if (evoItemToUse || tmToTeach || vitaminToUse || itemToUse ||memoryToTeach){
                evoItemToUse = undefined
                tmToTeach = undefined
                memoryToTeach = undefined
                vitaminToUse = undefined
                itemToUse = undefined
                document.getElementById("menu-button-parent").style.display = "flex"


                document.getElementById(`pokedex-menu`).style.zIndex = "30"
                document.getElementById(`item-menu`).style.zIndex = "40"
                document.getElementById(`item-menu`).style.display = "flex"
                updateItemBag()

                document.getElementById(`pokedex-menu`).style.display = "none"
                document.getElementById(`pokedex-menu`).style.zIndex = "30"
}


    if (dexHostSelect==true && mod=="remove"){
        saved.geneticHost = undefined;
        setGeneticMenu()
    }

    if (dexHostSelect==true){
        document.getElementById(`pokedex-menu`).style.zIndex = "30"
        document.getElementById(`pokedex-menu`).style.display = "none"
        dexHostSelect = undefined
    }

    if (dexTrainSelect==true){
        document.getElementById(`pokedex-menu`).style.zIndex = "30"
        document.getElementById(`pokedex-menu`).style.display = "none"
        dexTrainSelect = undefined
    }

    if (dexSampleSelect==true){
        document.getElementById(`pokedex-menu`).style.zIndex = "30"
        document.getElementById(`pokedex-menu`).style.display = "none"
        dexSampleSelect = undefined
        setGeneticMenu()
    }


    //handles removing a team pokemon
    if (dexTeamSelect !== undefined && mod=="remove") {

        document.getElementById(`team-menu`).style.zIndex = "50";
        document.getElementById(`team-menu`).style.display = "flex" ;
        document.getElementById(`pokedex-menu`).style.display = "none";
        document.getElementById(`pokedex-menu`).style.zIndex = "30"
        saved.previewTeams[saved.currentPreviewTeam][dexTeamSelect].item = undefined;
        saved.previewTeams[saved.currentPreviewTeam][dexTeamSelect].pkmn = undefined;
        dexTeamSelect = undefined;
        updatePreviewTeam()

    }

    //handles exit out of team swapping
    if (dexTeamSelect !== undefined && mod=="cancel") {

        document.getElementById(`team-menu`).style.zIndex = "50";
        document.getElementById(`team-menu`).style.display = "flex" ;
        document.getElementById(`pokedex-menu`).style.display = "none";
        document.getElementById(`pokedex-menu`).style.zIndex = "30"
        dexTeamSelect = undefined;
        updatePreviewTeam()

    }


}
