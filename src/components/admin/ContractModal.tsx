import React, { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Client } from '@/types/onboarding';

interface ContractModalProps {
  client: Client;
  onClose: () => void;
}

export default function ContractModal({ client, onClose }: ContractModalProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownloadPDF = () => {
    setIsGenerating(true);

    try {
      const doc = new jsPDF();

      // Demo Header Banner
      doc.setFillColor(239, 246, 255);
      doc.rect(0, 0, 210, 15, 'F');
      doc.setFontSize(9);
      doc.setTextColor(30, 64, 175);
      doc.text('*** DEMONSTRATION DOCUMENT - FOR PREVIEW & PORTFOLIO DEMO PURPOSES ONLY ***', 25, 10);

      // Logo & Title
      doc.setFontSize(22);
      doc.setTextColor(15, 76, 58); // Empower Green
      doc.text('EMPOWER DIGITAL SOLUTIONS', 20, 30);
      
      doc.setFontSize(10);
      doc.setTextColor(100, 116, 139);
      doc.text('Master Service Agreement & Project Scope', 20, 37);
      doc.text(`Reference: #DEMO-2026-8892 | Date: ${new Date().toLocaleDateString('en-GB')}`, 20, 43);

      doc.setLineWidth(0.5);
      doc.setDrawColor(226, 232, 240);
      doc.line(20, 48, 190, 48);

      // Mock Addresses
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('PROVIDER (MOCK ADDRESS):', 20, 58);
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text('Empower Digital Solutions Ltd.', 20, 64);
      doc.text('100 Innovation Way, Suite 400', 20, 69);
      doc.text('London, EC1A 1BB, United Kingdom', 20, 74);

      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text('CLIENT (MOCK ADDRESS):', 120, 58);
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105);
      doc.text(`${client.name}`, 120, 64);
      doc.text(`${client.company}`, 120, 69);
      doc.text(`${client.email}`, 120, 74);

      doc.line(20, 80, 190, 80);

      // Terms & Conditions
      doc.setFontSize(12);
      doc.setTextColor(15, 76, 58);
      doc.text('1. SCOPE OF SERVICES', 20, 92);

      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      const scopeDesc = client.scope?.description || 'Virtual Assistant & Digital Operations Support Services';
      doc.text(`Project Overview: ${scopeDesc}`, 20, 100);

      let yPos = 110;
      if (client.scope?.vaTasks && client.scope.vaTasks.length > 0) {
        doc.text('Deliverable Tasks:', 20, yPos);
        yPos += 6;
        client.scope.vaTasks.forEach(task => {
          doc.text(`  • ${task}`, 20, yPos);
          yPos += 6;
        });
      }

      yPos += 4;
      doc.setFontSize(12);
      doc.setTextColor(15, 76, 58);
      doc.text('2. TERMS & CONDITIONS', 20, yPos);
      yPos += 8;

      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text('2.1 Confidentiality: Both parties agree to maintain strict confidentiality of proprietary data.', 20, yPos);
      yPos += 6;
      doc.text('2.2 Payment: Fees are due as outlined in the invoice schedule. Deposit is required upon sign-off.', 20, yPos);
      yPos += 6;
      doc.text('2.3 Termination: Either party may terminate with 30 days written notice.', 20, yPos);
      yPos += 16;

      // Signatures
      doc.line(20, yPos, 190, yPos);
      yPos += 10;

      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text('Provider Representative:', 20, yPos);
      doc.text('Client Digital Sign-off:', 120, yPos);
      yPos += 8;

      doc.setFontSize(12);
      doc.setTextColor(15, 76, 58);
      doc.text('Nicola Berry', 20, yPos);
      doc.text(`${client.name}`, 120, yPos);
      yPos += 6;

      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.text('Verified Digital Signature', 20, yPos);
      doc.text(`Signed via Client Portal on ${new Date().toLocaleDateString('en-GB')}`, 120, yPos);

      doc.save(`DEMO_Contract_${client.company.replace(/\s+/g, '_')}.pdf`);
    } catch (e) {
      console.error('Failed to generate contract PDF:', e);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-white/20 rounded-2xl max-w-4xl w-full p-6 text-white shadow-2xl relative my-8 animate-in fade-in zoom-in duration-200">
        {/* Header Controls */}
        <div className="flex justify-between items-center mb-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="text-xl">📄</span>
            <div>
              <h2 className="font-bold text-lg text-white">Document Preview: Service Agreement</h2>
              <p className="text-xs text-gray-400">Reference #DEMO-2026-8892 • PDF Document View</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadPDF}
              disabled={isGenerating}
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs px-4 py-2 rounded-lg shadow transition-all flex items-center gap-1.5"
            >
              <span>{isGenerating ? '⏳ Generating...' : '📥 Download PDF'}</span>
            </button>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              ✕
            </button>
          </div>
        </div>

        {/* DEMONSTRATION NOTICE WARNING BANNER */}
        <div className="bg-amber-500/15 border border-amber-500/30 rounded-xl p-3 mb-6 flex items-start gap-3 text-amber-200 text-xs">
          <span className="text-base leading-none">⚠️</span>
          <div>
            <span className="font-bold uppercase tracking-wider block text-amber-300 mb-0.5">
              Demonstration Document Notice
            </span>
            This contract preview is a sample template generated with mock business addresses, simulated signatures, and placeholder terms for portfolio and demonstration purposes.
          </div>
        </div>

        {/* PDF Page Container (A4 Printable Style Sheet) */}
        <div className="bg-white text-gray-900 rounded-xl p-8 sm:p-12 shadow-2xl border border-gray-200 max-w-3xl mx-auto relative overflow-hidden text-sm">
          {/* Subtle Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] select-none transform -rotate-45">
            <span className="text-7xl font-black uppercase text-gray-900 tracking-widest text-center">
              DEMO ONLY<br />MOCK DATA
            </span>
          </div>

          {/* Document Header & Logo */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-gray-200 gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-emerald-800 text-white font-black flex items-center justify-center text-sm shadow">
                  E
                </div>
                <h1 className="text-xl font-bold tracking-tight text-emerald-950">
                  EMPOWER DIGITAL SOLUTIONS
                </h1>
              </div>
              <p className="text-xs text-gray-500">Virtual Assistant & Operations Management</p>
            </div>
            <div className="sm:text-right text-xs text-gray-500 space-y-0.5">
              <div className="font-bold text-gray-900">MASTER SERVICE AGREEMENT</div>
              <div>Ref: #DEMO-2026-8892</div>
              <div>Date: {new Date().toLocaleDateString('en-GB')}</div>
            </div>
          </div>

          {/* Parties & Mock Addresses */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-xl bg-gray-50 border border-gray-100 mb-6 text-xs">
            <div>
              <span className="font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Provider (Mock Address)
              </span>
              <div className="font-bold text-gray-900">Empower Digital Solutions Ltd.</div>
              <div className="text-gray-600">100 Innovation Way, Suite 400</div>
              <div className="text-gray-600">London, EC1A 1BB, United Kingdom</div>
              <div className="text-gray-500 mt-1">hello@empower-digital.co.uk</div>
            </div>

            <div>
              <span className="font-bold text-gray-400 uppercase tracking-wider block mb-1">
                Client (Mock Address)
              </span>
              <div className="font-bold text-gray-900">{client.name}</div>
              <div className="text-gray-700">{client.company}</div>
              <div className="text-gray-600">45 Rue de la Paix, Suite 12</div>
              <div className="text-gray-600">Paris / London Office (Mock Address)</div>
              <div className="text-gray-500 mt-1">{client.email}</div>
            </div>
          </div>

          {/* Project Scope & Deliverables */}
          <div className="space-y-4 mb-6">
            <h3 className="font-bold text-emerald-900 border-b border-gray-200 pb-1 text-base">
              1. Project Scope & Deliverables
            </h3>
            <p className="text-xs text-gray-700 leading-relaxed">
              <span className="font-semibold">Overview:</span> {client.scope?.description || 'Comprehensive Operations & Virtual Assistant Support.'}
            </p>

            {client.scope?.vaTasks && client.scope.vaTasks.length > 0 && (
              <div className="bg-emerald-50/50 p-4 rounded-lg border border-emerald-100/60">
                <span className="font-bold text-emerald-950 text-xs block mb-2">Agreed Deliverable Action Plan:</span>
                <ul className="space-y-1.5 text-xs text-gray-700">
                  {client.scope.vaTasks.map((task, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-emerald-600 font-bold">✓</span>
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Standard Terms & Conditions */}
          <div className="space-y-3 mb-8">
            <h3 className="font-bold text-emerald-900 border-b border-gray-200 pb-1 text-base">
              2. Terms & Conditions
            </h3>
            <div className="space-y-2 text-xs text-gray-600 leading-relaxed">
              <p>
                <strong className="text-gray-800">2.1 Confidentiality:</strong> The Provider will not disclose any proprietary client data, credentials, or internal assets shared during onboarding.
              </p>
              <p>
                <strong className="text-gray-800">2.2 Payment Schedule:</strong> Deposit retainers are payable prior to project initiation. Hourly and task milestones are billed monthly.
              </p>
              <p>
                <strong className="text-gray-800">2.3 Intellectual Property:</strong> All materials, media templates, and deliverables created upon full payment belong exclusively to the Client.
              </p>
            </div>
          </div>

          {/* Signature Block */}
          <div className="pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="space-y-2">
              <span className="font-bold text-gray-500 block">FOR PROVIDER:</span>
              <div className="h-12 border-b border-gray-300 flex items-end pb-1 font-handwriting text-lg text-emerald-900">
                Nicola Berry
              </div>
              <div className="font-semibold text-gray-900">Nicola Berry</div>
              <div className="text-gray-500">Empower Digital Solutions</div>
            </div>

            <div className="space-y-2">
              <span className="font-bold text-gray-500 block">FOR CLIENT:</span>
              <div className="h-12 border-b border-gray-300 flex items-end pb-1 font-handwriting text-lg text-blue-900">
                {client.data.signature || client.name}
              </div>
              <div className="font-semibold text-gray-900">{client.name}</div>
              <div className="text-gray-500">
                {client.data.contractSigned ? `Signed Digital Contract ✅ (${new Date(client.lastActive).toLocaleDateString('en-GB')})` : 'Pending Signature'}
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="flex justify-between items-center mt-6 pt-3 border-t border-white/10 text-xs">
          <span className="text-amber-300/80 italic">
            * Sample Contract Demonstration for Client Onboarding System
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-lg transition-colors"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
}
