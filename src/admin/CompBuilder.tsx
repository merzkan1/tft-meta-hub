import React, { useState, useCallback, useMemo } from 'react';
import { Save, Search, X, Plus } from 'lucide-react';
import { type Comp } from './AdminContext';
import { ALL_AUGMENTS } from './VisualPickerModal';
import {
    CHAMPION_DATA, CHAMP_MAP, COST_TIERS, COST_COLORS, ORIGINS,
    ALL_ITEMS, getItemUrl, formatItemName, TRAIT_BREAKPOINTS,
    type Origin,
} from './championData';

// ---- Constants ----
const BOARD_ROWS = 4;
const BOARD_COLS = 7;
const TIERS = ['S', 'A', 'B', 'C', 'X'] as const;
const AUG_SLOTS = 3;
const MAX_ITEMS_PER_CHAMP = 3;

const getChampUrl = (apiName: string) =>
    `https://assets.tftacademy.com/champions/champion_icons/${apiName}.webp`;
const getAugUrl = (id: string) =>
    `https://assets.tftacademy.com/augments/${id}.webp`;
const formatChampName = (apiName: string) => CHAMP_MAP[apiName]?.name || apiName.replace(/^TFT\d+_/, '').replace(/_/g, ' ');
const formatAugName = (id: string) =>
    id.replace(/^TFT\d+_(Augment_)?/, '').replace(/^TFT_(Augment_)?/, '').replace(/_/g, ' ');
const getRarityColor = (cost?: number) => COST_COLORS[cost ?? 0] || 'rgba(255,255,255,0.3)';

// Extended hex position with items
interface BoardUnit {
    unit: string;
    row: number;
    col: number;
    items: string[]; // item IDs equipped on this champion
}

// ---- Types ----
interface DragData {
    type: 'champion' | 'augment' | 'item';
    id: string;
    source: 'pool' | 'board' | 'augslot';
    row?: number;
    col?: number;
    slotIdx?: number;
}

type PoolTab = 'champions' | 'items' | 'augments';
type SortMode = 'cost' | 'name' | 'origin';

// ---- Component ----
interface CompBuilderProps {
    initial?: Comp;
    onSave: (comp: Omit<Comp, 'id'> & { id?: string }) => void;
    onCancel?: () => void;
    mode?: 'new' | 'edit';
}

