import * as pdfjsLib from 'pdfjs-dist';

// Set up PDF.js worker using standard unpkg/cdnjs worker script
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.mjs`;

export interface PdfExtractionResult {
  text: string;
  pageCount: number;
  isScanned: boolean;
  pagesText: string[];
}

export async function extractTextFromPdf(
  file: File,
  onProgress?: (progress: number, message: string) => void
): Promise<PdfExtractionResult> {
  onProgress?.(10, 'Loading PDF document...');

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDocument = await loadingTask.promise;
  const numPages = pdfDocument.numPages;

  let fullText = '';
  const pagesText: string[] = [];
  let totalWords = 0;

  for (let pageNum = 1; pageNum <= numPages; pageNum++) {
    const progressPercent = Math.round(10 + (pageNum / numPages) * 70);
    onProgress?.(progressPercent, `Parsing PDF page ${pageNum} of ${numPages}...`);

    const page = await pdfDocument.getPage(pageNum);
    const textContent = await page.getTextContent();
    
    // Group items into lines based on Y coordinate to preserve layout structure
    const items = textContent.items as Array<{ str: string; transform?: number[]; hasEOL?: boolean }>;
    let pageText = '';
    let lastY: number | null = null;

    for (const item of items) {
      if ('str' in item) {
        const currentY = item.transform ? Math.round(item.transform[5]) : null;
        if (lastY !== null && currentY !== null && Math.abs(currentY - lastY) > 5) {
          pageText += '\n';
        } else if (pageText.length > 0 && !pageText.endsWith('\n') && !pageText.endsWith(' ')) {
          pageText += ' ';
        }
        pageText += item.str;
        if (currentY !== null) {
          lastY = currentY;
        }
      }
    }

    const trimmedPage = pageText.trim();
    pagesText.push(trimmedPage);
    fullText += (pageNum > 1 ? '\n\n' : '') + `--- Page ${pageNum} ---\n` + trimmedPage;

    const wordsInPage = trimmedPage.split(/\s+/).filter(Boolean).length;
    totalWords += wordsInPage;
  }

  // Check if PDF appears to be a scanned document (very few text characters)
  const isScanned = totalWords < 25 * numPages;

  onProgress?.(90, 'Finalizing PDF parsing...');
  
  return {
    text: fullText.trim(),
    pageCount: numPages,
    isScanned,
    pagesText
  };
}

/**
 * Render a specific page of a PDF onto an HTML Canvas (useful for preview or OCR fallback)
 */
export async function renderPdfPageToCanvas(
  file: File,
  pageNumber: number = 1,
  scale: number = 1.5
): Promise<HTMLCanvasElement> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdfDocument = await loadingTask.promise;
  const page = await pdfDocument.getPage(pageNumber);

  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  canvas.height = viewport.height;
  canvas.width = viewport.width;

  if (!context) {
    throw new Error('Failed to get 2D canvas context');
  }

  const renderContext = {
    canvasContext: context,
    viewport: viewport,
    canvas: canvas
  };

  await page.render(renderContext as any).promise;
  return canvas;
}
