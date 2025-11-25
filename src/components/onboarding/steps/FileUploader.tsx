import React, { useState, useRef } from 'react';

interface FileUploaderProps {
    onComplete: () => void;
    onBack: () => void;
    title?: string;
    description?: string;
}

export default function FileUploader({ onComplete, onBack, title = "Upload Files", description = "Drag and drop your files here" }: FileUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            simulateUpload(files[0]);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            simulateUpload(e.target.files[0]);
        }
    };

    const simulateUpload = (file: File) => {
        setIsUploading(true);
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            setUploadProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    onComplete();
                }, 500);
            }
        }, 100);
    };

    return (
        <div className="p-8 animate-fade-in">
            <button onClick={onBack} className="text-sm text-gray-500 hover:text-gray-800 mb-6 flex items-center">
                ← Back
            </button>

            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-va-green-dark">{title}</h2>
                <p className="text-gray-600 mt-2">{description}</p>
            </div>

            <div
                className={`border-3 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ${isDragging
                        ? 'border-va-green-light bg-green-50 scale-105'
                        : 'border-gray-300 hover:border-va-green-light hover:bg-gray-50'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !isUploading && fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    disabled={isUploading}
                />

                {isUploading ? (
                    <div className="max-w-xs mx-auto">
                        <div className="text-4xl mb-4 animate-bounce">📤</div>
                        <p className="font-bold text-gray-700 mb-2">Uploading...</p>
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className="bg-va-green-dark h-2.5 rounded-full transition-all duration-100"
                                style={{ width: `${uploadProgress}%` }}
                            ></div>
                        </div>
                        <p className="text-sm text-gray-500 mt-2">{uploadProgress}%</p>
                    </div>
                ) : (
                    <div className="cursor-pointer">
                        <div className="text-6xl mb-4 text-gray-300">☁️</div>
                        <p className="text-xl font-bold text-gray-700 mb-2">Click to upload or drag and drop</p>
                        <p className="text-sm text-gray-500">PDF, DOCX, JPG, PNG (Max 10MB)</p>
                    </div>
                )}
            </div>
        </div>
    );
}
