import { createWorker } from 'tesseract.js';

export interface OcrResult {
  text: string;
  confidence: number;
  wordCount: number;
}

export async function extractTextFromImage(
  imageSource: File | Blob | HTMLCanvasElement | string,
  onProgress?: (progress: number, message: string) => void
): Promise<OcrResult> {
  onProgress?.(5, 'Initializing OCR Engine...');

  const worker = await createWorker('eng', 1, {
    logger: (m) => {
      if (m.status === 'loading tesseract core') {
        onProgress?.(15, 'Loading Tesseract OCR Core...');
      } else if (m.status === 'initializing tesseract') {
        onProgress?.(25, 'Initializing Language Engine...');
      } else if (m.status === 'loading language traineddata') {
        onProgress?.(40, 'Downloading Language Model...');
      } else if (m.status === 'initializing api') {
        onProgress?.(55, 'Preparing Image Recognition...');
      } else if (m.status === 'recognizing text') {
        const percent = Math.round(60 + (m.progress || 0) * 35);
        onProgress?.(percent, `OCR Scanning Text... (${Math.round((m.progress || 0) * 100)}%)`);
      }
    }
  });

  onProgress?.(65, 'Performing Optical Character Recognition...');
  const ret = await worker.recognize(imageSource);
  
  onProgress?.(95, 'Cleaning extracted text...');
  const text = ret.data.text.trim();
  const confidence = ret.data.confidence;
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  await worker.terminate();

  return {
    text,
    confidence,
    wordCount
  };
}
