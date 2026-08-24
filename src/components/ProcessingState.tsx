import React from 'react';
import { Loader2, FileText, Cpu, Sparkles, CheckCircle2 } from 'lucide-react';
import type { ProcessingStatus } from '../types';

interface ProcessingStateProps {
  status: ProcessingStatus;
  fileName: string;
}

export const ProcessingState: React.FC<ProcessingStateProps> = ({ status, fileName }) => {
  const getStageIcon = () => {
    switch (status.stage) {
      case 'reading':
        return <FileText className="w-8 h-8 text-blue-500 animate-bounce" />;
      case 'ocr':
        return <Cpu className="w-8 h-8 text-purple-500 animate-spin" />;
      case 'summarizing':
        return <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />;
      case 'completed':
        return <CheckCircle2 className="w-8 h-8 text-emerald-500" />;
      default:
        return <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto py-16 px-6 text-center space-y-6">
      <div className="relative inline-flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 dark:bg-blue-500/10 blur-xl animate-pulse" />
        <div className="relative w-24 h-24 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center justify-center">
          {getStageIcon()}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100">
          Processing <span className="text-blue-600 dark:text-blue-400">{fileName}</span>
        </h3>
        <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
          {status.message}
        </p>
      </div>

      <div className="space-y-1 max-w-md mx-auto">
        <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden p-0.5 border border-slate-300 dark:border-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(5, status.progress))}%` }}
          />
        </div>
        <div className="flex justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
          <span>Stage: {status.stage.toUpperCase()}</span>
          <span>{status.progress}%</span>
        </div>
      </div>

      <div className="pt-4 grid grid-cols-3 gap-2 max-w-md mx-auto">
        <div className={`p-2 rounded-xl border text-xs font-medium ${
          status.progress >= 20
            ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300'
            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
        }`}>
          1. Text Extraction
        </div>
        <div className={`p-2 rounded-xl border text-xs font-medium ${
          status.progress >= 60
            ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
        }`}>
          2. NLP Analysis
        </div>
        <div className={`p-2 rounded-xl border text-xs font-medium ${
          status.progress >= 90
            ? 'bg-purple-50 dark:bg-purple-950/50 border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300'
            : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
        }`}>
          3. Summary & Insights
        </div>
      </div>
    </div>
  );
};
