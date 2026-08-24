import React from 'react';
import { Loader2 } from 'lucide-react';
import type { ProcessingStatus } from '../types';

interface ProcessingStateProps {
  status: ProcessingStatus;
  fileName: string;
}

export const ProcessingState: React.FC<ProcessingStateProps> = ({ status, fileName }) => {
  return (
    <div className="w-full max-w-md mx-auto py-16 px-4 text-center space-y-4">
      <div className="inline-flex p-3 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>

      <div className="space-y-1">
        <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
          Processing {fileName}
        </h3>
        <p className="text-xs text-slate-500 dark:text-zinc-400">
          {status.message}
        </p>
      </div>

      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden max-w-xs mx-auto">
        <div
          className="h-full rounded-full bg-slate-900 dark:bg-zinc-100 transition-all duration-300"
          style={{ width: `${Math.min(100, Math.max(10, status.progress))}%` }}
        />
      </div>
    </div>
  );
};
