import { useState } from 'react';
import {
    Folder, File, ChevronRight, ChevronDown,
    FileCode, FileJson, FileImage, FileText
} from 'lucide-react';
import Card from './Card';

const getFileIcon = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    switch (ext) {
        case 'js':
        case 'jsx':
        case 'ts':
        case 'tsx':
            return <FileCode size={16} className="ml-5 text-yellow-400" />;
        case 'css':
        case 'scss':
        case 'less':
            return <FileCode size={16} className="ml-5 text-blue-400" />;
        case 'html':
            return <FileCode size={16} className="ml-5 text-orange-400" />;
        case 'json':
        case 'yml':
        case 'yaml':
            return <FileJson size={16} className="ml-5 text-emerald-400" />;
        case 'png':
        case 'jpg':
        case 'jpeg':
        case 'gif':
        case 'svg':
        case 'ico':
            return <FileImage size={16} className="ml-5 text-purple-400" />;
        case 'md':
        case 'txt':
        case 'gitignore':
            return <FileText size={16} className="ml-5 text-slate-400" />;
        default:
            return <File size={16} className="ml-5 text-slate-500" />;
    }
};

const FileExplorer = ({ tree, onFileClick }) => {
    const [expandedFolders, setExpandedFolders] = useState({ 'root': true });

    // Build hierarchy from flat tree
    const root = { name: 'root', type: 'tree', children: {} };

    tree.forEach(item => {
        const parts = item.path.split('/');
        let current = root;

        parts.forEach((part, index) => {
            if (!current.children[part]) {
                current.children[part] = {
                    name: part,
                    type: index === parts.length - 1 ? item.type : 'tree',
                    path: parts.slice(0, index + 1).join('/'),
                    children: {}
                };
            }
            current = current.children[part];
        });
    });

    const toggleFolder = (path) => {
        setExpandedFolders(prev => ({
            ...prev,
            [path]: !prev[path]
        }));
    };

    const renderTree = (node, path = '', depth = 0) => {
        const isExpanded = expandedFolders[path];
        const children = Object.values(node.children).sort((a, b) => {
            if (a.type === b.type) return a.name.localeCompare(b.name);
            return a.type === 'tree' ? -1 : 1;
        });

        if (node.name === 'root') {
            return (
                <div className="space-y-1">
                    {children.map(child => renderTree(child, child.path, depth))}
                </div>
            );
        }

        return (
            <div key={path} className="select-none">
                <div
                    className={`flex items-center gap-2 py-1 px-2 rounded-md transition-all cursor-pointer border border-transparent ${node.type === 'tree'
                        ? 'hover:bg-slate-800/60 hover:border-slate-700/50'
                        : 'hover:bg-slate-800/40 hover:border-slate-700/30'
                        }`}
                    style={{ paddingLeft: `${depth * 1.25 + 0.5}rem` }}
                    onClick={() => {
                        if (node.type === 'tree') {
                            toggleFolder(path);
                        } else {
                            if (onFileClick) onFileClick(path); // assuming path is the full path from root
                        }
                    }}
                >
                    {node.type === 'tree' ? (
                        <>
                            {isExpanded ? <ChevronDown size={14} className="text-slate-500" /> : <ChevronRight size={14} className="text-slate-500" />}
                            <Folder size={16} className="text-blue-400 fill-blue-400/20" />
                        </>
                    ) : (
                        getFileIcon(node.name)
                    )}
                    <span className={`text-sm tracking-tight ${node.type === 'tree' ? 'text-slate-200 font-medium' : 'text-slate-400 group-hover:text-slate-300'}`}>
                        {node.name}
                    </span>
                </div>
                {node.type === 'tree' && isExpanded && (
                    <div className="mt-1 relative">
                        {/* Optional vertical guide line */}
                        <div className="absolute left-[calc(1.25rem_*_var(--depth)_+_0.75rem)] top-0 bottom-0 w-px bg-slate-800/50" style={{ '--depth': depth }}></div>
                        {children.map(child => renderTree(child, child.path, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <Card className="p-6 flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-200">Files</h3>
                <span className="text-xs text-slate-500 font-mono">root</span>
            </div>

            <div className="bg-slate-900/30 rounded-lg p-2 border border-slate-700/30 max-h-[600px] overflow-y-auto custom-scrollbar">
                {renderTree(root)}
            </div>
        </Card>
    );
};

export default FileExplorer;
