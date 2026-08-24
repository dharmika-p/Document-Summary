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
    <header className="border-b border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        
        {/* Simple Brand Logo & Title */}
        <div 
          onClick={onReset}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <FileText className="w-5 h-5 text-slate-800 dark:text-zinc-200" />
          <span className="font-bold text-base tracking-tight text-slate-900 dark:text-zinc-100">
            KeyPage
          </span>
        </div>

        {/* Action Controls */}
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
