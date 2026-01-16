import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Trophy, Search, ArrowRight, Star, GitFork, Users, Eye, AlertCircle, CheckCircle2 } from 'lucide-react';
import { getRepository, getCommitActivity } from '../api/github';
import Loading from '../components/Loading';
import StatsCard from '../components/StatsCard';
import { formatNumber } from '../utils/format';

const RepoColumn = ({ repo, winMap, onRemove }) => {
    if (!repo) return <div className="hidden md:block flex-1"></div>;

    const isWinner = (key) => winMap[key] === repo.id;

    return (
        <div className="flex-1 space-y-6 animate-in slide-in-from-bottom-8 duration-700">
            {/* Header */}
            <div className="flex flex-col items-center text-center space-y-4">
                <div className="relative">
                    <img
                        src={repo.owner.avatar_url}
                        alt={repo.name}
                        className="w-24 h-24 rounded-full border-4 border-slate-800 shadow-2xl"
                    />
                    {winMap.overall === repo.id && (
                        <div className="absolute -top-4 -right-4 bg-amber-400 text-slate-900 p-2 rounded-full shadow-lg animate-bounce">
                            <Trophy size={24} fill="currentColor" />
                        </div>
                    )}
                </div>
                <div>
                    <h2 className="text-3xl font-extrabold text-slate-100">{repo.name}</h2>
                    <p className="text-slate-400">@{repo.owner.login}</p>
                </div>
                <div className="flex gap-2">
                    <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-400">v{repo.default_branch}</span>
                    <span className="text-xs font-mono bg-slate-800 px-2 py-1 rounded text-slate-400">{formatNumber(repo.size)} KB</span>
                </div>
            </div>

            {/* Stats Breakdown */}
            <div className="space-y-3">
                <CompareStat
                    icon={Star}
                    label="Stars"
                    value={repo.stargazers_count}
                    winner={isWinner('stars')}
                    color="text-amber-400"
                />
                <CompareStat
                    icon={GitFork}
                    label="Forks"
                    value={repo.forks_count}
                    winner={isWinner('forks')}
                    color="text-blue-400"
                />
                <CompareStat
                    icon={Users}
                    label="Open Issues"
                    value={repo.open_issues_count}
                    winner={isWinner('issues')}
                    color="text-red-400"
                    inverse={true} // Lower issues is usually better, but for activity, higher might be better? Let's say lower is "cleaner"
                />
                <CompareStat
                    icon={Eye}
                    label="Watchers"
                    value={repo.subscribers_count}
                    winner={isWinner('watchers')}
                    color="text-purple-400"
                />
            </div>

            <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-slate-800 hover:bg-slate-700 text-center rounded-xl font-bold transition-all text-slate-200"
            >
                View Repository
            </a>
        </div>
    );
};

