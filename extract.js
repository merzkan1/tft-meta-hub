import fs from 'fs';
import https from 'https';

const URL = 'https://tftacademy.com/tierlist/comps';

https.get(URL, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        try {
            // Extract Next.js data
            const match = data.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
            if (!match || !match[1]) {
                console.error("Could not find __NEXT_DATA__ tag. Saving raw HTML to tftacademy.html");
                fs.writeFileSync('tftacademy.html', data);
                return;
            }

            const nextData = JSON.parse(match[1]);
            const comps = nextData.props.pageProps.comps || [];

            console.log(`Successfully extracted ${comps.length} comps from TFT Academy.`);

            // Our target schema
            const newCompsData = {
                patch: "15.0", // Hardcoded, can be updated later
                last_updated: new Date().toLocaleDateString('en-US'),
                tier_lists: {
                    S: [],
                    A: [],
                    B: [],
                    C: [],
                    X: []
                }
            };

            // Mapping function
            comps.forEach(comp => {
                const tier = comp.tier || 'X';

                // Map Core Units
                const core_units = (comp.finalBoard || []).map(u => ({
                    name: u.unitName,
                    cost: u.cost || 3 // Default if missing
                })).slice(0, 8); // Just take up to 8 max for display purposes if needed

                // Map Early Units
                const early_units = (comp.earlyBoard || []).map(u => ({
                    name: u.unitName,
                    cost: u.cost || 1
                })).slice(0, 5);

                // Map Flex Units - just taking first few alternative units if available in notes or alt board, for now fallback to empty
                const flex_units = [];

                // Map Item Priority
                const item_priority = (comp.itemPriority || []).slice(0, 4);

                // Map Augments
                const augments = (comp.recommendedAugments || []).map(a => a.name).slice(0, 3);
                if (augments.length === 0) {
                    // Fallback
                    augments.push("Cybernetic Uplink", "Ascension");
                }

                // Map Traits
                const traits = (comp.activeTraits || []).map(t => ({
                    name: t.name,
                    active: t.activeCount || 1
                })).slice(0, 4);

                // Map Hex Positioning
                const hex_positioning = (comp.finalBoard || []).map(u => {
                    // Try to extract row/col if they provide it as coordinates, else fallback
                    let row = 0;
                    let col = 0;
                    if (u.coords) {
                        // TFT Academy coords might be [x, y]
                        row = u.coords[1];
                        col = u.coords[0];
                    }
                    return {
                        unit: u.unitName,
                        cost: u.cost || 3,
                        row,
                        col
                    };
                });

                const formattedComp = {
                    id: comp._id || comp.id || Math.random().toString(36).substring(7),
                    name: comp.name || "Unknown Comp",
                    trend: "stable",
                    risk: false,
                    playstyle: comp.playstyle || "Standard",
                    core_units,
                    early_units,
                    item_priority,
                    flex_units,
                    augments,
                    traits,
                    hex_positioning
                };

                if (newCompsData.tier_lists[tier]) {
                    newCompsData.tier_lists[tier].push(formattedComp);
                } else {
                    newCompsData.tier_lists['X'].push(formattedComp);
                }
            });

            fs.writeFileSync('./src/data/comps.json', JSON.stringify(newCompsData, null, 4));
            console.log("Successfully wrote formatted data to src/data/comps.json");

        } catch (e) {
            console.error("Error parsing or formatting data:", e);
        }
    });

}).on('error', (err) => {
    console.error("Failed to fetch TFT Academy:", err.message);
});
