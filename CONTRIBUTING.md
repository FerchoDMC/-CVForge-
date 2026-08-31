# Contributing to CVForge

Thank you for your interest in contributing to CVForge! 🚀

## Getting Started

1. **Fork and Clone** the repository:
   ```bash
   git clone https://github.com/FerchoDMC/-CVForge-.git
   cd -CVForge-
   ```
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Start Development Server**:
   ```bash
   npm run dev
   ```

## Development Guidelines

- **Local-First Philosophy**: Maintain 100% client-side functionality. Do not introduce backend requirements or server databases for core features.
- **TypeScript & Clean Code**: Keep strong TypeScript types. Do not use `any` unless absolutely necessary.
- **Testing**: Write unit tests for parsers, storage repositories, and AI abstractions. Run `npm run test` before submitting PRs.
- **Code Style**: Ensure `npm run lint` and `npm run typecheck` pass cleanly.

## Submitting Pull Requests

1. Create a feature branch (`git checkout -b feat/amazing-feature`).
2. Commit your changes cleanly (`git commit -m 'feat: add amazing feature'`).
3. Push to your branch (`git push origin feat/amazing-feature`).
4. Open a Pull Request on GitHub describing your changes.
