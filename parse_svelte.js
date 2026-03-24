import fs from 'fs';

const rawData = JSON.parse(fs.readFileSync('svelte_data.json', 'utf-8'));

let payload;
for (const node of rawData.nodes) {
    if (node && node.type === 'data' && Array.isArray(node.data) && node.data.length > 0 && node.data[0] && typeof node.data[0] === 'object' && 'guides' in node.data[0]) {
        payload = node.data;
        break;
    }
}

if (!payload) {
    console.error("Could not find the guides payload.");
    process.exit(1);
}

const resolved = new Map();

function resolve(index) {
    // Only numbers are pointers in SvelteKit's devalue output
    if (typeof index !== 'number') return index;

    if (index < 0 || index >= payload.length) {
        console.warn("Out of bounds index:", index);
        return index;
    }

    if (resolved.has(index)) {
        return resolved.get(index);
    }

    const val = payload[index];

    if (val === null || typeof val !== 'object') {
        resolved.set(index, val);
        return val;
    }

    if (Array.isArray(val)) {
        const arr = [];
        resolved.set(index, arr);
        for (let i = 0; i < val.length; i++) {
            arr.push(resolve(val[i]));
        }
        return arr;
    }

    const obj = {};
    resolved.set(index, obj);
    for (const [k, v] of Object.entries(val)) {
        // SvelteKit sometimes encodes specific classes or sets, but standard plain objects are fine
        obj[k] = resolve(v);
    }
    return obj;
}

const root = resolve(0);
fs.writeFileSync('parsed_guides.json', JSON.stringify(root, null, 2));
console.log(`Successfully parsed ${root.guides ? root.guides.length : 0} guides. Written to parsed_guides.json`);
