import React from 'react';
import TierGroup from './TierGroup';
import compData from '../data/comps.json';

const TierList: React.FC = () => {
    const { tier_lists } = compData;
    const tiers = ['S', 'A', 'B', 'C', 'X'];

    return (
        <div className="w-full flex flex-col pt-4">
            {/* Filters/Options Row */}
            <div className="flex flex-col sm:flex-row items-center justify-between mb-8 pb-4 border-b border-white/5">
                <h2 className="text-2xl font-bold mb-4 sm:mb-0 bg-gradient-to-r from-tier-s to-tier-a bg-clip-text text-transparent">
                    Meta Tier List
                </h2>

                <div className="flex bg-black/30 rounded-lg p-1">
                    <button className="px-4 py-1.5 text-sm font-semibold rounded-md bg-accent-primary text-bg-base shadow-sm">
                        All Styles
                    </button>
                    <button className="px-4 py-1.5 text-sm font-semibold rounded-md text-text-muted hover:text-white transition-colors">
                        Fast 8
                    </button>
                    <button className="px-4 py-1.5 text-sm font-semibold rounded-md text-text-muted hover:text-white transition-colors">
                        Reroll
                    </button>
                </div>
            </div>

            {/* Tier Groups */}
            <div className="flex flex-col">
                {tiers.map(tier => {
                    const compsInTier = (tier_lists as Record<string, any[]>)[tier];
                    if (!compsInTier || compsInTier.length === 0) return null;
                    return <TierGroup key={tier} level={tier} comps={compsInTier} />
                })}
            </div>
        </div>
    );
};

export default TierList;