const CompareStat = ({ icon: Icon, label, value, winner, color, inverse = false }) => {
    return (
        <div className={`flex items-center justify-between p-4 rounded-xl border transition-all ${winner
            ? 'bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
            : 'bg-slate-900/40 border-slate-800/50'}`}>
            <div className="flex items-center gap-3">
                <Icon size={20} className={color} />
                <span className="text-slate-400 font-medium text-sm">{label}</span>
            </div>
            <div className="flex items-center gap-3">
                <span className={`text-xl font-bold ${winner ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {formatNumber(value)}
                </span>
                {winner && <CheckCircle2 size={18} className="text-emerald-500" />}
            </div>
        </div>
    );
};

const Compare = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    // State
    const [repo1Input, setRepo1Input] = useState(searchParams.get('r1') || '');
    const [repo2Input, setRepo2Input] = useState(searchParams.get('r2') || '');
    const [data, setData] = useState({ r1: null, r2: null });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const fetchRepo = async (fullName) => {
        const [owner, name] = fullName.split('/');
        if (!owner || !name) throw new Error(`Invalid format "${fullName}". Use owner/name.`);
        return getRepository(owner, name);
    };

    const handleCompare = async (e) => {
        if (e) e.preventDefault();

        if (!repo1Input || !repo2Input) return;

        setLoading(true);
        setError(null);

        // Update URL
        setSearchParams({ r1: repo1Input, r2: repo2Input });

        try {
            const [r1, r2] = await Promise.all([
                fetchRepo(repo1Input),
                fetchRepo(repo2Input)
            ]);
            setData({ r1, r2 });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    // calculate winners
    const calculateWinners = () => {
        if (!data.r1 || !data.r2) return {};

        const winners = {};
        let r1Score = 0;
        let r2Score = 0;

        const compare = (key, inverse = false) => {
            if (data.r1[key] === data.r2[key]) return;
            // if inverse (e.g. issues), lower is better? 
            // actually for "Battle", usually bigger numbers = more activity/popularity. 
            // Let's stick to Bigger is Better for stars, forks, watchers.
            // For issues, it's ambiguous. Let's treat Open Issues as "Activity" -> Bigger wins? 
            // Or "Quality" -> Lower wins? Let's go with Bigger = More Popularity for now to simplify visuals.

            if (data.r1[key] > data.r2[key]) {
                winners[key] = data.r1.id;
                r1Score++;
            } else {
                winners[key] = data.r2.id;
                r2Score++;
            }
        };

        compare('stargazers_count', 'stars');
        compare('forks_count', 'forks');
        compare('open_issues_count', 'issues');
        compare('subscribers_count', 'watchers');
        compare('size');

        if (r1Score > r2Score) winners.overall = data.r1.id;
        else if (r2Score > r1Score) winners.overall = data.r2.id;

        return winners;
    };

    const winMap = calculateWinners();

    return (
        <div className="max-w-6xl mx-auto space-y-12 pb-20 animate-in fade-in duration-500">
            {/* Header */}
            <div className="text-center space-y-4 pt-8">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 font-bold uppercase tracking-wider text-sm mb-2">
                    <Trophy size={16} />
                    Repo Battle Arena
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-slate-100 tracking-tight">
                    Compare & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 text-glow">Conquer</span>
                </h1>
                <p className="text-slate-400 text-lg max-w-xl mx-auto">
                    Pit two repositories against each other to see which one reigns supreme in the open source arena.
                </p>
            </div>

            {/* Input Section */}
            <form onSubmit={handleCompare} className="glass-panel p-8 rounded-3xl max-w-4xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <div className="flex-1 w-full group relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-cyan-400" size={20} />
                        <input
                            type="text"
                            placeholder="Owner/Repo A (e.g. facebook/react)"
                            value={repo1Input}
                            onChange={e => setRepo1Input(e.target.value)}
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-all font-mono"
                        />
                    </div>
                    <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 text-slate-500 font-black italic">
                        VS
                    </div>
                    <div className="flex-1 w-full group relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-purple-400" size={20} />
                        <input
                            type="text"
                            placeholder="Owner/Repo B (e.g. vuejs/vue)"
                            value={repo2Input}
                            onChange={e => setRepo2Input(e.target.value)}
                            className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-4 pl-12 pr-4 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-500 transition-all font-mono"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading || !repo1Input || !repo2Input}
                        className="w-full md:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 text-white font-bold rounded-xl shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                    >
                        {loading ? 'Fighting...' : 'FIGHT!'}
                    </button>
                </div>
                {error && (
                    <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                        <AlertCircle size={20} />
                        <p>{error}</p>
                    </div>
                )}
            </form>

            {/* Results Arena */}
            {(data.r1 || data.r2) && (
                <div className="relative">
                    {/* VS divider for mobile */}
                    <div className="md:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-slate-800 border-4 border-slate-900 text-slate-500 font-black italic flex items-center justify-center">
                        VS
                    </div>

                    {/* Vertical Divider for desktop */}
                    <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-700 to-transparent"></div>

                    <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                        <RepoColumn repo={data.r1} winMap={winMap} />
                        <RepoColumn repo={data.r2} winMap={winMap} />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Compare;
