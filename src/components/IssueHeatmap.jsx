import { useMemo } from 'react';
import Card from './Card';
import { Clock, AlertCircle, CheckCircle2, Calendar } from 'lucide-react';

const IssueHeatmap = ({ issues }) => {
    const stats = useMemo(() => {
        if (!issues || issues.length === 0) return null;

        let totalClosedTime = 0;
        let closedCount = 0;
        const heatMap = Array(7).fill(0).map(() => Array(24).fill(0));

        issues.forEach(issue => {
            const created = new Date(issue.created_at);
            const day = created.getDay(); // 0-6
            const hour = created.getHours(); // 0-23
            heatMap[day][hour]++;

            if (issue.state === 'closed' && issue.closed_at) {
                const closed = new Date(issue.closed_at);
                const diffMs = closed - created;
                totalClosedTime += diffMs;
                closedCount++;
            }
        });

        const avgCloseTimeHours = closedCount > 0 ? (totalClosedTime / closedCount) / (1000 * 60 * 60) : 0;
        const avgCloseTimeDays = avgCloseTimeHours / 24;

        // Find max activity for scaling colors
        let maxActivity = 0;
        heatMap.forEach(row => row.forEach(val => maxActivity = Math.max(maxActivity, val)));

        return { avgCloseTimeDays, heatMap, maxActivity, closedCount, total: issues.length };
    }, [issues]);

    if (!stats) return null;

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-red-500/10 rounded-lg text-red-400">
                        <AlertCircle size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs uppercase font-bold">Total Analyzed</p>
                        <p className="text-2xl font-bold text-slate-100">{stats.total}</p>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
                        <CheckCircle2 size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs uppercase font-bold">Closed Issues</p>
                        <p className="text-2xl font-bold text-slate-100">{stats.closedCount}</p>
                    </div>
                </div>
                <div className="glass-card p-4 rounded-xl flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-slate-400 text-xs uppercase font-bold">Avg Close Time</p>
                        <p className="text-2xl font-bold text-slate-100">
                            {stats.avgCloseTimeDays < 1
                                ? `${(stats.avgCloseTimeDays * 24).toFixed(1)} hrs`
                                : `${stats.avgCloseTimeDays.toFixed(1)} days`}
                        </p>
                    </div>
                </div>
            </div>

            <div className="glass-card p-6 rounded-2xl overflow-x-auto">
                <h3 className="text-lg font-semibold text-slate-100 mb-6 flex items-center gap-2">
                    <Calendar size={20} className="text-orange-400" />
                    Issue Activity Heatmap
                </h3>

                <div className="min-w-[600px]">
                    <div className="flex mb-2">
                        <div className="w-12 text-xs text-slate-500"></div>
                        {Array.from({ length: 12 }).map((_, i) => (
                            <div key={i} className="flex-1 text-center text-xs text-slate-500 font-mono">
                                {i * 2}:00
                            </div>
                        ))}
                    </div>

                    {days.map((day, dIndex) => (
                        <div key={day} className="flex items-center gap-2 mb-2">
                            <span className="w-12 text-xs font-bold text-slate-400 font-mono">{day}</span>
                            <div className="flex-1 grid grid-cols-24 gap-1">
                                {stats.heatMap[dIndex].map((count, hIndex) => {
                                    // Calculate opacity based on maxActivity
                                    const intensity = count > 0 ? Math.max(0.2, count / stats.maxActivity) : 0.05;
                                    return (
                                        <div
                                            key={hIndex}
                                            className="h-6 rounded-sm transition-all hover:scale-125 hover:z-10 relative group"
                                            style={{
                                                backgroundColor: count > 0 ? `rgba(249, 115, 22, ${intensity})` : 'rgba(30, 41, 59, 0.4)',
                                                border: count > 0 ? '1px solid rgba(249, 115, 22, 0.2)' : '1px solid transparent'
                                            }}
                                        >
                                            {count > 0 && (
                                                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-20 border border-slate-700">
                                                    {count} issues at {hIndex}:00
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IssueHeatmap;
