// TFT Set 16 champion database — cost, origins, and classes/traits
// Source: Mobalytics / official Set 16 data

export interface ChampionInfo {
    apiName: string;
    name: string;
    cost: number;
    origins: string[];
    classes: string[];
}

// Regions/origins in Set 16
export const ORIGINS = [
    'Bilgewater', 'Demacia', 'Freljord', 'Ionia', 'Ixtal',
    'Noxus', 'Piltover', 'Shadow Isles', 'Shurima', 'Targon',
    'Void', 'Zaun', 'Yordle',
] as const;

export type Origin = typeof ORIGINS[number];

// All TFT items (base + combined)
export const ALL_ITEMS = [
    'TFT_Item_BFSword', 'TFT_Item_NeedlesslyLargeRod', 'TFT_Item_RecurveBow',
    'TFT_Item_TearOfTheGoddess', 'TFT_Item_ChainVest', 'TFT_Item_NegatronCloak',
    'TFT_Item_GiantsBelt', 'TFT_Item_Spatula', 'TFT_Item_SparringGloves',
    // Combined items
    'TFT_Item_Deathblade', 'TFT_Item_BFSword2', 'TFT_Item_HextechGunblade',
    'TFT_Item_SpearOfShojin', 'TFT_Item_Bloodthirster', 'TFT_Item_GuardianAngel',
    'TFT_Item_SteraksGage', 'TFT_Item_InfinityEdge',
    'TFT_Item_ArchangelStaff', 'TFT_Item_JeweledGauntlet', 'TFT_Item_BlueBuff',
    'TFT_Item_IonicSpark', 'TFT_Item_NightHarvester',
    'TFT_Item_RapidFireCannon', 'TFT_Item_GuinsoosRageblade', 'TFT_Item_StatikkShiv',
    'TFT_Item_RunaansHurricane', 'TFT_Item_LastWhisper', 'TFT_Item_TitansResolve',
    'TFT_Item_FrozenHeart', 'TFT_Item_BrambleVest', 'TFT_Item_WarmogArmor',
    'TFT_Item_DragonsClaw', 'TFT_Item_Redemption', 'TFT_Item_Sunfire',
    'TFT_Item_RocketPropelledFist', 'TFT_Item_Zephyr', 'TFT_Item_Quicksilver',
    'TFT_Item_ThiefsGloves', 'TFT_Item_PowerGauntlet', 'TFT_Item_Spear',
    // Emblems
    'TFT16_Item_BilgewaterEmblemItem', 'TFT16_Item_JuggernautEmblemItem',
    'TFT16_Item_PiltoverEmblemItem', 'TFT16_Item_SlayerEmblemItem',
    'TFT16_Item_SorcererEmblemItem', 'TFT16_Item_WardenEmblemItem',
];

export const getItemUrl = (id: string) =>
    `https://assets.tftacademy.com/items/${id}.webp`;
export const formatItemName = (id: string) =>
    id.replace(/^TFT\d+_Item_/, '').replace(/^TFT_Item_/, '').replace(/([A-Z])/g, ' $1').trim();

