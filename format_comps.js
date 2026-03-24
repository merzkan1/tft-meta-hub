import fs from 'fs';

const rawData = JSON.parse(fs.readFileSync('parsed_guides.json', 'utf-8'));
const guides = rawData.guides || [];

const getCostByName = (name) => {
    // We don't have explicit cost info for all units in standard places sometimes, 
    // but the finalComp items typically have a "cost" if it's mainChampion?
    // Actually, in the parsed data, units don't have costs explicitly except mainChampion.
    // We can just leave cost as undefined or map loosely.
    return undefined;
};

const mapUnit = (u) => {
    // Convert "TFT16_Orianna" to "Orianna" or just keep the original name to match the HexBoard logic
    // Actually HexBoard expects `unit.unit` as the raw TFT Academy name.
    // Wait, in early_units, we map to `name`, and in HexBoard `unit`.
    // Let's use `name: u.apiName.replace(/TFT\\d+_/, '')` for display?
    // CompCard uses `unit.name`, HexBoard uses `unit.unit` or `name`?
    // Let's keep `name: u.apiName.replace(/TFT\\d+_/, '')` and `apiName: u.apiName`
    // HexBoard in our app expects `unit: string` (from `hex_positioning.unit`)
    let name = (u.apiName || '').replace(/TFT\d+_/, '');
    return { name, apiName: u.apiName };
};

const mappedTierLists = {
    "S": [],
    "A": [],
    "B": [],
    "C": []
};

guides.forEach((g) => {
    const tier = g.tier || "B";
    if (!mappedTierLists[tier]) {
        mappedTierLists[tier] = [];
    }

    // Pick the most popular items from finalComp carries
    let itemPriority = [];
    if (g.finalComp) {
        // Collect items from units that have them
        const carriers = g.finalComp.filter(u => u.items && u.items.length > 0);
        carriers.forEach(c => {
            itemPriority.push(...c.items);
        });
        // Limit to 3 or 4
        itemPriority = itemPriority.slice(0, 4);
    }

    // Fallback if empty
    if (itemPriority.length === 0 && g.carousel) {
        itemPriority = g.carousel.slice(0, 3).map(c => c.apiName);
    }

    const comp = {
        id: g.id || g.compSlug || Math.random().toString(),
        name: g.title || g.metaTitle || "Unknown Comp",
        trend: "stable",
        risk: false,
        playstyle: g.style || "Standard",
        core_units: (g.finalComp || []).map(mapUnit),
        early_units: (g.earlyComp || []).map(mapUnit),
        flex_units: (g.maxCap || []).map(mapUnit),
        item_priority: itemPriority,
        augments: (g.augments || []).map(a => a.apiName),
        mainChampion: g.mainChampion || null,
        traits: [], // Empty for now as it's not simply extractable
        hex_positioning: (g.finalComp || []).map(u => {
            let row = 0;
            let col = 0;
            if (u.boardIndex !== undefined) {
                row = Math.floor(u.boardIndex / 7);
                col = u.boardIndex % 7;
            }
            return {
                unit: u.apiName || '',
                row,
                col
            };
        })
    };

    // Deduplicate by name: check if a comp with this name already exists in the current tier
    const existingComp = mappedTierLists[tier].find(c => c.name === comp.name);
    if (!existingComp) {
        mappedTierLists[tier].push(comp);
    }

});

const output = {
    patch: "16.5",
    last_updated: new Date().toLocaleDateString(),
    tier_lists: mappedTierLists
};

fs.writeFileSync('./src/data/comps.json', JSON.stringify(output, null, 4));
console.log(`Successfully formatted ${guides.length} comps into src/data/comps.json`);
