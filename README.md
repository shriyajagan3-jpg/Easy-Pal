# Easy-Pal

[![CI](https://github.com/shriyajagan3-jpg/easy-pal/actions/workflows/ci.yml/badge.svg)](https://github.com/shriyajagan3-jpg/easy-pal/actions/workflows/ci.yml)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache%202.0-blue)](LICENSE)
![Chrome 139+](https://img.shields.io/badge/chrome-139%2B-green)

A Chrome extension that rewrites a webpage's text so neurodivergent kids can understand it: short sentences, literal words, one idea at a time, explained with the child's favorite topic.

Built for **#BuildHybridAI 2026** with **Firebase AI Logic hybrid inference**:

- ⚡ **On-device (Gemini Nano in Chrome)** for quick rewrites. Fast, free, and the child's reading stays on the laptop.
- ☁️ **Cloud (Gemini via Firebase AI Logic)** as an automatic fallback when the laptop can't run the on-device model.

<!--
Add a screenshot or demo GIF here once you have one:
![Easy-Pal rewriting a Wikipedia article](docs/demo.gif)
-->

## Status

| Feature | State |
|---|---|
| "Make it simple" rewrite of the page's main text | ✅ Working |
| Badge showing whether the rewrite ran on-device or in the cloud | ✅ Working |
| Automatic cloud fallback when on-device isn't available | ✅ Working |
| "Too hard" button (rewrite again, simpler) | 🔜 Planned |
| "Quiz me" comprehension quiz (cloud model) | 🔜 Planned |
| Parent setup screen for reading level and favorite topic | 🔜 Planned |

Right now the child profile (reading level, favorite topic) is a fixed example in `src/prompts.js`.

## How it works

1. The popup grabs the active tab's HTML and extracts the main article text with [Mozilla Readability](https://github.com/mozilla/readability).
2. It takes the first ~1,500 characters (about two paragraphs) so the text fits comfortably in Gemini Nano.
3. It builds a prompt from the child's profile (`simplifyPrompt` in `src/prompts.js`) and sends it through Firebase AI Logic.
4. The rewritten text is shown with a ⚡ or ☁️ badge. AI output is rendered with `textContent`, never `innerHTML`.

## Where Firebase AI Logic is used

- `src/firebase.js` creates two models with `getGenerativeModel`:
  - `localModel` uses `InferenceMode.PREFER_ON_DEVICE`
  - `cloudModel` uses `InferenceMode.ONLY_IN_CLOUD` (reserved for the planned quiz feature)
- `src/popup.js` calls `localModel.generateContent(...)` and reads `response.inferenceSource` to show ⚡ or ☁️.

## Run it yourself

Requirements: Chrome 139+ on desktop, Node.js 18+.

1. **Install packages**
   ```bash
   npm install
   ```
2. **Add your Firebase settings.** Copy `src/secrets.example.js` to `src/secrets.js`, then paste in:
   - your Firebase web app config (Firebase console → Project settings → Your apps)
   - an App Check debug token (Firebase console → App Check → Apps → Manage debug tokens)
3. **Build**
   ```bash
   npm run build
   ```
4. **Load
