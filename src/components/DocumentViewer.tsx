import React, { useState } from 'react';
import { Search, Copy, Download, FileText, Check, Hash, Clock, AlignLeft } from 'lucide-react';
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

  const searchMatchCount = searchTerm.trim()
    ? (result.extractedText.match(new RegExp(searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi')) || []).length
    : 0;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
              Extracted Raw Text
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Source file: {fileName}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
            title="Copy raw extracted text"
          >
            {copied ? <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>

          <button
            onClick={handleDownload}
            className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
            title="Download extracted text as .txt"
          >
            <Download className="w-3.5 h-3.5 mr-1.5" />
            Download .TXT
          </button>
        </div>
      </div>

      <div className="px-4 py-2.5 bg-slate-100/60 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-400 gap-2">
        <div className="flex items-center space-x-4">
          <span className="inline-flex items-center">
            <Hash className="w-3.5 h-3.5 mr-1 text-blue-500" />
            <strong>{result.wordCount.toLocaleString()}</strong> &nbsp;words
          </span>
          <span className="inline-flex items-center">
            <AlignLeft className="w-3.5 h-3.5 mr-1 text-purple-500" />
            <strong>{result.metrics.sentenceCount}</strong> &nbsp;sentences
          </span>
          <span className="inline-flex items-center">
            <Clock className="w-3.5 h-3.5 mr-1 text-amber-500" />
            <strong>~{result.metrics.readingTimeMinutes}</strong> &nbsp;min read
          </span>
        </div>

        <div className="relative flex-1 max-w-xs">
          <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search text..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-8 pr-12 py-1 text-xs rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-100"
          />
          {searchTerm && (
            <span className="absolute right-2 top-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300">
              {searchMatchCount}
            </span>
          )}
        </div>
      </div>

      <div className="p-4 overflow-y-auto max-h-[550px] font-mono text-xs text-slate-800 dark:text-slate-200 leading-relaxed space-y-1 bg-slate-50/30 dark:bg-slate-950/30">
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isHighlighted = searchTerm.trim() && line.toLowerCase().includes(searchTerm.toLowerCase());

          return (
            <div
              key={idx}
              className={`flex items-start space-x-3 rounded px-1.5 py-0.5 ${
                isHighlighted ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-900 dark:text-amber-100 font-semibold' : 'hover:bg-slate-100 dark:hover:bg-slate-800/50'
              }`}
            >
              <span className="text-slate-400 select-none w-8 text-right flex-shrink-0 font-mono text-[10px] pt-0.5">
                {lineNum}
              </span>
              <div className="flex-1 whitespace-pre-wrap break-words">
                {line || <span className="text-slate-300 dark:text-slate-700 italic">empty line</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
