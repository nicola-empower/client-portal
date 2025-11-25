import React from 'react';
import { Client } from '../../types/onboarding';

interface ClientListProps {
    clients: Client[];
    onViewPortal: (client: Client) => void;
}

export default function ClientList({ clients, onViewPortal }: ClientListProps) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-800">Active Clients</h2>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                        <tr>
                            <th className="px-6 py-4 font-semibold">Client Name</th>
                            <th className="px-6 py-4 font-semibold">Workflow</th>
                            <th className="px-6 py-4 font-semibold">Progress</th>
                            <th className="px-6 py-4 font-semibold">Status</th>
                            <th className="px-6 py-4 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {clients.map((client) => (
                            <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-semibold text-gray-800">{client.name}</div>
                                    <div className="text-sm text-gray-500">{client.company}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                                        {client.workflow.replace('-', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center">
                                        <div className="w-full bg-gray-200 rounded-full h-2 mr-2 max-w-[100px]">
                                            <div
                                                className="bg-va-green-light h-2 rounded-full"
                                                style={{ width: `${client.progress}%` }}
                                            ></div>
                                        </div>
                                        <span className="text-sm text-gray-600">{client.progress}%</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${client.status === 'active'
                                                ? 'bg-green-100 text-green-800'
                                                : client.status === 'completed'
                                                    ? 'bg-gray-100 text-gray-800'
                                                    : 'bg-yellow-100 text-yellow-800'
                                            }`}
                                    >
                                        {client.status.toUpperCase()}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button
                                        onClick={() => onViewPortal(client)}
                                        className="text-va-green-dark hover:text-va-green-light font-semibold text-sm"
                                    >
                                        View Portal →
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
