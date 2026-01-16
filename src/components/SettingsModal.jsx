import { useState } from 'react';
import { X, Key, ShieldCheck } from 'lucide-react';

const SettingsModal = ({ onClose }) => {
    const [token, setToken] = useState(localStorage.getItem('github_token') || '');
    const [saved, setSaved] = useState(false);

    const handleSave = (e) => {
        e.preventDefault();
        if (token.trim()) {
            localStorage.setItem('github_token', token.trim());
        } else {
            localStorage.removeItem('github_token');
        }
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            onClose();
            // Force reload to apply new token limits immediately if they were blocked
            window.location.reload();
        }, 1000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="p-8 space-y-6">
                    <div className="flex flex-col items-center text-center space-y-2">
                        <div className="p-4 bg-purple-500/10 rounded-full border border-purple-500/20 text-purple-400 mb-2">
                            <Key size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-100">API Access Token</h2>
                        <p className="text-slate-400 text-sm">
                            Add a GitHub Personal Access Token to bypass rate limits (60/hr → 5000/hr).
                        </p>
                    </div>

                    <form onSubmit={handleSave} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                                Personal Access Token (Classic)
                            </label>
                            <input
                                type="password"
                                value={token}
                                onChange={(e) => setToken(e.target.value)}
                                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-purple-500 transition-colors font-mono text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className={`w-full py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2
                                ${saved
                                    ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20'
                                    : 'bg-slate-100 hover:bg-white text-slate-900'
                                }`}
                        >
                            {saved ? (
                                <>
                                    <ShieldCheck size={20} />
                                    Saved Securely
                                </>
                            ) : (
                                "Save Token"
                            )}
                        </button>
                    </form>

                    <div className="text-xs text-slate-500 text-center leading-relaxed">
                        <p>Tokens are stored in your browser's LocalStorage.</p>
                        <p>Only "public_repo" scope is needed (or no scope for public data).</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsModal;
