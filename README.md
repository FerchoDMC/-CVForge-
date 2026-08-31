# CVForge

> Local-first CV builder that transforms professional documents into structured resume data.

CVForge is a modern web application designed for creating high-quality, professional resumes/CVs directly in your browser. It includes client-side PDF certificate text extraction, rule-based field detection with confidence scoring, multiple visual templates, live preview, PDF export, and optional AI enhancement.

---

## Features

- **Local-First Architecture**: 100% client-side. No backend, database, or accounts required.
- **Privacy Focused**: Your personal details and documents never leave your browser.
- **PDF Certificate Intelligence**: Upload PDF certificates to extract titles, issuers, dates, durations, and credential IDs automatically.
- **Confidence Rating**: Visual confidence indicators (High / Medium / Low) for automatically extracted document fields.
- **Multiple CV Templates**: Clean, professional designs (Minimal, Professional, Modern, Developer).
- **Real-Time Live Preview**: Instant visual updates as you type or edit entries.
- **High-Quality PDF Export**: Standard A4 pagination without awkward page breaks.
- **IndexedDB Persistence**: Automatically saves your work locally so nothing is lost on refresh.
- **Project Backup & Restore**: Export and import full `.cvforge.json` project backups.
- **Optional AI Enhancement**: Connect your own API key (OpenRouter, OpenAI, Gemini, or custom local model) for AI summary generation, job description matching, and document parsing.

---

## Standard Mode vs. AI Mode

### Standard Mode (No API Key Required)
CVForge runs entirely in Standard Mode out of the box:
```text
PDF Document ──> PDF.js Text Extraction ──> Rule-Based Heuristic Parser ──> Structured Data & Confidence Rating ──> User Review ──> CV Data
```

### AI Enhanced Mode (Optional)
Provide your own API Key under **Settings → AI Configuration**:
```text
PDF Document ──> Text Extraction ──> AI Provider (OpenRouter/OpenAI/Gemini) ──> Structured JSON ──> Schema Validation ──> User Review ──> CV Data
```

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Installation & Local Run

```bash
# Clone repository
git clone https://github.com/FerchoDMC/-CVForge-.git
cd -CVForge-

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Build & Test Commands

```bash
# Run unit & integration tests
npm run test

# Typecheck TypeScript
npm run typecheck

# Lint codebase
npm run lint

# Build production bundle
npm run build
```

---

## License

This project is licensed under the [MIT License](LICENSE).
