import React, { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, Sparkles, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocs';

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  onSampleSelect: (sampleId: string) => void;
}

export const UploadZone: React.FC<UploadZoneProps> = ({ onFileSelect, onSampleSelect }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndPassFile = (file: File) => {
    setErrorMsg(null);
    const validPdf = file.type === 'application/pdf' || file.name.endsWith('.pdf');
    const validImg = file.type.startsWith('image/') || /\.(png|jpe?g|webp|bmp|gif)$/i.test(file.name);

    if (!validPdf && !validImg) {
      setErrorMsg('Please upload a PDF document or Image file (.png, .jpg, .webp, .pdf).');
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setErrorMsg('File size exceeds 50MB limit.');
      return;
    }

    onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-8 px-4">
      
      {/* Vibrant Hero Section */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
          <span>Smart Text Extraction, Summarization & Insights</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Turn Any Document into <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
            Clear, Actionable Summaries
          </span>
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
          Upload PDF documents or scanned images. Instantly extract text, view key takeaways, and get improvement suggestions.
        </p>
      </div>

      {/* Styled Dropzone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all cursor-pointer bg-white dark:bg-slate-900/80 shadow-sm hover:shadow-md ${
          isDragging
            ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/40 scale-[1.01]'
            : 'border-slate-300 dark:border-slate-800 hover:border-indigo-400 dark:hover:border-indigo-600'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/*,.png,.jpg,.jpeg,.webp,.bmp"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 dark:from-indigo-500/20 dark:to-purple-500/20 flex items-center justify-center border border-indigo-200/60 dark:border-indigo-800/60">
            <Upload className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>

          <div className="space-y-1">
            <p className="text-base font-bold text-slate-800 dark:text-slate-100">
              Drag & drop your document here, or <span className="text-indigo-600 dark:text-indigo-400 underline decoration-2">Browse files</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Supports PDFs and scanned image files (PNG, JPG, WEBP)
            </p>
          </div>

          {/* Feature Badges */}
          <div className="flex flex-wrap justify-center gap-2 pt-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center">
              <FileText className="w-3.5 h-3.5 mr-1 text-red-500" /> PDF Parsing
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center">
              <ImageIcon className="w-3.5 h-3.5 mr-1 text-emerald-500" /> Tesseract OCR
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1 text-indigo-500" /> 100% Privacy
            </span>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-3.5 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Sample Documents Section */}
      <div className="space-y-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Or test with sample documents:
          </p>
          <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">1-Click Demo</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {SAMPLE_DOCUMENTS.map((doc) => {
            const getCategoryBadgeClass = () => {
              if (doc.category.includes('Technical')) return 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300';
              if (doc.category.includes('Healthcare')) return 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300';
              return 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300';
            };

            return (
              <div
                key={doc.id}
                onClick={() => onSampleSelect(doc.id)}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${getCategoryBadgeClass()}`}>
                      {doc.category}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {doc.type.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 line-clamp-1">
                    {doc.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {doc.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  <span>Load Sample</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
