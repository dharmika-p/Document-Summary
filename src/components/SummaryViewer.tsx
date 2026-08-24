import React, { useState } from 'react';
import { Copy, Download, Check, Sparkles, Target, TrendingUp, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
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
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 flex flex-col h-full overflow-hidden shadow-sm">
      
      {/* Header Toolbar */}
      <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          {/* Summary Length Controls */}
          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Length:</span>
            <div className="inline-flex p-1 rounded-xl bg-slate-200/60 dark:bg-slate-800 text-xs font-bold">
              {(['short', 'medium', 'long'] as SummaryLength[]).map((len) => (
                <button
                  key={len}
                  onClick={() => onLengthChange(len)}
                  className={`px-3 py-1 rounded-lg capitalize transition-all ${
                    currentLength === len
                      ? 'bg-white dark:bg-indigo-600 text-indigo-600 dark:text-white shadow-xs font-extrabold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {len}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-xl text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors shadow-xs"
            >
              {copied ? <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 mr-1.5" />}
              {copied ? 'Copied' : 'Copy'}
            </button>

            <button
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center px-3 py-1.5 text-xs font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Export .MD
            </button>
          </div>
        </div>

        {/* Readability Metrics Bar */}
        <div className="flex items-center space-x-2 text-xs font-semibold">
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
            Readability: {result.metrics.fleschKincaidScore}/100 ({result.metrics.readingEase})
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/60 dark:border-indigo-800/60">
            Level: {result.metrics.gradeLevel}
          </span>
        </div>
      </div>

      {/* Modern Tabs */}
      <div className="flex space-x-1 border-b border-slate-200 dark:border-slate-800 px-4 pt-1 bg-white dark:bg-slate-900">
        <button
          onClick={() => setActiveTab('summary')}
          className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
            activeTab === 'summary'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('keypoints')}
          className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
            activeTab === 'keypoints'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          <span>Key Points ({result.keyPoints.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('suggestions')}
          className={`py-2.5 px-4 text-xs font-bold border-b-2 transition-all flex items-center space-x-1.5 ${
            activeTab === 'suggestions'
              ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Suggestions ({result.suggestions.length})</span>
        </button>
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-6 overflow-y-auto max-h-[500px] space-y-6">
        
        {/* Tab 1: Summary */}
        {activeTab === 'summary' && (
          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {result.summary}
            </div>

            {result.bulletPoints.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Key Takeaways:
                </p>
                <ul className="space-y-2">
                  {result.bulletPoints.map((pt, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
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
          <div className="space-y-3">
            {result.keyPoints.map((kp, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-xs flex items-start space-x-3 shadow-xs">
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold text-[10px] uppercase">
                  {kp.category.replace('_', ' ')}
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium">
                  {kp.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tab 3: Improvement Suggestions */}
        {activeTab === 'suggestions' && (
          <div className="space-y-3">
            {result.suggestions.map((sug) => (
              <div key={sug.id} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1.5 text-xs shadow-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 dark:text-slate-100 text-xs">
                    {sug.title}
                  </h4>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {sug.severity} priority
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  {sug.description}
                </p>
                {sug.example && (
                  <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 text-[11px] font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                    <strong className="text-indigo-600 dark:text-indigo-400">Recommendation: </strong>
                    {sug.example}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
