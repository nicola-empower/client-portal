import React from 'react';
import { BrandTheme } from '@/types/onboarding';
import { DEFAULT_THEMES } from '@/lib/useClientStore';

interface BrandCustomizerProps {
  currentTheme: BrandTheme;
  onSelectTheme: (theme: BrandTheme) => void;
  onClose: () => void;
}

export default function BrandCustomizer({
  currentTheme,
  onSelectTheme,
  onClose,
}: BrandCustomizerProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Agency Brand Customiser</h2>
            <p className="text-sm text-gray-500">
              Customise accent colours for your client-facing onboarding portal
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Theme Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          {DEFAULT_THEMES.map(theme => {
            const isSelected = currentTheme.id === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => onSelectTheme(theme)}
                className={`p-4 rounded-xl border-2 text-left transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-emerald-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-500/20'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div>
                  <div className="font-semibold text-gray-900 text-sm mb-1">{theme.name}</div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-4 h-4 rounded-full inline-block shadow-sm"
                      style={{ backgroundColor: theme.primaryColor }}
                    />
                    <span
                      className="w-4 h-4 rounded-full inline-block shadow-sm"
                      style={{ backgroundColor: theme.accentColor }}
                    />
                  </div>
                </div>
                {isSelected && (
                  <span className="text-xs font-bold px-2.5 py-1 bg-emerald-600 text-white rounded-full">
                    Active
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Preview Card */}
        <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 mb-6">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            Live Preview
          </div>
          <div
            className={`p-5 rounded-lg text-white shadow-lg bg-gradient-to-r ${currentTheme.gradientFrom} ${currentTheme.gradientTo}`}
          >
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                Client Portal Preview
              </span>
              <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full text-white">
                Step 1 of 4
              </span>
            </div>
            <h4 className="text-lg font-bold">Welcome to Empower Digital</h4>
            <p className="text-xs text-white/80 mt-1">
              Your onboarding is customised with {currentTheme.name}
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-medium rounded-lg shadow-sm transition-colors text-sm"
          >
            Done & Apply
          </button>
        </div>
      </div>
    </div>
  );
}
