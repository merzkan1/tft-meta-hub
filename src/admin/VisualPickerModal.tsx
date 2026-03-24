import React, { useState, useMemo } from 'react';
import { X, Search, Check } from 'lucide-react';

// ====== CHAMPION ROSTER (from comps.json Set 16 data) ======
export const ALL_CHAMPIONS: string[] = [
    "TFT16_Aatrox", "TFT16_Ahri", "TFT16_Ambessa", "TFT16_Anivia", "TFT16_Annie",
    "TFT16_Aphelios", "TFT16_Ashe", "TFT16_Atakhan", "TFT16_AurelionSol", "TFT16_Azir",
    "TFT16_Bard", "TFT16_BelVeth", "TFT16_Blitzcrank", "TFT16_Braum", "TFT16_Briar",
    "TFT16_Caitlyn", "TFT16_ChoGath", "TFT16_Darius", "TFT16_Diana", "TFT16_DrMundo",
    "TFT16_Draven", "TFT16_Ekko", "TFT16_Fiddlesticks", "TFT16_Fizz", "TFT16_Galio",
    "TFT16_Gangplank", "TFT16_Garen", "TFT16_Graves", "TFT16_Gwen", "TFT16_Illaoi",
    "TFT16_JarvanIV", "TFT16_Jhin", "TFT16_Jinx", "TFT16_Kaisa", "TFT16_Kalista",
    "TFT16_Kennen", "TFT16_Kindred", "TFT16_KogMaw", "TFT16_Leblanc", "TFT16_Leona",
    "TFT16_Lissandra", "TFT16_Lucian", "TFT16_Lulu", "TFT16_Lux", "TFT16_Malzahar",
    "TFT16_Mel", "TFT16_Milio", "TFT16_MissFortune", "TFT16_Nasus", "TFT16_Nautilus",
    "TFT16_Neeko", "TFT16_Nidalee", "TFT16_Orianna", "TFT16_Ornn", "TFT16_Poppy",
    "TFT16_Qiyana", "TFT16_RekSai", "TFT16_Renekton", "TFT16_Rumble", "TFT16_Ryze",
    "TFT16_Sejuani", "TFT16_Seraphine", "TFT16_Sett", "TFT16_Shen", "TFT16_Shyvana",
    "TFT16_Singed", "TFT16_Sion", "TFT16_Skarner", "TFT16_Sona", "TFT16_Swain",
    "TFT16_Sylas", "TFT16_THex", "TFT16_TahmKench", "TFT16_Taric", "TFT16_Teemo",
    "TFT16_Thresh", "TFT16_Tristana", "TFT16_Tryndamere", "TFT16_TwistedFate", "TFT16_Vayne",
    "TFT16_Veigar", "TFT16_Vi", "TFT16_Viego", "TFT16_Volibear", "TFT16_Warwick",
    "TFT16_Wukong", "TFT16_Xerath", "TFT16_XinZhao", "TFT16_Yasuo", "TFT16_Yone",
    "TFT16_Yorick", "TFT16_Yunara", "TFT16_Zaahen", "TFT16_Ziggs", "TFT16_Zilean",
    "TFT16_Zoe",
];

// ====== ITEMS (from comps.json) ======
export const ALL_ITEMS: string[] = [
    "TFT_Item_ArchangelStaff", "TFT_Item_BFSword", "TFT_Item_BFSword2",
    "TFT_Item_BlueBuff", "TFT_Item_Bloodthirster", "TFT_Item_BrambleVest",
    "TFT_Item_Deathblade", "TFT_Item_DragonsClaw", "TFT_Item_FrozenHeart",
    "TFT_Item_GuardianAngel", "TFT_Item_GuinsoosRageblade", "TFT_Item_HextechGunblade",
    "TFT_Item_InfinityEdge", "TFT_Item_IonicSpark", "TFT_Item_JeweledGauntlet",
    "TFT_Item_LastWhisper", "TFT_Item_NightHarvester", "TFT_Item_Quicksilver",
    "TFT_Item_RapidFireCannon", "TFT_Item_Redemption", "TFT_Item_RocketPropelledFist",
    "TFT_Item_RunaansHurricane", "TFT_Item_Spear", "TFT_Item_SpearOfShojin",
    "TFT_Item_StatikkShiv", "TFT_Item_SteraksGage", "TFT_Item_Sunfire",
    "TFT_Item_TitansResolve", "TFT_Item_WarmogArmor", "TFT_Item_ZekesHerald",
    "TFT_Item_Zephyr", "TFT_Item_PowerGauntlet", "TFT_Item_ThiefsGloves",
    "TFT_Item_NightHarvester", "TFT_Item_BrambleVest", "TFT_Item_NeedlesslyLargeRod",
    "TFT16_Item_BilgewaterEmblemItem", "TFT16_Item_JuggernautEmblemItem",
    "TFT16_Item_PiltoverEmblemItem", "TFT16_Item_SlayerEmblemItem",
    "TFT16_Item_SorcererEmblemItem", "TFT16_Item_WardenEmblemItem",
    "TFT_Item_UltraRapidFire",
];

