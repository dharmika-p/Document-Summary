# KeyPage – Document Summarizer

An intuitive web application that accepts PDF documents and scanned images, extracts text using PDF parsing and OCR, generates smart summaries of configurable lengths (Short, Medium, Long), and identifies key takeaways and document quality insights.

---

## 🚀 Live Demo

- **Live Hosted Application**: [https://document-summary-orpin.vercel.app](https://document-summary-orpin.vercel.app)
- **GitHub Repository**: [https://github.com/dharmika-p/Document-Summary](https://github.com/dharmika-p/Document-Summary)

---

## ✨ Features

- **Document Upload**: Multi-format file picker and drag-and-drop support for PDF documents and image files (`.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`).
- **PDF Text Extraction**: Extracts text content and preserves paragraph structure from digital PDFs using `pdfjs-dist`.
- **Image OCR**: Performs Optical Character Recognition on scanned documents and images using `tesseract.js` with progress indicators.
- **Scanned PDF Fallback**: Automatically detects scanned/flattened PDF pages with low text density and triggers canvas OCR.
- **Configurable Summary Lengths**: Select between **Short** (Executive Summary), **Medium** (Overview + Highlights), and **Long** (Detailed Analysis) summary presets.
- **Key Point Extraction**: Identifies and categorizes key takeaways into Metrics & Data, Action Items, and Key Concepts.
- **Document Text Search**: Split-panel viewer displaying extracted raw text with real-time text search and line numbering.
- **Readability Analysis**: Calculates Flesch-Kincaid Reading Ease scores and grade level difficulty.
- **Document Improvement Suggestions**: Analyzes sentence length, passive voice phrasing, and structural headers to provide actionable recommendations.
- **Copy & Export**: Copy summaries to clipboard or export analysis reports as Markdown (`.md`) and raw text (`.txt`).
- **Sample Document Library**: Pre-loaded 1-click sample documents (Technical Proposal, Clinical Study, Scanned Invoice) for instant testing.
- **Client-Side Privacy**: Runs 100% in the browser without uploading documents to external servers.
- **Optional AI Integration**: Optional Google Gemini API key toggle available in settings for LLM abstractive summarization.

---

## 📝 Approach Overview (200 Words Max)

> **KeyPage** is a client-side document processing application built with React 18, TypeScript, and Vite.
>
> 1. **Text Extraction**: Digital PDFs are parsed via `pdfjs-dist` to preserve layout structure. Image files and scanned documents undergo Optical Character Recognition (OCR) using `tesseract.js`. Scanned PDFs with low text density automatically trigger fallback canvas OCR.
> 2. **Smart Summarization**: Text is analyzed using a multi-factor NLP engine combining TF-IDF word frequency scoring, sentence position weighting, and signal keyword detection. The engine dynamically generates **Short**, **Medium**, and **Long** summaries and categorizes key points into Metrics, Action Items, and Key Concepts.
> 3. **Document Diagnostics**: Calculates Flesch-Kincaid Readability scores and generates actionable writing recommendations for sentence length, passive voice, and document structure.
> 4. **Privacy & Architecture**: Runs 100% in the browser for zero server cost and complete data privacy, with an optional toggle for Google Gemini LLM summarization.

---

## 🛠️ Tech Stack

- **Frontend Framework**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide React Icons
- **PDF Extraction**: `pdfjs-dist`
- **OCR Engine**: `tesseract.js`
- **Visual Feedback**: `canvas-confetti`

---

## 💻 How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/dharmika-p/Document-Summary.git
cd Document-Summary
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```

Open your browser at `http://localhost:5173`.

*Note: No environment variables or API keys are required to run the application offline.*

---

## 📁 Project Structure

```
document-summary-assistant/
├── src/
│   ├── components/
│   │   ├── Header.tsx          # Navigation header & theme toggle
│   │   ├── UploadZone.tsx      # Drag-and-drop & sample document picker
│   │   ├── ProcessingState.tsx # Extraction & OCR progress indicator
│   │   ├── DocumentViewer.tsx  # Extracted text viewer with line search
│   │   ├── SummaryViewer.tsx   # Summary length tabs, key points & suggestions
│   │   └── SettingsModal.tsx   # Optional AI API key configuration
│   ├── services/
│   │   ├── pdfService.ts       # PDF.js text extraction logic
│   │   ├── ocrService.ts       # Tesseract.js OCR integration
│   │   └── summarizer.ts       # Extractive NLP & readability scoring engine
│   ├── data/
│   │   └── sampleDocs.ts       # Pre-loaded demo documents
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces
│   ├── App.tsx                 # Main application state and layout
│   └── index.css               # Tailwind CSS imports and base styles
├── vercel.json                 # Vercel deployment configuration
├── netlify.toml                # Netlify deployment configuration
└── README.md                   # Project documentation
```

---

## 🔒 Privacy & Security

All document parsing, OCR text extraction, readability analysis, and summarization are performed entirely inside the client's web browser. Uploaded files are never transmitted to external servers or stored in any database. If the optional Google Gemini API feature is enabled, text is sent directly to Google's API via user-supplied API keys stored strictly in local browser storage.

---

## 🚀 Deployment

The project is pre-configured for 1-click deployment on **Vercel** (`vercel.json`) and **Netlify** (`netlify.toml`).

- **Live Production URL**: [https://document-summary-orpin.vercel.app](https://document-summary-orpin.vercel.app)

---

## 📌 Notes & Limitations

- **Supported File Types**: `.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`.
- **File Size Limit**: Recommended maximum file size is 50MB.
- **OCR Processing Time**: Large high-resolution images or multi-page scanned PDFs may take a few extra seconds depending on hardware performance as Tesseract OCR operates client-side via Web Workers.
