import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import initialData from '../data/comps.json';

// ---- Types ----
export interface Unit {
    name: string;
    apiName?: string;
    cost?: number;
}

export interface HexPos {
    unit: string;
    row: number;
    col: number;
    cost?: number;
}

export interface Comp {
    id: string;
    name: string;
    tier: 'S' | 'A' | 'B' | 'C' | 'X';
    trend: string;
    risk: boolean;
    playstyle?: string;
    core_units: Unit[];
    early_units?: Unit[];
    flex_units?: Unit[];
    item_priority?: string[];
    augments?: string[];
    traits?: { name: string; active: number }[];
    hex_positioning?: HexPos[];
    mainChampion?: { apiName: string; cost: number } | null;
}

export interface ItemEntry { id: string; tier: 'S' | 'A' | 'B' | 'C'; }
export interface AugmentEntry { id: string; tier: 'S' | 'A' | 'B' | 'C'; rarity: 'Silver' | 'Gold' | 'Prismatic'; }

interface AdminState {
    comps: Comp[];
    patch: string;
    lastUpdated: string;
}

interface AdminContextValue {
    state: AdminState;
    updateComp: (id: string, updates: Partial<Comp>) => void;
    deleteComp: (id: string) => void;
    addComp: (comp: Comp) => void;
    reorderComps: (tier: string, from: number, to: number) => void;
    exportJson: () => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

// Flatten tier_lists into a flat array of comps with tier field
function flatten(data: typeof initialData): Comp[] {
    const result: Comp[] = [];
    const tiers = data.tier_lists as Record<string, any[]>;
    for (const tier of Object.keys(tiers)) {
        for (const c of tiers[tier] || []) {
            result.push({ ...c, tier: tier as any });
        }
    }
    return result;
}

export const AdminProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [state, setState] = useState<AdminState>({
        comps: flatten(initialData as any),
        patch: initialData.patch,
        lastUpdated: initialData.last_updated,
    });

    const updateComp = useCallback((id: string, updates: Partial<Comp>) => {
        setState(s => ({ ...s, comps: s.comps.map(c => c.id === id ? { ...c, ...updates } : c) }));
    }, []);

    const deleteComp = useCallback((id: string) => {
        setState(s => ({ ...s, comps: s.comps.filter(c => c.id !== id) }));
    }, []);

    const addComp = useCallback((comp: Comp) => {
        setState(s => ({ ...s, comps: [...s.comps, comp] }));
    }, []);

    const reorderComps = useCallback((tier: string, from: number, to: number) => {
        setState(s => {
            const tierComps = s.comps.filter(c => c.tier === tier);
            const others = s.comps.filter(c => c.tier !== tier);
            const [moved] = tierComps.splice(from, 1);
            tierComps.splice(to, 0, moved);
            return { ...s, comps: [...others, ...tierComps] };
        });
    }, []);

    const exportJson = useCallback(() => {
        const tierLists: Record<string, Comp[]> = {};
        for (const comp of state.comps) {
            if (!tierLists[comp.tier]) tierLists[comp.tier] = [];
            tierLists[comp.tier].push(comp);
        }
        const output = {
            patch: state.patch,
            last_updated: state.lastUpdated,
            tier_lists: tierLists,
        };
        const blob = new Blob([JSON.stringify(output, null, 4)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'comps.json'; a.click();
        URL.revokeObjectURL(url);
    }, [state]);

    return (
        <AdminContext.Provider value={{ state, updateComp, deleteComp, addComp, reorderComps, exportJson }}>
            {children}
        </AdminContext.Provider>
    );
};

export const useAdmin = () => {
    const ctx = useContext(AdminContext);
    if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
    return ctx;
};
