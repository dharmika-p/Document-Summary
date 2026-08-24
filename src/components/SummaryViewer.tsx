import React, { useState } from 'react';
import { Copy, Download, Check } from 'lucide-react';
import type { SummaryResult, SummaryLength } from '../types';

interface SummaryViewerProps {
  result: SummaryResult;
  fileName: string;
  onLengthChange: (length: SummaryLength) => void;
  currentLength: SummaryLength;
}

export const SummaryViewer: React.FC<SummaryViewerProps> = ({
  result,
  fileName,
  onLengthChange,
  currentLength
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'keypoints' | 'suggestions'>('summary');
  const [copied, setCopied] = useState(false);

  const handleCopySummary = () => {
    const formatted = `${result.summary}\n\nKey Takeaways:\n${result.bulletPoints.map(b => `- ${b}`).join('\n')}`;
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMarkdown = () => {
    const content = `# Document Analysis Report: ${fileName}
Generated on ${new Date().toLocaleDateString()}

## Summary
${result.summary}

## Key Takeaways
${result.bulletPoints.map(b => `- ${b}`).join('\n')}

## Readability Metrics
- **Flesch-Kincaid Score:** ${result.metrics.fleschKincaidScore}/100 (${result.metrics.readingEase})
- **Grade Level:** ${result.metrics.gradeLevel}
- **Word Count:** ${result.wordCount} words

## Suggestions
${result.suggestions.map(s => `- [${s.severity.toUpperCase()}] ${s.title}: ${s.description}`).join('\n')}
`;

    const element = document.createElement('a');
    const file = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${fileName.replace(/\.[^/.]+$/, '')}_summary.md`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-zinc-800 flex flex-col h-full overflow-hidden">
      
      {/* Header Toolbar */}
      <div className="p-3.5 px-4 border-b border-slate-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        
        {/* Length Controls */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-zinc-400">Length:</span>
          <div className="inline-flex p-0.5 rounded-lg bg-slate-100 dark:bg-zinc-800 text-xs">
            {(['short', 'medium', 'long'] as SummaryLength[]).map((len) => (
              <button
                key={len}
                onClick={() => onLengthChange(len)}
                className={`px-2.5 py-1 rounded-md capitalize font-medium transition-all ${
                  currentLength === len
                    ? 'bg-white dark:bg-zinc-900 text-slate-900 dark:text-zinc-100 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800 dark:hover:text-zinc-300'
                }`}
              >
                {len}
              </button>
            ))}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={handleCopySummary}
            className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium inline-flex items-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="p-1.5 rounded-lg text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800 text-xs font-medium inline-flex items-center space-x-1"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Markdown</span>
          </button>
        </div>
      </div>

      {/* Clean Tabs */}
      <div className="flex border-b border-slate-200 dark:border-zinc-800 px-4 bg-slate-50/50 dark:bg-zinc-950/40 text-xs font-medium">
        <button
          onClick={() => setActiveTab('summary')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'summary'
              ? 'border-slate-900 dark:border-zinc-100 text-slate-900 dark:text-zinc-100 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300'
          }`}
        >
          Summary
        </button>

        <button
          onClick={() => setActiveTab('keypoints')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'keypoints'
              ? 'border-slate-900 dark:border-zinc-100 text-slate-900 dark:text-zinc-100 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300'
          }`}
        >
          Key Points ({result.keyPoints.length})
        </button>

        <button
          onClick={() => setActiveTab('suggestions')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'suggestions'
              ? 'border-slate-900 dark:border-zinc-100 text-slate-900 dark:text-zinc-100 font-semibold'
              : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-zinc-300'
          }`}
        >
          Suggestions ({result.suggestions.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-5 overflow-y-auto max-h-[500px] space-y-4">
        
        {/* Tab 1: Summary */}
        {activeTab === 'summary' && (
          <div className="space-y-4">
            <div className="text-sm text-slate-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line">
              {result.summary}
            </div>

            {result.bulletPoints.length > 0 && (
              <div className="pt-3 border-t border-slate-100 dark:border-zinc-800 space-y-2">
                <p className="text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  Key Takeaways:
                </p>
                <ul className="space-y-1.5">
                  {result.bulletPoints.map((pt, idx) => (
                    <li key={idx} className="text-xs text-slate-700 dark:text-zinc-300 flex items-start space-x-2">
                      <span className="text-slate-400">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Key Points */}
        {activeTab === 'keypoints' && (
          <div className="space-y-2">
            {result.keyPoints.map((kp, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200/80 dark:border-zinc-800 text-xs space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-zinc-500">
                  {kp.category.replace('_', ' ')}
                </span>
                <p className="text-slate-800 dark:text-zinc-200 font-medium">
                  {kp.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Improvement Suggestions */}
        {activeTab === 'suggestions' && (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-zinc-800/60 border border-slate-200 dark:border-zinc-800 text-xs flex justify-between items-center">
              <span className="text-slate-600 dark:text-zinc-400 font-medium">Readability Score:</span>
              <span className="font-bold text-slate-900 dark:text-zinc-100">
                {result.metrics.fleschKincaidScore}/100 ({result.metrics.readingEase})
              </span>
            </div>

            {result.suggestions.map((sug) => (
              <div key={sug.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-900 dark:text-zinc-100">
                    {sug.title}
                  </h4>
                  <span className="text-[10px] text-slate-400 uppercase font-medium">
                    {sug.severity}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-zinc-400">
                  {sug.description}
                </p>
                {sug.example && (
                  <p className="text-[11px] text-slate-500 italic pt-1">
                    Tip: {sug.example}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
