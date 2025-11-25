"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Client, ClientData, StepType } from '../../types/onboarding';
import { USE_CASES } from '../../config/useCases';
import ProgressBar from './ProgressBar';
import StatusCard from './StatusCard';
import ContractStep from './steps/ContractStep';
import PaymentStep from './steps/PaymentStep';
import CredentialsStep from './steps/CredentialsStep';
import CredentialVault from './steps/CredentialVault';
import BrandingQuestionnaire from './steps/BrandingQuestionnaire';
import FormView from './FormView';
import FileUploader from './steps/FileUploader';

interface OnboardingContainerProps {
    client: Client;
    onUpdate: (updatedData: ClientData) => void;
    onBackToAdmin: () => void;
    onNotify: (message: string) => void;
}

export default function OnboardingContainer({ client, onUpdate, onBackToAdmin, onNotify }: OnboardingContainerProps) {
    const [activeStepId, setActiveStepId] = useState<string | null>(null);

    const currentConfig = USE_CASES.find((uc) => uc.id === client.workflow) || USE_CASES[0];
    const totalSteps = currentConfig.steps.length;
    const clientData = client.data;

    // Helper to check if a specific step is complete
    const isStepComplete = (type: StepType) => {
        switch (type) {
            case 'contract': return clientData.contractSigned;
            case 'payment': return clientData.paymentStatus === 'paid';
            case 'form': return Object.keys(clientData.formData).length > 0;
            case 'credentials': return Object.keys(clientData.credentials).length > 0;
            case 'file-upload': return clientData.files.length > 0;
            default: return false;
        }
    };

    // Calculate completed steps based on data state
    const getCompletedStepsCount = () => {
        let count = 0;
        currentConfig.steps.forEach(step => {
            if (isStepComplete(step.type)) count++;
        });
        return count;
    };

    const completedSteps = getCompletedStepsCount();
    const isComplete = completedSteps === totalSteps;

    const handleStepClick = (stepId: string, isInteractive: boolean, isLocked: boolean) => {
        if (isInteractive && !isLocked) {
            setActiveStepId(stepId);
        }
    };

    const handleContractComplete = (signature: string) => {
        onUpdate({ ...clientData, contractSigned: true, signature });
        onNotify('signed the Service Agreement.');
        setActiveStepId(null);
    };

    const handlePaymentComplete = () => {
        onUpdate({ ...clientData, paymentStatus: 'paid' });
        onNotify('paid the deposit.');
        setActiveStepId(null);
    };

    const handleFormComplete = () => {
        onUpdate({ ...clientData, formData: { completed: true } });
        onNotify('submitted the intake form.');
        setActiveStepId(null);
    };

    const handleCredentialsComplete = (creds: Record<string, string>) => {
        onUpdate({ ...clientData, credentials: creds });
        onNotify('securely shared credentials.');
        setActiveStepId(null);
    };

    const handleFileUpload = () => {
        if (clientData.files.length === 0) {
            onUpdate({ ...clientData, files: ['logo.png', 'brand.pdf'] });
            onNotify('uploaded new files.');
        }
    };

    const renderActiveStep = () => {
        const step = currentConfig.steps.find(s => s.id === activeStepId);
        if (!step) return null;

        let StepComponent = null;

        // Use custom components for specific workflows or step types
        if (client.workflow === 'social-media') {
            if (step.type === 'form') {
                StepComponent = <BrandingQuestionnaire onComplete={handleFormComplete} onBack={() => setActiveStepId(null)} />;
            } else if (step.type === 'credentials') {
                StepComponent = <CredentialVault onComplete={handleCredentialsComplete} onBack={() => setActiveStepId(null)} />;
            }
        }

        if (!StepComponent) {
            switch (step.type) {
                case 'contract':
                    StepComponent = <ContractStep onComplete={handleContractComplete} onBack={() => setActiveStepId(null)} />;
                    break;
                case 'payment':
                    StepComponent = <PaymentStep onComplete={handlePaymentComplete} onBack={() => setActiveStepId(null)} />;
                    break;
                case 'form':
                    StepComponent = <FormView onComplete={handleFormComplete} onBack={() => setActiveStepId(null)} />;
                    break;
                case 'credentials':
                    StepComponent = <CredentialsStep onComplete={handleCredentialsComplete} onBack={() => setActiveStepId(null)} />;
                    break;
                case 'file-upload':
                    StepComponent = <FileUploader onComplete={handleFileUpload} onBack={() => setActiveStepId(null)} title={step.title} description={step.description} />;
                    break;
                default:
                    return null;
            }
        }

        return (
            <motion.div
                layoutId={`step-${step.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="h-full"
            >
                {StepComponent}
            </motion.div>
        );
    };

    return (
        <div className="min-h-screen bg-light-gray py-10 px-4 flex items-center justify-center">
            <div className="w-full max-w-2xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-va-green-dark text-white flex items-center justify-center font-bold mr-3">
                            {client.name.charAt(0)}
                        </div>
                        <div>
                            <h2 className="font-bold text-gray-800">Welcome, {client.name}</h2>
                            <p className="text-sm text-gray-500">{client.company}</p>
                        </div>
                    </div>
                    <button onClick={onBackToAdmin} className="text-sm text-gray-500 hover:text-gray-800 underline">
                        Exit Client View
                    </button>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col">
                    <ProgressBar completedSteps={completedSteps} totalSteps={totalSteps} />

                    <div className="flex-1 relative">
                        <AnimatePresence>
                            {activeStepId ? (
                                renderActiveStep()
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="view-container p-8"
                                >
                                    <div className="text-center mb-8">
                                        <h1 className="text-3xl font-bold text-va-green-dark mb-2">{currentConfig.label}</h1>
                                        <p className="text-gray-600 text-lg">Your personalized onboarding journey.</p>
                                        <div
                                            className={`mt-4 inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${isComplete ? 'bg-blue-100 text-blue-700' : 'bg-green-50 text-green-700'
                                                }`}
                                        >
                                            <span className={`w-2 h-2 rounded-full mr-2 ${isComplete ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                                            <span>
                                                {isComplete ? 'All Steps Complete! 🎉' : `${completedSteps} of ${totalSteps} steps completed`}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                        {currentConfig.steps.map((step, index) => {
                                            const completed = isStepComplete(step.type);
                                            // Strict Gating: Step is locked if previous step is not complete
                                            const previousStep = index > 0 ? currentConfig.steps[index - 1] : null;
                                            const isLocked = previousStep ? !isStepComplete(previousStep.type) : false;

                                            const isFileUpload = step.type === 'file-upload';

                                            // Determine Icon
                                            let icon = '📋';
                                            if (step.type === 'contract') icon = '✍️';
                                            if (step.type === 'payment') icon = '💳';
                                            if (step.type === 'form') icon = '📝';
                                            if (step.type === 'credentials') icon = '🔐';
                                            if (step.type === 'file-upload') icon = '☁️';

                                            if (isLocked) icon = '🔒';

                                            return (
                                                <StatusCard
                                                    key={step.id}
                                                    layoutId={`step-${step.id}`}
                                                    title={step.title}
                                                    status={completed ? 'Completed' : isLocked ? 'Locked' : 'Pending'}
                                                    statusColor={
                                                        completed ? 'bg-green-100 text-green-700' :
                                                            isLocked ? 'bg-gray-100 text-gray-400' :
                                                                'bg-orange-100 text-orange-600'
                                                    }
                                                    description={completed ? 'Done' : isLocked ? 'Complete previous step' : step.description}
                                                    subtext={completed ? 'Saved' : step.subtext || ''}
                                                    icon={icon}
                                                    isCompleted={completed}
                                                    isInteractive={!completed && !isLocked}
                                                    onClick={() => {
                                                        handleStepClick(step.id, !completed, isLocked);
                                                    }}
                                                    className={!completed && !isLocked ? 'cursor-pointer hover:shadow-md' : isLocked ? 'opacity-70 cursor-not-allowed' : ''}
                                                />
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
}
