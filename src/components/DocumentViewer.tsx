import React, { useState } from 'react';
import { Search, Copy, Download, Check } from 'lucide-react';
import type { SummaryResult } from '../types';

interface DocumentViewerProps {
  result: SummaryResult;
  fileName: string;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ result, fileName }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.extractedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([result.extractedText], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${fileName.replace(/\.[^/.]+$/, '')}_extracted.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const lines = result.extractedText.split('\n');

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-3.5 px-4 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2">
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
            Extracted Text
          </span>
          <span className="text-[11px] text-slate-400 dark:text-zinc-500">
            ({result.wordCount} words)
          </span>
        </div>

        <div className="flex items-center space-x-1.5">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium inline-flex items-center space-x-1"
            title="Copy text"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium inline-flex items-center space-x-1"
            title="Download .txt"
          >
            <Download className="w-3.5 h-3.5" />
            <span>TXT</span>
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-2 border-b border-slate-100 dark:border-zinc-800/80 bg-slate-50/50 dark:bg-zinc-950/40">
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2 text-slate-400" />
          <input
            type="text"
            placeholder="Search within extracted text..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-3 py-1 text-xs rounded-md bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 focus:outline-none focus:border-slate-400 dark:focus:border-zinc-600 text-slate-900 dark:text-zinc-100"
          />
        </div>
      </div>

      {/* Main Text Content Box */}
      <div className="p-4 overflow-y-auto max-h-[500px] font-mono text-xs text-slate-800 dark:text-zinc-300 leading-relaxed space-y-1">
        {lines.map((line, idx) => {
          const isMatch = searchTerm.trim() && line.toLowerCase().includes(searchTerm.toLowerCase());
          return (
            <div
              key={idx}
              className={`flex items-start space-x-3 px-1 py-0.5 rounded ${
                isMatch ? 'bg-amber-100 dark:bg-amber-950/60 font-semibold' : ''
              }`}
            >
              <span className="text-slate-300 dark:text-zinc-700 select-none w-6 text-right font-mono text-[10px]">
                {idx + 1}
              </span>
              <div className="flex-1 whitespace-pre-wrap break-words">
                {line || <span className="text-slate-300 dark:text-zinc-800"> </span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
