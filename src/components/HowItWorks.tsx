import React from 'react';

export default function HowItWorks() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-va-green-dark mb-6">How You Use It</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        We build it, you use it. Simple as that. Here's how easy it is to transform your client experience.
                    </p>
                </div>
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div
                            className="w-16 h-16 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                            1</div>
                        <h3 className="font-bold text-xl text-charcoal mb-4">We Build Your Portal</h3>
                        <p className="text-gray-600">Custom designed with your branding, automated workflows, and all the
                            features you need.</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-16 h-16 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                            2</div>
                        <h3 className="font-bold text-xl text-charcoal mb-4">You Send the Link</h3>
                        <p className="text-gray-600">New client? Just send them your portal link. No setup, no training, no
                            confusion.</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-16 h-16 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                            3</div>
                        <h3 className="font-bold text-xl text-charcoal mb-4">They Complete Everything</h3>
                        <p className="text-gray-600">Contracts, forms, file uploads, scheduling - all guided step-by-step
                            automatically.</p>
                    </div>
                    <div className="text-center">
                        <div
                            className="w-16 h-16 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-6">
                            4</div>
                        <h3 className="font-bold text-xl text-charcoal mb-4">You Get Notified</h3>
                        <p className="text-gray-600">Instant alerts when tasks are complete. All client data organised and ready
                            for you.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
