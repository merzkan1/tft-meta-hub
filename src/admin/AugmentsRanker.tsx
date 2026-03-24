import React, { useState } from 'react';
import { ArrowUp, ArrowDown, GripVertical, Plus, Trash2, ArrowRightLeft } from 'lucide-react';
import VisualPickerModal from './VisualPickerModal';

type AugRarity = 'Silver' | 'Gold' | 'Prismatic';
const RARITIES: AugRarity[] = ['Silver', 'Gold', 'Prismatic'];
const TIERS = ['S', 'A', 'B', 'C'] as const;
const TIER_COLORS: Record<string, string> = { S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c' };
const RARITY_COLORS: Record<AugRarity, string> = { Silver: '#aaa8bd', Gold: '#e5c949', Prismatic: '#d779f5' };

const INITIAL_AUGS: Record<AugRarity, Record<string, string[]>> = {
    Silver: {
        S: ['TFT_Augment_PatienceIsAVirtue', 'TFT_Augment_InfinityProtection', 'TFT_Augment_TwoMuchValue', 'TFT_Augment_BoxingLessons', 'TFT_Augment_SweetTreats'],
        A: ['TFT_Augment_Waverider', 'TFT_Augment_FiresalePlus', 'TFT6_Augment_CalculatedLoss', 'TFT6_Augment_TradeSector'],
        B: ['TFT_Augment_ItemSpiritVisage', 'TFT_Augment_FoodfightTactics'],
        C: [],
    },
    Gold: {
        S: ['TFT9_Augment_StarsAreBorn', 'TFT9_Augment_JeweledLotus', 'TFT11_Augment_Epoch', 'TFT6_Augment_GachaAddict'],
        A: ['TFT11_Augment_Calltochaos', 'TFT9_Augment_LearningFromExperience2', 'TFT6_Augment_PortableForge', 'TFT11_Augment_Slammin'],
        B: ['TFT_Augment_ChallengerDash', 'TFT_Augment_GuardbreakerSpirit'],
        C: [],
    },
    Prismatic: {
        S: ['TFT16_Augment_TheDarkinForge', 'TFT16_Augment_Void_EvolveAndOvercome'],
        A: ['TFT_Augment_GuardbreakerSpirit'],
        B: [],
        C: [],
    },
};

const formatAugName = (id: string) => id.replace(/^TFT\d+_Augment_/, '').replace(/^TFT_Augment_/, '').replace(/_/g, ' ');
const getAugIcon = (id: string) => `https://assets.tftacademy.com/augments/${id}.webp`;

const AugmentsRanker: React.FC = () => {
    const [activeRarity, setActiveRarity] = useState<AugRarity>('Gold');
    const [data, setData] = useState(INITIAL_AUGS);
    const [pickerTier, setPickerTier] = useState<string | null>(null);

    const move = (tier: string, idx: number, dir: -1 | 1) => {
        setData(d => {
            const arr = [...(d[activeRarity][tier] || [])];
            const ni = idx + dir;
            if (ni < 0 || ni >= arr.length) return d;
            [arr[idx], arr[ni]] = [arr[ni], arr[idx]];
            return { ...d, [activeRarity]: { ...d[activeRarity], [tier]: arr } };
        });
    };

    const removeAug = (tier: string, idx: number) => {
        setData(d => {
            const arr = [...(d[activeRarity][tier] || [])];
            arr.splice(idx, 1);
            return { ...d, [activeRarity]: { ...d[activeRarity], [tier]: arr } };
        });
    };

    const changeTier = (fromTier: string, idx: number, toTier: string) => {
        if (fromTier === toTier) return;
        setData(d => {
            const fromArr = [...(d[activeRarity][fromTier] || [])];
            const [aug] = fromArr.splice(idx, 1);
            const toArr = [...(d[activeRarity][toTier] || []), aug];
            return {
                ...d,
                [activeRarity]: {
                    ...d[activeRarity],
                    [fromTier]: fromArr,
                    [toTier]: toArr,
                },
            };
        });
    };

    const handlePickerToggle = (id: string) => {
        if (!pickerTier) return;
        setData(d => {
            const tier = pickerTier;
            const arr = [...(d[activeRarity][tier] || [])];
            const existIdx = arr.indexOf(id);
            if (existIdx >= 0) {
                arr.splice(existIdx, 1);
            } else {
                arr.push(id);
            }
            return { ...d, [activeRarity]: { ...d[activeRarity], [tier]: arr } };
        });
    };

    const exportAugs = () => {
        const blob = new Blob([JSON.stringify(data, null, 4)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'augments_ranker.json'; a.click();
    };

    const rarityColor = RARITY_COLORS[activeRarity];

    return (
        <div className="space-y-6">
            {/* Visual Picker Modal */}
            {pickerTier && (
                <VisualPickerModal
                    type="augment"
                    selected={data[activeRarity][pickerTier] || []}
                    onToggle={handlePickerToggle}
                    onClose={() => setPickerTier(null)}
                    multiSelect
                    title={`Add Augments to ${pickerTier} Tier (${activeRarity})`}
                />
            )}

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Augments Ranker</h2>
                    <p className="text-text-muted text-sm mt-1">Click icons to add augments, use buttons to reorder and change tiers.</p>
                </div>
                <button onClick={exportAugs} className="px-4 py-2 bg-accent-primary text-bg-base rounded-xl text-sm font-bold hover:opacity-90 transition-opacity">
                    Export JSON
                </button>
            </div>

            {/* Rarity tabs */}
            <div className="flex bg-bg-surface rounded-xl p-1 gap-1 w-fit">
                {RARITIES.map(r => (
                    <button
                        key={r}
                        onClick={() => setActiveRarity(r)}
                        className="px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        style={{
                            background: activeRarity === r ? RARITY_COLORS[r] : 'transparent',
                            color: activeRarity === r ? '#111' : '#aaa',
                        }}
                    >{r}</button>
                ))}
            </div>

            {/* Tier rows */}
            <div className="flex flex-col gap-4">
                {TIERS.map(tier => {
                    const augs = data[activeRarity][tier] || [];
                    return (
                        <div key={tier} className="bg-bg-surface border border-white/10 rounded-2xl overflow-hidden">
                            <div className="flex items-center gap-3 p-4 border-b border-white/10">
                                <div className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg" style={{ background: TIER_COLORS[tier], color: '#111' }}>{tier}</div>
                                <span className="font-semibold text-white">{tier} Tier</span>
                                <span className="text-text-muted text-sm">({augs.length} augments)</span>
                                <button
                                    onClick={() => setPickerTier(tier)}
                                    className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-accent-primary/15 text-accent-primary border border-accent-primary/30 rounded-lg text-xs font-bold hover:bg-accent-primary/25 transition-colors"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    Add Augments
                                </button>
                            </div>
                            <div className="p-3">
                                {augs.length === 0 ? (
                                    <button
                                        onClick={() => setPickerTier(tier)}
                                        className="w-full py-6 border border-dashed border-white/15 rounded-xl flex flex-col items-center gap-2 text-text-muted hover:border-accent-primary/40 hover:text-accent-primary transition-colors"
                                    >
                                        <Plus className="w-5 h-5" />
                                        <span className="text-sm">Click to add augments to {tier} Tier</span>
                                    </button>
                                ) : (
                                    <div className="flex flex-col gap-1">
                                        {augs.map((id, idx) => (
                                            <div key={id + idx} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 group transition-colors">
                                                <GripVertical className="w-4 h-4 text-text-muted/40 shrink-0" />
                                                <img
                                                    src={getAugIcon(id)} alt=""
                                                    className="w-9 h-9 rounded-full object-cover bg-black/40"
                                                    style={{ border: `2px solid ${rarityColor}66` }}
                                                    onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                                />
                                                <span className="text-white text-sm flex-1 font-medium">{formatAugName(id)}</span>

                                                {/* Tier change + reorder + delete */}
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
                                                    <button onClick={() => removeAug(tier, idx)} className="p-1 hover:bg-red-900/40 rounded transition-colors" title="Remove augment">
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

export default AugmentsRanker;
