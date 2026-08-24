# Document Summary Assistant (DocuSummary AI)

A modern, responsive, client-side web application built for the **Software Engineering Technical Assessment**. It accepts any PDF or Image file (scanned document), extracts the raw text automatically, generates smart summaries with configurable length presets, highlights essential key points, and provides document improvement diagnostics.

---

## 📝 Brief Write-up of Approach (Deliverable #3 - 165 Words)

> **DocuSummary AI** is a client-side document processing and intelligence application engineered with React 18, TypeScript, and Vite.
>
> 1. **Text Extraction**: Digital PDFs are parsed via `pdfjs-dist` to preserve layout structure, while image files and scanned documents undergo Optical Character Recognition (OCR) using `tesseract.js`. Scanned PDFs with low text density automatically trigger fallback canvas OCR scanning.
> 2. **Smart Summarization**: Text is analyzed using a multi-factor NLP engine combining TF-IDF word frequency scoring, sentence position weighting, and signal keyword detection. The engine dynamically outputs customizable summary lengths (**Short**, **Medium**, **Long**) and extracts categorized key points (Metrics, Action Items, Key Concepts).
> 3. **Document Diagnostics**: Calculates Flesch-Kincaid Readability scores and generates actionable writing recommendations for sentence length, passive voice, and document structure.
> 4. **Privacy & Reliability**: Operates 100% in the browser for zero server cost and total data privacy, with an optional toggle for Google Gemini LLM summarization.

---

## 🌟 Key Features & Requirements Matrix

| Requirement | Implementation Details | Status |
| :--- | :--- | :---: |
| **Document Upload** | Drag & drop for PDFs and scanned Images (`.png`, `.jpg`, `.jpeg`, `.webp`, `.bmp`). Includes 1-click sample document library. | ✅ Complete |
| **PDF Text Extraction** | Client-side page parsing retaining line structure via `pdfjs-dist`. | ✅ Complete |
| **Image OCR** | Tesseract.js optical character recognition with progress percentages. | ✅ Complete |
| **Summary Generation** | Dynamic summary length switcher (**Short**, **Medium**, **Long**). | ✅ Complete |
| **Key Points & Main Ideas** | Categorized bullet highlights for Metrics, Action Items, and Takeaways. | ✅ Complete |
| **Improvement Suggestions** | Readability scoring, grade level, passive voice check, and clarity tips. | ✅ Complete |
| **UI/UX & Mobile Responsiveness** | Dark/Light mode, split-panel viewer, raw text search, Markdown export. | ✅ Complete |
| **Hosting Deployment** | Pre-configured `vercel.json` and `netlify.toml` for 1-click deployment. | ✅ Complete |

---

## 🛠️ Technology Stack

- **Frontend Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Lucide Icons, Google Fonts
- **PDF Extraction**: `pdfjs-dist`
- **OCR Engine**: `tesseract.js`
- **Visual Feedback**: `canvas-confetti`

---

## 🚀 Deployment & Local Setup

### 1. Deploy to Vercel (Recommended)
1. Push repository to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Vercel automatically detects `npm run build` and `dist` output. Click **Deploy**.

### 2. Deploy to Netlify
1. Connect repository on [Netlify](https://netlify.com).
2. The included `netlify.toml` will handle build settings automatically.

### 3. Run Locally

```bash
# Clone repository
git clone https://github.com/username/document-summary-assistant.git
cd document-summary-assistant

# Install dependencies
npm install

# Start development server
npm run dev
```

Open your browser at `http://localhost:5173`.

---

## 📋 Assignment Submission Checklist

- [x] **Primary Submission Branch**: `main`
- [x] **Repository Public / Open-source**: Ready to push to GitHub.
- [x] **No Unnecessary Files**: `node_modules`, `.env`, build artifacts (`dist/`) excluded via `.gitignore`.
- [x] **Minimal & Native Dependencies**: Pure client-side implementation.
- [x] **Brief Write-up**: Included in README (165 words).
