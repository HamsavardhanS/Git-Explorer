import { calculateHealthScore } from '../utils/health';

const HealthGauge = ({ repo }) => {
    const { score, grade, notes } = calculateHealthScore(repo);

    // Color logic
    let color = "text-red-500";
    let bg = "bg-red-500";
    if (score >= 80) { color = "text-emerald-400"; bg = "bg-emerald-500"; }
    else if (score >= 60) { color = "text-amber-400"; bg = "bg-amber-500"; }
    else if (score >= 40) { color = "text-orange-400"; bg = "bg-orange-500"; }

    const circumference = 2 * Math.PI * 40;
    const offset = circumference - (score / 100) * circumference;

    return (
        <div className="glass-card p-6 rounded-2xl flex items-center justify-between relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-32 h-32 ${bg} blur-[80px] opacity-20 transition-opacity group-hover:opacity-30`} />

            <div className="space-y-1 z-10">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">AI Health Score</h3>
                <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-black ${color}`}>{grade}</span>
                    <span className="text-slate-500 font-mono text-sm">/ 100</span>
                </div>
                <div className="flex gap-2 mt-2">
                    {notes.slice(0, 2).map((note, i) => (
                        <span key={i} className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                            {note}
                        </span>
                    ))}
                </div>
            </div>

            <div className="relative w-24 h-24 flex-shrink-0">
                {/* Background Ring */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-slate-800"
                    />
                    {/* Progress Ring */}
                    <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className={`${color} transition-all duration-1000 ease-out`}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-xl font-bold ${color}`}>{score}</span>
                </div>
            </div>
        </div>
    );
};

export default HealthGauge;
