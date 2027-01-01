// Lendários e Míticos: recebem a "aura" em batalha (causam mais dano e sofrem menos).
const AURA = {
    mythical:  { name: "Mítico",   deals: 1.25, takes: 0.80 },
    legendary: { name: "Lendário", deals: 1.15, takes: 0.88 },
};

const MYTHICAL_IDS = ["mew","celebi","jirachi","deoxys","deoxysAttack","deoxysDefense","deoxysSpeed","phione","manaphy","darkrai","megaDarkrai","shaymin","shayminSky","arceus","victini","keldeo","keldeoResolute","meloetta","meloettaPirouette","genesect","diancie","megaDiancie","hoopa","hoopaUnbound","volcanion","magearna","magearnaOriginal","megaMagearna","megaMagearnaOriginal","marshadow","zeraora","megaZeraora","meltan","melmetal","melmetalGmax","zarude","zarudeDada","pecharunt"];

const LEGENDARY_IDS = ["articuno","galarianArticuno","zapdos","galarianZapdos","moltres","galarianMoltres","mewtwo","giovanniMewtwo","shadowMewtwo","megaMewtwoX","megaMewtwoY","raikou","entei","suicune","lugia","shadowLugia","hooh","regirock","regice","registeel","latias","megaLatias","latios","megaLatios","kyogre","kyogrePrimal","groudon","groudonPrimal","rayquaza","megaRayquaza","uxie","mesprit","azelf","dialga","dialgaOrigin","palkia","palkiaOrigin","heatran","megaHeatran","regigigas","giratina","giratinaOrigin","cresselia","cobalion","terrakion","virizion","tornadus","tornadusTherian","thundurus","thundurusTherian","landorus","landorusTherian","enamorus","enamorusTherian","reshiram","zekrom","kyurem","kyuremBlack","kyuremWhite","xerneas","yveltal","zygarde10","zygarde50","zygarde100","megaZygarde","typeNull","silvally","tapuKoko","tapuLele","tapuBulu","tapuFini","cosmog","cosmoem","solgaleo","lunala","necrozma","necrozmaDawnWings","necrozmaDuskMane","zacian","zacianCrowned","zamazenta","zamazentaCrowned","eternatus","kubfu","urshifuSingle","urshifuSingleGmax","urshifuRapid","urshifuRapidGmax","regieleki","regidrago","glastrier","spectrier","calyrex","calyrexIce","calyrexShadow","woChien","chienPao","tingLu","chiYu","koraidon","miraidon","okidogi","munkidori","fezandipiti","ogerponTeal","ogerponWellspring","ogerponHearthflame","ogerponCornerstone","terapagos","terapagosTerastal","terapagosStellar"];

for (const id of MYTHICAL_IDS) if (pkmn[id]) pkmn[id].rarity = "mythical";
for (const id of LEGENDARY_IDS) if (pkmn[id]) pkmn[id].rarity = "legendary";

// multiplicador de dano de um ataque, dadas as auras de quem bate e de quem apanha
function auraFactor(attackerId, defenderId) {
    return (AURA[pkmn[attackerId]?.rarity]?.deals ?? 1) * (AURA[pkmn[defenderId]?.rarity]?.takes ?? 1);
}

// Dificuldade da campanha (VS): os treinadores ficam mais fortes a partir do começo do jogo.
// Devolve o multiplicador de HP; o dano deles sobe metade disso.
function campaignFactor(level) {
    if (level <= 10) return 1;
    if (level < 60) return 1 + 0.35 * (level - 10) / 50;
    if (level <= 120) return 1.35;
    return 1.15; // o fim de jogo já era difícil
}

// chefes que ficavam impossíveis com o multiplicador cheio
const AJUSTE_CHEFE = { vsPokemonProfessorOak: 0.65 };

function enemyDamageFactor(area) {
    if (area === areas.vsPokemonProfessorOak) return 0.88;
    return area?.type === "vs" ? 1 + (campaignFactor(area.level) - 1) / 2 : 1;
}
