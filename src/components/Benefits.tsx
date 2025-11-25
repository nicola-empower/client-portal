import React from 'react';

export default function Benefits() {
    return (
        <section className="py-20 bg-light-gray">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-va-green-dark mb-6">What It Does For You</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Eliminates the chaos of email chains, lost files, and confused clients. Everything happens in one
                        beautiful, organised space.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div
                                className="w-12 h-12 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                1</div>
                            <div>
                                <h3 className="font-bold text-xl text-charcoal mb-2">Eliminates Back-and-Forth</h3>
                                <p className="text-gray-600">No more "Did you get my email?" or "Which version is current?"
                                    Everything is organised and accessible in one place.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div
                                className="w-12 h-12 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                2</div>
                            <div>
                                <h3 className="font-bold text-xl text-charcoal mb-2">Automates Admin Tasks</h3>
                                <p className="text-gray-600">Forms auto-populate, reminders send themselves, progress tracking
                                    happens automatically. Focus on the work, not the paperwork.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div
                                className="w-12 h-12 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                3</div>
                            <div>
                                <h3 className="font-bold text-xl text-charcoal mb-2">Creates a Premium Experience</h3>
                                <p className="text-gray-600">Clients feel special and important. They can see exactly what's
                                    happening and when, building trust and reducing anxiety.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div
                                className="w-12 h-12 bg-gradient-to-r from-va-green-light to-va-purple rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                                4</div>
                            <div>
                                <h3 className="font-bold text-xl text-charcoal mb-2">Scales Your Business</h3>
                                <p className="text-gray-600">Handle 5x more clients without 5x more work. The portal does the
                                    heavy lifting while you focus on delivery.</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-white p-8 rounded-2xl shadow-2xl">
                            <div className="text-center mb-6">
                                <h4 className="font-bold text-va-green-dark text-lg">Before vs After</h4>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                    <span className="text-sm text-red-700">😫 15+ emails per client</span>
                                    <span className="text-sm text-green-700">→ 2-3 emails total</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                    <span className="text-sm text-red-700">😫 Lost files & versions</span>
                                    <span className="text-sm text-green-700">→ Everything organised</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                    <span className="text-sm text-red-700">😫 Confused clients</span>
                                    <span className="text-sm text-green-700">→ Clear progress tracking</span>
                                </div>
                                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                                    <span className="text-sm text-red-700">😫 Manual follow-ups</span>
                                    <span className="text-sm text-green-700">→ Automated reminders</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
