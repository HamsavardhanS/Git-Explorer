import ReactMarkdown from 'react-markdown';
import rehypeRaw from 'rehype-raw';
import rehypeHighlight from 'rehype-highlight';
import 'highlight.js/styles/github-dark.css'; // or another dark theme
import Card from './Card';
import MermaidRenderer from './MermaidRenderer';

const MarkdownViewer = ({ content, className = "" }) => {
    // Viewer for README content
    return (
        <Card className={`p-8 overflow-hidden ${className}`}>
            <div className="prose prose-invert max-w-none prose-pre:bg-slate-950/50 prose-pre:border prose-pre:border-slate-800 prose-img:rounded-xl">
                <ReactMarkdown
                    rehypePlugins={[rehypeRaw, rehypeHighlight]}
                    components={{
                        a: ({ node, ...props }) => <a {...props} className="text-cyan-400 hover:underline" target="_blank" rel="noopener noreferrer" />,
                        img: ({ node, ...props }) => <img {...props} className="max-w-full h-auto shadow-lg border border-slate-800" loading="lazy" />,
                        code: ({ node, inline, className, children, ...props }) => {
                            const match = /language-(\w+)/.exec(className || '');
                            if (!inline && match && match[1] === 'mermaid') {
                                return <MermaidRenderer chart={String(children).replace(/\n$/, '')} />;
                            }
                            return <code className={className} {...props}>{children}</code>;
                        }
                    }}
                >
                    {content}
                </ReactMarkdown>
            </div>
        </Card>
    );
};

export default MarkdownViewer;
