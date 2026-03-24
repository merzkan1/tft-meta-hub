import React, { useState, useEffect } from 'react';
import { Copy, X } from 'lucide-react';
import HexBoard from './HexBoard';

interface Unit {
    name: string;
    cost: number;
    items?: string[];
}

interface Trait {
    name: string;
    active: number;
}

interface HexPositioning {
    unit: string;
    cost?: number;
    row: number;
    col: number;
}

interface Comp {
    id: string;
    name: string;
    trend?: string;
    risk?: boolean;
    playstyle?: string;
    core_units?: Unit[];
    early_units?: Unit[];
    item_priority?: string[];
    flex_units?: Unit[];
    augments?: string[];
    traits?: Trait[];
    hex_positioning?: HexPositioning[];
    mainChampion?: { apiName: string; cost: number } | null;
    [key: string]: any;
}

interface CompCardProps {
    comp: Comp;
    tierLevel: string;
}

const getTierColorClass = (l: string) => {
    const map: Record<string, string> = {
        'S': 'text-tier-s border-tier-s',
        'A': 'text-tier-a border-tier-a',
        'B': 'text-tier-b border-tier-b',
        'C': 'text-tier-c border-tier-c',
        'X': 'text-tier-x border-tier-x',
    };
    return map[l] || 'text-gray-500 border-gray-500';
};

