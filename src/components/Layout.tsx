import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Box, Sword, Sparkles, BookOpen, Settings } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
    patch: string;
    lastUpdated: string;
}

const Layout: React.FC<LayoutProps> = ({ children, patch, lastUpdated }) => {
    return (
        <div className="min-h-screen bg-bg-base text-text-main font-sans flex flex-col pt-[72px]">
            <header className="fixed top-0 left-0 right-0 h-[72px] z-50 glass-header flex items-center justify-between px-6 lg:px-12">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent-primary flex items-center justify-center shadow-[0_0_15px_rgba(192,212,243,0.3)]">
                        <Layers className="text-bg-base w-6 h-6" />
                    </div>
                    <h1 className="text-xl font-bold tracking-wide text-text-main">
                        TFT Meta Hub
                    </h1>
                </div>

                <nav className="hidden md:flex items-center gap-8">
                    <NavLink to="/" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <Layers className="w-5 h-5" />
                        Tierlist
                    </NavLink>
                    <NavLink to="/builder" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <Box className="w-5 h-5" />
                        Builder
                    </NavLink>
                    <NavLink to="/items" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <Sword className="w-5 h-5" />
                        Items
                    </NavLink>
                    <NavLink to="/augments" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <Sparkles className="w-5 h-5" />
                        Augments
                    </NavLink>
                    <NavLink to="/study" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <BookOpen className="w-5 h-5" />
                        Study Hall
                    </NavLink>
                    <NavLink to="/admin" className={({ isActive }: { isActive: boolean }) => `flex items-center gap-2 font-medium tracking-wide pb-1 ${isActive ? 'text-accent-primary border-b-2 border-accent-primary' : 'text-text-muted hover:text-text-main transition-colors'}`}>
                        <Settings className="w-5 h-5" />
                        Admin
                    </NavLink>
                </nav>

                <div className="flex items-center gap-4">
                    <div className="glass-card px-4 py-1.5 rounded-full flex flex-col items-end border border-white/5">
                        <span className="text-xs text-accent-primary font-bold">Patch {patch}</span>
                        <span className="text-[10px] text-text-muted">Updated {lastUpdated}</span>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div >
    );
};

export default Layout;
