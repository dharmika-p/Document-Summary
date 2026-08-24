# KeyPage - Document Summarizer

KeyPage is a simple web application that extracts text from PDF documents and scanned images, generates customizable summaries, and highlights key points.

---

## 📝 Approach Overview (Deliverable #3)

> **KeyPage** is a client-side document processing application built with React, TypeScript, and Vite.
>
> 1. **Text Extraction**: Digital PDFs are parsed via `pdfjs-dist` to preserve text structure, while image files and scanned documents undergo Optical Character Recognition (OCR) using `tesseract.js`.
> 2. **Smart Summarization**: Text is analyzed using a multi-factor NLP engine combining TF-IDF word frequency scoring, sentence position weighting, and signal keyword detection. The engine outputs customizable summary lengths (**Short**, **Medium**, **Long**) and extracts key points (Metrics, Action Items, Key Concepts).
> 3. **Document Diagnostics**: Calculates Flesch-Kincaid Readability scores and provides writing recommendations for sentence structure, passive voice, and readability.
> 4. **Privacy**: Operates 100% in the browser for zero server cost and complete data privacy, with an optional toggle for Google Gemini LLM summarization.

---

## 🚀 How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open your browser at `http://localhost:5173`.
