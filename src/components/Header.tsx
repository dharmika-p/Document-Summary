import React from 'react';
import { FileText, RefreshCw, Moon, Sun, Settings } from 'lucide-react';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenSettings: () => void;
  onReset: () => void;
  hasDocument: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  onOpenSettings,
  onReset,
  hasDocument
}) => {
  return (
    <header className="border-b border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        
        {/* Minimal Logo & Title */}
        <div 
          onClick={onReset}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          <div className="p-1.5 rounded-lg bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-900">
            <FileText className="w-4 h-4" />
          </div>
          <span className="font-semibold text-sm tracking-tight text-slate-900 dark:text-zinc-100">
            DocuSummary
          </span>
        </div>

        {/* Minimal Controls */}
        <div className="flex items-center space-x-2">
          {hasDocument && (
            <button
              onClick={onReset}
              className="inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-lg text-slate-700 dark:text-zinc-300 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5 mr-1.5" />
              New Document
            </button>
          )}

          <button
            onClick={() => setDarkMode(prev => !prev)}
            className="p-2 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            title="Toggle theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
          </button>

          <button
            onClick={onOpenSettings}
            className="p-2 rounded-lg text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
