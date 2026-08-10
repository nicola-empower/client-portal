import React from 'react';
import { Notification, BrandTheme } from '../../types/onboarding';

interface NotificationSidebarProps {
    notifications: Notification[];
    isOpen: boolean;
    onClose: () => void;
    brandTheme?: BrandTheme;
}

export default function NotificationSidebar({ notifications, isOpen, onClose, brandTheme }: NotificationSidebarProps) {
    return (
        <div
            style={{
                backgroundColor: brandTheme ? `color-mix(in srgb, ${brandTheme.primaryColor} 30%, #090e18)` : '#0f172a',
            }}
            className={`fixed inset-y-0 right-0 w-80 backdrop-blur-xl border-l border-white/10 transform transition-transform duration-300 ease-in-out z-50 ${
                isOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
        >
            <div className="p-6 h-full flex flex-col">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold text-white tracking-wide">
                        <span style={brandTheme ? { color: brandTheme.accentColor } : {}} className="text-emerald-400">
                            Live
                        </span>{' '}
                        Updates
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        ✕
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto space-y-4">
                    {notifications.length === 0 ? (
                        <div className="text-center text-gray-500 mt-10">
                            <p>No new notifications</p>
                        </div>
                    ) : (
                        notifications.map((notification) => (
                            <div
                                key={notification.id}
                                style={
                                    !notification.read && brandTheme
                                        ? {
                                              backgroundColor: `${brandTheme.primaryColor}40`,
                                              borderColor: `${brandTheme.accentColor}50`,
                                          }
                                        : {}
                                }
                                className={`p-4 rounded-lg border ${
                                    notification.read ? 'bg-white/5 border-white/5' : 'bg-emerald-950/40 border-emerald-500/30'
                                } transition-all hover:bg-white/10`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span
                                        style={brandTheme ? { color: brandTheme.accentColor } : {}}
                                        className="text-xs font-medium text-emerald-400 uppercase tracking-wider"
                                    >
                                        System Alert
                                    </span>
                                    <span className="text-xs text-gray-400">
                                        {new Date(notification.timestamp).toLocaleTimeString([], {
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        })}
                                    </span>
                                </div>
                                <p className="text-gray-200 text-sm leading-relaxed">{notification.message}</p>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