// ====== AUGMENTS (from comps.json) ======
export const ALL_AUGMENTS: string[] = [
    "TFT10_Augment_GoingBig", "TFT10_Augment_HeroicGrabBag", "TFT11_Augment_Calltochaos",
    "TFT11_Augment_Epoch", "TFT11_Augment_Slammin", "TFT16_Augment_Ixtali_BlessingsoftheForest",
    "TFT16_Augment_TheDarkinForge", "TFT16_Augment_Void_EvolveAndOvercome",
    "TFT6_Augment_CalculatedLoss", "TFT6_Augment_GachaAddict", "TFT6_Augment_PortableForge",
    "TFT6_Augment_TradeSector", "TFT7_Augment_ClutteredMind",
    "TFT9_Augment_JeweledLotus", "TFT9_Augment_LearningFromExperience2",
    "TFT9_Augment_StarsAreBorn", "TFT_Augment_BoxingLessons", "TFT_Augment_ChallengerDash",
    "TFT_Augment_EternalOath", "TFT_Augment_EternalOath2", "TFT_Augment_EternalOath3",
    "TFT_Augment_FoodfightTactics", "TFT_Augment_FiresalePlus", "TFT_Augment_GuardbreakerSpirit",
    "TFT_Augment_InfinityProtection", "TFT_Augment_ItemSpiritVisage",
    "TFT_Augment_PatienceIsAVirtue", "TFT_Augment_ShojinSpirit", "TFT_Augment_SpreadingRoots",
    "TFT_Augment_SweetTreats", "TFT_Augment_TraitTree", "TFT_Augment_TwoMuchValue",
    "TFT_Augment_Waverider", "TFT9_Augment_Commander_Ascension", "TFT11_Augment_AstralProjection",
    "TFT_Augment_BackToBasics", "TFT_Augment_BloodMoney", "TFT_Augment_BurstFire",
    "TFT_Augment_Distancing", "TFT_Augment_FreeActionPotion", "TFT_Augment_HighNoon",
    "TFT_Augment_JunkYard", "TFT_Augment_KDA", "TFT_Augment_LuckyGloves",
    "TFT_Augment_MakeshiftArmor", "TFT_Augment_ManaMagnet", "TFT_Augment_MediocreFunneling",
    "TFT_Augment_MeddlersMantle", "TFT_Augment_OneTrickPony", "TFT_Augment_Pandoras",
    "TFT_Augment_Perfection", "TFT_Augment_PhantomGrasp", "TFT_Augment_PrismaticFlight",
    "TFT_Augment_RapidFire", "TFT_Augment_Reality", "TFT_Augment_TFTRichGetRicher",
    "TFT_Augment_Spot_On", "TFT_Augment_Spirit", "TFT_Augment_Strategize",
    "TFT_Augment_StrikersGrasp", "TFT_Augment_TheNightmare", "TFT_Augment_ThriftShop",
    "TFT_Augment_UltimateDefenseStrike", "TFT_Augment_Warlord", "TFT16_Augment_Ambessa_Ascension",
];

export type PickerType = 'champion' | 'item' | 'augment';

interface VisualPickerModalProps {
    type: PickerType;
    selected: string[];
    onToggle: (id: string) => void;
    onClose: () => void;
    multiSelect?: boolean;
    title?: string;
}

const getIcon = (type: PickerType, id: string) => {
    if (type === 'champion') return `https://assets.tftacademy.com/champions/champion_icons/${id}.webp`;
    if (type === 'item') return `https://assets.tftacademy.com/items/${id}.webp`;
    return `https://assets.tftacademy.com/augments/${id}.webp`;
};

const formatName = (id: string) =>
    id.replace(/^TFT\d+_(Champion_|Item_|Augment_)?/, '').replace(/^TFT16_/, '').replace(/_/g, ' ');

const ALL_BY_TYPE: Record<PickerType, string[]> = {
    champion: ALL_CHAMPIONS,
    item: ALL_ITEMS,
    augment: ALL_AUGMENTS,
};

