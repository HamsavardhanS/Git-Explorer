import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    Users,
    MapPin,
    Link as LinkIcon,
    Twitter,
    Building,
    Calendar,
    ArrowLeft,
    Star,
    GitFork,
    Book
} from 'lucide-react';
import { getUserDetails, getUserRepos } from '../api/github';
import Loading from '../components/Loading';
import StatsCard from '../components/StatsCard';
import RepoCard from '../components/RepoCard';
import { formatDate, formatNumber } from '../utils/format';

const UserProfile = () => {
    const { username } = useParams();
    const navigate = useNavigate();
    const [data, setData] = useState({ user: null, repos: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const [user, repos] = await Promise.all([
                    getUserDetails(username),
                    getUserRepos(username)
                ]);
                setData({ user, repos });
            } catch (err) {
                console.error("Error fetching user data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [username]);

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto space-y-8 pt-10">
                <div className="flex items-center gap-6 animate-pulse">
                    <div className="w-32 h-32 bg-slate-800/50 rounded-full glass-card" />
                    <div className="space-y-4">
                        <div className="h-10 w-64 bg-slate-800/50 rounded glass-card" />
                        <div className="h-6 w-40 bg-slate-800/50 rounded glass-card" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => <Loading key={i} type="card" />)}
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20 px-4">
                <div className="glass-panel p-10 rounded-3xl">
                    <h2 className="text-3xl font-bold text-slate-100 mb-4">User not found</h2>
                    <p className="text-slate-400 mb-8">{error}</p>
                    <button
                        onClick={() => navigate(-1)}
                        className="px-6 py-2 bg-slate-800 rounded-lg text-slate-100 hover:bg-slate-700"
                    >
                        Go Back
                    </button>
                </div>
            </div>
        );
    }

    const { user, repos } = data;

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
            <button
                onClick={() => navigate(-1)}
                className="text-sm text-slate-400 hover:text-cyan-300 flex items-center gap-2 px-4 py-2 bg-slate-900/40 hover:bg-slate-800/60 rounded-full border border-slate-800 transition-all group w-fit"
            >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back
            </button>

            {/* Profile Header */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600/20 to-purple-600/20" />

                <div className="relative flex flex-col md:flex-row items-center md:items-end gap-8 mt-10">
                    <img
                        src={user.avatar_url}
                        alt={user.login}
                        className="w-40 h-40 rounded-full border-4 border-slate-900 shadow-2xl bg-slate-800"
                    />
                    <div className="flex-1 text-center md:text-left space-y-2 pb-2">
                        <h1 className="text-4xl font-extrabold text-slate-100">{user.name || user.login}</h1>
                        <p className="text-xl text-slate-400">@{user.login}</p>
                        {user.bio && <p className="text-slate-300 max-w-2xl leading-relaxed mt-4">{user.bio}</p>}
                    </div>
                    <div className="flex flex-col gap-3 min-w-[200px]">
                        <a
                            href={user.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-slate-100 hover:bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-center transition-all hover:scale-105 shadow-lg shadow-cyan-500/10"
                        >
                            Follow on GitHub
                        </a>
                        <div className="flex justify-center gap-4 text-slate-400 pt-2">
                            <div className="text-center">
                                <span className="block text-xl font-bold text-slate-100">{formatNumber(user.followers)}</span>
                                <span className="text-xs uppercase tracking-wider">Followers</span>
                            </div>
                            <div className="text-center">
                                <span className="block text-xl font-bold text-slate-100">{formatNumber(user.following)}</span>
                                <span className="text-xs uppercase tracking-wider">Following</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Social/Loc Details */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mt-8 pt-8 border-t border-white/5 text-slate-400">
                    {user.location && (
                        <div className="flex items-center gap-2">
                            <MapPin size={18} className="text-cyan-400" />
                            <span>{user.location}</span>
                        </div>
                    )}
                    {user.company && (
                        <div className="flex items-center gap-2">
                            <Building size={18} className="text-purple-400" />
                            <span>{user.company}</span>
                        </div>
                    )}
                    {user.blog && (
                        <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
                            <LinkIcon size={18} className="text-blue-400" />
                            <span>{user.blog}</span>
                        </a>
                    )}
                    {user.twitter_username && (
                        <a href={`https://twitter.com/${user.twitter_username}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
                            <Twitter size={18} className="text-sky-400" />
                            <span>@{user.twitter_username}</span>
                        </a>
                    )}
                    <div className="flex items-center gap-2">
                        <Calendar size={18} className="text-emerald-400" />
                        <span>Joined {formatDate(user.created_at)}</span>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sidebar Stats */}
                <div className="space-y-6">
                    <StatsCard icon={Book} label="Public Repositories" value={user.public_repos} colorString="text-blue-400" />
                    <StatsCard icon={GitFork} label="Public Gists" value={user.public_gists} colorString="text-purple-400" />

                    {/* Simulated calculated stats (since api doesn't give total stars easily without paginating all repos) */}
                    <div className="glass-card p-6 rounded-2xl">
                        <h3 className="text-lg font-semibold text-slate-100 mb-4 flex items-center gap-2">
                            <Star size={20} className="text-amber-400" />
                            Top Languages
                        </h3>
                        <div className="space-y-3">
                            {/* Only showing logic from the fetched top 10 repos */}
                            {Array.from(new Set(repos.map(r => r.language).filter(Boolean))).slice(0, 5).map(lang => (
                                <div key={lang} className="flex items-center justify-between text-sm">
                                    <span className="text-slate-300">{lang}</span>
                                    <div className="h-1.5 w-24 bg-slate-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-cyan-500/50 w-[70%]" /> {/* Dummy width for visual */}
                                    </div>
                                </div>
                            ))}
                            {repos.length === 0 && <span className="text-slate-500 text-sm">No repositories found.</span>}
                        </div>
                    </div>
                </div>

                {/* Main Repo List */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
                        <Book className="text-cyan-400" />
                        Latest Repositories
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {repos.map(repo => (
                            <RepoCard key={repo.id} repo={repo} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
