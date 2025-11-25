import React from 'react';
import { UseCaseType } from '../../types/onboarding';
import { USE_CASES } from '../../config/useCases';

interface UseCaseSelectorProps {
    selectedUseCase: UseCaseType;
    onSelect: (useCase: UseCaseType) => void;
}

export default function UseCaseSelector({ selectedUseCase, onSelect }: UseCaseSelectorProps) {
    return (
        <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Application Mode:</label>
            <select
                value={selectedUseCase}
                onChange={(e) => onSelect(e.target.value as UseCaseType)}
                className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-va-green-light focus:border-va-green-light bg-white text-gray-700 font-semibold"
            >
                {USE_CASES.map((useCase) => (
                    <option key={useCase.id} value={useCase.id}>
                        {useCase.label}
                    </option>
                ))}
            </select>
        </div>
    );
}