export const CHAMPION_DATA: ChampionInfo[] = [
    // ===== 1-COST =====
    { apiName: 'TFT16_Anivia', name: 'Anivia', cost: 1, origins: ['Freljord'], classes: ['Invoker'] },
    { apiName: 'TFT16_Blitzcrank', name: 'Blitzcrank', cost: 1, origins: ['Zaun'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_Briar', name: 'Briar', cost: 1, origins: ['Noxus'], classes: ['Slayer', 'Juggernaut'] },
    { apiName: 'TFT16_Caitlyn', name: 'Caitlyn', cost: 1, origins: ['Piltover'], classes: ['Longshot'] },
    { apiName: 'TFT16_Illaoi', name: 'Illaoi', cost: 1, origins: ['Bilgewater'], classes: ['Bruiser'] },
    { apiName: 'TFT16_JarvanIV', name: 'Jarvan IV', cost: 1, origins: ['Demacia'], classes: ['Defender'] },
    { apiName: 'TFT16_Jhin', name: 'Jhin', cost: 1, origins: ['Ionia'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_KogMaw', name: 'Kog\'Maw', cost: 1, origins: ['Void'], classes: ['Arcanist', 'Longshot'] },
    { apiName: 'TFT16_Lulu', name: 'Lulu', cost: 1, origins: ['Yordle'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Qiyana', name: 'Qiyana', cost: 1, origins: ['Ixtal'], classes: ['Slayer'] },
    { apiName: 'TFT16_Rumble', name: 'Rumble', cost: 1, origins: ['Yordle'], classes: ['Defender'] },
    { apiName: 'TFT16_Shen', name: 'Shen', cost: 1, origins: ['Ionia'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Sona', name: 'Sona', cost: 1, origins: ['Demacia'], classes: ['Invoker'] },
    { apiName: 'TFT16_Viego', name: 'Viego', cost: 1, origins: ['Shadow Isles'], classes: ['Quickstriker'] },

    // ===== 2-COST =====
    { apiName: 'TFT16_Aphelios', name: 'Aphelios', cost: 2, origins: ['Targon'], classes: ['Longshot'] },
    { apiName: 'TFT16_Ashe', name: 'Ashe', cost: 2, origins: ['Freljord'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_ChoGath', name: 'Cho\'Gath', cost: 2, origins: ['Void'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_Ekko', name: 'Ekko', cost: 2, origins: ['Zaun'], classes: ['Disruptor'] },
    { apiName: 'TFT16_Graves', name: 'Graves', cost: 2, origins: ['Bilgewater'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Neeko', name: 'Neeko', cost: 2, origins: ['Ixtal'], classes: ['Arcanist', 'Defender'] },
    { apiName: 'TFT16_Orianna', name: 'Orianna', cost: 2, origins: ['Piltover'], classes: ['Invoker'] },
    { apiName: 'TFT16_Poppy', name: 'Poppy', cost: 2, origins: ['Demacia', 'Yordle'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_RekSai', name: 'Rek\'Sai', cost: 2, origins: ['Void'], classes: ['Vanquisher'] },
    { apiName: 'TFT16_Sion', name: 'Sion', cost: 2, origins: ['Noxus'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Teemo', name: 'Teemo', cost: 2, origins: ['Yordle'], classes: ['Longshot'] },
    { apiName: 'TFT16_Tristana', name: 'Tristana', cost: 2, origins: ['Yordle'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Tryndamere', name: 'Tryndamere', cost: 2, origins: ['Freljord'], classes: ['Slayer'] },
    { apiName: 'TFT16_TwistedFate', name: 'Twisted Fate', cost: 2, origins: ['Bilgewater'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Vi', name: 'Vi', cost: 2, origins: ['Piltover', 'Zaun'], classes: ['Defender'] },
    { apiName: 'TFT16_XinZhao', name: 'Xin Zhao', cost: 2, origins: ['Demacia', 'Ionia'], classes: ['Warden'] },
    { apiName: 'TFT16_Yasuo', name: 'Yasuo', cost: 2, origins: ['Ionia'], classes: ['Slayer'] },
    { apiName: 'TFT16_Yorick', name: 'Yorick', cost: 2, origins: ['Shadow Isles'], classes: ['Warden'] },

    // ===== 3-COST =====
    { apiName: 'TFT16_Ahri', name: 'Ahri', cost: 3, origins: ['Ionia'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Darius', name: 'Darius', cost: 3, origins: ['Noxus'], classes: ['Defender'] },
    { apiName: 'TFT16_DrMundo', name: 'Dr. Mundo', cost: 3, origins: ['Zaun'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Draven', name: 'Draven', cost: 3, origins: ['Noxus'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Gangplank', name: 'Gangplank', cost: 3, origins: ['Bilgewater'], classes: ['Slayer', 'Vanquisher'] },
    { apiName: 'TFT16_Gwen', name: 'Gwen', cost: 3, origins: ['Shadow Isles'], classes: ['Disruptor'] },
    { apiName: 'TFT16_Jinx', name: 'Jinx', cost: 3, origins: ['Zaun'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Kennen', name: 'Kennen', cost: 3, origins: ['Ionia', 'Yordle'], classes: ['Defender'] },
    { apiName: 'TFT16_KobukoYuumi', name: 'Kobuko & Yuumi', cost: 3, origins: ['Yordle'], classes: ['Bruiser', 'Invoker'] },
    { apiName: 'TFT16_Leblanc', name: 'LeBlanc', cost: 3, origins: ['Noxus'], classes: ['Invoker'] },
    { apiName: 'TFT16_Leona', name: 'Leona', cost: 3, origins: ['Targon'], classes: ['Warden'] },
    { apiName: 'TFT16_Loris', name: 'Loris', cost: 3, origins: ['Piltover'], classes: ['Warden'] },
    { apiName: 'TFT16_Malzahar', name: 'Malzahar', cost: 3, origins: ['Void'], classes: ['Disruptor'] },
    { apiName: 'TFT16_Milio', name: 'Milio', cost: 3, origins: ['Ixtal'], classes: ['Invoker'] },
    { apiName: 'TFT16_Nautilus', name: 'Nautilus', cost: 3, origins: ['Bilgewater'], classes: ['Juggernaut', 'Warden'] },
    { apiName: 'TFT16_Sejuani', name: 'Sejuani', cost: 3, origins: ['Freljord'], classes: ['Defender'] },
    { apiName: 'TFT16_Vayne', name: 'Vayne', cost: 3, origins: ['Demacia'], classes: ['Longshot'] },
    { apiName: 'TFT16_Zoe', name: 'Zoe', cost: 3, origins: ['Targon'], classes: ['Arcanist'] },

    // ===== 4-COST =====
    { apiName: 'TFT16_Ambessa', name: 'Ambessa', cost: 4, origins: ['Noxus'], classes: ['Vanquisher'] },
    { apiName: 'TFT16_Bard', name: 'Bard', cost: 4, origins: ['Ionia'], classes: ['Caretaker'] },
    { apiName: 'TFT16_BelVeth', name: 'Bel\'Veth', cost: 4, origins: ['Void'], classes: ['Slayer'] },
    { apiName: 'TFT16_Braum', name: 'Braum', cost: 4, origins: ['Freljord'], classes: ['Warden'] },
    { apiName: 'TFT16_Diana', name: 'Diana', cost: 4, origins: ['Targon'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Fizz', name: 'Fizz', cost: 4, origins: ['Bilgewater', 'Yordle'], classes: ['Slayer'] },
    { apiName: 'TFT16_Garen', name: 'Garen', cost: 4, origins: ['Demacia'], classes: ['Defender'] },
    { apiName: 'TFT16_Kaisa', name: 'Kai\'Sa', cost: 4, origins: ['Void'], classes: ['Longshot'] },
    { apiName: 'TFT16_Kalista', name: 'Kalista', cost: 4, origins: ['Shadow Isles'], classes: ['Vanquisher'] },
    { apiName: 'TFT16_Lissandra', name: 'Lissandra', cost: 4, origins: ['Freljord'], classes: ['Invoker'] },
    { apiName: 'TFT16_Lux', name: 'Lux', cost: 4, origins: ['Demacia'], classes: ['Arcanist'] },
    { apiName: 'TFT16_MissFortune', name: 'Miss Fortune', cost: 4, origins: ['Bilgewater'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Nasus', name: 'Nasus', cost: 4, origins: ['Shurima'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_Nidalee', name: 'Nidalee', cost: 4, origins: ['Ixtal'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Renekton', name: 'Renekton', cost: 4, origins: ['Shurima'], classes: ['Bruiser'] },
    { apiName: 'TFT16_RiftHerald', name: 'Rift Herald', cost: 4, origins: ['Void'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Seraphine', name: 'Seraphine', cost: 4, origins: ['Piltover'], classes: ['Disruptor'] },
    { apiName: 'TFT16_Singed', name: 'Singed', cost: 4, origins: ['Zaun'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_Skarner', name: 'Skarner', cost: 4, origins: ['Ixtal'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Swain', name: 'Swain', cost: 4, origins: ['Noxus'], classes: ['Arcanist', 'Juggernaut'] },
    { apiName: 'TFT16_Taric', name: 'Taric', cost: 4, origins: ['Targon'], classes: ['Warden'] },
    { apiName: 'TFT16_Veigar', name: 'Veigar', cost: 4, origins: ['Yordle'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Warwick', name: 'Warwick', cost: 4, origins: ['Zaun'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Wukong', name: 'Wukong', cost: 4, origins: ['Ionia'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Yone', name: 'Yone', cost: 4, origins: ['Ionia'], classes: ['Slayer'] },
    { apiName: 'TFT16_Yunara', name: 'Yunara', cost: 4, origins: ['Ionia'], classes: ['Quickstriker'] },

    // ===== 5-COST =====
    { apiName: 'TFT16_Aatrox', name: 'Aatrox', cost: 5, origins: ['Shadow Isles'], classes: ['World Ender', 'Slayer'] },
    { apiName: 'TFT16_Annie', name: 'Annie', cost: 5, origins: ['Noxus'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Azir', name: 'Azir', cost: 5, origins: ['Shurima'], classes: ['Emperor', 'Disruptor'] },
    { apiName: 'TFT16_Fiddlesticks', name: 'Fiddlesticks', cost: 5, origins: ['Shadow Isles'], classes: ['Vanquisher'] },
    { apiName: 'TFT16_Galio', name: 'Galio', cost: 5, origins: ['Demacia'], classes: ['Heroic'] },
    { apiName: 'TFT16_Kindred', name: 'Kindred', cost: 5, origins: ['Shadow Isles'], classes: ['Quickstriker'] },
    { apiName: 'TFT16_Lucian', name: 'Lucian', cost: 5, origins: ['Piltover'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Mel', name: 'Mel', cost: 5, origins: ['Noxus'], classes: ['Disruptor'] },
    { apiName: 'TFT16_Ornn', name: 'Ornn', cost: 5, origins: ['Freljord'], classes: ['Warden'] },
    { apiName: 'TFT16_Sett', name: 'Sett', cost: 5, origins: ['Ionia'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Shyvana', name: 'Shyvana', cost: 5, origins: ['Demacia'], classes: ['Juggernaut'] },
    { apiName: 'TFT16_TahmKench', name: 'Tahm Kench', cost: 5, origins: ['Bilgewater'], classes: ['Bruiser'] },
    { apiName: 'TFT16_THex', name: 'T-Hex', cost: 5, origins: ['Piltover'], classes: ['Gunslinger'] },
    { apiName: 'TFT16_Thresh', name: 'Thresh', cost: 5, origins: ['Shadow Isles'], classes: ['Warden'] },
    { apiName: 'TFT16_Volibear', name: 'Volibear', cost: 5, origins: ['Freljord'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Xerath', name: 'Xerath', cost: 5, origins: ['Shurima'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Ziggs', name: 'Ziggs', cost: 5, origins: ['Zaun', 'Yordle'], classes: ['Longshot'] },
    { apiName: 'TFT16_Zilean', name: 'Zilean', cost: 5, origins: ['Targon'], classes: ['Invoker'] },

    // ===== 7-COST (Legendary) =====
    { apiName: 'TFT16_AurelionSol', name: 'Aurelion Sol', cost: 7, origins: ['Targon'], classes: ['Invoker'] },
    { apiName: 'TFT16_Atakhan', name: 'Atakhan', cost: 7, origins: ['Void'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Brock', name: 'Brock', cost: 7, origins: ['Ixtal'], classes: ['Bruiser'] },
    { apiName: 'TFT16_Ryze', name: 'Ryze', cost: 7, origins: ['Targon'], classes: ['Arcanist'] },
    { apiName: 'TFT16_Sylas', name: 'Sylas', cost: 7, origins: ['Demacia'], classes: ['Arcanist', 'Defender'] },
    { apiName: 'TFT16_Zaahen', name: 'Zaahen', cost: 7, origins: ['Shurima'], classes: ['Slayer'] },
];

// Quick lookup map
export const CHAMP_MAP: Record<string, ChampionInfo> = {};
CHAMPION_DATA.forEach(c => { CHAMP_MAP[c.apiName] = c; });

// Cost tiers present
export const COST_TIERS = [1, 2, 3, 4, 5, 7] as const;

// Cost border colors (TFT-standard)
export const COST_COLORS: Record<number, string> = {
    1: '#808080',
    2: '#11b288',
    3: '#207ac7',
    4: '#c440da',
    5: '#ffb93b',
    7: '#ff4655',
};

// Trait breakpoints (simplified — origin + class)
export const TRAIT_BREAKPOINTS: Record<string, number[]> = {
    // Origins
    Bilgewater: [2, 4, 6],
    Demacia: [2, 4, 6, 8],
    Freljord: [2, 4, 6],
    Ionia: [3, 5, 7, 10],
    Ixtal: [2, 4, 6],
    Noxus: [2, 4, 6],
    Piltover: [2, 4, 6],
    'Shadow Isles': [2, 4, 6],
    Shurima: [2, 4, 6],
    Targon: [2, 4, 6],
    Void: [2, 4, 6],
    Zaun: [2, 4, 6],
    Yordle: [3, 5],
    // Classes
    Arcanist: [2, 4, 6],
    Bruiser: [2, 4, 6],
    Defender: [2, 4, 6],
    Disruptor: [2, 4],
    Gunslinger: [2, 4, 6, 8],
    Invoker: [2, 4, 6],
    Juggernaut: [2, 4, 6],
    Longshot: [2, 4, 6, 8],
    Quickstriker: [2, 4, 6],
    Slayer: [2, 4, 6],
    Vanquisher: [2, 4],
    Warden: [2, 4, 6],
};
