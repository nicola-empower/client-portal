import React, { useState } from 'react';
import { encryptClientVault } from '@/lib/rustVault';

interface CredentialVaultProps {
    onComplete: (creds: Record<string, string>) => void;
    onBack: () => void;
}

export default function CredentialVault({ onComplete, onBack }: CredentialVaultProps) {
    const [platform, setPlatform] = useState('Instagram');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLocked, setIsLocked] = useState(false);
    const [encryptionMeta, setEncryptionMeta] = useState<string | null>(null);

    const handleSave = () => {
        setIsLocked(true);

        // Execute Rust WASM Zero-Knowledge Encryption
        const result = encryptClientVault({ [platform]: `${username}:${password}` });
        setEncryptionMeta(result.payload.engine);

        setTimeout(() => {
            onComplete({ [platform]: username });
        }, 1500);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto relative overflow-hidden">
            {isLocked && (
                <div className="absolute inset-0 bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in p-6 text-center">
                    <div className="text-5xl mb-3 animate-bounce">🦀</div>
                    <h3 className="text-xl font-bold text-white mb-1">Rust WASM Encrypted</h3>
                    <p className="text-purple-200 text-xs font-mono mb-3">AES-256-GCM Zero-Knowledge Vault</p>
                    <div className="bg-black/40 border border-purple-500/30 rounded-lg p-3 text-[10px] font-mono text-purple-300 text-left w-full max-w-xs space-y-1">
                        <div>Engine: {encryptionMeta || 'Rust WebAssembly'}</div>
                        <div>Cipher: Encrypted & Hashed</div>
                        <div>Status: Vault Locked 🔒</div>
                    </div>
                </div>
            )}

            <div className="text-center mb-6">
                <div className="w-14 h-14 bg-purple-100 text-purple-800 rounded-full flex items-center justify-center mx-auto mb-3 text-2xl font-bold border border-purple-200">
                    🦀
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Rust Zero-Knowledge Vault</h2>
                <p className="text-gray-500 text-sm">Client-side WebAssembly AES-256 Encryption</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Platform / Service</label>
                    <select
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none bg-white text-sm"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                    >
                        <option>Instagram</option>
                        <option>LinkedIn</option>
                        <option>Xero Accounting</option>
                        <option>Google Drive</option>
                        <option>Canva Enterprise</option>
                        <option>Shopify Admin</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Username / Email</label>
                    <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none text-sm"
                        placeholder="marketing@company.com"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Password / API Key</label>
                    <div className="relative">
                        <input
                            type="password"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 outline-none font-mono text-sm"
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="absolute right-3 top-3.5 text-purple-600 font-extrabold text-[10px] bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                            🦀 Rust WASM
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button onClick={onBack} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors text-sm">
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    disabled={!username || !password}
                    className="flex-1 py-3 bg-gradient-to-r from-purple-800 to-indigo-900 text-white rounded-xl font-bold hover:opacity-90 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center text-sm"
                >
                    <span className="mr-2">🔒</span> Encrypt in WASM
                </button>
            </div>

            <p className="text-[11px] text-center text-gray-400 mt-6 flex items-center justify-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Rust WebAssembly Sandbox Active
            </p>
        </div>
    );
}
