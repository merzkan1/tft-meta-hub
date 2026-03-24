import React, { useState } from 'react';
import { ArrowUp, ArrowDown, GripVertical, Plus, Trash2, ArrowRightLeft } from 'lucide-react';
import VisualPickerModal from './VisualPickerModal';

const FILTER_TYPES = ['Craftable', 'Radiant', 'Artifact', 'Emblem'] as const;
type FilterType = typeof FILTER_TYPES[number];

const TIERS = ['S', 'A', 'B', 'C'] as const;
const TIER_COLORS: Record<string, string> = { S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c' };

const INITIAL_ITEMS: Record<FilterType, Record<string, string[]>> = {
    Craftable: {
        S: ['TFT_Item_BlueBuff', 'TFT_Item_SpearOfShojin', 'TFT_Item_JeweledGauntlet', 'TFT_Item_InfinityEdge', 'TFT_Item_GuinsoosRageblade', 'TFT_Item_Deathblade', 'TFT_Item_HextechGunblade', 'TFT_Item_RocketPropelledFist'],
        A: ['TFT_Item_PowerGauntlet', 'TFT_Item_DragonsClaw', 'TFT_Item_Redemption', 'TFT_Item_BrambleVest', 'TFT_Item_TitansResolve', 'TFT_Item_Bloodthirster', 'TFT_Item_NightHarvester', 'TFT_Item_RunaansHurricane', 'TFT_Item_LastWhisper'],
        B: ['TFT_Item_Quicksilver', 'TFT_Item_SteraksGage', 'TFT_Item_FrozenHeart', 'TFT_Item_RapidFireCannon', 'TFT_Item_GuardianAngel', 'TFT_Item_StatikkShiv'],
        C: ['TFT_Item_ThiefsGloves', 'TFT_Item_WarmogArmor', 'TFT_Item_IonicSpark'],
    },
    Radiant: { S: ['TFT9_Item_HextechGunblade2'], A: ['TFT6_Item_BlueBuff2'], B: [], C: [] },
    Artifact: { S: ['TFT_Item_Artifact_SilvermereDawn'], A: ['TFT_Item_Artifact_Mittens'], B: [], C: [] },
    Emblem: { S: ['TFT16_Item_PiltoverEmblemItem'], A: ['TFT16_Item_JuggernautEmblemItem'], B: [], C: [] },
};

const formatName = (id: string) => id.replace(/^TFT\d+_Item_/, '').replace(/^TFT_Item_/, '').replace(/^Artifact_/, '').replace(/_/g, ' ');
const getItemIcon = (id: string) => `https://assets.tftacademy.com/items/${id}.webp`;

const ItemsRanker: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<FilterType>('Craftable');
    const [data, setData] = useState(INITIAL_ITEMS);
    const [pickerTier, setPickerTier] = useState<string | null>(null);

    // Get all items already used across all tiers for current filter
    const _usedItems = Object.values(data[activeFilter]).flat();

    const move = (tier: string, idx: number, dir: -1 | 1) => {
        setData(d => {
            const arr = [...(d[activeFilter][tier] || [])];
            const ni = idx + dir;
            if (ni < 0 || ni >= arr.length) return d;
            [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
            return { ...d, [activeFilter]: { ...d[activeFilter], [tier]: arr } };
        });
    };

    const removeItem = (tier: string, idx: number) => {
        setData(d => {
            const arr = [...(d[activeFilter][tier] || [])];
            arr.splice(idx, 1);
            return { ...d, [activeFilter]: { ...d[activeFilter], [tier]: arr } };
        });
    };

    const changeTier = (fromTier: string, idx: number, toTier: string) => {
        if (fromTier === toTier) return;
        setData(d => {
            const fromArr = [...(d[activeFilter][fromTier] || [])];
            const [item] = fromArr.splice(idx, 1);
            const toArr = [...(d[activeFilter][toTier] || []), item];
            return {
                ...d,
                [activeFilter]: {
                    ...d[activeFilter],
                    [fromTier]: fromArr,
                    [toTier]: toArr,
                },
            };
        });
    };

    // Visual picker handler — add picked items to the target tier
    const handlePickerToggle = (id: string) => {
        if (!pickerTier) return;
        setData(d => {
            const tier = pickerTier;
            const arr = [...(d[activeFilter][tier] || [])];
            const existIdx = arr.indexOf(id);
            if (existIdx >= 0) {
                arr.splice(existIdx, 1);
            } else {
                arr.push(id);
            }
            return { ...d, [activeFilter]: { ...d[activeFilter], [tier]: arr } };
        });
    };

    const exportItems = () => {
        const blob = new Blob([JSON.stringify(data, null, 4)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'items_ranker.json'; a.click();
    };

    return (
        <div className="space-y-6">
            {/* Visual Picker Modal */}
            {pickerTier && (
                <VisualPickerModal
                    type="item"
                    selected={data[activeFilter][pickerTier] || []}
                    onToggle={handlePickerToggle}
                    onClose={() => setPickerTier(null)}
                    multiSelect
                    title={`Add Items to ${pickerTier} Tier`}
                />
            )}

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Items Ranker</h2>
                    <p className="text-text-muted text-sm mt-1">Click icons to add items, use buttons to reorder and change tiers.</p>
                </div>
                <button onClick={exportItems} className="px-4 py-2 bg-accent-primary text-bg-base rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
                    Export JSON
                </button>
            </div>

            {/* Filter tabs */}
            <div className="flex bg-bg-surface rounded-xl p-1 gap-1 w-fit">
                {FILTER_TYPES.map(f => (
                    <button key={f} onClick={() => setActiveFilter(f)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${activeFilter === f ? 'bg-accent-primary text-bg-base' : 'text-text-muted hover:text-white'}`}>
                        {f}
                    </button>
                ))}
            </div>

            {/* Tier rows */}
            <div className="flex flex-col gap-4">
                {TIERS.map(tier => {
                    const items = data[activeFilter][tier] || [];
                    return (
                        <div key={tier} className="bg-bg-surface border border-white/10 rounded-2xl overflow-hidden">
                            <div className="flex items-center gap-3 p-4 border-b border-white/10">
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg" style={{ background: TIER_COLORS[tier], color: '#111' }}>{tier}</div>
                                <span className="font-semibold text-white">{tier} Tier</span>
                                <span className="text-text-muted text-sm">({items.length} items)</span>
                                <button
                                    onClick={() => setPickerTier(tier)}
                                    className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-accent-primary/15 text-accent-primary border border-accent-primary/30 rounded-lg text-xs font-bold hover:bg-accent-primary/25 transition-colors"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    Add Items
                                </button>
                            </div>
                            <div className="p-3">
                                {items.length === 0 ? (
                                    <button
                                        onClick={() => setPickerTier(tier)}
                                        className="w-full py-6 border border-dashed border-white/15 rounded-xl flex flex-col items-center gap-2 text-text-muted hover:border-accent-primary/40 hover:text-accent-primary transition-colors"
                                    >
                                        <Plus className="w-5 h-5" />
                                        <span className="text-sm">Click to add items to {tier} Tier</span>
                                    </button>
                                ) : (
                                    <div className="flex flex-col gap-1">
                                        {items.map((id, idx) => (
                                            <div key={id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 group transition-colors">
                                                <GripVertical className="w-4 h-4 text-text-muted/40 shrink-0" />
                                                <img src={getItemIcon(id)} alt="" className="w-9 h-9 rounded-md object-cover bg-black/40" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                                <span className="text-white text-sm flex-1 font-medium">{formatName(id)}</span>

                                                {/* Tier change dropdown */}
                                                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <div className="flex items-center gap-0.5 mr-1">
                                                        <ArrowRightLeft className="w-3 h-3 text-text-muted" />
                                                        {TIERS.filter(t => t !== tier).map(t => (
                                                            <button
                                                                key={t}
                                                                onClick={() => changeTier(tier, idx, t)}
                                                                className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-black hover:scale-110 transition-transform"
                                                                style={{ background: TIER_COLORS[t] + '30', color: TIER_COLORS[t] }}
                                                                title={`Move to ${t} Tier`}
                                                            >
                                                                {t}
                                                            </button>
                                                        ))}
                                                    </div>
                                                    <button onClick={() => move(tier, idx, -1)} className="p-1 hover:bg-white/10 rounded" title="Move up"><ArrowUp className="w-4 h-4 text-text-muted" /></button>
                                                    <button onClick={() => move(tier, idx, 1)} className="p-1 hover:bg-white/10 rounded" title="Move down"><ArrowDown className="w-4 h-4 text-text-muted" /></button>
                                                    <button onClick={() => removeItem(tier, idx)} className="p-1 hover:bg-red-900/40 rounded transition-colors" title="Remove item">
                                                        <Trash2 className="w-4 h-4 text-red-400" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ItemsRanker;
