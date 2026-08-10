import React, { useState } from 'react';

interface BrandingQuestionnaireProps {
    onComplete: () => void;
    onBack: () => void;
}

export default function BrandingQuestionnaire({ onComplete, onBack }: BrandingQuestionnaireProps) {
    const [step, setStep] = useState(1);
    const [tone, setTone] = useState(50); // 0 = Serious, 100 = Playful
    const [audience, setAudience] = useState('');
    const [style, setStyle] = useState<string[]>([]);

    const handleStyleToggle = (s: string) => {
        if (style.includes(s)) {
            setStyle(style.filter(i => i !== s));
        } else {
            setStyle([...style, s]);
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <div className="mb-8">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Brand Identity</h2>
                    <span className="text-sm text-gray-500">Step {step} of 3</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="bg-va-green-dark h-2 rounded-full transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }}></div>
                </div>
            </div>

            {step === 1 && (
                <div className="animate-fade-in">
                    <h3 className="text-xl font-semibold mb-6">What's your brand's voice?</h3>
                    <div className="mb-8">
                        <div className="flex justify-between text-sm font-medium text-gray-600 mb-2">
                            <span>Corporate & Serious</span>
                            <span>Fun & Playful</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={tone}
                            onChange={(e) => setTone(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-va-green-dark"
                        />
                        <div className="mt-4 text-center text-va-green-dark font-semibold">
                            {tone < 30 ? "Professional & Authoritative" : tone > 70 ? "Energetic & Casual" : "Balanced & Approachable"}
                        </div>
                    </div>
                    <button onClick={() => setStep(2)} className="w-full py-3 bg-va-green-dark text-white rounded-xl font-bold hover:bg-va-green-light transition-colors">
                        Next: Target Audience →
                    </button>
                </div>
            )}

            {step === 2 && (
                <div className="animate-fade-in">
                    <h3 className="text-xl font-semibold mb-6">Who are we talking to?</h3>
                    <textarea
                        className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-va-green-light outline-none h-32 mb-6"
                        placeholder="Describe your ideal customer (e.g., 'Busy mums aged 30-45 who love organic food')..."
                        value={audience}
                        onChange={(e) => setAudience(e.target.value)}
                    />
                    <div className="flex gap-4">
                        <button onClick={() => setStep(1)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                            ← Back
                        </button>
                        <button onClick={() => setStep(3)} className="flex-1 py-3 bg-va-green-dark text-white rounded-xl font-bold hover:bg-va-green-light transition-colors">
                            Next: Visual Style →
                        </button>
                    </div>
                </div>
            )}

            {step === 3 && (
                <div className="animate-fade-in">
                    <h3 className="text-xl font-semibold mb-6">Pick your aesthetic keywords</h3>
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {['Minimalist', 'Bold', 'Vintage', 'Luxury', 'Tech', 'Organic'].map((s) => (
                            <button
                                key={s}
                                onClick={() => handleStyleToggle(s)}
                                className={`p-4 rounded-xl border-2 font-medium transition-all ${style.includes(s)
                                        ? 'border-va-green-dark bg-va-green-dark/10 text-va-green-dark'
                                        : 'border-gray-200 text-gray-500 hover:border-gray-300'
                                    }`}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        <button onClick={() => setStep(2)} className="flex-1 py-3 bg-gray-100 text-gray-600 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                            ← Back
                        </button>
                        <button onClick={onComplete} className="flex-1 py-3 bg-va-green-dark text-white rounded-xl font-bold hover:bg-va-green-light transition-colors shadow-lg">
                            Complete Profile ✨
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
