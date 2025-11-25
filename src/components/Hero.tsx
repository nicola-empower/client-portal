import React from 'react';

export default function Hero() {
    return (
        <section className="hero-gradient min-h-screen flex items-center justify-center relative overflow-hidden">
            <div className="absolute top-20 left-20 w-20 h-20 bg-white/10 rounded-full animate-float"></div>
            <div className="absolute bottom-32 right-16 w-16 h-16 bg-white/10 rounded-full animate-float"
                style={{ animationDelay: '-2s' }}></div>
            <div className="absolute top-1/3 right-1/4 w-12 h-12 bg-white/10 rounded-full animate-float"
                style={{ animationDelay: '-4s' }}></div>

            <div className="text-center text-white px-6 max-w-5xl mx-auto">
                <div className="glass-effect inline-flex items-center px-4 py-2 rounded-full mb-8">
                    <span className="w-2 h-2 bg-white rounded-full mr-2 animate-bounce-subtle"></span>
                    <span className="text-sm font-semibold">Transform Your Client Experience</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    Client Onboarding<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                        as Simple as
                    </span><br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                        Airbnb Check-in
                    </span>
                </h1>

                <p className="text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed">
                    Stop losing clients to confusing onboarding. Create a branded portal that guides them through every step
                    automatically.
                </p>

                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
                    <a href="#demo"
                        className="bg-white text-va-green-dark px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all transform hover:scale-105">
                        Try the Interactive Demo
                    </a>
                    <a href="https://empowervaservices.co.uk/contact-us/"
                        className="glass-effect text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/20 transition-all">
                        Book a Consultation
                    </a>
                </div>

                <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                    <div className="text-center">
                        <div className="text-3xl font-bold mb-2">87%</div>
                        <div className="text-sm text-gray-300">Faster Onboarding</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold mb-2">0</div>
                        <div className="text-sm text-gray-300">Lost Files</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl font-bold mb-2">24/7</div>
                        <div className="text-sm text-gray-300">Client Access</div>
                    </div>
                </div>
            </div>
        </section>
    );
}
