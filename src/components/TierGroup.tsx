import React, { useState } from 'react';
import CompCard from './CompCard';

interface Comp {
    id: string;
    name: string;
    mainChampion?: { apiName: string; cost: number } | null;
    [key: string]: any;
}

interface TierGroupProps {
    level: string;
    comps: Comp[];
}

const TIER_COLORS: Record<string, string> = {
    S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c', X: '#aaaaaa'
};
const TIER_BORDER_COLORS: Record<string, string> = {
    S: 'border-tier-s', A: 'border-tier-a', B: 'border-tier-b', C: 'border-tier-c', X: 'border-tier-x'
};

const getChampUrl = (apiName: string) =>
    `https://assets.tftacademy.com/champions/champion_icons/${apiName}.webp`;

// Group comps by their mainChampion apiName, with singletons being their own group
function groupComps(comps: Comp[]): Comp[][] {
    const groups: Map<string, Comp[]> = new Map();
    for (const comp of comps) {
        const key = comp.mainChampion?.apiName || comp.id;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key)!.push(comp);
    }
    return Array.from(groups.values());
}

const CompGroup: React.FC<{ group: Comp[]; tierLevel: string }> = ({ group, tierLevel }) => {
    const [expanded, setExpanded] = useState(false);
    const main = group[0];
    const carryApiName = main.mainChampion?.apiName || (main.core_units?.[0]?.name ?? '');
    const cost = main.mainChampion?.cost ?? undefined;

    const getRarityBorderColor = (c?: number) => {
        switch (c) {
            case 1: return '#808080'; case 2: return '#11b288'; case 3: return '#207ac7';
            case 4: return '#c440da'; case 5: return '#ffb93b'; default: return '#ffffff33';
        }
    };

    if (group.length === 1) {
        return <CompCard comp={main} tierLevel={tierLevel} />;
    }

    return (
        <div className="w-full rounded-2xl overflow-hidden border" style={{ borderColor: getRarityBorderColor(cost) + '88' }}>
            {/* Folder Header - always shows */}
            <div
                className="p-3 flex items-center gap-3 cursor-pointer bg-bg-surface hover:bg-white/5 transition-colors"
                onClick={() => setExpanded(e => !e)}
            >
                {/* Main carry portrait */}
                <div
                    className="w-14 h-14 hex-shape flex-shrink-0 overflow-hidden relative border-[2px]"
                    style={{
                        backgroundImage: `url(${getChampUrl(carryApiName)})`,
                        backgroundSize: '120%', backgroundPosition: 'center',
                        borderColor: getRarityBorderColor(cost),
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                </div>

                <div className="flex flex-col flex-1">
                    <span className="font-bold text-white text-base truncate">{main.name.split(' ').slice(0, 2).join(' ')} Variants</span>
                    <span className="text-xs text-text-muted">{group.length} builds</span>
                </div>

                {/* Individual carry portraits preview */}
                <div className="hidden sm:flex gap-1">
                    {group.slice(0, 4).map((c, i) => {
                        const cn = c.mainChampion?.apiName || c.core_units?.[0]?.name || '';
                        return (
                            <div
                                key={i}
                                className="w-8 h-8 hex-shape overflow-hidden border"
                                style={{
                                    backgroundImage: `url(${getChampUrl(cn)})`,
                                    backgroundSize: '120%', backgroundPosition: 'center',
                                    borderColor: getRarityBorderColor(c.mainChampion?.cost)
                                }}
                            />
                        );
                    })}
                </div>

                <span className="text-text-muted ml-2">{expanded ? '▲' : '▼'}</span>
            </div>

            {/* Expanded sub-comps */}
            {expanded && (
                <div className="bg-bg-base border-t border-white/5 p-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                    {group.map(c => (
                        <CompCard key={c.id} comp={c} tierLevel={tierLevel} />
                    ))}
                </div>
            )}
        </div>
    );
};

const TierGroup: React.FC<TierGroupProps> = ({ level, comps }) => {
    if (!comps || comps.length === 0) return null;

    const groups = groupComps(comps);
    const bgColor = TIER_COLORS[level] || '#666';
    const borderCls = TIER_BORDER_COLORS[level] || 'border-gray-600';

    return (
        <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Tier Badge */}
            <div
                className="mt-2 w-full md:w-28 h-28 flex flex-col items-center justify-center shadow-lg relative shrink-0"
                style={{ background: bgColor }}
            >
                {/* Corner brackets */}
                <div className="absolute top-1.5 left-1.5 w-2 h-2 border-t-2 border-l-2 border-bg-base/80" />
                <div className="absolute top-1.5 right-1.5 w-2 h-2 border-t-2 border-r-2 border-bg-base/80" />
                <div className="absolute bottom-1.5 left-1.5 w-2 h-2 border-b-2 border-l-2 border-bg-base/80" />
                <div className="absolute bottom-1.5 right-1.5 w-2 h-2 border-b-2 border-r-2 border-bg-base/80" />
                <h2 className="text-6xl font-black text-bg-base tracking-tighter">{level}</h2>
                <span className="text-[10px] text-bg-base font-bold uppercase mt-1 opacity-80 tracking-widest">{level} Tier</span>
            </div>

            {/* Comps area */}
            <div className={`flex-1 flex flex-col gap-3 rounded-xl p-3 md:p-4 relative`}>
                <div className={`absolute inset-0 border-2 rounded-xl pointer-events-none opacity-40 ${borderCls}`}
                    style={{ maskImage: 'linear-gradient(to right, black 50%, transparent)' }} />
                <div className="relative z-10 w-full flex flex-col gap-3">
                    {groups.map((group, i) => (
                        <CompGroup key={i} group={group} tierLevel={level} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TierGroup;
