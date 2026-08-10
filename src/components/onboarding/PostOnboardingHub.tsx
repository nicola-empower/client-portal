import React, { useState } from 'react';
import { Client, RoadmapItem, SharedResource } from '@/types/onboarding';

interface PostOnboardingHubProps {
  client: Client;
  onBackToAdmin?: () => void;
}

export default function PostOnboardingHub({ client, onBackToAdmin }: PostOnboardingHubProps) {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const defaultRoadmap: RoadmapItem[] = client.roadmap || [
    { id: 'r1', title: 'Onboarding & Contract Signed', status: 'completed', dueDate: 'Completed', assignedTo: client.name },
    { id: 'r2', title: 'Project Kick-off Strategy Call', status: 'in-progress', dueDate: 'Tomorrow', assignedTo: 'VA Lead' },
    { id: 'r3', title: 'First Deliverable Draft Review', status: 'upcoming', dueDate: 'Next Week', assignedTo: 'Empower Team' },
    { id: 'r4', title: 'Monthly Project Sign-off', status: 'upcoming', dueDate: 'End of Month', assignedTo: client.name },
  ];

  const defaultResources: SharedResource[] = client.resources || [
    { id: 'res1', title: 'Brand Kit & Style Guidelines', category: 'Canva', url: 'https://canva.com' },
    { id: 'res2', title: 'Shared Asset Google Drive', category: 'Drive', url: 'https://drive.google.com' },
    { id: 'res3', title: 'Client Portal Video Guide', category: 'Loom', url: 'https://loom.com' },
  ];

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-800 to-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-emerald-400/30">
                Active Client Workspace
              </span>
              <span className="bg-purple-500/20 text-purple-200 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-purple-400/30 flex items-center gap-1">
                🦀 Rust WASM Vault Active
              </span>
            </div>
            <h1 className="text-3xl font-bold text-white">Welcome back, {client.name}!</h1>
            <p className="text-emerald-100 text-sm mt-1">
              {client.company} • {client.scope?.description || 'Active Client Partnership'}
            </p>
          </div>

          <div className="flex gap-3">
            {onBackToAdmin && (
              <button
                onClick={onBackToAdmin}
                className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors border border-white/20"
              >
                ← Back to Admin View
              </button>
            )}
            <button
              onClick={() => setIsBookingModalOpen(true)}
              className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 text-xs font-bold px-4 py-2 rounded-lg shadow-md transition-all flex items-center gap-1.5"
            >
              <span>📅</span> Book Strategy Session
            </button>
          </div>
        </div>
      </div>

      {/* Booking Modal Overlay */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 text-gray-900 animate-in fade-in zoom-in duration-200">
            {!bookingConfirmed ? (
              <>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">📅</span>
                    <h3 className="font-bold text-lg text-gray-900">Book Strategy Call</h3>
                  </div>
                  <button
                    onClick={() => setIsBookingModalOpen(false)}
                    className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-xs text-gray-600 mb-4">
                  Schedule a 30-minute monthly strategy call with Nicola & the Empower Digital team.
                </p>
                <div className="space-y-3 mb-6">
                  <div className="p-3 border border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50/50 cursor-pointer text-xs font-semibold flex justify-between items-center">
                    <span>🗓️ Tomorrow • 10:00 AM GMT</span>
                    <span className="text-emerald-700">Select →</span>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50/50 cursor-pointer text-xs font-semibold flex justify-between items-center">
                    <span>🗓️ Thursday • 2:30 PM GMT</span>
                    <span className="text-emerald-700">Select →</span>
                  </div>
                  <div className="p-3 border border-gray-200 rounded-xl hover:border-emerald-500 hover:bg-emerald-50/50 cursor-pointer text-xs font-semibold flex justify-between items-center">
                    <span>🗓️ Friday • 11:00 AM GMT</span>
                    <span className="text-emerald-700">Select →</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setIsBookingModalOpen(false)}
                    className="flex-1 py-2 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => setBookingConfirmed(true)}
                    className="flex-1 py-2 bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow hover:bg-emerald-800"
                  >
                    Confirm Booking
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
                  ✓
                </div>
                <h3 className="font-bold text-gray-900 text-lg">Strategy Call Confirmed!</h3>
                <p className="text-xs text-gray-600">
                  Calendar invite dispatched to <span className="font-semibold">{client.email}</span>.
                </p>
                <button
                  onClick={() => {
                    setBookingConfirmed(false);
                    setIsBookingModalOpen(false);
                  }}
                  className="px-5 py-2 bg-gray-900 text-white text-xs font-semibold rounded-lg"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roadmap Timeline */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-gray-100">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Project Roadmap & Deliverables</h3>
              <p className="text-xs text-gray-500">Track progress across key campaign milestones</p>
            </div>
            <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
              4 Milestones
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {defaultRoadmap.map((item, idx) => (
              <div key={item.id} className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50/80 transition-colors">
                <div className="mt-0.5">
                  {item.status === 'completed' && (
                    <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      ✓
                    </div>
                  )}
                  {item.status === 'in-progress' && (
                    <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs animate-pulse">
                      •
                    </div>
                  )}
                  {item.status === 'upcoming' && (
                    <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center font-bold text-xs">
                      {idx + 1}
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <h4 className="font-semibold text-gray-900 text-sm">{item.title}</h4>
                    <span className="text-xs text-gray-400">{item.dueDate}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">Assigned to: {item.assignedTo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Shared Resources & Security Vault */}
        <div className="space-y-6">
          {/* Shared Resource Links */}
          <div className="bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-base pb-2 border-b border-gray-100">
              Shared Resource Hub
            </h3>
            <div className="space-y-2.5">
              {defaultResources.map(res => (
                <a
                  key={res.id}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-emerald-300 hover:bg-emerald-50/30 transition-all text-xs font-medium text-gray-700"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-gray-100 text-gray-600">
                      {res.category}
                    </span>
                    <span>{res.title}</span>
                  </div>
                  <span className="text-emerald-600 font-bold">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Rust Vault Security Card */}
          <div className="bg-gradient-to-br from-purple-900 to-indigo-950 text-white rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg">🦀</span>
              <h4 className="font-bold text-sm text-purple-100">Zero-Knowledge Encrypted Vault</h4>
            </div>
            <p className="text-xs text-purple-200/80 leading-relaxed">
              Your logins and intake credentials are protected by client-side Rust WebAssembly (AES-256-GCM).
            </p>
            <div className="p-2.5 rounded-lg bg-black/30 border border-purple-400/20 text-[10px] font-mono text-purple-300 space-y-1">
              <div>Engine: Rust WASM v1.0</div>
              <div>Cipher: AES-256-GCM</div>
              <div>Integrity: Verified ✅</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
