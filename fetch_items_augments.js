import https from 'https';
import fs from 'fs';

function fetchJson(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); }
                catch (e) { reject(e); }
            });
        }).on('error', reject);
    });
}

async function main() {
    // Fetch items page data
    console.log('Fetching items data...');
    const itemsData = await fetchJson('https://tftacademy.com/tierlist/items/__data.json');
    fs.writeFileSync('svelte_items_data.json', JSON.stringify(itemsData));
    console.log('Items saved, size:', JSON.stringify(itemsData).length);

    // Fetch augments page data
    console.log('Fetching augments data...');
    const augmentsData = await fetchJson('https://tftacademy.com/tierlist/augments/__data.json');
    fs.writeFileSync('svelte_augments_data.json', JSON.stringify(augmentsData));
    console.log('Augments saved, size:', JSON.stringify(augmentsData).length);
}
main().catch(console.error);
