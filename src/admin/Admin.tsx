import React from 'react';
import { NavLink, Routes, Route, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, List, Sword, Sparkles, PlusCircle, Download, X,
    ArrowRight, HelpCircle, TrendingUp
} from 'lucide-react';
import { AdminProvider, useAdmin } from './AdminContext';
import CompsManager from './CompsManager';
import NewCompForm from './NewCompForm';
import ItemsRanker from './ItemsRanker';
import AugmentsRanker from './AugmentsRanker';

const SIDEBAR_LINKS = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/admin/comps', label: 'Comps Manager', icon: List },
    { to: '/admin/new-comp', label: 'Add New Comp', icon: PlusCircle },
    { to: '/admin/items', label: 'Items Ranker', icon: Sword },
    { to: '/admin/augments', label: 'Augments Ranker', icon: Sparkles },
];

const LINK_CLS = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${isActive
        ? 'bg-accent-primary/20 text-accent-primary border border-accent-primary/30'
        : 'text-text-muted hover:text-white hover:bg-white/5'}`;

const TIER_COLORS: Record<string, string> = { S: '#ff4655', A: '#ff9b2a', B: '#e5c949', C: '#7cad3c', X: '#aaaaaa' };

const QUICK_ACTIONS = [
    { to: '/admin/new-comp', label: 'Add New Comp', desc: 'Create a comp with visual pickers', icon: PlusCircle, color: '#22c55e' },
    { to: '/admin/comps', label: 'Edit Comps', desc: 'Edit names, tiers, units & items', icon: List, color: '#3b82f6' },
    { to: '/admin/items', label: 'Rank Items', desc: 'Drag items between tiers', icon: Sword, color: '#f59e0b' },
    { to: '/admin/augments', label: 'Rank Augments', desc: 'Organize augments by rarity', icon: Sparkles, color: '#a855f7' },
];

const AdminDashboard: React.FC = () => {
    const { state, exportJson } = useAdmin();
    const navigate = useNavigate();
    const tierCounts = ['S', 'A', 'B', 'C', 'X'].map(t => ({
        tier: t,
        count: state.comps.filter(c => c.tier === t).length
    }));

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <div>
                <h2 className="text-2xl font-bold text-white mb-1">Welcome to Admin Panel</h2>
                <p className="text-text-muted text-sm">Manage comps, items and augments — no coding needed. Just click, pick, and save.</p>
            </div>

            {/* Quick Actions */}
            <div>
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Quick Actions</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {QUICK_ACTIONS.map(({ to, label, desc, icon: Icon, color }) => (
                        <button
                            key={to}
                            onClick={() => navigate(to)}
                            className="group bg-bg-surface border border-white/10 rounded-xl p-4 flex flex-col gap-3 text-left hover:border-white/20 hover:bg-white/[0.03] transition-all"
                        >
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: color + '20' }}>
                                <Icon className="w-5 h-5" style={{ color }} />
                            </div>
                            <div>
                                <div className="font-semibold text-white text-sm flex items-center gap-1.5">
                                    {label}
                                    <ArrowRight className="w-3.5 h-3.5 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <div className="text-text-muted text-xs mt-0.5">{desc}</div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Stats row */}
            <div>
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Overview</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {tierCounts.map(({ tier, count }) => (
                        <div key={tier} className="bg-bg-surface border border-white/10 rounded-xl p-4 flex flex-col items-center gap-2">
                            <div
                                className="w-11 h-11 rounded-lg flex items-center justify-center text-xl font-black"
                                style={{ background: TIER_COLORS[tier], color: '#111' }}
                            >{tier}</div>
                            <div className="text-white font-bold text-lg">{count}</div>
                            <div className="text-text-muted text-xs">{tier} Tier Comps</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Patch & Total */}
            <div className="flex gap-4">
                <div className="bg-bg-surface border border-white/10 rounded-xl p-4 flex-1">
                    <div className="text-text-muted text-xs uppercase font-bold mb-1">Current Patch</div>
                    <div className="text-white font-bold text-xl">{state.patch}</div>
                </div>
                <div className="bg-bg-surface border border-white/10 rounded-xl p-4 flex-1">
                    <div className="text-text-muted text-xs uppercase font-bold mb-1">Total Comps</div>
                    <div className="text-white font-bold text-xl flex items-center gap-2">
                        {state.comps.length}
                        <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                </div>
            </div>

            {/* Export */}
            <button
                onClick={exportJson}
                className="flex items-center gap-2 px-6 py-3 bg-accent-primary text-bg-base rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg"
            >
                <Download className="w-5 h-5" />
                Export comps.json
            </button>

            {/* How-to guide */}
            <div className="bg-blue-900/15 border border-blue-500/20 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                    <HelpCircle className="w-5 h-5 text-blue-400" />
                    <h3 className="text-sm font-bold text-blue-400">How to Use This Panel</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-blue-300/80">
                    <div className="flex items-start gap-2">
                        <span className="text-blue-400 font-bold shrink-0">1.</span>
                        <span><strong>Add a Comp:</strong> Go to "Add New Comp" — pick champions, items & augments by clicking their icons. No typing needed!</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-blue-400 font-bold shrink-0">2.</span>
                        <span><strong>Edit a Comp:</strong> Go to "Comps Manager" — hover over any comp and click the pencil icon to edit.</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-blue-400 font-bold shrink-0">3.</span>
                        <span><strong>Rank Items:</strong> Go to "Items Ranker" — click "Add Items" to pick visually, then use arrows to reorder or move between tiers.</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <span className="text-blue-400 font-bold shrink-0">4.</span>
                        <span><strong>Export:</strong> When done, click "Export comps.json" on the Dashboard to save your changes as a file.</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const AdminLayout: React.FC = () => {
    return (
        <div className="min-h-screen bg-bg-base text-text-main font-sans flex">
            {/* Sidebar */}
            <aside className="w-64 shrink-0 bg-bg-surface border-r border-white/10 flex flex-col min-h-screen sticky top-0">
                <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-primary flex items-center justify-center">
                        <LayoutDashboard className="w-4 h-4 text-bg-base" />
                    </div>
                    <div>
                        <div className="font-bold text-sm text-white leading-none">Admin Panel</div>
                        <div className="text-[10px] text-text-muted mt-0.5">TFT Meta Hub</div>
                    </div>
                </div>
                <nav className="flex flex-col gap-0.5 p-3 flex-1">
                    {/* Content section */}
                    <div className="text-[10px] font-bold text-text-muted/50 uppercase tracking-widest px-4 pt-2 pb-1">Content</div>
                    {SIDEBAR_LINKS.slice(0, 3).map(({ to, label, icon: Icon, end }) => (
                        <NavLink key={to} to={to} className={LINK_CLS} end={end}>
                            <Icon className="w-4 h-4 shrink-0" />
                            {label}
                        </NavLink>
                    ))}
                    {/* Rankings section */}
                    <div className="text-[10px] font-bold text-text-muted/50 uppercase tracking-widest px-4 pt-4 pb-1">Rankings</div>
                    {SIDEBAR_LINKS.slice(3).map(({ to, label, icon: Icon }) => (
                        <NavLink key={to} to={to} className={LINK_CLS}>
                            <Icon className="w-4 h-4 shrink-0" />
                            {label}
                        </NavLink>
                    ))}
                </nav>
                <div className="p-4 border-t border-white/10">
                    <NavLink to="/" className="flex items-center gap-2 text-xs text-text-muted hover:text-white transition-colors">
                        <X className="w-4 h-4" />
                        Back to Site
                    </NavLink>
                </div>
            </aside>

            {/* Main content area */}
            <main className="flex-1 p-8 overflow-auto">
                <Routes>
                    <Route index element={<AdminDashboard />} />
                    <Route path="comps" element={<CompsManager />} />
                    <Route path="new-comp" element={<NewCompForm />} />
                    <Route path="items" element={<ItemsRanker />} />
                    <Route path="augments" element={<AugmentsRanker />} />
                </Routes>
            </main>
        </div>
    );
};

const Admin: React.FC = () => (
    <AdminProvider>
        <AdminLayout />
    </AdminProvider>
);

export default Admin;
