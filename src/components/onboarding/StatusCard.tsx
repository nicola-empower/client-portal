import React from 'react';
import { motion, useAnimation } from 'framer-motion';

interface StatusCardProps {
    title: string;
    status?: string;
    statusColor?: string;
    description: string;
    subtext: string;
    icon?: React.ReactNode;
    isCompleted?: boolean;
    isInteractive?: boolean;
    onClick?: () => void;
    className?: string;
    layoutId?: string;
}

export default function StatusCard({
    title,
    status,
    statusColor = 'bg-gray-200 text-gray-600',
    description,
    subtext,
    icon,
    isCompleted = false,
    isInteractive = false,
    onClick,
    className = '',
    layoutId,
}: StatusCardProps) {
    const controls = useAnimation();

    const handleClick = async () => {
        if (isInteractive && onClick) {
            onClick();
        } else if (!isInteractive && !isCompleted) {
            // Shake animation for locked state
            await controls.start({
                x: [0, -10, 10, -10, 10, 0],
                transition: { duration: 0.4, ease: "easeInOut" }
            });
        }
    };

    const baseClasses = "p-6 rounded-xl transition-all duration-400 ease";
    const completedClasses = "bg-gradient-to-br from-va-green-light to-va-purple text-white transform -translate-y-0.5 shadow-[0_4px_12px_rgba(130,167,132,0.3)]";
    const interactiveClasses = "bg-gray-50 cursor-pointer hover:bg-gray-100 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,0,0,0.1)]";
    const defaultClasses = "bg-gray-50";

    let finalClasses = `${baseClasses} ${className} `;
    if (isCompleted) {
        finalClasses += completedClasses;
    } else if (isInteractive) {
        finalClasses += interactiveClasses;
    } else {
        finalClasses += defaultClasses;
    }

    return (
        <motion.div
            layoutId={layoutId}
            animate={controls}
            className={finalClasses}
            onClick={handleClick}
            whileHover={isInteractive ? { scale: 1.02 } : {}}
            whileTap={isInteractive ? { scale: 0.98 } : {}}
        >
            <div className="flex items-center justify-between mb-3">
                <h2 className={`font-bold text-xl flex items-center ${isCompleted ? 'text-white' : 'text-va-green-dark'}`}>
                    {isCompleted ? '✅ ' : icon} {title}
                </h2>
                {status && (
                    <span className={`text-xs px-2 py-1 rounded-full ${isCompleted ? 'text-white/90' : statusColor}`}>
                        {status}
                    </span>
                )}
            </div>
            <p className={`text-lg font-semibold ${isCompleted ? 'text-white' : 'text-gray-600'}`}>
                {description}
            </p>
            <p className={`text-sm mt-1 ${isCompleted ? 'text-white/90' : 'text-gray-400'}`}>
                {subtext}
            </p>
        </motion.div>
    );
}
