import React, { useState, useRef } from 'react';
import { Upload, FileText, Image as ImageIcon, AlertCircle } from 'lucide-react';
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
      setErrorMsg('File exceeds 50MB limit.');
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
    <div className="w-full max-w-3xl mx-auto space-y-8 py-10 px-4">
      {/* Title */}
      <div className="text-center space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-zinc-100 tracking-tight">
          Document Summary Assistant
        </h2>
        <p className="text-sm text-slate-500 dark:text-zinc-400">
          Upload any PDF or image file to extract text, generate smart summaries, and view insights.
        </p>
      </div>

      {/* Clean Drag-and-Drop Box */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center transition-all cursor-pointer bg-white dark:bg-zinc-900/60 ${
          isDragging
            ? 'border-slate-900 dark:border-zinc-300 bg-slate-50 dark:bg-zinc-800/50'
            : 'border-slate-200 dark:border-zinc-800 hover:border-slate-400 dark:hover:border-zinc-600'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,image/*,.png,.jpg,.jpeg,.webp,.bmp"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="flex flex-col items-center space-y-3">
          <div className="p-3 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300">
            <Upload className="w-6 h-6" />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-800 dark:text-zinc-200">
              Click to upload or drag & drop file
            </p>
            <p className="text-xs text-slate-400 dark:text-zinc-500">
              PDF, PNG, JPG, WEBP (scanned documents supported with OCR)
            </p>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-300 flex items-center space-x-2 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Clean Sample Documents */}
      <div className="space-y-3 pt-2">
        <p className="text-xs font-semibold text-slate-400 dark:text-zinc-500 uppercase tracking-wider text-center">
          Or try a sample document:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SAMPLE_DOCUMENTS.map((doc) => (
            <button
              key={doc.id}
              onClick={() => onSampleSelect(doc.id)}
              className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-400 dark:hover:border-zinc-600 text-left transition-colors group"
            >
              <div className="flex items-center space-x-2 mb-1">
                {doc.type === 'pdf' ? (
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                ) : (
                  <ImageIcon className="w-3.5 h-3.5 text-slate-500" />
                )}
                <span className="text-xs font-semibold text-slate-900 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-1">
                  {doc.title}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 dark:text-zinc-500 line-clamp-1">
                {doc.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
