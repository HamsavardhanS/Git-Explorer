import { useState, useEffect } from 'react';
import { Search, Sparkles, TrendingUp, Command } from 'lucide-react';
import { useDebounce } from '../hooks/useDebounce';
import { searchRepositories } from '../api/github';
import RepoCard from '../components/RepoCard';
import Loading from '../components/Loading';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const debouncedSearchTerm = useDebounce(searchTerm, 500);

    useEffect(() => {
        const fetchRepos = async () => {
            if (!debouncedSearchTerm) {
                setResults([]);
                setHasSearched(false);
                return;
            }

            setLoading(true);
            setError(null);
            setHasSearched(true);

            try {
                const data = await searchRepositories(debouncedSearchTerm);
                setResults(data.items || []);
            } catch (err) {
                setError(err.message);
                setResults([]);
            } finally {
                setLoading(false);
            }
        };

        fetchRepos();
    }, [debouncedSearchTerm]);

    return (
        <div className="max-w-6xl mx-auto space-y-16">
            {/* Hero Section */}
            <div className="text-center space-y-8 pt-10 relative">

                {/* Decorative background elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/20 rounded-full blur-[100px] -z-10 pointer-events-none" />

                <div className="space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/50 border border-blue-500/20 text-blue-300 text-sm font-medium mb-4 backdrop-blur-sm">
                        <Sparkles size={14} />
                        <span>Discover open source excellence</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-tight">
                        <span className="block text-slate-100 drop-shadow-sm">Analyze.</span>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-300 text-glow">
                            Understand.
                        </span>
                    </h1>

                    <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                        Instant, deep insights for any GitHub repository. <br />
                        Health metrics, activity patterns, and structure visualization.
                    </p>
                </div>

                {/* Search Input */}
                <div className="max-w-2xl mx-auto relative group z-20">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
                    <div className="relative flex items-center glass-panel rounded-2xl border-white/10 group-focus-within:border-cyan-500/50 transition-all duration-300">
                        <Search className="ml-5 text-slate-400 group-focus-within:text-cyan-400 transition-colors" size={24} />
                        <input
                            type="text"
                            placeholder="Search repositories (e.g., 'facebook/react')..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-transparent px-5 py-5 text-xl text-slate-100 placeholder:text-slate-500 focus:outline-none font-medium"
                            autoFocus
                        />
                        {loading && <div className="mr-5"><Loading /></div>}
                        {!loading && !searchTerm && (
                            <div className="mr-4 hidden md:flex items-center gap-1 px-2 py-1 bg-slate-800/50 rounded text-xs text-slate-500 font-mono border border-white/5">
                                <Command size={10} />
                                <span>K</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Results Section */}
            <div className="space-y-8 min-h-[300px]">
                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-200 px-6 py-4 rounded-xl text-center backdrop-blur-sm">
                        {error === "Not Found" ? "No results found." : `Error: ${error}`}
                    </div>
                )}

                {!loading && hasSearched && results.length === 0 && !error && (
                    <div className="text-center py-20 text-slate-500 flex flex-col items-center gap-4">
                        <div className="p-4 bg-slate-900/50 rounded-full border border-slate-800">
                            <Search size={32} className="opacity-50" />
                        </div>
                        <div>
                            <p className="text-xl font-medium text-slate-400">No repositories found</p>
                            <p className="text-sm mt-1">Try a different keyword or check the spelling.</p>
                        </div>
                    </div>
                )}

                {!hasSearched && (
                    <div className="text-center py-10 opacity-80">
                        <p className="text-sm text-slate-500 mb-6 uppercase tracking-wider font-semibold">Popular Repositories</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                            {['facebook/react', 'vuejs/core', 'tailwindlabs/tailwindcss'].map(example => (
                                <button
                                    key={example}
                                    onClick={() => setSearchTerm(example)}
                                    className="p-4 rounded-xl glass-card text-slate-400 hover:text-cyan-300 text-left flex items-center justify-between group"
                                >
                                    <span className="font-mono text-sm">{example}</span>
                                    <TrendingUp size={16} className="opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {results.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        {results.map((repo) => (
                            <RepoCard key={repo.id} repo={repo} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
