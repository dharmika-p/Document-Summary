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
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs flex flex-col h-full overflow-hidden">
      
      {/* Header Toolbar */}
      <div className="p-3.5 px-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        
        {/* Length Controls */}
        <div className="flex items-center space-x-2">
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Length:</span>
          <div className="inline-flex p-0.5 rounded-lg bg-slate-200/80 dark:bg-slate-700 text-xs font-medium">
            {(['short', 'medium', 'long'] as SummaryLength[]).map((len) => (
              <button
                key={len}
                onClick={() => onLengthChange(len)}
                className={`px-3 py-1 rounded-md capitalize transition-colors ${
                  currentLength === len
                    ? 'bg-blue-600 text-white font-semibold shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {len}
              </button>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopySummary}
            className="px-3 py-1.5 rounded-md border border-slate-300 dark:border-slate-600 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors inline-flex items-center space-x-1.5"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            onClick={handleDownloadMarkdown}
            className="px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-700 text-xs font-semibold text-white transition-colors inline-flex items-center space-x-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export .MD</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-700 px-4 bg-white dark:bg-slate-800 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('summary')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'summary'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          Summary
        </button>

        <button
          onClick={() => setActiveTab('keypoints')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'keypoints'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          Key Points ({result.keyPoints.length})
        </button>

        <button
          onClick={() => setActiveTab('suggestions')}
          className={`py-2.5 px-3 border-b-2 transition-colors ${
            activeTab === 'suggestions'
              ? 'border-blue-600 text-blue-600 dark:text-blue-400'
              : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          Suggestions ({result.suggestions.length})
        </button>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-5 overflow-y-auto max-h-[500px] space-y-4">
        
        {activeTab === 'summary' && (
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
              {result.summary}
            </div>

            {result.bulletPoints.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Key Takeaways:
                </p>
                <ul className="space-y-1.5">
                  {result.bulletPoints.map((pt, idx) => (
                    <li key={idx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start space-x-2">
                      <span className="text-blue-600">•</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'keypoints' && (
          <div className="space-y-2">
            {result.keyPoints.map((kp, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs space-y-1">
                <span className="text-[10px] font-bold uppercase text-blue-600">
                  {kp.category.replace('_', ' ')}
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-medium">
                  {kp.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'suggestions' && (
          <div className="space-y-3">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs flex justify-between items-center font-medium">
              <span className="text-slate-600 dark:text-slate-400">Readability Score:</span>
              <span className="font-bold text-slate-900 dark:text-slate-100">
                {result.metrics.fleschKincaidScore}/100 ({result.metrics.readingEase})
              </span>
            </div>

            {result.suggestions.map((sug) => (
              <div key={sug.id} className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 space-y-1 text-xs bg-white dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100">
                    {sug.title}
                  </h4>
                  <span className="text-[10px] uppercase font-bold text-slate-500">
                    {sug.severity}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400">
                  {sug.description}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
