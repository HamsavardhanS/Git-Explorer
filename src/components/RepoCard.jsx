import { Star, GitFork, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from './Card';
import { formatNumber, formatDate } from '../utils/format';

const RepoCard = ({ repo }) => {
    return (
        <Link to={`/repo/${repo.owner.login}/${repo.name}`} className="block h-full">
            <Card className="h-full p-6 group hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start justify-between relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <img
                            src={repo.owner.avatar_url}
                            alt={repo.owner.login}
                            className="w-10 h-10 rounded-full border border-slate-700/50 group-hover:border-cyan-500/50 transition-colors"
                        />
                        <div className="min-w-0">
                            <h3 className="font-bold text-lg text-slate-100 truncate group-hover:text-cyan-300 transition-colors">
                                {repo.name}
                            </h3>
                            <p className="text-sm text-slate-400 truncate">
                                @{repo.owner.login}
                            </p>
                        </div>
                    </div>
                </div>

                <p className="text-slate-400 text-sm mb-6 line-clamp-2 h-10 relative z-10 group-hover:text-slate-300 transition-colors">
                    {repo.description || "No description available"}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-500 mt-auto relative z-10 group-hover:text-slate-400 transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <Star size={14} className="group-hover:text-amber-400 transition-colors" />
                            <span>{formatNumber(repo.stargazers_count)}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <GitFork size={14} className="group-hover:text-blue-400 transition-colors" />
                            <span>{formatNumber(repo.forks_count)}</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {repo.language && (
                            <span className="flex items-center gap-1.5 px-2 py-0.5 bg-slate-800/50 rounded-full border border-slate-700/50">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                                {repo.language}
                            </span>
                        )}
                        <span className="flex items-center gap-1" title={`Updated ${formatDate(repo.updated_at)}`}>
                            <Clock size={12} />
                            {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                    </div>
                </div>
            </Card>
        </Link>
    );
};

export default RepoCard;
