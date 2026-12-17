# CyberPath

A frontend-only cybersecurity learning academy built with Next.js App Router, React, TypeScript, and Tailwind CSS. It includes a 22-module learning curriculum, lesson pages, guided labs, a project library, tools and resource directories, career and certification guides, quizzes, notes, bookmarks, progress tracking, theme preferences, and JSON import/export.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. No account, backend, API, or external service is required.

## Local learning data

Progress, bookmarks, notes, quiz scores, preferences, and activity are stored in this browser's LocalStorage. Data does not sync between devices. Use **Settings → Export progress as JSON** to make a backup or **Import progress** to restore one. Resetting data permanently clears the current browser's saved state.

## Content organization

Curriculum and learning directory content are maintained in `src/data/curriculum.ts`. Learning state and persistence live in `src/components/LearningProvider.tsx`. The shared responsive academy shell and page experiences live in `src/components/AppShell.tsx`.

All security practice should be limited to isolated labs, CTFs, systems you own, or environments for which you have explicit written authorization.
