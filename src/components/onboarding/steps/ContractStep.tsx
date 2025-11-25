import React, { useState } from 'react';
import { jsPDF } from 'jspdf';

interface ContractStepProps {
    onComplete: (signature: string) => void;
    onBack: () => void;
}

export default function ContractStep({ onComplete, onBack }: ContractStepProps) {
    const [signature, setSignature] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleSign = async () => {
        if (!signature) return;
        setIsGenerating(true);

        // Simulate generating a real PDF
        const doc = new jsPDF();
        doc.setFontSize(20);
        doc.text('Service Agreement', 20, 20);
        doc.setFontSize(12);
        doc.text('This agreement is made between Empower VA Services and the Client.', 20, 40);
        doc.text('Terms and Conditions:', 20, 50);
        doc.text('1. Services will be provided as described in the proposal.', 20, 60);
        doc.text('2. Payment is due upon receipt of invoice.', 20, 70);
        doc.text('3. Confidentiality is guaranteed.', 20, 80);

        doc.text(`Signed by: ${signature}`, 20, 100);
        doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 110);

        doc.save('Service_Agreement.pdf');

        setTimeout(() => {
            setIsGenerating(false);
            onComplete(signature);
        }, 1000);
    };

    return (
        <div className="view-container p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-va-green-dark mb-2">Service Agreement</h1>
                <p className="text-gray-600">Please review and sign the contract below.</p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-6 h-64 overflow-y-auto text-sm text-gray-700">
                <p className="mb-4 font-bold">TERMS OF SERVICE</p>
                <p className="mb-2">1. SCOPE OF WORK: The Provider agrees to perform the services described in the attached proposal.</p>
                <p className="mb-2">2. PAYMENT: The Client agrees to pay the Provider the fees set forth in the proposal.</p>
                <p className="mb-2">3. CONFIDENTIALITY: The Provider will not disclose any confidential information belonging to the Client.</p>
                <p className="mb-2">4. TERMINATION: Either party may terminate this agreement with 30 days written notice.</p>
                <p>... (Full legal text would appear here)</p>
            </div>

            <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Type your full name to sign:</label>
                <input
                    type="text"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    placeholder="e.g. Jane Doe"
                    className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-va-green-light outline-none font-handwriting text-xl"
                />
            </div>

            <div className="flex gap-4">
                <button
                    onClick={onBack}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                >
                    Cancel
                </button>
                <button
                    onClick={handleSign}
                    disabled={!signature || isGenerating}
                    className={`flex-1 py-3 rounded-lg font-semibold text-white transition-all ${!signature || isGenerating
                            ? 'bg-gray-400 cursor-not-allowed'
                            : 'bg-gradient-to-r from-va-green-light to-va-purple hover:shadow-lg transform hover:scale-105'
                        }`}
                >
                    {isGenerating ? 'Generating PDF...' : 'Sign & Download PDF'}
                </button>
            </div>
        </div>
    );
}
