import fs from 'fs';
import https from 'https';

const URL = 'https://tftacademy.com/tierlist/comps/__data.json';

https.get(URL, (res) => {
    let data = '';

    res.on('data', (chunk) => {
        data += chunk;
    });

    res.on('end', () => {
        fs.writeFileSync('svelte_data.json', data);
        console.log(`Fetched ${data.length} bytes. Status: ${res.statusCode}`);
    });
}).on('error', (err) => {
    console.error("Failed to fetch:", err.message);
});
