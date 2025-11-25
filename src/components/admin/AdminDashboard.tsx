import React, { useState } from 'react';
import { Client, UseCaseType, Notification, ProjectScope } from '../../types/onboarding';
import NotificationSidebar from './NotificationSidebar';

interface AdminDashboardProps {
    clients: Client[];
    onAddClient: (client: Omit<Client, 'id' | 'status' | 'data' | 'progress' | 'lastActive'>) => void;
    onViewPortal: (client: Client) => void;
    onViewDetails: (client: Client) => void;
    notifications: Notification[];
}

export default function AdminDashboard({ clients, onAddClient, onViewPortal, onViewDetails, notifications }: AdminDashboardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [filter, setFilter] = useState<'all' | 'active' | 'pending'>('all');

    // Add Client Form State
    const [newClientName, setNewClientName] = useState('');
    const [newClientCompany, setNewClientCompany] = useState('');
    const [newClientEmail, setNewClientEmail] = useState('');
    const [newClientWorkflow, setNewClientWorkflow] = useState<UseCaseType>('social-media');
    const [newClientScopeDesc, setNewClientScopeDesc] = useState('');
    const [newClientTasks, setNewClientTasks] = useState('');
    const [newClientNeeds, setNewClientNeeds] = useState('');

    const filteredClients = clients.filter(client => {
        if (filter === 'all') return true;
        if (filter === 'active') return client.status === 'active';
        if (filter === 'pending') return client.status === 'pending';
        return true;
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const scope: ProjectScope = {
            description: newClientScopeDesc,
            vaTasks: newClientTasks.split('\n').filter(t => t.trim() !== ''),
            clientNeeds: newClientNeeds.split('\n').filter(t => t.trim() !== '')
        };

        onAddClient({
            name: newClientName,
            company: newClientCompany,
            email: newClientEmail,
            workflow: newClientWorkflow,
            scope: scope
        });

        setIsModalOpen(false);
        // Reset form
        setNewClientName('');
        setNewClientCompany('');
        setNewClientEmail('');
        setNewClientWorkflow('social-media');
        setNewClientScopeDesc('');
        setNewClientTasks('');
        setNewClientNeeds('');
    };

    return (
        <div className="min-h-screen bg-slate-900 text-white relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-va-green-dark/20 blur-[100px]"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[100px]"></div>
            </div>

            <div className={`relative z-10 transition-all duration-300 ${isSidebarOpen ? 'mr-80' : ''}`}>
                <div className="max-w-7xl mx-auto p-8">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-12">
                        <div>
                            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                Client Portal
                            </h1>
                            <p className="text-gray-400 mt-2">Welcome back, Administrator.</p>
                        </div>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all relative"
                            >
                                <span className="text-xl">🔔</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-va-green-light rounded-full animate-pulse"></span>
                            </button>
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-gradient-to-r from-va-green-dark to-va-green-light text-white px-6 py-3 rounded-xl font-bold hover:shadow-[0_0_20px_rgba(74,222,128,0.3)] transition-all flex items-center"
                            >
                                <span className="text-xl mr-2">+</span> New Client
                            </button>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div
                            onClick={() => setFilter('all')}
                            className={`bg-white/5 backdrop-blur-md p-6 rounded-2xl border transition-all group cursor-pointer ${filter === 'all' ? 'border-va-green-light bg-white/10' : 'border-white/10 hover:border-white/20'}`}
                        >
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Total Clients</h3>
                            <p className="text-4xl font-bold text-white group-hover:text-va-green-light transition-colors">{clients.length}</p>
                        </div>
                        <div
                            onClick={() => setFilter('active')}
                            className={`bg-white/5 backdrop-blur-md p-6 rounded-2xl border transition-all group cursor-pointer ${filter === 'active' ? 'border-blue-400 bg-white/10' : 'border-white/10 hover:border-white/20'}`}
                        >
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Active Projects</h3>
                            <p className="text-4xl font-bold text-white group-hover:text-blue-400 transition-colors">
                                {clients.filter((c) => c.status === 'active').length}
                            </p>
                        </div>
                        <div
                            onClick={() => setFilter('pending')}
                            className={`bg-white/5 backdrop-blur-md p-6 rounded-2xl border transition-all group cursor-pointer ${filter === 'pending' ? 'border-orange-400 bg-white/10' : 'border-white/10 hover:border-white/20'}`}
                        >
                            <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-2">Pending Actions</h3>
                            <p className="text-4xl font-bold text-white group-hover:text-orange-400 transition-colors">
                                {clients.filter((c) => c.status === 'pending').length}
                            </p>
                        </div>
                    </div>

                    {/* Client List (Updated for Dark Mode) */}
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden">
                        <div className="p-6 border-b border-white/10 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-white">
                                {filter === 'all' ? 'All Portfolios' : filter === 'active' ? 'Active Projects' : 'Pending Actions'}
                            </h2>
                            {filter !== 'all' && (
                                <button onClick={() => setFilter('all')} className="text-sm text-gray-400 hover:text-white">
                                    Clear Filter
                                </button>
                            )}
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-black/20 text-gray-400 text-xs uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">Client</th>
                                        <th className="px-6 py-4 font-semibold">Workflow</th>
                                        <th className="px-6 py-4 font-semibold">Progress</th>
                                        <th className="px-6 py-4 font-semibold">Status</th>
                                        <th className="px-6 py-4 font-semibold text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {filteredClients.map((client) => (
                                        <tr key={client.id} className="hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => onViewDetails(client)}>
                                            <td className="px-6 py-4">
                                                <div className="font-bold text-white group-hover:text-va-green-light transition-colors">{client.name}</div>
                                                <div className="text-sm text-gray-500">{client.company}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20 capitalize">
                                                    {client.workflow.replace('-', ' ')}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center">
                                                    <div className="w-full bg-gray-700 rounded-full h-1.5 mr-3 max-w-[100px]">
                                                        <div
                                                            className="bg-va-green-light h-1.5 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                                                            style={{ width: `${client.progress}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className="text-sm text-gray-400">{client.progress}%</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${client.status === 'active'
                                                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                                        : client.status === 'completed'
                                                            ? 'bg-gray-500/10 text-gray-400 border-gray-500/20'
                                                            : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                                        }`}
                                                >
                                                    {client.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onViewPortal(client);
                                                    }}
                                                    className="text-gray-400 hover:text-white text-sm mr-4 transition-colors"
                                                >
                                                    View Portal ↗
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onViewDetails(client);
                                                    }}
                                                    className="text-va-green-light hover:text-white font-semibold text-sm transition-colors"
                                                >
                                                    Manage →
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            {/* Notification Sidebar */}
            <NotificationSidebar
                notifications={notifications}
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            {/* Add Client Modal (Dark Mode) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[60]">
                    <div className="bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-8 w-full max-w-2xl animate-fade-in max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold text-white mb-6">Initialise New Protocol</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">Client Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={newClientName}
                                        onChange={(e) => setNewClientName(e.target.value)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all"
                                        placeholder="e.g. Sarah Johnson"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">Company</label>
                                    <input
                                        required
                                        type="text"
                                        value={newClientCompany}
                                        onChange={(e) => setNewClientCompany(e.target.value)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all"
                                        placeholder="e.g. Bloom & Wild"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">Email</label>
                                    <input
                                        required
                                        type="email"
                                        value={newClientEmail}
                                        onChange={(e) => setNewClientEmail(e.target.value)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all"
                                        placeholder="e.g. sarah@bloom.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">Workflow Protocol</label>
                                    <select
                                        value={newClientWorkflow}
                                        onChange={(e) => setNewClientWorkflow(e.target.value as UseCaseType)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all"
                                    >
                                        <option value="social-media">Social Media Management</option>
                                        <option value="accounting">Accounting & Tax</option>
                                        <option value="photography">Wedding Photography</option>
                                        <option value="fitness">Fitness Coaching</option>
                                        <option value="interior-design">Interior Design</option>
                                        <option value="mortgage">Mortgage Broker</option>
                                        <option value="writing">Ghostwriting</option>
                                        <option value="hr-consulting">HR Consulting</option>
                                        <option value="construction">Construction / Renovation</option>
                                        <option value="event-planning">Event Planning</option>
                                    </select>
                                </div>
                            </div>

                            <hr className="border-white/10 my-4" />
                            <h3 className="text-lg font-bold text-white mb-2">Project Scope</h3>

                            <div>
                                <label className="block text-sm font-semibold text-gray-400 mb-1">Project Description</label>
                                <input
                                    required
                                    type="text"
                                    value={newClientScopeDesc}
                                    onChange={(e) => setNewClientScopeDesc(e.target.value)}
                                    className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all"
                                    placeholder="e.g. Q4 Marketing Campaign"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">My Action Plan (One per line)</label>
                                    <textarea
                                        required
                                        value={newClientTasks}
                                        onChange={(e) => setNewClientTasks(e.target.value)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all h-32"
                                        placeholder="- Create Content Calendar&#10;- Design 5 Posts&#10;- Schedule Posts"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-400 mb-1">Client Requirements (One per line)</label>
                                    <textarea
                                        required
                                        value={newClientNeeds}
                                        onChange={(e) => setNewClientNeeds(e.target.value)}
                                        className="w-full p-3 bg-black/20 border border-white/10 rounded-xl text-white focus:border-va-green-light focus:ring-1 focus:ring-va-green-light outline-none transition-all h-32"
                                        placeholder="- Brand Assets&#10;- Login Details&#10;- Approval"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="flex-1 bg-white/5 text-gray-300 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors"
                                >
                                    Abort
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-va-green-dark text-white py-3 rounded-xl font-semibold hover:bg-va-green-light transition-colors shadow-lg"
                                >
                                    Initialise
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
