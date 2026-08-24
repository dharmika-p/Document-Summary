import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Header } from './components/Header';
import { UploadZone } from './components/UploadZone';
import { ProcessingState } from './components/ProcessingState';
import { DocumentViewer } from './components/DocumentViewer';
import { SummaryViewer } from './components/SummaryViewer';
import { SettingsModal } from './components/SettingsModal';

import type {
  DocumentFile,
  ProcessingStatus,
  SummaryOptions,
  SummaryResult,
  SummaryLength
} from './types';
import { extractTextFromPdf } from './services/pdfService';
import { extractTextFromImage } from './services/ocrService';
import { generateSmartSummary } from './services/summarizer';
import { SAMPLE_DOCUMENTS } from './data/sampleDocs';

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [currentFile, setCurrentFile] = useState<DocumentFile | null>(null);
  const [status, setStatus] = useState<ProcessingStatus>({
    stage: 'idle',
    progress: 0,
    message: ''
  });
  const [summaryResult, setSummaryResult] = useState<SummaryResult | null>(null);
  const [summaryOptions, setSummaryOptions] = useState<SummaryOptions>({
    length: 'medium',
    focusTone: 'balanced',
    useAiApi: false,
    apiKey: ''
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const processFile = async (file: File) => {
    const isPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');
    const docFile: DocumentFile = {
      id: Math.random().toString(36).substring(7),
      file,
      name: file.name,
      size: file.size,
      type: isPdf ? 'pdf' : 'image',
      mimeType: file.type,
      uploadedAt: new Date()
    };

    setCurrentFile(docFile);
    setSummaryResult(null);

    let extractedText = '';
    let pageCount: number | undefined;

    try {
      if (isPdf) {
        setStatus({ stage: 'reading', progress: 10, message: 'Parsing PDF document structure...' });
        const pdfRes = await extractTextFromPdf(file, (progress, message) => {
          setStatus({ stage: 'reading', progress, message });
        });

        extractedText = pdfRes.text;
        pageCount = pdfRes.pageCount;

        if (pdfRes.isScanned || !extractedText.trim()) {
          setStatus({ stage: 'ocr', progress: 40, message: 'PDF appears scanned. Initiating Tesseract OCR engine...' });
          const ocrRes = await extractTextFromImage(file, (progress, message) => {
            setStatus({ stage: 'ocr', progress, message });
          });
          extractedText = ocrRes.text;
        }
      } else {
        setStatus({ stage: 'ocr', progress: 10, message: 'Loading image and initializing Tesseract OCR...' });
        const ocrRes = await extractTextFromImage(file, (progress, message) => {
          setStatus({ stage: 'ocr', progress, message });
        });
        extractedText = ocrRes.text;
      }

      if (!extractedText || extractedText.trim().length < 5) {
        throw new Error('No readable text could be extracted from this document. Please ensure the document contains clear text.');
      }

      setStatus({ stage: 'summarizing', progress: 85, message: 'Analyzing text, metrics & generating summary...' });
      
      const res = await generateSmartSummary(extractedText, summaryOptions, pageCount);
      
      setSummaryResult(res);
      setStatus({ stage: 'completed', progress: 100, message: 'Document processed successfully!' });

      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });

    } catch (err: any) {
      console.error('Processing error:', err);
      setStatus({
        stage: 'error',
        progress: 0,
        message: err.message || 'An unexpected error occurred while processing document.',
        error: err.message
      });
    }
  };

  const handleSampleSelect = (sampleId: string) => {
    const sample = SAMPLE_DOCUMENTS.find(s => s.id === sampleId);
    if (!sample) return;

    const blob = new Blob([sample.content], { type: 'text/plain' });
    const file = new File([blob], `${sample.title}.pdf`, { type: 'application/pdf' });

    const docFile: DocumentFile = {
      id: sample.id,
      file,
      name: sample.title,
      size: sample.size,
      type: sample.type,
      mimeType: 'application/pdf',
      uploadedAt: new Date()
    };

    setCurrentFile(docFile);
    setStatus({ stage: 'summarizing', progress: 50, message: 'Processing sample document...' });

    setTimeout(async () => {
      const res = await generateSmartSummary(sample.content, summaryOptions, 2);
      setSummaryResult(res);
      setStatus({ stage: 'completed', progress: 100, message: 'Sample loaded successfully!' });
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
    }, 400);
  };

  const handleLengthChange = async (newLength: SummaryLength) => {
    if (!summaryResult) return;
    const updatedOptions = { ...summaryOptions, length: newLength };
    setSummaryOptions(updatedOptions);

    const newRes = await generateSmartSummary(summaryResult.extractedText, updatedOptions, summaryResult.pageCount);
    setSummaryResult(newRes);
  };

  const handleReset = () => {
    setCurrentFile(null);
    setSummaryResult(null);
    setStatus({ stage: 'idle', progress: 0, message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onReset={handleReset}
        hasDocument={!!currentFile}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        
        {!currentFile && (
          <UploadZone
            onFileSelect={processFile}
            onSampleSelect={handleSampleSelect}
          />
        )}

        {currentFile && status.stage !== 'completed' && status.stage !== 'error' && (
          <ProcessingState status={status} fileName={currentFile.name} />
        )}

        {status.stage === 'error' && (
          <div className="max-w-md mx-auto my-12 p-6 bg-white dark:bg-slate-900 rounded-3xl border border-red-200 dark:border-red-800 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto text-xl font-bold">
              ✕
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Document Processing Failed</h3>
            <p className="text-xs text-slate-600 dark:text-slate-400">{status.message}</p>
            <button
              onClick={handleReset}
              className="px-4 py-2 text-xs font-bold rounded-xl text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-md"
            >
              Try Another Document
            </button>
          </div>
        )}

        {currentFile && summaryResult && status.stage === 'completed' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            <div className="lg:col-span-5 h-full">
              <DocumentViewer result={summaryResult} fileName={currentFile.name} />
            </div>

            <div className="lg:col-span-7 h-full">
              <SummaryViewer
                result={summaryResult}
                fileName={currentFile.name}
                onLengthChange={handleLengthChange}
                currentLength={summaryOptions.length}
              />
            </div>

          </div>
        )}

      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>DocuSummary Assistant • Built for Software Engineering Technical Assessment</p>
      </footer>

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        options={summaryOptions}
        onSaveOptions={setSummaryOptions}
      />
    </div>
  );
}

export default App;
