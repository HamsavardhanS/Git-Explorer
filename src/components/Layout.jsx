import { Github, Search as SearchIcon, Trophy, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import SettingsModal from './SettingsModal';

const Layout = ({ children }) => {
    const location = useLocation();
    const [showSettings, setShowSettings] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
            {/* Background Effects */}
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950 -z-50" />

            <nav className="glass-panel mx-4 mt-4 rounded-2xl sticky top-4 z-50 px-6 py-4 flex items-center justify-between border-slate-700/50">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg group-hover:shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-300">
                        <SearchIcon size={24} className="text-white" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 group-hover:text-glow transition-all">
                        RepoScope
                    </span>
                </Link>

                <div className="flex items-center gap-6">
                    <Link
                        to="/compare"
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname === '/compare' ? 'text-orange-400' : 'text-slate-400 hover:text-orange-300'}`}
                    >
                        <Trophy size={18} />
                        <span className="hidden sm:inline">Repo Battle</span>
                    </Link>

                    <button
                        onClick={() => setShowSettings(true)}
                        className="text-slate-400 hover:text-white transition-colors"
                        title="API Settings"
                    >
                        <Settings size={20} />
                    </button>

                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-400 hover:text-white transition-transform hover:scale-110 hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]"
                    >
                        <Github size={24} />
                    </a>
                </div>
            </nav>

            {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}

            <main className="flex-grow container mx-auto px-4 pt-28 pb-12 relative z-10 w-full max-w-7xl">
                {children}
            </main>

            <footer className="mt-auto border-t border-white/5 bg-slate-950/30 backdrop-blur-sm">
                <div className="container mx-auto px-4 py-8 text-center">
                    <p className="text-slate-500 text-sm">
                        RepoScope &copy; {new Date().getFullYear()}. Built with React & Vite.
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
