# Security Policy — CVForge

## Privacy Architecture & Security Guarantees

CVForge is a **100% client-side, local-first web application**.

- **Your CV, Your Documents, Your Device**: All personal details, photos, education history, work experience, and PDF certificates remain stored locally in your browser's IndexedDB.
- **No Remote Tracking or Analytics**: CVForge does not transmit your personal data, uploaded documents, or generated resumes to any centralized server.
- **Zero API Keys in Source Code**: API keys entered into the optional AI settings are stored strictly in client browser memory / local storage and are sent directly to the specified AI provider endpoint (e.g. OpenRouter, OpenAI, Gemini). They are never sent to CVForge servers (since none exist).

## Reporting a Vulnerability

If you discover a security vulnerability or potential privacy leak within CVForge, please open a confidential security advisory on GitHub or report it via repository issues.

We take security, prompt injection defenses on uploaded documents, and client-side sanitization very seriously.
