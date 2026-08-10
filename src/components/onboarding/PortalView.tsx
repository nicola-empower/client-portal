import React from 'react';
import StatusCard from './StatusCard';

interface PortalViewProps {
    completedSteps: number;
    totalSteps: number;
    contractSigned: boolean;
    formCompleted: boolean;
    filesUploaded: boolean;
    callBooked: boolean;
    onContinueForm: () => void;
    onUploadFiles: () => void;
    onBookCall: () => void;
}

export default function PortalView({
    completedSteps,
    totalSteps,
    contractSigned,
    formCompleted,
    filesUploaded,
    callBooked,
    onContinueForm,
    onUploadFiles,
    onBookCall,
}: PortalViewProps) {
    const isComplete = completedSteps === totalSteps;

    return (
        <div className="view-container p-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-va-green-dark mb-2">Your Project Dashboard</h1>
                <p className="text-gray-600 text-lg">Everything in one place, updated in real-time</p>
                <div
                    className={`mt-4 inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold ${isComplete ? 'bg-blue-100 text-blue-700' : 'bg-green-50 text-green-700'
                        }`}
                >
                    <span className={`w-2 h-2 rounded-full mr-2 ${isComplete ? 'bg-blue-500' : 'bg-green-500'}`}></span>
                    <span>
                        {isComplete ? 'Onboarding Complete! 🎉' : `${completedSteps} of ${totalSteps} steps completed`}
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {/* Contract Status */}
                <StatusCard
                    layoutId="step-contract"
                    title="Contract Status"
                    status="Just now"
                    description="Signed & Secured"
                    subtext="Contract #2024-0892"
                    isCompleted={true}
                />

                {/* Form Status */}
                {formCompleted ? (
                    <StatusCard
                        layoutId="step-form"
                        title="Onboarding Form"
                        status="Just now"
                        description="Form Completed"
                        subtext="All details captured"
                        isCompleted={true}
                    />
                ) : (
                    <StatusCard
                        layoutId="step-form"
                        title="Onboarding Form"
                        status="Pending"
                        statusColor="bg-orange-100 text-orange-600"
                        description="Ready to complete"
                        subtext="Click to start →"
                        isInteractive={true}
                        onClick={onContinueForm}
                    />
                )}

                {/* Files Status */}
                {filesUploaded ? (
                    <StatusCard
                        layoutId="step-files"
                        title="Project Files"
                        status="A moment ago"
                        description="3 Files Uploaded"
                        subtext="Logo, brand guide, content"
                        isCompleted={true}
                    />
                ) : (
                    <StatusCard
                        layoutId="step-files"
                        title="Project Files"
                        status="Waiting"
                        description="Upload area ready"
                        subtext="Max 100MB per file"
                        isInteractive={formCompleted} // Only interactive if form is done (simulating flow)
                        onClick={formCompleted ? onUploadFiles : undefined}
                        className={!formCompleted ? 'opacity-70' : ''}
                    />
                )}

                {/* Call Status */}
                {callBooked ? (
                    <StatusCard
                        layoutId="step-call"
                        title="Kick-off Call"
                        status="Just now"
                        description="Booked for 5th Aug, 10am"
                        subtext="Check your calendar!"
                        isCompleted={true}
                    />
                ) : (
                    <StatusCard
                        layoutId="step-call"
                        title={filesUploaded ? "Book Kick-off Call" : "Kick-off Call"}
                        status={filesUploaded ? undefined : "Waiting"}
                        description={filesUploaded ? "Final step!" : "Schedule when ready"}
                        subtext={filesUploaded ? "Click to book →" : "30-45 minutes"}
                        isInteractive={filesUploaded}
                        onClick={filesUploaded ? onBookCall : undefined}
                        className={!filesUploaded ? 'opacity-70' : ''}
                    />
                )}
            </div>

            <div className="bg-gradient-to-r from-va-green-light to-va-purple p-6 rounded-xl">
                <h3 className="text-white font-semibold text-lg mb-3">Quick Actions</h3>
                <div className="flex flex-wrap gap-3">
                    {!formCompleted && (
                        <button
                            onClick={onContinueForm}
                            className="bg-white text-va-green-dark px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all transform hover:scale-105"
                        >
                            Continue Form
                        </button>
                    )}
                    <button
                        onClick={onUploadFiles}
                        className="bg-white/20 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors"
                    >
                        Upload Files
                    </button>
                    <button
                        onClick={onBookCall}
                        className="bg-white/20 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition-colors"
                    >
                        View Timeline & Booking
                    </button>
                </div>
            </div>
        </div>
    );
}
