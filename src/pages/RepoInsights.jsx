import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
    Star,
    GitFork,
    Eye,
    Info,
    Clock,
    ArrowLeft,
    Users,
    BookOpen,
    GitBranch,
    Calendar,
    FileText,
    Activity,
    Pin,
    Share2,
    Globe,
    Package
} from 'lucide-react';
import {
    getRepository,
    getLanguages,
    getContributors,
    getCommitActivity,
    getRepoTree,
    getReadme,
    getFileContent,
    getIssues
} from '../api/github';
import StatsCard from '../components/StatsCard';
import LanguageChart from '../components/LanguageChart';
import CommitChart from '../components/CommitChart';
import FileExplorer from '../components/FileExplorer';
import Loading from '../components/Loading';
import MarkdownViewer from '../components/MarkdownViewer';
import CodeViewer from '../components/CodeViewer';
import HealthGauge from '../components/HealthGauge';
import useBookmarks from '../hooks/useBookmarks';
import IssueHeatmap from '../components/IssueHeatmap';
import DependencyGraph from '../components/DependencyGraph';
import ContributorGlobe from '../components/ContributorGlobe';
import { formatNumber, formatDate } from '../utils/format';

const RepoInsights = () => {
    const { owner, repo } = useParams();
    const navigate = useNavigate();
    const { isBookmarked, toggleBookmark } = useBookmarks();

    // Tab State for "Deep Drive" section
    const [activeTab, setActiveTab] = useState('code'); // code, issues, deps, globe

    const [data, setData] = useState({
        repo: null,
        languages: null,
        contributors: null,
        commits: null,
        tree: null,
        readme: null,
        issues: null
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Code Viewer State
    const [viewingFile, setViewingFile] = useState(null);
    const [fileContent, setFileContent] = useState(null);
    const [loadingFile, setLoadingFile] = useState(false);

    useEffect(() => {
        const fetchAllData = async () => {
            setLoading(true);
            setError(null);
            try {
                // Fetch basic repo info first
                const repoInfo = await getRepository(owner, repo);

                // Fetch everything else in parallel
                const [languages, contributors, commits, treeData, readmeContent, issues] = await Promise.all([
                    getLanguages(owner, repo),
                    getContributors(owner, repo),
                    getCommitActivity(owner, repo),
                    getRepoTree(owner, repo, repoInfo.default_branch),
                    getReadme(owner, repo).catch(() => null), // Allow readme to fail silently
                    getIssues(owner, repo).catch(() => []) // Allow issues to fail silently
                ]);

                setData({
                    repo: repoInfo,
                    languages,
                    contributors,
                    commits,
                    tree: treeData.tree,
                    readme: readmeContent,
                    issues
                });
            } catch (err) {
                console.error("Error fetching repo data:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, [owner, repo]);

    const handleFileClick = async (path) => {
        setViewingFile({ path, name: path.split('/').pop() });
        setLoadingFile(true);
        try {
            const content = await getFileContent(owner, repo, path);
            setFileContent(content);
        } catch (err) {
            console.error("Failed to load file:", err);
            setFileContent("// Error loading file content");
        } finally {
            setLoadingFile(false);
        }
    };

    const closeFileViewer = () => {
        setViewingFile(null);
        setFileContent(null);
    };

    const handleCopyUrl = () => {
        navigator.clipboard.writeText(window.location.href);
        // Could act as a "Share" toast
        alert("URL copied to clipboard!");
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto space-y-8 pt-10">
                <div className="flex items-center gap-4 animate-pulse">
                    <div className="w-16 h-16 bg-slate-800/50 rounded-2xl glass-card" />
                    <div className="space-y-3">
                        <div className="h-8 w-64 bg-slate-800/50 rounded glass-card" />
                        <div className="h-5 w-40 bg-slate-800/50 rounded glass-card" />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map(i => <Loading key={i} type="card" />)}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Loading type="card" />
                    <Loading type="card" />
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-2xl mx-auto text-center py-20 px-4">
                <div className="bg-red-500/5 border border-red-500/10 rounded-3xl p-10 backdrop-blur-xl">
                    <Info className="mx-auto text-red-400 mb-6 drop-shadow-lg" size={48} />
                    <h2 className="text-3xl font-bold text-slate-100 mb-4">Something went wrong</h2>
                    <p className="text-slate-400 mb-8 text-lg">{error}</p>
                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-slate-800/80 hover:bg-slate-700 text-slate-100 rounded-xl transition-all border border-slate-700 hover:border-slate-500"
                    >
                        <ArrowLeft size={18} />
                        Return to Base
                    </Link>
                </div>
            </div>
        );
    }

    const { repo: repoInfo, languages, contributors, commits, tree, readme, issues } = data;
    const bookmarked = isBookmarked(repoInfo.id);

    return (
        <div className="max-w-7xl mx-auto space-y-8 pb-12 animate-in fade-in duration-500">
            {/* Navigation & Header */}
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="space-y-6">
                    <button
                        onClick={() => navigate(-1)}
                        className="text-sm text-slate-400 hover:text-cyan-300 flex items-center gap-2 px-4 py-2 bg-slate-900/40 hover:bg-slate-800/60 rounded-full border border-slate-800 transition-all group"
                    >
                        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Search
                    </button>

                    <div className="flex items-start gap-6">
                        <img
                            src={repoInfo.owner.avatar_url}
                            alt={repoInfo.owner.login}
                            className="w-20 h-20 rounded-2xl border border-white/10 shadow-2xl"
                        />
                        <div className="space-y-2">
                            <div className="flex items-center gap-4 flex-wrap">
                                <h1 className="text-4xl md:text-5xl font-extrabold text-slate-100 tracking-tight">
                                    {repoInfo.name}
                                </h1>
                                <span className={`px-4 py-1.5 text-xs font-bold rounded-full border uppercase tracking-wider
                                    ${repoInfo.visibility === 'public'
                                        ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'
                                        : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                                    }`}>
                                    {repoInfo.visibility}
                                </span>
                            </div>
                            <Link to={`/user/${repoInfo.owner.login}`} className="text-xl text-slate-400 hover:text-cyan-300 transition-colors flex items-center gap-2">
                                @{repoInfo.owner.login}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => toggleBookmark(repoInfo)}
                        className={`p-3 rounded-xl transition-all border ${bookmarked ? 'bg-purple-500/20 border-purple-500/50 text-purple-400' : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:text-white'}`}
                        title={bookmarked ? "Remove from bookmarks" : "Add to bookmarks"}
                    >
                        <Pin size={20} className={bookmarked ? "fill-current" : ""} />
                    </button>
                    <button
                        onClick={handleCopyUrl}
                        className="p-3 bg-slate-800/50 hover:bg-slate-700 text-slate-400 hover:text-white rounded-xl transition-all border border-slate-700"
                        title="Share Repository"
                    >
                        <Share2 size={20} />
                    </button>
                    <a
                        href={repoInfo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-white text-slate-900 font-bold rounded-xl transition-all hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/20"
                    >
                        <BookOpen size={20} />
                        View on GitHub
                    </a>
                </div>
            </div>

            {/* Description */}
            {repoInfo.description && (
                <div className="glass-panel p-6 rounded-2xl">
                    <p className="text-slate-300 text-lg leading-relaxed">
                        {repoInfo.description}
                    </p>
                </div>
            )}

            {/* Stats Overview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatsCard
                    icon={Star}
                    label="Stars"
                    value={formatNumber(repoInfo.stargazers_count)}
                    colorString="text-amber-400"
                />
                <StatsCard
                    icon={GitFork}
                    label="Forks"
                    value={formatNumber(repoInfo.forks_count)}
                    colorString="text-blue-400"
                />
                <StatsCard
                    icon={Users}
                    label="Open Issues"
                    value={formatNumber(repoInfo.open_issues_count)}
                    colorString="text-emerald-400"
                />
                <StatsCard
                    icon={Eye}
                    label="Watchers"
                    value={formatNumber(repoInfo.subscribers_count)}
                    colorString="text-purple-400"
                />
            </div>

            {/* Main Insights Content */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                <LanguageChart languages={languages} />
                <CommitChart activity={commits} />
            </div>

            {/* Deep Insight Tabs */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 border-b border-slate-800 pb-1 overflow-x-auto">
                    {[
                        { id: 'code', label: 'Source Explorer', icon: Activity },
                        { id: 'issues', label: 'Issue Intelligence', icon: Info },
                        { id: 'deps', label: 'Dependency Galaxy', icon: Package },
                        { id: 'globe', label: 'Contributor Map', icon: Globe }
                    ].map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-t-xl font-medium transition-all ${activeTab === tab.id
                                    ? 'bg-slate-900/50 text-cyan-400 border-b-2 border-cyan-500'
                                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
                                }`}
                        >
                            <tab.icon size={18} />
                            <span className="whitespace-nowrap">{tab.label}</span>
                        </button>
                    ))}
                </div>

                <div className="min-h-[400px]">
                    {activeTab === 'code' && (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start animate-in fade-in duration-300">
                            <div className="lg:col-span-2 space-y-4">
                                {readme && (
                                    <>
                                        <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                                            <FileText className="text-cyan-400" />
                                            README.md
                                        </h3>
                                        <MarkdownViewer content={readme} />
                                    </>
                                )}
                                <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2 mt-8">
                                    <Activity className="text-blue-400" />
                                    File Tree
                                </h3>
                                <FileExplorer tree={tree} onFileClick={handleFileClick} />
                            </div>

                            <div className="space-y-6">
                                <HealthGauge repo={repoInfo} />
                                <div className="glass-card p-6 rounded-2xl space-y-4">
                                    <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                                        <Users size={20} className="text-cyan-400" />
                                        Top Contributors
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {contributors.map(user => (
                                            <Link
                                                key={user.id}
                                                to={`/user/${user.login}`}
                                                title={`${user.login} (${user.contributions} contributions)`}
                                                className="relative transition-transform hover:scale-110 hover:z-10"
                                            >
                                                <img
                                                    src={user.avatar_url}
                                                    alt={user.login}
                                                    className="w-10 h-10 rounded-full border-2 border-slate-800 hover:border-cyan-400 transition-colors"
                                                />
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Meta Info */}
                                <div className="glass-card p-6 rounded-2xl space-y-5">
                                    <h3 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                                        <Info size={20} className="text-cyan-400" />
                                        Repository Details
                                    </h3>

                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between group">
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <GitBranch size={16} />
                                                <span>Default Branch</span>
                                            </div>
                                            <span className="text-cyan-300 font-mono bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20 text-xs shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                                                {repoInfo.default_branch}
                                            </span>
                                        </div>
                                        <div className="h-px bg-white/5" />
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <Calendar size={16} />
                                                <span>Created</span>
                                            </div>
                                            <span className="text-slate-200 text-sm font-medium">{formatDate(repoInfo.created_at)}</span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-slate-400">
                                                <Clock size={16} />
                                                <span>Last Updated</span>
                                            </div>
                                            <span className="text-slate-200 text-sm font-medium">{formatDate(repoInfo.updated_at)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'issues' && <IssueHeatmap issues={issues} />}
                    {activeTab === 'deps' && <DependencyGraph owner={owner} repo={repo} />}
                    {activeTab === 'globe' && <ContributorGlobe owner={owner} repo={repo} />}
                </div>
            </div>

            {/* Code Viewer Modal */}
            {viewingFile && (
                <CodeViewer
                    content={loadingFile ? "Loading..." : fileContent}
                    fileName={viewingFile.name}
                    language={viewingFile.name.split('.').pop()} // simple ext detection
                    onClose={closeFileViewer}
                />
            )}
        </div>
    );
};

export default RepoInsights;
