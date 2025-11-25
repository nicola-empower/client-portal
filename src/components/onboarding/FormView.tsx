import React from 'react';

interface FormViewProps {
    onBack: () => void;
    onComplete: () => void;
}

export default function FormView({ onBack, onComplete }: FormViewProps) {
    return (
        <div className="view-container p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-va-green-dark mb-2">Quick Project Details</h1>
                <p className="text-gray-600">Just a few questions to personalise your experience</p>
            </div>
            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">What's your main goal for this project?</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <label className="airbnb-style-card flex items-center p-4 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="goal" className="mr-3" />
                            <span>🚀 Launch new product</span>
                        </label>
                        <label className="airbnb-style-card flex items-center p-4 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="goal" className="mr-3" />
                            <span>📈 Improve existing</span>
                        </label>
                        <label className="airbnb-style-card flex items-center p-4 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="goal" className="mr-3" />
                            <span>🎯 Rebrand/redesign</span>
                        </label>
                        <label className="airbnb-style-card flex items-center p-4 rounded-lg cursor-pointer hover:bg-gray-50">
                            <input type="radio" name="goal" className="mr-3" />
                            <span>🤔 Not sure yet</span>
                        </label>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">When do you need this completed?</label>
                    <select className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-va-green-light focus:border-transparent outline-none">
                        <option>ASAP (Rush job)</option>
                        <option>Within 2-4 weeks</option>
                        <option>Within 1-2 months</option>
                        <option>No specific deadline</option>
                    </select>
                </div>
                <div className="flex gap-4 pt-4">
                    <button
                        onClick={onBack}
                        className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                    >
                        ← Back to Dashboard
                    </button>
                    <button
                        onClick={onComplete}
                        className="flex-1 bg-gradient-to-r from-va-green-light to-va-purple text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all transform hover:scale-105"
                    >
                        Complete Form ✓
                    </button>
                </div>
            </div>
        </div>
    );
}
