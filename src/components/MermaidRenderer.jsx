import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

const MermaidRenderer = ({ chart }) => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            mermaid.mermaidAPI.initialize({
                startOnLoad: false,
                theme: 'dark',
                securityLevel: 'loose',
                themeVariables: {
                    fontFamily: 'Outfit, sans-serif',
                    primaryColor: '#3b82f6',
                    primaryTextColor: '#fff',
                    primaryBorderColor: '#fff',
                    lineColor: '#94a3b8',
                    secondaryColor: '#006100',
                    tertiaryColor: '#fff'
                }
            });

            // Render the diagram
            mermaid.mermaidAPI.render(`mermaid-${Date.now()}`, chart).then(({ svg }) => {
                if (ref.current) {
                    ref.current.innerHTML = svg;
                }
            });
        }
    }, [chart]);

    return (
        <div className="flex justify-center p-4 bg-slate-900/50 rounded-xl border border-slate-800 my-4 overflow-x-auto">
            <div ref={ref} className="mermaid-chart" />
        </div>
    );
};

export default MermaidRenderer;
