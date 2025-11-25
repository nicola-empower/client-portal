import React from 'react';

export default function UseCases() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-va-green-dark mb-6">A Hub for Any Process</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        This isn't just for client onboarding. This intuitive UI can be adapted to streamline any guided
                        process, creating a bespoke experience for anyone you work with.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="use-case-card p-8 rounded-2xl shadow-lg">
                        <div className="text-4xl mb-6">🎓</div>
                        <h3 className="text-xl font-bold text-va-green-dark mb-4">Online Course Delivery</h3>
                        <p className="text-gray-600">Guide students through modules, quizzes, and resource downloads in a
                            structured, easy-to-follow path.</p>
                    </div>
                    <div className="use-case-card p-8 rounded-2xl shadow-lg">
                        <div className="text-4xl mb-6">💼</div>
                        <h3 className="text-xl font-bold text-va-green-dark mb-4">New Employee Onboarding</h3>
                        <p className="text-gray-600">Automate HR paperwork, IT setup requests, and training schedules for new
                            hires to get them productive faster.</p>
                    </div>
                    <div className="use-case-card p-8 rounded-2xl shadow-lg">
                        <div className="text-4xl mb-6">🎉</div>
                        <h3 className="text-xl font-bold text-va-green-dark mb-4">Event & Wedding Planning</h3>
                        <p className="text-gray-600">Give your clients a central place to manage vendors, guest lists, payments,
                            and timelines, reducing stress.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
