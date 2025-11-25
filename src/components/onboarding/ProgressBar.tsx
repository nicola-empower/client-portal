import React from 'react';

interface ProgressBarProps {
    completedSteps: number;
    totalSteps: number;
}

export default function ProgressBar({ completedSteps, totalSteps }: ProgressBarProps) {
    const percentage = (completedSteps / totalSteps) * 100;

    return (
        <div className="bg-gray-100 h-2 w-full">
            <div
                className="progress-bar bg-gradient-to-r from-va-green-light to-va-purple h-full rounded-r-full transition-all duration-800 ease-out"
                style={{ width: `${percentage}%` }}
            ></div>
        </div>
    );
}
