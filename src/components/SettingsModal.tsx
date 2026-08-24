import React, { useState } from 'react';
import { X, Key, Cpu, Sparkles, Shield, Save } from 'lucide-react';
import type { SummaryOptions } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: SummaryOptions;
  onSaveOptions: (newOptions: SummaryOptions) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  options,
  onSaveOptions
}) => {
  const [useAiApi, setUseAiApi] = useState(options.useAiApi || false);
  const [apiKey, setApiKey] = useState(options.apiKey || '');
  const [focusTone, setFocusTone] = useState(options.focusTone || 'balanced');

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveOptions({
      ...options,
      useAiApi,
      apiKey: apiKey.trim(),
      focusTone
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-blue-500" />
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Summarizer Settings
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs sm:text-sm">
          
          <div className="space-y-2">
            <label className="font-bold text-slate-800 dark:text-slate-200 block">
              Summarization Engine
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setUseAiApi(false)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  !useAiApi
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100 font-bold ring-2 ring-blue-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center space-x-1.5 mb-1">
                  <Shield className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs">Offline NLP Engine</span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                  100% private, client-side NLP (No API key needed)
                </p>
              </button>

              <button
                onClick={() => setUseAiApi(true)}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  useAiApi
                    ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/40 text-purple-900 dark:text-purple-100 font-bold ring-2 ring-purple-500/20'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-600 dark:text-slate-400'
                }`}
              >
                <div className="flex items-center space-x-1.5 mb-1">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  <span className="text-xs">Gemini API (Optional)</span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                  Abstractive LLM intelligence (Requires API key)
                </p>
              </button>
            </div>
          </div>

          {useAiApi && (
            <div className="space-y-1.5">
              <label className="font-bold text-slate-800 dark:text-slate-200 flex items-center">
                <Key className="w-3.5 h-3.5 mr-1 text-amber-500" /> Google Gemini API Key
              </label>
              <input
                type="password"
                placeholder="AIzaSy..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <p className="text-[10px] text-slate-500">
                Your key is stored strictly in browser localStorage and never sent to external servers.
              </p>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="font-bold text-slate-800 dark:text-slate-200 block">
              Default Focus Tone
            </label>
            <select
              value={focusTone}
              onChange={(e) => setFocusTone(e.target.value as any)}
              className="w-full px-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="balanced">Balanced (Standard Executive)</option>
              <option value="executive">Executive Strategic Briefing</option>
              <option value="technical">Technical Deep Dive</option>
              <option value="simplified">Simplified / Layman's Terms</option>
            </select>
          </div>

        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 flex justify-end space-x-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center px-4 py-2 text-xs font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/20"
          >
            <Save className="w-3.5 h-3.5 mr-1.5" />
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  );
};
