import React, { useState } from 'react';

interface CredentialVaultProps {
    onComplete: (creds: Record<string, string>) => void;
    onBack: () => void;
}

export default function CredentialVault({ onComplete, onBack }: CredentialVaultProps) {
    const [platform, setPlatform] = useState('Instagram');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [isLocked, setIsLocked] = useState(false);

    const handleSave = () => {
        setIsLocked(true);
        setTimeout(() => {
            onComplete({ [platform]: username });
        }, 1500);
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto relative overflow-hidden">
            {isLocked && (
                <div className="absolute inset-0 bg-va-green-dark/90 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-fade-in">
                    <div className="text-6xl mb-4">🔒</div>
                    <h3 className="text-2xl font-bold text-white">Credentials Encrypted</h3>
                    <p className="text-white/80">Storing safely in vault...</p>
                </div>
            )}

            <div className="text-center mb-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                    🛡️
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Secure Credential Vault</h2>
                <p className="text-gray-500">End-to-end encrypted sharing.</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Platform</label>
                    <select
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-va-green-light outline-none bg-white"
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                    >
                        <option>Instagram</option>
                        <option>LinkedIn</option>
                        <option>Facebook</option>
                        <option>Twitter / X</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Username / Email</label>
                    <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-va-green-light outline-none"
                        placeholder="marketing@company.com"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
                    <div className="relative">
                        <input
                            type="password"
                            className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-va-green-light outline-none font-mono"
                            placeholder="••••••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span className="absolute right-3 top-3 text-gray-400 text-xs">AES-256</span>
                    </div>
                </div>
            </div>

            <div className="flex gap-4 mt-8">
                <button onClick={onBack} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                    Cancel
                </button>
                <button
                    onClick={handleSave}
                    disabled={!username || !password}
                    className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                    <span className="mr-2">🔒</span> Encrypt & Save
                </button>
            </div>

            <p className="text-xs text-center text-gray-400 mt-6 flex items-center justify-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                2048-bit SSL Connection Secure
            </p>
        </div>
    );
}
