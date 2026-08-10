import React, { useState } from 'react';
import { Client, ProjectScope, BrandTheme } from '../../types/onboarding';
import ContractModal from './ContractModal';

interface ClientDetailViewProps {
    client: Client;
    onBack: () => void;
    onUpdateScope?: (clientId: string, newScope: ProjectScope) => void;
    brandTheme?: BrandTheme;
}

export default function ClientDetailView({ client, onBack, onUpdateScope, brandTheme }: ClientDetailViewProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'documents' | 'files'>('overview');
    const [isEditingScope, setIsEditingScope] = useState(false);
    const [isContractModalOpen, setIsContractModalOpen] = useState(false);

    // Edit Scope State
    const [editDescription, setEditDescription] = useState(client.scope?.description || '');
    const [editTasks, setEditTasks] = useState(client.scope?.vaTasks.join('\n') || '');
    const [editNeeds, setEditNeeds] = useState(client.scope?.clientNeeds.join('\n') || '');

    const [actionToast, setActionToast] = useState<string | null>(null);
    const [sharedFiles, setSharedFiles] = useState<string[]>(['Onboarding_Welcome_Pack_v2.pdf']);
    const fileInputRef = React.useRef<HTMLInputElement | null>(null);

    const triggerToast = (msg: string) => {
        setActionToast(msg);
        setTimeout(() => setActionToast(null), 3000);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            const fileName = e.target.files[0].name;
            setSharedFiles(prev => [...prev, fileName]);
            triggerToast(`📤 Shared "${fileName}" with client portal!`);
        }
    };

    const handleSaveScope = () => {
        if (!onUpdateScope) return;

        const newScope: ProjectScope = {
            description: editDescription,
            vaTasks: editTasks.split('\n').filter(t => t.trim() !== ''),
            clientNeeds: editNeeds.split('\n').filter(t => t.trim() !== '')
        };

        onUpdateScope(client.id, newScope);
        setIsEditingScope(false);
    };

    const handleCancelEdit = () => {
        setEditDescription(client.scope?.description || '');
        setEditTasks(client.scope?.vaTasks.join('\n') || '');
        setEditNeeds(client.scope?.clientNeeds.join('\n') || '');
        setIsEditingScope(false);
    };

    return (
        <div
            style={{
                backgroundColor: brandTheme ? `color-mix(in srgb, ${brandTheme.primaryColor} 25%, #090e18)` : '#0f172a',
            }}
            className="min-h-screen text-white p-8 transition-colors duration-500"
        >
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex items-center mb-8">
                    <button
                        onClick={onBack}
                        className="mr-4 p-2 rounded-full hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                    >
                        ← Back
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-white">{client.name}</h1>
                        <p className="text-gray-400">{client.company} • {client.workflow.replace('-', ' ')}</p>
                    </div>
                    <div className="ml-auto flex gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${client.status === 'active' ? 'bg-green-500/10 text-green-400 border-green-500/20' : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                            }`}>
                            {client.status.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-white/10 mb-8">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === 'overview' ? 'text-va-green-light' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        Overview
                        {activeTab === 'overview' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-va-green-light shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('documents')}
                        className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === 'documents' ? 'text-va-green-light' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        Documents
                        {activeTab === 'documents' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-va-green-light shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('files')}
                        className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === 'files' ? 'text-va-green-light' : 'text-gray-400 hover:text-white'
                            }`}
                    >
                        File Centre
                        {activeTab === 'files' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-va-green-light shadow-[0_0_10px_rgba(74,222,128,0.5)]"></span>
                        )}
                    </button>
                </div>

                {/* Content */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 min-h-[500px]">
                    {activeTab === 'overview' && (
                        <div className="space-y-8">
                            {/* Project Brief Card */}
                            {client.scope && (
                                <div className="bg-gradient-to-r from-va-green-dark to-slate-800 p-6 rounded-xl border border-va-green-light/20 shadow-lg relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10 text-9xl">📋</div>
                                    <div className="relative z-10">
                                        <div className="flex justify-between items-start mb-4">
                                            <h2 className="text-xl font-bold text-white mb-1">Project Brief</h2>
                                            {!isEditingScope ? (
                                                <button
                                                    onClick={() => setIsEditingScope(true)}
                                                    className="text-sm text-va-green-light hover:text-white underline"
                                                >
                                                    Edit Scope
                                                </button>
                                            ) : (
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={handleCancelEdit}
                                                        className="text-sm text-gray-300 hover:text-white"
                                                    >
                                                        Cancel
                                                    </button>
                                                    <button
                                                        onClick={handleSaveScope}
                                                        className="text-sm bg-va-green-light text-slate-900 px-3 py-1 rounded font-bold hover:bg-white"
                                                    >
                                                        Save
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        {!isEditingScope ? (
                                            <>
                                                <p className="text-va-green-light font-medium text-lg mb-6">{client.scope.description}</p>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {/* My Action Plan */}
                                                    <div className="bg-black/30 p-4 rounded-lg backdrop-blur-sm">
                                                        <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center">
                                                            <span className="mr-2">⚡</span> My Action Plan
                                                        </h3>
                                                        <ul className="space-y-2">
                                                            {client.scope.vaTasks.map((task, i) => (
                                                                <li key={i} className="flex items-start text-sm text-gray-200">
                                                                    <span className="text-va-green-light mr-2">✓</span>
                                                                    {task}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {/* Client Requirements */}
                                                    <div className="bg-black/30 p-4 rounded-lg backdrop-blur-sm">
                                                        <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-3 flex items-center">
                                                            <span className="mr-2">📥</span> Client Requirements
                                                        </h3>
                                                        <ul className="space-y-2">
                                                            {client.scope.clientNeeds.map((need, i) => (
                                                                <li key={i} className="flex items-start text-sm text-gray-200">
                                                                    <span className="text-blue-400 mr-2">○</span>
                                                                    {need}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </>
                                        ) : (
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="block text-xs text-gray-400 mb-1">Project Description</label>
                                                    <input
                                                        type="text"
                                                        value={editDescription}
                                                        onChange={(e) => setEditDescription(e.target.value)}
                                                        className="w-full bg-black/40 border border-white/10 rounded p-2 text-white focus:border-va-green-light outline-none"
                                                    />
                                                </div>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-xs text-gray-400 mb-1">My Action Plan (One per line)</label>
                                                        <textarea
                                                            value={editTasks}
                                                            onChange={(e) => setEditTasks(e.target.value)}
                                                            className="w-full bg-black/40 border border-white/10 rounded p-2 text-white focus:border-va-green-light outline-none h-32"
                                                        />
                                                    </div>
                                                    <div>
                                                        <label className="block text-xs text-gray-400 mb-1">Client Requirements (One per line)</label>
                                                        <textarea
                                                            value={editNeeds}
                                                            onChange={(e) => setEditNeeds(e.target.value)}
                                                            className="w-full bg-black/40 border border-white/10 rounded p-2 text-white focus:border-va-green-light outline-none h-32"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                    <h3 className="text-gray-400 text-xs font-bold uppercase mb-2">Progress</h3>
                                    <div className="text-3xl font-bold text-white mb-2">{client.progress}%</div>
                                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                                        <div className="bg-va-green-light h-1.5 rounded-full" style={{ width: `${client.progress}%` }}></div>
                                    </div>
                                </div>
                                <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                    <h3 className="text-gray-400 text-xs font-bold uppercase mb-2">Last Active</h3>
                                    <div className="text-xl font-medium text-white">{new Date(client.lastActive).toLocaleDateString('en-GB')}</div>
                                    <div className="text-sm text-gray-500">Online</div>
                                </div>
                                <div className="bg-black/20 p-6 rounded-xl border border-white/5">
                                    <h3 className="text-gray-400 text-xs font-bold uppercase mb-2">Next Step</h3>
                                    <div className="text-xl font-medium text-white">
                                        {client.data.contractSigned ? (client.data.paymentStatus === 'paid' ? 'Form Completion' : 'Payment Pending') : 'Contract Signing'}
                                    </div>
                                </div>
                            </div>

                            {/* Toast Notification Banner */}
                            {actionToast && (
                                <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 px-4 py-3 rounded-xl text-sm font-semibold animate-in fade-in duration-200 flex items-center justify-between">
                                    <span>{actionToast}</span>
                                    <button onClick={() => setActionToast(null)} className="text-xs text-emerald-400 hover:text-white">✕</button>
                                </div>
                            )}

                            <div>
                                <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                                <div className="flex flex-wrap gap-4">
                                    <button
                                        onClick={() => triggerToast(`📧 Onboarding reminder email sent to ${client.email}!`)}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors border border-white/10 flex items-center gap-2"
                                    >
                                        <span>📧</span> Send Email Reminder
                                    </button>
                                    <button
                                        onClick={() => triggerToast(`🔑 Password reset link generated and dispatched to ${client.name}!`)}
                                        className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors border border-white/10 flex items-center gap-2"
                                    >
                                        <span>🔑</span> Reset Password
                                    </button>
                                    <button
                                        onClick={() => triggerToast(`📁 Client "${client.name}" has been marked as Archived.`)}
                                        className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg text-sm font-medium transition-colors border border-red-500/20 flex items-center gap-2"
                                    >
                                        <span>📦</span> Archive Client
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'documents' && (
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-lg font-bold text-white">Generated Documents</h3>
                                <button
                                    onClick={() => setIsContractModalOpen(true)}
                                    className="px-4 py-2 bg-va-green-dark hover:bg-va-green-light text-white rounded-lg text-sm font-medium transition-colors shadow-lg flex items-center gap-2"
                                >
                                    <span>📄</span> + Generate New Contract
                                </button>
                            </div>

                            <div className="space-y-3">
                                {client.data.contractSigned ? (
                                    <div className="flex items-center justify-between p-4 bg-black/20 rounded-xl border border-white/5 hover:border-white/10 transition-all">
                                        <div className="flex items-center">
                                            <span className="text-2xl mr-4">📄</span>
                                            <div>
                                                <div className="font-medium text-white">Signed Service Agreement (#DEMO-2026-8892).pdf</div>
                                                <div className="text-xs text-gray-500">Signed on {new Date(client.lastActive).toLocaleDateString('en-GB')} • Demo PDF Document</div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setIsContractModalOpen(true)}
                                            className="text-va-green-light hover:text-white text-sm font-medium border border-va-green-light/30 px-3 py-1.5 rounded-lg hover:bg-va-green-light/10 transition-all"
                                        >
                                            View PDF Preview ↗
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-gray-500 space-y-3">
                                        <div className="text-4xl">📄</div>
                                        <p>No contract generated for this client yet.</p>
                                        <button
                                            onClick={() => setIsContractModalOpen(true)}
                                            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold transition-colors"
                                        >
                                            Generate Sample Contract Preview
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

            {/* Contract Modal Overlay */}
            {isContractModalOpen && (
                <ContractModal
                    client={client}
                    onClose={() => setIsContractModalOpen(false)}
                />
            )}

                    {activeTab === 'files' && (
                        <div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* Client Uploads */}
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                                        <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
                                        Client Uploads
                                    </h3>
                                    <div className="bg-black/20 rounded-xl border border-white/5 min-h-[300px] p-4">
                                        {client.data.files.length > 0 ? (
                                            <div className="space-y-2">
                                                {client.data.files.map((file, i) => (
                                                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                                                        <span className="text-sm text-gray-300">{file}</span>
                                                        <button
                                                            onClick={() => triggerToast(`📥 Downloaded "${file}"`)}
                                                            className="text-xs text-blue-400 hover:text-blue-300 font-semibold underline"
                                                        >
                                                            Download
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="h-full flex flex-col items-center justify-center text-gray-500">
                                                <span className="text-4xl mb-2">📂</span>
                                                <p>No files uploaded by client</p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Admin Uploads */}
                                <div>
                                    <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                                        <span className="w-2 h-2 bg-va-green-light rounded-full mr-2"></span>
                                        Shared with Client
                                    </h3>
                                    <div className="bg-black/20 rounded-xl border border-white/5 min-h-[300px] p-4 flex flex-col justify-between">
                                        <div className="space-y-2 mb-4">
                                            {sharedFiles.map((file, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-sm">📄</span>
                                                        <span className="text-xs text-gray-200 font-medium">{file}</span>
                                                    </div>
                                                    <span className="text-[10px] text-emerald-400 font-bold">Shared ✅</span>
                                                </div>
                                            ))}
                                        </div>

                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleFileUpload}
                                            className="hidden"
                                        />

                                        <div
                                            onClick={() => fileInputRef.current?.click()}
                                            className="border-2 border-dashed border-white/10 rounded-xl p-6 hover:border-va-green-light/50 transition-colors cursor-pointer group text-center"
                                        >
                                            <span className="text-3xl mb-1 block group-hover:scale-110 transition-transform">📤</span>
                                            <p className="text-xs text-gray-400 group-hover:text-gray-200">Click or Drag & Drop files to share with client</p>
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    fileInputRef.current?.click();
                                                }}
                                                className="mt-3 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold text-white transition-colors"
                                            >
                                                Browse Local Files
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
