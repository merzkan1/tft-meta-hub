import React, { useState } from 'react';
import { Pencil, Trash2, Save, X, ChevronDown, ChevronUp } from 'lucide-react';
import { useAdmin, type Comp } from './AdminContext';
import PickerField from './PickerFieldLegacy';
import DraggableHexBoard from './DraggableHexBoard';

const TIERS = ['S', 'A', 'B', 'C', 'X'] as const;
const TIER_COLORS: Record<string, string> = { S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c', X: '#aaaaaa' };

const getChampUrl = (apiName: string) =>
    `https://assets.tftacademy.com/champions/champion_icons/${apiName}.webp`;

const inputCls = "bg-bg-base border border-white/10 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-accent-primary/60";

const CompEditModal: React.FC<{ comp: Comp; onClose: () => void }> = ({ comp, onClose }) => {
    const { updateComp } = useAdmin();
    const [draft, setDraft] = useState<Comp>({ ...comp });

    const set = (key: keyof Comp, val: any) => setDraft(d => ({ ...d, [key]: val }));

    const setUnitField = (key: 'core_units' | 'early_units' | 'flex_units', apiNames: string[]) => {
        set(key, apiNames.map(n => ({ name: n.replace(/^TFT16_/, ''), apiName: n })));
    };

    const save = () => { updateComp(comp.id, draft); onClose(); };

    const coreApiNames = (draft.core_units || []).map(u => u.apiName || u.name);
    const earlyApiNames = (draft.early_units || []).map(u => u.apiName || u.name);
    const flexApiNames = (draft.flex_units || []).map(u => u.apiName || u.name);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-bg-surface border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <h3 className="text-lg font-bold text-white">Edit: {comp.name}</h3>
                    <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-lg transition-colors">
                        <X className="w-5 h-5 text-text-muted" />
                    </button>
                </div>
                <div className="p-6 flex flex-col gap-5">
                    {/* Name */}
                    <label className="flex flex-col gap-1.5">
                        <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Comp Name</span>
                        <input className={inputCls} value={draft.name} onChange={e => set('name', e.target.value)} />
                    </label>

                    {/* Tier & Playstyle */}
                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Tier</span>
                            <select className={inputCls} value={draft.tier} onChange={e => set('tier', e.target.value)}>
                                {TIERS.map(t => <option key={t} value={t}>{t}</option>)}
                            </select>
                        </label>
                        <label className="flex flex-col gap-1.5">
                            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Playstyle</span>
                            <input className={inputCls} value={draft.playstyle || ''} onChange={e => set('playstyle', e.target.value)} />
                        </label>
                    </div>

                    {/* Trend & Risk */}
                    <div className="grid grid-cols-2 gap-4">
                        <label className="flex flex-col gap-1.5">
                            <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Trend</span>
                            <select className={inputCls} value={draft.trend} onChange={e => set('trend', e.target.value)}>
                                <option value="stable">Stable</option>
                                <option value="rising">Rising ↑</option>
                                <option value="falling">Falling ↓</option>
                            </select>
                        </label>
                        <label className="flex items-center gap-3 mt-6">
                            <input type="checkbox" className="w-4 h-4 accent-accent-primary" checked={draft.risk} onChange={e => set('risk', e.target.checked)} />
                            <span className="text-sm text-text-muted">Mark as Risky</span>
                        </label>
                    </div>

                    {/* Main Carry */}
                    <PickerField
                        label="Main Carry Champion"
                        type="champion"
                        selected={draft.mainChampion?.apiName ? [draft.mainChampion.apiName] : []}
                        onChange={ids => set('mainChampion', ids.length > 0 ? { apiName: ids[0], cost: draft.mainChampion?.cost || 4 } : null)}
                        singleSelect
                    />

                    {/* Core Units */}
                    <PickerField
                        label="Core Units"
                        type="champion"
                        selected={coreApiNames}
                        onChange={ids => setUnitField('core_units', ids)}
                    />

                    {/* Early Units */}
                    <PickerField
                        label="Early Units"
                        type="champion"
                        selected={earlyApiNames}
                        onChange={ids => setUnitField('early_units', ids)}
                    />

                    {/* Flex Units */}
                    <PickerField
                        label="Flex Units"
                        type="champion"
                        selected={flexApiNames}
                        onChange={ids => setUnitField('flex_units', ids)}
                    />

                    {/* Item Priority Visual Picker */}
                    <PickerField
                        label="Item Priority"
                        type="item"
                        selected={draft.item_priority || []}
                        onChange={ids => set('item_priority', ids)}
                    />

                    {/* Augments Visual Picker */}
                    <PickerField
                        label="Augments"
                        type="augment"
                        selected={draft.augments || []}
                        onChange={ids => set('augments', ids)}
                    />

                    {/* Hex Board Positioning */}
                    <DraggableHexBoard
                        availableUnits={[
                            ...(draft.core_units || []).map(u => ({ apiName: u.apiName || u.name, cost: u.cost })),
                            ...(draft.early_units || []).map(u => ({ apiName: u.apiName || u.name, cost: u.cost })),
                            ...(draft.flex_units || []).map(u => ({ apiName: u.apiName || u.name, cost: u.cost })),
                        ]}
                        positions={draft.hex_positioning || []}
                        onChange={pos => set('hex_positioning', pos)}
                    />
                </div>
                <div className="flex justify-end gap-3 p-6 border-t border-white/10">
                    <button onClick={onClose} className="px-5 py-2 rounded-lg border border-white/15 text-text-muted hover:text-white transition-colors text-sm">
                        Cancel
                    </button>
                    <button onClick={save} className="flex items-center gap-2 px-5 py-2 bg-accent-primary text-bg-base rounded-lg font-bold text-sm hover:opacity-90 transition-opacity">
                        <Save className="w-4 h-4" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};


const CompsManager: React.FC = () => {
    const { state, deleteComp } = useAdmin();
    const [editTarget, setEditTarget] = useState<Comp | null>(null);
    const [expandedTier, setExpandedTier] = useState<string>('S');
    const [search, setSearch] = useState('');

    const filtered = state.comps.filter(c =>
        !search || c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {editTarget && <CompEditModal comp={editTarget} onClose={() => setEditTarget(null)} />}

            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Comps Manager</h2>
                    <p className="text-text-muted text-sm mt-1">{state.comps.length} comps total</p>
                </div>
                <input
                    className="bg-bg-surface border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-accent-primary/60 placeholder-text-muted w-64"
                    placeholder="Search comps..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="flex flex-col gap-4">
                {TIERS.map(tier => {
                    const tierComps = filtered.filter(c => c.tier === tier);
                    if (tierComps.length === 0) return null;
                    const isOpen = expandedTier === tier;
                    return (
                        <div key={tier} className="bg-bg-surface border border-white/10 rounded-2xl overflow-hidden">
                            <button
                                className="w-full flex items-center gap-3 p-4 hover:bg-white/5 transition-colors"
                                onClick={() => setExpandedTier(isOpen ? '' : tier)}
                            >
                                <div
                                    className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg"
                                    style={{ background: TIER_COLORS[tier], color: '#111' }}
                                >{tier}</div>
                                <span className="font-semibold text-white">{tier} Tier</span>
                                <span className="text-text-muted text-sm ml-1">({tierComps.length} comps)</span>
                                <span className="ml-auto text-text-muted">
                                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                                </span>
                            </button>

                            {isOpen && (
                                <div className="border-t border-white/10 divide-y divide-white/5">
                                    {tierComps.map(comp => {
                                        const carryName = comp.mainChampion?.apiName || comp.core_units?.[0]?.name || '';
                                        return (
                                            <div key={comp.id} className="flex items-center gap-4 px-4 py-3 hover:bg-white/3 transition-colors group">
                                                <div
                                                    className="w-10 h-10 hex-shape flex-shrink-0 bg-black/50 overflow-hidden"
                                                    style={{
                                                        backgroundImage: carryName ? `url(${getChampUrl(carryName)})` : 'none',
                                                        backgroundSize: '120%', backgroundPosition: 'center'
                                                    }}
                                                />
                                                <div className="flex-1 min-w-0">
                                                    <div className="font-semibold text-white text-sm truncate">{comp.name}</div>
                                                    <div className="text-text-muted text-xs">{comp.playstyle}</div>
                                                </div>
                                                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <button
                                                        onClick={() => setEditTarget(comp)}
                                                        className="p-2 bg-accent-primary/10 hover:bg-accent-primary/20 border border-accent-primary/20 rounded-lg transition-colors"
                                                    >
                                                        <Pencil className="w-4 h-4 text-accent-primary" />
                                                    </button>
                                                    <button
                                                        onClick={() => { if (confirm(`Delete "${comp.name}"?`)) deleteComp(comp.id); }}
                                                        className="p-2 bg-red-900/20 hover:bg-red-900/40 border border-red-500/20 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 className="w-4 h-4 text-red-400" />
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default CompsManager;
