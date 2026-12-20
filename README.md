# FuturePath

A responsive career-discovery and learning-roadmap app built with React and Vite.

## Requirements
- Node.js 18.18+ (or a current LTS release)
- npm

## Run locally
1. Extract the ZIP.
2. Open a terminal in the `futurepath` folder.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Build for production
Run:
```bash
npm run build
npm run preview
```
The production website is created in `dist/`.

## Mobile installation
The app is responsive and includes a basic PWA manifest and service worker. Deploy it over HTTPS, open it in a supported mobile browser, then use the browser's "Add to Home Screen" or "Install app" option. PWA installation varies by browser and device.

## Features
- Career library with search and category filters
- Interest reflection quiz with career suggestions
- Save careers
- Career detail pages with skills, subjects and exploration activities
- Personal learning roadmap with progress tracking
- Local browser storage (no account or personal data sent to a server)

## Important notes
- This is a working starter product, not a validated career assessment.
- Suggestions are educational prompts, not a prediction or a professional career recommendation.
- Progress is saved in the current browser on the current device. It does not sync between devices.
- Do not enter sensitive personal information. If adding accounts or cloud sync later, add appropriate privacy, security and parental/guardian review for a student-focused service.
- The service worker caches the app shell for basic offline access after the first successful visit. Google Fonts require internet access.
