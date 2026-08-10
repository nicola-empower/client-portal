import React, { useState } from 'react';
import { OnboardingStep, StepType } from '@/types/onboarding';

interface WorkflowBuilderProps {
  clientName: string;
  onClose: () => void;
  onSaveSteps: (steps: OnboardingStep[]) => void;
}

const ALL_AVAILABLE_STEPS: OnboardingStep[] = [
  {
    id: 'step-contract',
    type: 'contract',
    title: 'Service Agreement & Digital Signature',
    description: 'Review and sign terms of service with instant PDF generation',
    isInteractive: true,
    required: true,
  },
  {
    id: 'step-payment',
    type: 'payment',
    title: 'Deposit Payment & Retainer',
    description: 'Secure deposit processing via card or bank transfer',
    isInteractive: true,
    required: true,
  },
  {
    id: 'step-form',
    type: 'form',
    title: 'Client Intake Questionnaire',
    description: 'Collect branding, goals, preferences, and key deliverables',
    isInteractive: true,
    required: true,
  },
  {
    id: 'step-file-upload',
    type: 'file-upload',
    title: 'Brand Asset Upload Center',
    description: 'Drag-and-drop logos, guidelines, and project collateral',
    isInteractive: true,
    required: true,
  },
  {
    id: 'step-credentials',
    type: 'credentials',
    title: 'Rust WASM Zero-Knowledge Credentials Vault',
    description: 'Encrypted client-side storage for passwords, logins, and API keys',
    isInteractive: true,
    required: false,
  },
];

export default function WorkflowBuilder({
  clientName,
  onClose,
  onSaveSteps,
}: WorkflowBuilderProps) {
  const [activeSteps, setActiveSteps] = useState<OnboardingStep[]>(ALL_AVAILABLE_STEPS);

  const toggleStep = (stepId: string) => {
    setActiveSteps(prev =>
      prev.map(step => (step.id === stepId ? { ...step, required: !step.required } : step))
    );
  };

  const handleSave = () => {
    onSaveSteps(activeSteps.filter(s => s.required));
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Custom Workflow Builder</h2>
            <p className="text-sm text-gray-500">
              Configure required onboarding steps for <span className="font-semibold text-emerald-700">{clientName}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 mb-6 max-h-[60vh] overflow-y-auto pr-1">
          {activeSteps.map((step, idx) => (
            <div
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-start gap-4 ${
                step.required
                  ? 'border-emerald-500 bg-emerald-50/30'
                  : 'border-gray-200 bg-gray-50 opacity-60'
              }`}
            >
              <div className="mt-1">
                <input
                  type="checkbox"
                  checked={step.required}
                  onChange={() => toggleStep(step.id)}
                  className="w-5 h-5 accent-emerald-600 rounded cursor-pointer"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold text-gray-400">Step {idx + 1}</span>
                  <h4 className="font-semibold text-gray-900 text-sm">{step.title}</h4>
                  {step.type === 'credentials' && (
                    <span className="text-[10px] font-extrabold px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full border border-purple-200">
                      🦀 Rust WASM
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            {activeSteps.filter(s => s.required).length} of {ALL_AVAILABLE_STEPS.length} steps active
          </span>
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-medium rounded-lg text-sm shadow-sm transition-colors"
            >
              Save Workflow Configuration
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
