import React, { useState } from 'react';

interface InitialViewProps {
    onContractSigned: () => void;
}

export default function InitialView({ onContractSigned }: InitialViewProps) {
    const [isChecked, setIsChecked] = useState(false);

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.checked) {
            setIsChecked(true);
            setTimeout(() => {
                onContractSigned();
            }, 300);
        }
    };

    return (
        <div className="view-container p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-va-green-dark mb-2">Welcome, Sarah! 👋</h1>
                <p className="text-gray-600 text-lg">Your project onboarding is as simple as an Airbnb check-in.</p>
                <p className="text-sm text-va-purple mt-2 font-medium">Just check off each step to get started →</p>
            </div>

            <div className="space-y-4">
                <label className="airbnb-style-card flex items-center p-5 rounded-xl cursor-pointer group hover:shadow-md transition-all">
                    <input
                        type="checkbox"
                        className="checkbox-custom"
                        checked={isChecked}
                        onChange={handleCheckboxChange}
                    />
                    <div className="ml-4 flex-1">
                        <span className="text-xl text-charcoal font-semibold block">📄 Sign Your Contract</span>
                        <span className="text-sm text-gray-500 mt-1 block">Quick e-signature, no printing needed</span>
                    </div>
                    <div className="text-va-green-light opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                    </div>
                </label>

                <div className="airbnb-style-card p-5 rounded-xl text-gray-400 opacity-50">
                    <div className="flex items-center">
                        <div className="w-6 h-6 bg-gray-200 rounded-md mr-4"></div>
                        <div className="flex-1">
                            <span className="text-xl font-semibold block">📝 Complete Onboarding Form</span>
                            <span className="text-sm mt-1 block">5 minutes to tell us about your project</span>
                        </div>
                    </div>
                </div>

                <div className="airbnb-style-card p-5 rounded-xl text-gray-400 opacity-50">
                    <div className="flex items-center">
                        <div className="w-6 h-6 bg-gray-200 rounded-md mr-4"></div>
                        <div className="flex-1">
                            <span className="text-xl font-semibold block">📁 Upload Project Files</span>
                            <span className="text-sm mt-1 block">Drag & drop your assets securely</span>
                        </div>
                    </div>
                </div>

                <div className="airbnb-style-card p-5 rounded-xl text-gray-400 opacity-50">
                    <div className="flex items-center">
                        <div className="w-6 h-6 bg-gray-200 rounded-md mr-4"></div>
                        <div className="flex-1">
                            <span className="text-xl font-semibold block">📅 Book Your Kick-off Call</span>
                            <span className="text-sm mt-1 block">Pick a time that works for you</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