const CompBuilder: React.FC<CompBuilderProps> = ({ initial, onSave, onCancel, mode = 'new' }) => {
    const [name, setName] = useState(initial?.name || '');
    const [tier, setTier] = useState<'S' | 'A' | 'B' | 'C' | 'X'>(initial?.tier || 'B');
    const [playstyle, setPlaystyle] = useState(initial?.playstyle || '');
    const [trend, setTrend] = useState(initial?.trend || 'stable');
    const [risk, setRisk] = useState(initial?.risk || false);

    // Board units with items
    const [boardUnits, setBoardUnits] = useState<BoardUnit[]>(() => {
        return (initial?.hex_positioning || []).map(h => ({
            unit: h.unit, row: h.row, col: h.col, items: [],
        }));
    });

    // Augment slots
    const [augSlots, setAugSlots] = useState<(string | null)[]>(() => {
        const slots: (string | null)[] = new Array(AUG_SLOTS).fill(null);
        (initial?.augments || []).forEach((a, i) => { if (i < AUG_SLOTS) slots[i] = a; });
        return slots;
    });

    // Pool state
    const [poolTab, setPoolTab] = useState<PoolTab>('champions');
    const [sortMode, setSortMode] = useState<SortMode>('cost');
    const [poolSearch, setPoolSearch] = useState('');
    const [costFilter, setCostFilter] = useState<number | null>(null);
    const [originFilter, setOriginFilter] = useState<Origin | null>(null);

    // UI state
    const [dragOverTarget, setDragOverTarget] = useState<string | null>(null);
    const [saved, setSaved] = useState(false);

    // ---- Computed traits ----
    const activeTraits = useMemo(() => {
        const counts: Record<string, number> = {};
        for (const bu of boardUnits) {
            const info = CHAMP_MAP[bu.unit];
            if (!info) continue;
            for (const o of info.origins) counts[o] = (counts[o] || 0) + 1;
            for (const c of info.classes) counts[c] = (counts[c] || 0) + 1;
        }
        // Build trait list with active/breakpoint info
        return Object.entries(counts)
            .filter(([, count]) => count > 0)
            .map(([trait, count]) => {
                const breakpoints = TRAIT_BREAKPOINTS[trait] || [];
                const activeBreakpoint = [...breakpoints].reverse().find(bp => count >= bp) || 0;
                return { trait, count, breakpoints, activeBreakpoint, isActive: activeBreakpoint > 0 };
            })
            .sort((a, b) => {
                // Active traits first, then by count desc
                if (a.isActive !== b.isActive) return a.isActive ? -1 : 1;
                return b.count - a.count;
            });
    }, [boardUnits]);

    // ---- Filtered data ----
    const filteredChamps = useMemo(() => {
        let champs = CHAMPION_DATA;
        if (costFilter !== null) champs = champs.filter(c => c.cost === costFilter);
        if (originFilter) champs = champs.filter(c => c.origins.includes(originFilter));
        if (poolSearch) {
            const q = poolSearch.toLowerCase();
            champs = champs.filter(c => c.name.toLowerCase().includes(q));
        }
        if (sortMode === 'name') champs = [...champs].sort((a, b) => a.name.localeCompare(b.name));
        else if (sortMode === 'origin') champs = [...champs].sort((a, b) => a.origins[0].localeCompare(b.origins[0]) || a.name.localeCompare(b.name));
        return champs;
    }, [poolSearch, costFilter, originFilter, sortMode]);

    const champsByCost = useMemo(() => {
        const groups: Record<number, typeof CHAMPION_DATA> = {};
        for (const t of COST_TIERS) groups[t] = [];
        for (const c of filteredChamps) { if (!groups[c.cost]) groups[c.cost] = []; groups[c.cost].push(c); }
        return groups;
    }, [filteredChamps]);

    const filteredAugs = useMemo(() =>
        poolSearch ? ALL_AUGMENTS.filter(a => formatAugName(a).toLowerCase().includes(poolSearch.toLowerCase())) : ALL_AUGMENTS,
        [poolSearch]
    );

    const filteredItems = useMemo(() =>
        poolSearch ? ALL_ITEMS.filter(i => formatItemName(i).toLowerCase().includes(poolSearch.toLowerCase())) : ALL_ITEMS,
        [poolSearch]
    );

    // ---- Drag Handlers ----
    const startDrag = (e: React.DragEvent, data: DragData) => {
        e.dataTransfer.setData('text/plain', JSON.stringify(data));
        e.dataTransfer.effectAllowed = 'move';
    };
    const onDragOver = (e: React.DragEvent) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; };

    // Drop on board cell — champion or item
    const dropOnBoard = useCallback((e: React.DragEvent, row: number, col: number) => {
        e.preventDefault(); setDragOverTarget(null);
        try {
            const data: DragData = JSON.parse(e.dataTransfer.getData('text/plain'));

            if (data.type === 'item') {
                // Add item to champion at this cell
                setBoardUnits(prev => prev.map(bu => {
                    if (bu.row === row && bu.col === col && bu.items.length < MAX_ITEMS_PER_CHAMP) {
                        return { ...bu, items: [...bu.items, data.id] };
                    }
                    return bu;
                }));
                return;
            }

            if (data.type !== 'champion') return;
            const existing = boardUnits.find(p => p.row === row && p.col === col);

            if (data.source === 'board') {
                if (existing) {
                    setBoardUnits(prev => prev.map(p => {
                        if (p.row === data.row && p.col === data.col) return { ...p, row, col };
                        if (p.row === row && p.col === col) return { ...p, row: data.row!, col: data.col! };
                        return p;
                    }));
                } else {
                    setBoardUnits(prev => prev.map(p =>
                        (p.row === data.row && p.col === data.col) ? { ...p, row, col } : p
                    ));
                }
            } else {
                if (existing) return;
                setBoardUnits(prev => [...prev, { unit: data.id, row, col, items: [] }]);
            }
        } catch { /* ignore */ }
    }, [boardUnits]);

    // Drop on augment slot
    const dropOnAugSlot = useCallback((e: React.DragEvent, idx: number) => {
        e.preventDefault(); setDragOverTarget(null);
        try {
            const data: DragData = JSON.parse(e.dataTransfer.getData('text/plain'));
            if (data.type !== 'augment') return;
            if (data.source === 'augslot') {
                setAugSlots(prev => {
                    const next = [...prev]; const temp = next[idx]; next[idx] = next[data.slotIdx!]; next[data.slotIdx!] = temp; return next;
                });
                return;
            }
            setAugSlots(prev => { const next = [...prev]; next[idx] = data.id; return next; });
        } catch { /* ignore */ }
    }, []);

    const removeFromBoard = (row: number, col: number) => {
        setBoardUnits(prev => prev.filter(p => !(p.row === row && p.col === col)));
    };
    const removeAug = (idx: number) => setAugSlots(prev => prev.map((s, i) => i === idx ? null : s));
    const removeItemFromChamp = (row: number, col: number, itemIdx: number) => {
        setBoardUnits(prev => prev.map(bu => {
            if (bu.row === row && bu.col === col) {
                const items = [...bu.items]; items.splice(itemIdx, 1); return { ...bu, items };
            }
            return bu;
        }));
    };

    const handleSave = () => {
        if (!name.trim()) return alert('Comp name is required.');
        const coreUnits = boardUnits.slice(0, 3);
        const comp: Omit<Comp, 'id'> & { id?: string } = {
            ...(initial?.id ? { id: initial.id } : {}),
            name, tier, trend, risk, playstyle,
            core_units: coreUnits.map(bu => ({
                name: bu.unit.replace(/^TFT\d+_/, ''), apiName: bu.unit,
            })),
            early_units: [], flex_units: [],
            item_priority: boardUnits.flatMap(bu => bu.items),
            augments: augSlots.filter(Boolean) as string[],
            traits: activeTraits.filter(t => t.isActive).map(t => ({ name: t.trait, active: t.count })),
            hex_positioning: boardUnits.map(bu => ({ unit: bu.unit, row: bu.row, col: bu.col })),
            mainChampion: coreUnits[0] ? { apiName: coreUnits[0].unit, cost: CHAMP_MAP[coreUnits[0].unit]?.cost || 4 } : null,
        };
        onSave(comp);
        setSaved(true);
        if (mode === 'new') {
            setName(''); setBoardUnits([]); setAugSlots(new Array(AUG_SLOTS).fill(null));
            setTimeout(() => setSaved(false), 3000);
        }
    };

    const getUnitAt = (row: number, col: number) => boardUnits.find(p => p.row === row && p.col === col);

    // ---- All items currently on board units (for Components panel) ----
    const allEquippedItems = useMemo(() =>
        boardUnits.flatMap(bu => bu.items.map(item => ({ item, unit: bu.unit, row: bu.row, col: bu.col }))),
        [boardUnits]
    );

    // ---- RENDER ----
    const inputCls = "bg-bg-base border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-accent-primary/60";
    const HEX = 82;

    return (
        <div className="flex flex-col h-[calc(100vh-1.5rem)] -mt-4 gap-0">
            {/* ======== TOP BAR ======== */}
            <div className="flex items-center justify-between px-1 pb-2 shrink-0">
                <div className="flex items-center gap-3 flex-wrap">
                    <input className={inputCls + ' w-52'} placeholder="Comp Name *" value={name} onChange={e => setName(e.target.value)} />
                    <select className={inputCls} value={tier} onChange={e => setTier(e.target.value as any)}>
                        {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                    <input className={inputCls + ' w-28'} placeholder="Playstyle" value={playstyle} onChange={e => setPlaystyle(e.target.value)} />
                    <select className={inputCls} value={trend} onChange={e => setTrend(e.target.value)}>
                        <option value="stable">Stable</option>
                        <option value="rising">↑ Rising</option>
                        <option value="falling">↓ Falling</option>
                    </select>
                    <label className="flex items-center gap-1 text-[10px] text-text-muted">
                        <input type="checkbox" className="w-3 h-3 accent-accent-primary" checked={risk} onChange={e => setRisk(e.target.checked)} /> Risky
                    </label>
                </div>
                <div className="flex items-center gap-2">
                    {onCancel && <button onClick={onCancel} className="px-3 py-1.5 text-[10px] text-text-muted border border-white/10 rounded-lg hover:text-white">Cancel</button>}
                    <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-1.5 bg-accent-primary text-bg-base rounded-lg text-xs font-bold hover:opacity-90">
                        <Save className="w-3.5 h-3.5" /> {mode === 'edit' ? 'Save' : 'Add Comp'}
                    </button>
                </div>
            </div>

            {saved && <div className="bg-green-900/30 border border-green-500/40 rounded-lg p-2 text-green-400 font-medium text-[11px] mb-2 shrink-0">✓ Comp saved!</div>}

            {/* ======== TOP SECTION: Traits | Board | Augments+Components ======== */}
            <div className="flex gap-3 shrink-0 px-1 pb-3">
                {/* Trait Tracker (left of board) */}
                <div className="w-[180px] shrink-0 bg-bg-surface border border-white/10 rounded-xl p-2 overflow-y-auto max-h-[420px]">
                    {activeTraits.length === 0 ? (
                        <div className="text-[10px] text-text-muted/40 text-center py-6">Place champions to see traits</div>
                    ) : (
                        activeTraits.map(t => (
                            <div key={t.trait} className={`flex items-center gap-2 py-1 px-1.5 rounded mb-0.5
                                ${t.isActive ? 'bg-accent-primary/10' : ''}`}>
                                <div className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-black shrink-0
                                    ${t.isActive ? 'bg-accent-primary text-bg-base' : 'bg-white/5 text-text-muted/40'}`}>
                                    {t.count}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className={`text-[10px] font-bold truncate ${t.isActive ? 'text-white' : 'text-text-muted/60'}`}>{t.trait}</div>
                                    <div className="text-[8px] text-text-muted/40">{t.breakpoints.join(' · ')}</div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Hex Board */}
                <div className="bg-bg-surface border border-white/10 rounded-xl p-4 flex-1">
                    {/* Placed units summary */}
                    <div className="flex items-center gap-1.5 mb-2">
                        {boardUnits.slice(0, 12).map((bu, i) => (
                            <div key={i} className="w-6 h-6 rounded overflow-hidden" style={{
                                backgroundImage: `url(${getChampUrl(bu.unit)})`,
                                backgroundSize: '130%', backgroundPosition: 'center',
                                border: `1.5px solid ${getRarityColor(CHAMP_MAP[bu.unit]?.cost)}`,
                            }} title={formatChampName(bu.unit)} />
                        ))}
                        <span className="text-[10px] text-text-muted/40 ml-1">🔒 {boardUnits.length}</span>
                    </div>

                    {/* Board Grid */}
                    <div className="flex justify-center">
                        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${BOARD_COLS}, ${HEX}px)`, columnGap: '4px' }}>
                            {Array.from({ length: BOARD_ROWS * BOARD_COLS }).map((_, idx) => {
                                const r = Math.floor(idx / BOARD_COLS);
                                const c = idx % BOARD_COLS;
                                const isOffset = r % 2 !== 0;
                                const bu = getUnitAt(r, c);
                                const cellKey = `b-${r}-${c}`;
                                const isOver = dragOverTarget === cellKey;
                                return (
                                    <div
                                        key={cellKey}
                                        className={`relative flex items-center justify-center hex-shape transition-all duration-100 cursor-pointer
                                            ${bu ? 'border-[2px] drop-shadow-lg' : isOver ? 'bg-accent-primary/20 border-2 border-accent-primary/50 scale-105' : 'bg-[#1a1a2e]/80 border border-white/[0.06] hover:border-white/15'}`}
                                        style={{
                                            width: HEX, height: HEX,
                                            ...(bu ? {
                                                backgroundImage: `url(${getChampUrl(bu.unit)})`,
                                                backgroundSize: '130%', backgroundPosition: 'center',
                                                borderColor: getRarityColor(CHAMP_MAP[bu.unit]?.cost),
                                            } : {}),
                                            marginTop: r > 0 ? '-12px' : '0',
                                            marginLeft: isOffset ? `${HEX / 2 + 2}px` : '0',
                                            marginRight: isOffset ? `-${HEX / 2 + 2}px` : '0',
                                        }}
                                        draggable={!!bu}
                                        onDragStart={e => bu && startDrag(e, { type: 'champion', id: bu.unit, source: 'board', row: r, col: c })}
                                        onDragOver={e => { onDragOver(e); setDragOverTarget(cellKey); }}
                                        onDragLeave={() => setDragOverTarget(null)}
                                        onDrop={e => dropOnBoard(e, r, c)}
                                        onClick={() => bu && removeFromBoard(r, c)}
                                        title={bu ? `${formatChampName(bu.unit)} — click to remove` : ''}
                                    >
                                        {bu && (
                                            <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-black/70 via-transparent to-transparent group z-10">
                                                {/* Champion name */}
                                                <span className="text-[9px] font-bold text-white drop-shadow-md truncate w-full text-center mb-0.5">
                                                    {formatChampName(bu.unit)}
                                                </span>
                                                {/* Item icons on champion */}
                                                {bu.items.length > 0 && (
                                                    <div className="flex gap-[2px] mb-1">
                                                        {bu.items.map((item, ii) => (
                                                            <div
                                                                key={ii}
                                                                className="w-4 h-4 rounded-sm overflow-hidden border border-yellow-400/60 cursor-pointer"
                                                                style={{ backgroundImage: `url(${getItemUrl(item)})`, backgroundSize: 'cover' }}
                                                                onClick={ev => { ev.stopPropagation(); removeItemFromChamp(r, c, ii); }}
                                                                title={`${formatItemName(item)} — click to remove`}
                                                            />
                                                        ))}
                                                    </div>
                                                )}
                                                {/* Remove overlay */}
                                                <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/30 flex items-center justify-center transition-colors hex-shape">
                                                    <X className="w-3 h-3 text-white opacity-0 group-hover:opacity-80" />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Augments + Components (right side) */}
                <div className="flex flex-col gap-2 w-[200px] shrink-0 overflow-y-auto max-h-[420px]">
                    {/* Augments */}
                    <div className="bg-bg-surface border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2 text-center">Augments</div>
                        <div className="flex flex-col items-center gap-2">
                            {augSlots.map((aug, idx) => {
                                const slotKey = `aug-${idx}`;
                                const isOver = dragOverTarget === slotKey;
                                return (
                                    <div key={idx} className={`relative w-12 h-12 rounded-lg flex items-center justify-center transition-all overflow-hidden
                                        ${aug ? 'border-2 border-purple-400/50 cursor-grab' : isOver ? 'bg-purple-500/20 border-2 border-purple-400/60 scale-105' : 'bg-black/40 border border-dashed border-white/10 hover:border-white/20'}`}
                                        draggable={!!aug}
                                        onDragStart={e => aug && startDrag(e, { type: 'augment', id: aug, source: 'augslot', slotIdx: idx })}
                                        onDragOver={e => { onDragOver(e); setDragOverTarget(slotKey); }}
                                        onDragLeave={() => setDragOverTarget(null)}
                                        onDrop={e => dropOnAugSlot(e, idx)}
                                        onClick={() => aug && removeAug(idx)}
                                        title={aug ? `${formatAugName(aug)} — click to remove` : 'Drag augment here'}
                                    >
                                        {aug ? (
                                            <div className="relative w-full h-full group">
                                                <img src={getAugUrl(aug)} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                                <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/40 flex items-center justify-center transition-colors">
                                                    <X className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" />
                                                </div>
                                            </div>
                                        ) : <Plus className="w-3.5 h-3.5 text-white/15" />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Items / Emblems */}
                    <div className="bg-bg-surface border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2 text-center">Items</div>
                        <div className="flex flex-wrap gap-1.5 justify-center max-h-[80px] overflow-y-auto">
                            {ALL_ITEMS.slice(0, 16).map(id => (
                                <div key={id} draggable onDragStart={e => startDrag(e, { type: 'item', id, source: 'pool' })}
                                    className="w-8 h-8 rounded overflow-hidden cursor-grab hover:scale-110 transition-transform border border-yellow-400/20"
                                    style={{ backgroundImage: `url(${getItemUrl(id)})`, backgroundSize: 'cover' }}
                                    title={formatItemName(id)} />
                            ))}
                        </div>
                    </div>

                    {/* Components (items on board) */}
                    <div className="bg-bg-surface border border-white/10 rounded-xl p-3">
                        <div className="text-[10px] text-text-muted uppercase font-bold tracking-wider mb-2 text-center">Components</div>
                        {allEquippedItems.length === 0 ? (
                            <div className="text-[9px] text-text-muted/30 text-center py-2">Drag items onto champions</div>
                        ) : (
                            <div className="flex flex-wrap gap-1.5 justify-center">
                                {allEquippedItems.map((eq, i) => (
                                    <div key={i} className="w-8 h-8 rounded overflow-hidden border border-yellow-400/30 relative group cursor-pointer"
                                        style={{ backgroundImage: `url(${getItemUrl(eq.item)})`, backgroundSize: 'cover' }}
                                        onClick={() => removeItemFromChamp(eq.row, eq.col, boardUnits.find(bu => bu.row === eq.row && bu.col === eq.col)?.items.indexOf(eq.item) || 0)}
                                        title={`${formatItemName(eq.item)} on ${formatChampName(eq.unit)}`}
                                    >
                                        <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/40 transition-colors" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ======== BOTTOM: Pool ======== */}
            <div className="flex-1 min-h-0 flex flex-col bg-bg-surface border border-white/10 rounded-xl mx-1 overflow-hidden">
                {/* Tab bar */}
                <div className="flex items-center gap-2 px-3 py-2 border-b border-white/10 shrink-0 flex-wrap">
                    <div className="flex items-center gap-1.5 bg-bg-base border border-white/10 rounded-lg px-2.5 py-1 w-44">
                        <Search className="w-3.5 h-3.5 text-text-muted shrink-0" />
                        <input type="text" className="flex-1 bg-transparent text-white text-xs outline-none placeholder-text-muted"
                            placeholder="Search All" value={poolSearch} onChange={e => setPoolSearch(e.target.value)} />
                    </div>

                    {poolTab === 'champions' && (['cost', 'name', 'origin'] as SortMode[]).map(m => (
                        <button key={m} onClick={() => setSortMode(m)}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold capitalize ${sortMode === m ? 'bg-accent-primary text-bg-base' : 'text-text-muted hover:text-white bg-bg-base border border-white/10'}`}
                        >{m}</button>
                    ))}

                    <div className="w-px h-4 bg-white/10 mx-1" />

                    {(['champions', 'items', 'augments'] as PoolTab[]).map(tab => (
                        <button key={tab} onClick={() => { setPoolTab(tab); setPoolSearch(''); }}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold capitalize
                                ${poolTab === tab ? 'bg-red-500 text-white' : 'text-text-muted hover:text-white bg-bg-base border border-white/10'}`}
                        >{tab}</button>
                    ))}
                </div>

                {/* Cost + origin filters (champions only) */}
                {poolTab === 'champions' && (
                    <div className="flex items-center gap-1 px-3 py-1.5 border-b border-white/[0.05] shrink-0 flex-wrap">
                        <button onClick={() => setCostFilter(null)}
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${costFilter === null ? 'bg-white/20 text-white' : 'text-text-muted hover:text-white'}`}>All</button>
                        {COST_TIERS.map(cost => (
                            <button key={cost} onClick={() => setCostFilter(costFilter === cost ? null : cost)}
                                className="px-2 py-0.5 rounded text-[10px] font-bold"
                                style={{
                                    backgroundColor: costFilter === cost ? COST_COLORS[cost] : 'transparent',
                                    color: costFilter === cost ? '#000' : COST_COLORS[cost],
                                    border: `1px solid ${costFilter === cost ? COST_COLORS[cost] : 'rgba(255,255,255,0.08)'}`,
                                }}>{cost}💰</button>
                        ))}
                        <div className="w-px h-3.5 bg-white/10 mx-1" />
                        {ORIGINS.map(o => (
                            <button key={o} onClick={() => setOriginFilter(originFilter === o ? null : o)}
                                className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${originFilter === o ? 'bg-accent-primary text-bg-base' : 'text-text-muted/60 hover:text-white'}`}
                            >{o}</button>
                        ))}
                        {originFilter && <button onClick={() => setOriginFilter(null)} className="px-1 text-[9px] text-red-400">✕</button>}
                    </div>
                )}

                {/* Pool Grid */}
                <div className="flex-1 overflow-y-auto p-3">
                    {poolTab === 'champions' ? (
                        sortMode === 'cost' && costFilter === null ? (
                            <div className="space-y-2">
                                {COST_TIERS.filter(cost => champsByCost[cost]?.length > 0).map(cost => (
                                    <div key={cost}>
                                        <div className="flex items-center gap-1.5 mb-1 sticky top-0 bg-bg-surface z-10 py-0.5">
                                            <span className="w-5 h-5 rounded flex items-center justify-center text-[10px] font-black text-white" style={{ backgroundColor: COST_COLORS[cost] }}>{cost}</span>
                                            <span className="text-[10px] text-text-muted/50">{champsByCost[cost].length}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1">
                                            {champsByCost[cost].map(champ => <ChampIcon key={champ.apiName} champ={champ} startDrag={startDrag} />)}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-wrap gap-1">
                                {filteredChamps.map(champ => <ChampIcon key={champ.apiName} champ={champ} startDrag={startDrag} />)}
                                {filteredChamps.length === 0 && <div className="text-text-muted text-xs text-center py-6 w-full">No champions match.</div>}
                            </div>
                        )
                    ) : poolTab === 'items' ? (
                        <div className="flex flex-wrap gap-1.5">
                            {filteredItems.map(id => (
                                <div key={id} draggable onDragStart={e => startDrag(e, { type: 'item', id, source: 'pool' })}
                                    className="flex flex-col items-center gap-0.5 p-1 rounded-lg cursor-grab active:cursor-grabbing hover:bg-white/5 group w-[52px]"
                                    title={formatItemName(id)}>
                                    <div className="w-10 h-10 rounded bg-black/40 overflow-hidden group-hover:scale-110 transition-transform border border-yellow-400/20"
                                        style={{ backgroundImage: `url(${getItemUrl(id)})`, backgroundSize: 'cover' }} />
                                    <span className="text-[7px] text-text-muted/60 truncate w-full text-center group-hover:text-white">
                                        {formatItemName(id).slice(0, 9)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-wrap gap-1.5">
                            {filteredAugs.map(id => (
                                <div key={id} draggable onDragStart={e => startDrag(e, { type: 'augment', id, source: 'pool' })}
                                    className="flex flex-col items-center gap-0.5 p-1 rounded-lg cursor-grab active:cursor-grabbing hover:bg-white/5 group w-[52px]"
                                    title={formatAugName(id)}>
                                    <div className="w-10 h-10 rounded-lg bg-black/40 overflow-hidden group-hover:scale-110 transition-transform border border-white/10">
                                        <img src={getAugUrl(id)} alt="" className="w-full h-full object-cover" onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                                    </div>
                                    <span className="text-[7px] text-text-muted/60 truncate w-full text-center group-hover:text-white">{formatAugName(id).slice(0, 8)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

// ---- Champion Icon ----
const ChampIcon: React.FC<{
    champ: { apiName: string; name: string; cost: number; origins: string[]; classes: string[] };
    startDrag: (e: React.DragEvent, data: DragData) => void;
}> = ({ champ, startDrag }) => (
    <div draggable onDragStart={e => startDrag(e, { type: 'champion', id: champ.apiName, source: 'pool' })}
        className="flex flex-col items-center gap-0 p-0.5 rounded cursor-grab active:cursor-grabbing hover:bg-white/5 group w-[52px]"
        title={`${champ.name} (${champ.cost}💰)\n${champ.origins.join(', ')}\n${champ.classes.join(', ')}`}>
        <div className="w-10 h-10 rounded bg-black/40 overflow-hidden group-hover:scale-110 transition-transform"
            style={{
                backgroundImage: `url(${getChampUrl(champ.apiName)})`,
                backgroundSize: '130%', backgroundPosition: 'center',
                border: `2px solid ${COST_COLORS[champ.cost]}`,
            }} />
        <span className="text-[7px] text-text-muted/60 truncate w-full text-center group-hover:text-white leading-tight mt-0.5">
            {champ.name.length > 7 ? champ.name.slice(0, 6) + '…' : champ.name}
        </span>
    </div>
);

export default CompBuilder;
