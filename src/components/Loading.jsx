const Loading = ({ type = "spinner" }) => {
    if (type === "card") {
        return (
            <div className="glass-card w-full h-48 rounded-2xl animate-pulse bg-slate-800/40 border-slate-700/30" />
        )
    }

    if (type === "text") {
        return (
            <div className="h-4 w-32 bg-slate-700/50 rounded animate-pulse" />
        )
    }

    return (
        <div className="flex justify-center items-center p-8">
            <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/30 blur-xl rounded-full animate-pulse"></div>
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.3)]"></div>
            </div>
        </div>
    );
};

export default Loading;
