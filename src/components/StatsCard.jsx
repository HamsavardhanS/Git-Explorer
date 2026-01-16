import Card from './Card';

const colorStyles = {
    blue: {
        icon: "text-blue-400 group-hover:border-blue-500/50 group-hover:shadow-blue-500/20",
        glow: "group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]"
    },
    amber: {
        icon: "text-amber-400 group-hover:border-amber-500/50 group-hover:shadow-amber-500/20",
        glow: "group-hover:shadow-[0_0_15px_rgba(251,191,36,0.4)]"
    },
    emerald: {
        icon: "text-emerald-400 group-hover:border-emerald-500/50 group-hover:shadow-emerald-500/20",
        glow: "group-hover:shadow-[0_0_15px_rgba(52,211,153,0.4)]"
    },
    purple: {
        icon: "text-purple-400 group-hover:border-purple-500/50 group-hover:shadow-purple-500/20",
        glow: "group-hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]"
    }
};

const StatsCard = ({ icon: Icon, label, value, color = "blue" }) => {
    const styles = colorStyles[color] || colorStyles.blue;

    return (
        <Card className="p-5 flex items-center gap-5 group hover:bg-slate-800/60 transition-colors">
            <div className={`
                p-3.5 rounded-xl border transition-all duration-300 group-hover:scale-110 shadow-lg
                bg-slate-900/80 border-slate-700/50 
                ${styles.icon}
            `}>
                <Icon size={26} />
            </div>
            <div>
                <p className="text-slate-400 text-sm font-medium mb-0.5">{label}</p>
                <p className={`text-2xl font-bold text-slate-100 tracking-tight transition-all pb-1 ${styles.glow}`}>
                    {value}
                </p>
            </div>
        </Card>
    );
};

export default StatsCard;