const VisualPickerModal: React.FC<VisualPickerModalProps> = ({
    type, selected, onToggle, onClose, multiSelect = true, title
}) => {
    const [search, setSearch] = useState('');
    const items = ALL_BY_TYPE[type];

    const filtered = useMemo(() =>
        search ? items.filter(id => formatName(id).toLowerCase().includes(search.toLowerCase())) : items,
        [items, search]
    );

    const isChampion = type === 'champion';
    const isAugment = type === 'augment';

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-bg-surface border border-white/10 rounded-2xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10 shrink-0">
                    <h3 className="text-lg font-bold text-white">
                        {title || `Select ${type.charAt(0).toUpperCase() + type.slice(1)}`}
                    </h3>
                    {selected.length > 0 && (
                        <span className="text-xs text-accent-primary font-semibold px-2 py-0.5 bg-accent-primary/10 rounded-full border border-accent-primary/20">
                            {selected.length} selected
                        </span>
                    )}
                    <button onClick={onClose} className="ml-auto p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-text-muted" />
                    </button>
                </div>

                {/* Search */}
                <div className="p-3 border-b border-white/5 shrink-0">
                    <div className="flex items-center gap-2 bg-bg-base border border-white/10 rounded-lg px-3 py-2">
                        <Search className="w-4 h-4 text-text-muted shrink-0" />
                        <input
                            autoFocus
                            className="flex-1 bg-transparent text-white text-sm outline-none placeholder-text-muted"
                            placeholder={`Search ${type}s...`}
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                </div>

                {/* Selected badges strip */}
                {selected.length > 0 && (
                    <div className="px-3 py-2 border-b border-white/5 flex gap-2 flex-wrap shrink-0 bg-black/20">
                        {selected.map(id => (
                            <button
                                key={id}
                                onClick={() => onToggle(id)}
                                className="flex items-center gap-1.5 bg-accent-primary/10 border border-accent-primary/30 rounded-full px-2 py-0.5 group"
                            >
                                <img
                                    src={getIcon(type, id)}
                                    alt=""
                                    className="w-4 h-4 object-cover rounded-full"
                                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                />
                                <span className="text-xs text-accent-primary">{formatName(id)}</span>
                                <X className="w-3 h-3 text-accent-primary/60 group-hover:text-accent-primary" />
                            </button>
                        ))}
                    </div>
                )}

                {/* Grid */}
                <div className="overflow-y-auto flex-1 p-3">
                    <div className={`grid gap-2 ${isChampion ? 'grid-cols-6 sm:grid-cols-8 md:grid-cols-10' : 'grid-cols-5 sm:grid-cols-7 md:grid-cols-9'}`}>
                        {filtered.map(id => {
                            const isSelected = selected.includes(id);
                            return (
                                <button
                                    key={id}
                                    onClick={() => {
                                        if (!multiSelect) { onToggle(id); onClose(); }
                                        else onToggle(id);
                                    }}
                                    title={formatName(id)}
                                    className={`flex flex-col items-center gap-1 p-1.5 rounded-xl transition-all group relative ${isSelected
                                        ? 'bg-accent-primary/20 border border-accent-primary/50 scale-105 shadow-lg shadow-accent-primary/20'
                                        : 'border border-transparent hover:border-white/20 hover:bg-white/5'
                                        }`}
                                >
                                    {isSelected && (
                                        <div className="absolute top-0.5 right-0.5 bg-accent-primary rounded-full w-4 h-4 flex items-center justify-center z-10">
                                            <Check className="w-2.5 h-2.5 text-bg-base" />
                                        </div>
                                    )}
                                    <div className={`overflow-hidden bg-black/40 ${isChampion ? 'hex-shape w-10 h-10' : isAugment ? 'rounded-full w-10 h-10' : 'rounded-md w-10 h-10'}`}>
                                        <img
                                            src={getIcon(type, id)}
                                            alt={formatName(id)}
                                            className="w-full h-full object-cover"
                                            onError={e => {
                                                const img = e.target as HTMLImageElement;
                                                img.style.display = 'none';
                                                const parent = img.parentElement;
                                                if (parent && !parent.querySelector('span')) {
                                                    const s = document.createElement('span');
                                                    s.className = 'text-[8px] text-white/50 flex items-center justify-center w-full h-full p-0.5 text-center leading-tight';
                                                    s.textContent = formatName(id).slice(0, 4);
                                                    parent.appendChild(s);
                                                }
                                            }}
                                        />
                                    </div>
                                    <span className="text-[8px] text-text-muted truncate w-full text-center leading-tight group-hover:text-white transition-colors">
                                        {formatName(id).split(' ').slice(0, 2).join(' ')}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/10 flex justify-between items-center shrink-0">
                    <span className="text-text-muted text-xs">{filtered.length} {type}s</span>
                    <button
                        onClick={onClose}
                        className="px-5 py-2 bg-accent-primary text-bg-base rounded-xl font-bold text-sm hover:opacity-90 transition-opacity"
                    >
                        Done ({selected.length} selected)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VisualPickerModal;
