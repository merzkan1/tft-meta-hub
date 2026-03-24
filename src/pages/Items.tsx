import React, { useState } from 'react';

const FILTERS = ['Craftable', 'Radiant', 'Artifact', 'Emblem'];

const TIERS = ['S', 'A', 'B', 'C'] as const;
const TIER_COLORS: Record<string, string> = {
    S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c'
};

// Manually-defined items per tier for display. Images served from TFT Academy CDN.
const ITEMS_DATA: Record<'Craftable' | 'Radiant' | 'Artifact' | 'Emblem', Record<string, string[]>> = {
    Craftable: {
        S: [
            'TFT_Item_BlueBuff', 'TFT_Item_SpearOfShojin', 'TFT_Item_JeweledGauntlet',
            'TFT_Item_InfinityEdge', 'TFT_Item_GuinsoosRageblade', 'TFT_Item_Deathblade',
            'TFT_Item_HextechGunblade', 'TFT_Item_RocketPropelledFist',
        ],
        A: [
            'TFT_Item_PowerGauntlet', 'TFT_Item_DragonsClaw', 'TFT_Item_Redemption',
            'TFT_Item_BrambleVest', 'TFT_Item_TitansResolve', 'TFT_Item_Bloodthirster',
            'TFT_Item_NightHarvester', 'TFT_Item_RunaansHurricane', 'TFT_Item_LastWhisper',
        ],
        B: [
            'TFT_Item_Quicksilver', 'TFT_Item_SteraksGage', 'TFT_Item_FrozenHeart',
            'TFT_Item_RapidFireCannon', 'TFT_Item_GuardianAngel', 'TFT_Item_StatikkShiv',
        ],
        C: [
            'TFT_Item_ThiefsGloves', 'TFT_Item_WarmogArmor', 'TFT_Item_IonicSpark',
        ],
    },
    Radiant: {
        S: ['TFT9_Item_HextechGunblade2', 'TFT7_Item_SpearOfShojinRadiant'],
        A: ['TFT6_Item_BlueBuff2', 'TFT6_Item_Hand_of_Justice2'],
        B: ['TFT6_Item_BFSword2'],
        C: ['TFT5_Item_Quicksilver2'],
    },
    Artifact: {
        S: ['TFT_Item_Artifact_SilvermereDawn', 'TFT_Item_Artifact_RapidFirecannon'],
        A: ['TFT_Item_Artifact_Mittens', 'TFT_Item_Artifact_EternalPact', 'TFT_Item_Artifact_NavoriFlickerblades'],
        B: [],
        C: [],
    },
    Emblem: {
        S: ['TFT16_Item_PiltoverEmblemItem', 'TFT16_Item_SlayerEmblemItem'],
        A: ['TFT16_Item_JuggernautEmblemItem', 'TFT16_Item_SorcererEmblemItem'],
        B: ['TFT16_Item_WardenEmblemItem'],
        C: [],
    },
};

const getItemIcon = (itemApiName: string) =>
    `https://assets.tftacademy.com/items/${itemApiName}.webp`;

const formatItemName = (apiName: string) =>
    apiName.replace(/^TFT\d+_Item_/, '').replace(/_/g, ' ');

const Items: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<'Craftable' | 'Radiant' | 'Artifact' | 'Emblem'>('Craftable');

    const data = ITEMS_DATA[activeFilter];

    return (
        <div className="w-full flex flex-col pt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-white/5 gap-4">
                <div>
                    <div className="text-text-muted text-xs uppercase tracking-widest mb-1">TIERLIST &gt;</div>
                    <h2 className="text-2xl font-bold text-text-main">Items</h2>
                </div>
                <div className="flex bg-black/30 rounded-lg p-1 gap-1">
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f as any)}
                            className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors ${activeFilter === f ? 'bg-accent-primary text-bg-base' : 'text-text-muted hover:text-white'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-6">
                {TIERS.map(tier => {
                    const items = data[tier];
                    if (!items || items.length === 0) return null;
                    return (
                        <div key={tier} className="flex flex-col sm:flex-row gap-4 items-start">
                            <div
                                className="w-20 h-20 flex-shrink-0 flex flex-col items-center justify-center font-black text-bg-base text-5xl rounded-sm shadow-lg"
                                style={{ background: TIER_COLORS[tier] }}
                            >
                                {tier}
                            </div>
                            <div className="flex-1 border border-white/10 rounded-xl p-3" style={{ borderColor: TIER_COLORS[tier] + '44' }}>
                                <div className="flex flex-wrap gap-3">
                                    {items.map((item, i) => (
                                        <div key={i} className="flex flex-col items-center gap-1 group cursor-pointer" title={formatItemName(item)}>
                                            <div className="w-12 h-12 rounded-md border border-white/20 overflow-hidden bg-black/50 shadow-md group-hover:scale-110 transition-transform">
                                                <img
                                                    src={getItemIcon(item)}
                                                    alt={formatItemName(item)}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                                />
                                            </div>
                                            <span className="text-[9px] text-text-muted text-center w-14 truncate">{formatItemName(item)}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Items;
