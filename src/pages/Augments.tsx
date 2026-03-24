import React, { useState } from 'react';

const FILTERS = ['Silver', 'Gold', 'Prismatic'] as const;
type AugFilter = typeof FILTERS[number];

const TIERS = ['S', 'A', 'B', 'C'] as const;
const TIER_COLORS: Record<string, string> = {
    S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c'
};

const AUGMENTS_DATA: Record<AugFilter, Record<string, string[]>> = {
    Silver: {
        S: [
            'TFT_Augment_PatienceIsAVirtue', 'TFT_Augment_InfinityProtection', 'TFT_Augment_TwoMuchValue',
            'TFT_Augment_BoxingLessons', 'TFT_Augment_SweetTreats', 'TFT_Augment_TraitTree',
        ],
        A: [
            'TFT_Augment_Waverider', 'TFT_Augment_FiresalePlus', 'TFT6_Augment_CalculatedLoss',
            'TFT6_Augment_TradeSector', 'TFT_Augment_SpreadingRoots',
        ],
        B: [
            'TFT_Augment_ItemSpiritVisage', 'TFT_Augment_FoodfightTactics', 'TFT6_Augment_Distancing',
        ],
        C: [
            'TFT9_Augment_Commander_Ascension',
        ],
    },
    Gold: {
        S: [
            'TFT9_Augment_StarsAreBorn', 'TFT9_Augment_JeweledLotus', 'TFT11_Augment_Epoch',
            'TFT6_Augment_GachaAddict', 'TFT10_Augment_HeroicGrabBag',
        ],
        A: [
            'TFT11_Augment_Calltochaos', 'TFT7_Augment_ClutteredMind', 'TFT9_Augment_LearningFromExperience2',
            'TFT6_Augment_PortableForge', 'TFT11_Augment_Slammin',
        ],
        B: [
            'TFT_Augment_ChallengerDash', 'TFT_Augment_GuardbreakerSpirit', 'TFT_Augment_ShojinSpirit',
        ],
        C: [],
    },
    Prismatic: {
        S: [
            'TFT16_Augment_TheDarkinForge', 'TFT16_Augment_Void_EvolveAndOvercome',
        ],
        A: [
            'TFT_Augment_GuardbreakerSpirit', 'TFT9_Augment_LearningFromExperience2',
        ],
        B: [
            'TFT_Augment_SpreadingRoots',
        ],
        C: [],
    },
};

const AUG_COLORS: Record<AugFilter, string> = {
    Silver: '#aaa8bd', Gold: '#e5c949', Prismatic: '#d779f5',
};

const getAugmentIcon = (augApiName: string) =>
    `https://assets.tftacademy.com/augments/${augApiName}.webp`;

const formatAugmentName = (apiName: string) =>
    apiName.replace(/^TFT\d+_Augment_/, '').replace(/_/g, ' ');

const Augments: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<AugFilter>('Gold');

    const data = AUGMENTS_DATA[activeFilter];
    const borderColor = AUG_COLORS[activeFilter];

    return (
        <div className="w-full flex flex-col pt-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-4 border-b border-white/5 gap-4">
                <div>
                    <div className="text-text-muted text-xs uppercase tracking-widest mb-1">TIERLIST &gt;</div>
                    <h2 className="text-2xl font-bold text-text-main">Augments</h2>
                </div>
                <div className="flex bg-black/30 rounded-lg p-1 gap-1">
                    {FILTERS.map(f => (
                        <button
                            key={f}
                            onClick={() => setActiveFilter(f)}
                            className={`px-4 py-1.5 text-sm font-semibold rounded-md transition-colors`}
                            style={{
                                background: activeFilter === f ? AUG_COLORS[f] : 'transparent',
                                color: activeFilter === f ? '#111' : '#aaa',
                            }}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-6">
                {TIERS.map(tier => {
                    const augs = data[tier];
                    if (!augs || augs.length === 0) return null;
                    return (
                        <div key={tier} className="flex flex-col sm:flex-row gap-4 items-start">
                            <div
                                className="w-20 h-20 flex-shrink-0 flex flex-col items-center justify-center font-black text-5xl rounded-sm shadow-lg"
                                style={{ background: TIER_COLORS[tier], color: '#111' }}
                            >
                                {tier}
                            </div>
                            <div className="flex-1 border rounded-xl p-3" style={{ borderColor: TIER_COLORS[tier] + '44' }}>
                                <div className="flex flex-wrap gap-3">
                                    {augs.map((aug, i) => (
                                        <div key={i} className="flex flex-col items-center gap-1 group cursor-pointer" title={formatAugmentName(aug)}>
                                            <div
                                                className="w-12 h-12 rounded-full overflow-hidden bg-black/50 shadow-md group-hover:scale-110 transition-transform"
                                                style={{ border: `2px solid ${borderColor}55` }}
                                            >
                                                <img
                                                    src={getAugmentIcon(aug)}
                                                    alt={formatAugmentName(aug)}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                                />
                                            </div>
                                            <span className="text-[9px] text-text-muted text-center w-14 truncate">{formatAugmentName(aug)}</span>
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

export default Augments;
