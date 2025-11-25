import React, { useState } from 'react';

interface PaymentStepProps {
    onComplete: () => void;
    onBack: () => void;
}

export default function PaymentStep({ onComplete, onBack }: PaymentStepProps) {
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            onComplete();
        }, 2000);
    };

    return (
        <div className="view-container p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-va-green-dark mb-2">Secure Payment</h1>
                <p className="text-gray-600">Please complete the deposit to secure your booking.</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-8">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-4">
                    <span className="text-gray-600">Service Deposit (50%)</span>
                    <span className="font-bold text-xl text-charcoal">£250.00</span>
                </div>
                <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>Total Project Value</span>
                    <span>£500.00</span>
                </div>
            </div>

            <div className="space-y-4 mb-8">
                <div className="p-4 border border-gray-300 rounded-lg flex items-center bg-gray-50">
                    <div className="w-8 h-5 bg-gray-300 rounded mr-3"></div>
                    <span className="font-mono text-gray-600">•••• •••• •••• 4242</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 border border-gray-300 rounded-lg bg-gray-50">
                        <span className="font-mono text-gray-600">12/25</span>
                    </div>
                    <div className="p-4 border border-gray-300 rounded-lg bg-gray-50">
                        <span className="font-mono text-gray-600">123</span>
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
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="flex-1 bg-gradient-to-r from-va-green-light to-va-purple text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105 flex justify-center items-center"
                >
                    {isProcessing ? (
                        <>
                            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                            Processing...
                        </>
                    ) : (
                        'Pay £250.00'
                    )}
                </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-4">
                🔒 Payments are secure and encrypted.
            </p>
        </div>
    );
}