const CompCard: React.FC<CompCardProps> = ({ comp, tierLevel }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [ddragonVersion, setDdragonVersion] = useState("14.22.1"); // Fallback version
    const colorClass = getTierColorClass(tierLevel);
    const [borderColor] = colorClass.split(' ').filter(c => c.startsWith('border-'));

    useEffect(() => {
        fetch("https://ddragon.leagueoflegends.com/api/versions.json")
            .then(res => res.json())
            .then(data => {
                if (data && data.length > 0) {
                    setDdragonVersion(data[0]);
                }
            })
            .catch(console.error);
    }, []);

    const getChampionImageUrl = (name: string) => {
        let formattedName = name.replace(/[^a-zA-Z0-9_]/g, '');
        if (formattedName === 'LucianSenna') formattedName = 'Lucian';
        if (formattedName.startsWith('TFT16_')) {
            return `https://assets.tftacademy.com/champions/champion_icons/${formattedName}.webp`;
        }
        return `https://assets.tftacademy.com/champions/champion_icons/TFT16_${formattedName}.webp`;
    };

    const getRarityBorder = (cost?: number) => {
        switch (cost) {
            case 1: return 'border-[#808080]'; // Gray
            case 2: return 'border-[#11b288]'; // Green
            case 3: return 'border-[#207ac7]'; // Blue
            case 4: return 'border-[#c440da]'; // Purple
            case 5: return 'border-[#ffb93b]'; // Gold
            default: return 'border-white/20'; // Default
        }
    };

    const renderUnitHex = (unitName: string, cost?: number, sizeClass: string = "w-12 h-12 sm:w-14 sm:h-14") => (
        <div
            className={`${sizeClass} hex-shape border-[2px] ${getRarityBorder(cost)} flex flex-col items-center justify-end pb-1 relative overflow-hidden bg-black/50 transition-transform duration-200 hover:-translate-y-1 shadow-lg`}
            style={{
                backgroundImage: `url(${getChampionImageUrl(unitName)})`,
                backgroundSize: '120%',
                backgroundPosition: 'center',
            }}
        >
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent z-0"></div>
            <span className="text-[10px] text-white font-bold drop-shadow-md z-10 truncate w-full text-center px-1">
                {unitName.substring(0, 4)}
            </span>
        </div>
    );

    // Render main carry image for closed state
    const renderMainCarry = () => {
        const carryName = (comp.core_units?.length ?? 0) > 0 ? comp.core_units![0].name : "Unknown";
        return (
            <div className={`w-16 h-16 sm:w-20 sm:h-20 hex-shape bg-black/50 border-[2px] ${borderColor} flex items-center justify-center overflow-hidden relative shadow-lg`}
                style={{
                    backgroundImage: `url(${getChampionImageUrl(carryName)})`,
                    backgroundSize: '120%',
                    backgroundPosition: 'center',
                }}>
            </div>
        );
    };

    return (
        <div className={`w-full rounded-2xl overflow-hidden mb-2 transition-all duration-300 border ${borderColor} ${isExpanded ? 'bg-bg-base shadow-2xl col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-4' : 'bg-bg-surface hover:bg-white/5'}`}>

            {/* Unexpanded View / Header */}
            {!isExpanded ? (
                <div
                    className="p-3 pr-4 flex items-center gap-4 cursor-pointer rounded-2xl"
                    onClick={() => setIsExpanded(true)}
                >
                    {renderMainCarry()}
                    <div className="flex flex-col">
                        <span className="font-bold text-white text-lg sm:text-xl truncate">{comp.name}</span>
                        {comp.playstyle && <span className="text-xs text-text-muted">{comp.playstyle}</span>}
                    </div>
                </div>
            ) : (
                /* Expanded Dashboard View */
                <div className="flex flex-col bg-bg-base w-full">
                    {/* Top Title Bar */}
                    <div className={`w-full flex items-center justify-between p-3 border-b-2 ${borderColor}`}>
                        <div className="flex items-center gap-3">
                            <div className={`px-3 py-1 bg-white/10 rounded font-bold text-sm flex items-center gap-2 text-white`}>
                                <span className="px-1.5 py-0.5 rounded-sm bg-tier-s text-bg-base text-xs">S</span>
                                {comp.name}
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="p-1.5 bg-white/10 rounded hover:bg-white/20 transition-colors"><Copy className="w-4 h-4 text-accent-primary" /></button>
                            <button className="p-1.5 bg-accent-primary rounded hover:opacity-80 transition-opacity" onClick={() => setIsExpanded(false)}><X className="w-4 h-4 text-bg-base font-bold" /></button>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row w-full p-4 gap-4">
                        {/* Left Column: Big Hex Poster & Augments */}
                        <div className="flex flex-col w-full md:w-1/4 items-center border-r border-white/5 pr-4">
                            <div className={`w-32 h-32 hex-shape bg-black/50 border-[2px] ${borderColor} flex items-center justify-center overflow-hidden relative shadow-2xl`}
                                style={{
                                    backgroundImage: `url(${getChampionImageUrl((comp.core_units?.length ?? 0) > 0 ? comp.core_units![0].name : "")})`,
                                    backgroundSize: '120%',
                                    backgroundPosition: 'center',
                                }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-0"></div>
                            </div>
                            <h2 className="text-lg font-black mt-4 text-white text-center">{comp.name.toUpperCase()}</h2>
                            {comp.playstyle && <span className="text-[10px] text-tier-s font-bold tracking-wider mb-4 text-center">{comp.playstyle.toUpperCase()}</span>}

                            {/* Core Augments Section */}
                            {comp.augments && comp.augments.length > 0 && (
                                <div className="w-full flex flex-col items-center mb-6">
                                    <span className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-2 border-b border-white/10 pb-1 w-full text-center">Augments</span>
                                    <div className="flex gap-2 w-full items-center justify-center">
                                        {comp.augments.map((aug, i) => {
                                            const augUrl = `https://assets.tftacademy.com/augments/${aug}.webp`;

                                            return (
                                                <div key={i} className="w-10 h-10 rounded-full border border-tier-x/30 flex items-center justify-center overflow-hidden bg-bg-base drop-shadow-md pt-0.5" title={aug}>
                                                    <img src={augUrl} alt={aug} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = `<span class="text-[8px] text-white/80 py-1 text-center leading-tight truncate px-1">${aug.substring(0, 8)}</span>` }} />
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Traits Summary */}
                            <div className="flex gap-2 mb-6 flex-wrap justify-center px-4">
                                {(comp.traits ?? []).map((t, i) => (
                                    <div key={i} className="flex items-center bg-[#3b2d22] text-[#e7a752] px-2 py-0.5 rounded-md border-b-2 border-r-2 border-[#1a140f] overflow-hidden">
                                        <span className="font-black text-sm drop-shadow-md pr-1">{t.active}</span>
                                        <span className="text-[10px] font-bold uppercase tracking-wide opacity-90">{t.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Mini Dashboards & Board */}
                        <div className="flex flex-col w-full md:w-3/4 gap-4 pl-0 md:pl-2">
                            {/* Top Row: Units */}
                            <div className="bg-bg-surface rounded-xl p-3 border border-white/5 shadow-inner">
                                <h4 className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-2 text-center w-full block border-b border-white/10 pb-2">Final Team</h4>
                                <div className="flex items-center justify-center gap-1 sm:gap-2 mt-3 flex-wrap">
                                    {(comp.hex_positioning ?? []).map((pos, i) => (
                                        <div key={i}>
                                            {renderUnitHex(pos.unit, pos.cost, "w-11 h-11 sm:w-12 sm:h-12")}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mid Row: Early / Items / Flex */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-bg-surface rounded-xl p-3 border border-white/5">
                                    <h4 className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-3 text-center w-full block border-b border-white/10 pb-2">Early Units</h4>
                                    <div className="flex gap-2 justify-center flex-wrap">
                                        {comp.early_units?.map((u, i) => (
                                            <div key={i}>
                                                {renderUnitHex(u.name, u.cost, "w-10 h-10")}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="bg-bg-surface rounded-xl p-3 border border-white/5 flex flex-col items-center shadow-inner">
                                    <h4 className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-3 text-center w-full block border-b border-white/10 pb-2">Item Priority</h4>
                                    <div className="flex gap-1.5 flex-wrap justify-center items-center">
                                        {comp.item_priority?.map((it, i) => {
                                            const itemUrl = `https://assets.tftacademy.com/items/${it}.webp`;
                                            return (
                                                <React.Fragment key={i}>
                                                    <div className="w-8 h-8 rounded-md shrink-0 border border-white/20 bg-black overflow-hidden relative drop-shadow-md">
                                                        <img src={itemUrl} alt={it} className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = `<span class="flex h-full items-center justify-center text-[8px] text-white/50 leading-none">${it.substring(0, 3)}</span>` }} />
                                                    </div>
                                                    {i < (comp.item_priority?.length || 0) - 1 && (
                                                        <span className="text-white/30 text-xs font-bold">{">"}</span>
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="bg-bg-surface rounded-xl p-3 border border-white/5">
                                    <h4 className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-3 text-center w-full block border-b border-white/10 pb-2">Flex Units</h4>
                                    <div className="flex gap-2 justify-center flex-wrap">
                                        {comp.flex_units?.map((u, i) => (
                                            <div key={i}>
                                                {renderUnitHex(u.name, u.cost, "w-10 h-10")}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Board Row */}
                            <div className="bg-bg-surface rounded-xl p-4 border border-white/5 mt-2 overflow-hidden shadow-inner">
                                <h4 className="text-[10px] text-white/50 uppercase font-bold tracking-widest mb-4 text-center">Positioning Example</h4>
                                <HexBoard units={comp.hex_positioning ?? []} />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CompCard;
