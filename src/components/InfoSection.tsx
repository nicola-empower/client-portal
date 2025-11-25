import React from 'react';

export default function InfoSection() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-va-green-dark mb-6">What Is a Custom Client Portal?</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Think of it as your own private Airbnb for business relationships. A branded, automated hub where
                        clients complete onboarding, access resources, and stay updated on their project.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg">
                        <div className="text-5xl mb-6">🏠</div>
                        <h3 className="text-2xl font-bold text-va-green-dark mb-4">Your Branded Space</h3>
                        <p className="text-gray-600">Custom design, your colours, your logo. Clients feel like they're in your
                            premium workspace, not using generic software.</p>
                    </div>

                    <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg">
                        <div className="text-5xl mb-6">🤖</div>
                        <h3 className="text-2xl font-bold text-va-green-dark mb-4">Smart Automation</h3>
                        <p className="text-gray-600">Forms auto-save, files organise themselves, progress updates automatically.
                            Like having a virtual assistant for every client.</p>
                    </div>

                    <div className="text-center p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-white shadow-lg">
                        <div className="text-5xl mb-6">📱</div>
                        <h3 className="text-2xl font-bold text-va-green-dark mb-4">Always Accessible</h3>
                        <p className="text-gray-600">Works perfectly on phone, tablet, or desktop. Clients can check progress,
                            upload files, or complete tasks anytime, anywhere.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
