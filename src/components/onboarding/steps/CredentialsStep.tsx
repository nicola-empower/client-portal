import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CredentialsStepProps {
    onComplete: (data: Record<string, string>) => void;
    onBack: () => void;
}

export default function CredentialsStep({ onComplete, onBack }: CredentialsStepProps) {
    const [showIntro, setShowIntro] = useState(true);
    const [platform, setPlatform] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowIntro(false);
        }, 2500);
        return () => clearTimeout(timer);
    }, []);

    const handleSubmit = () => {
        if (platform && username && password) {
            onComplete({ platform, username, password });
        }
    };

    return (
        <div className="relative min-h-[500px] overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
                {showIntro ? (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                        transition={{ duration: 0.5 }}
                        className="absolute inset-0 z-20 bg-slate-900 flex flex-col items-center justify-center text-white"
                    >
                        <div className="w-32 h-32 mb-6 relative">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-full h-full text-va-green-light">
                                <motion.path
                                    d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 1.5, ease: "easeInOut" }}
                                />
                                <motion.path
                                    d="M9 12l2 2 4-4"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ delay: 1.5, duration: 0.5, ease: "easeOut" }}
                                    strokeWidth="2"
                                />
                            </svg>
                            <motion.div
                                className="absolute inset-0 bg-va-green-light/20 blur-xl rounded-full"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1.5, opacity: 0.5 }}
                                transition={{ delay: 1.8, duration: 0.5 }}
                            />
                        </div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-2xl font-bold tracking-wider"
                        >
                            SECURE VAULT
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="text-gray-400 text-sm mt-2"
                        >
                            Establishing encrypted connection...
                        </motion.p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="view-container p-8 h-full"
                    >
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-va-green-dark mb-2">Access Credentials</h1>
                            <p className="text-gray-600">Securely share login details for project tools.</p>
                        </div>

                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start">
                            <span className="text-2xl mr-3">🔒</span>
                            <p className="text-sm text-yellow-800">
                                This data is encrypted end-to-end. We use industry-standard security to ensure your credentials are never exposed.
                            </p>
                        </div>

                        <div className="space-y-4 mb-8">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Platform / Tool Name</label>
                                <input
                                    type="text"
                                    value={platform}
                                    onChange={(e) => setPlatform(e.target.value)}
                                    placeholder="e.g. WordPress, Instagram, Mailchimp"
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-va-green-light outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Username / Email</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-va-green-light outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                <div className="relative">
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-va-green-light outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button
                                onClick={onBack}
                                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSubmit}
                                disabled={!platform || !username || !password}
                                className={`flex-1 py-3 rounded-lg font-semibold text-white transition-all ${!platform || !username || !password
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-gradient-to-r from-va-green-light to-va-purple hover:shadow-lg transform hover:scale-105'
                                    }`}
                            >
                                Save Securely
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
