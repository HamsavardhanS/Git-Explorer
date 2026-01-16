import { useEffect, useState, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { getFileContent } from '../api/github';
import { Package, AlertCircle } from 'lucide-react';

const DependencyGraph = ({ owner, repo }) => {
    const [graphData, setGraphData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const containerRef = useRef();

    useEffect(() => {
        const fetchDependencies = async () => {
            setLoading(true);
            try {
                // Try to find package.json
                const content = await getFileContent(owner, repo, 'package.json');
                if (!content) {
                    setError("No package.json found");
                    return;
                }

                // Parse content (it comes as string in current API impl)
                const pkg = JSON.parse(content);

                const nodes = [{ id: pkg.name || repo, group: 1, val: 20 }];
                const links = [];

                const addDeps = (deps, group) => {
                    if (!deps) return;
                    Object.keys(deps).forEach(dep => {
                        nodes.push({ id: dep, group, val: 5 });
                        links.push({ source: pkg.name || repo, target: dep });
                    });
                };

                addDeps(pkg.dependencies, 2);
                addDeps(pkg.devDependencies, 3);

                setGraphData({ nodes, links });
            } catch (err) {
                console.warn("Dependency parsing failed:", err);
                setError("Could not parse dependencies (Is this a JS repo?)");
            } finally {
                setLoading(false);
            }
        };

        fetchDependencies();
    }, [owner, repo]);

    if (loading) return <div className="h-64 flex items-center justify-center text-slate-500 animate-pulse">Scanning dependencies...</div>;

    if (error || !graphData) {
        return (
            <div className="h-64 flex flex-col items-center justify-center text-slate-500 gap-2 border border-slate-800/50 rounded-xl bg-slate-900/20">
                <Package size={24} className="opacity-50" />
                <span className="text-sm">{error || "No dependencies visualizable"}</span>
            </div>
        );
    }

    return (
        <div className="h-[400px] bg-slate-900 rounded-xl overflow-hidden border border-slate-800/50 relative" ref={containerRef}>
            <div className="absolute top-4 left-4 z-10 bg-slate-900/80 px-3 py-1 rounded-full text-xs font-mono text-slate-400 border border-slate-700">
                {graphData.nodes.length - 1} Dependencies
            </div>
            <ForceGraph2D
                graphData={graphData}
                width={containerRef.current ? containerRef.current.offsetWidth : 800} // Basic responsive hack, ResizeObserver better in prod
                height={400}
                backgroundColor="#0f172a"
                nodeAutoColorBy="group"
                nodeLabel="id"
                linkColor={() => 'rgba(148, 163, 184, 0.2)'}
                nodeRelSize={6}
            />
        </div>
    );
};

export default DependencyGraph;
