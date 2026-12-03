# Emotion Compass ✳

An interactive, responsive emotion and feeling wheel for identifying, naming, and reflecting on feelings.

> **Core idea:** When a feeling becomes easier to describe, it may become easier to understand and respond to intentionally.

## Features
- **Three-ring interactive wheel:** six broad emotion families → more specific categories → individual feelings (84 specific feelings).
- Live searchable feeling finder with selectable results and keyboard-accessible segments.
- Contextual descriptions, self-reflection prompts, and gentle next-step suggestions.
- **Private feeling journal** with intensity slider, triggers, needs, and simple trend snapshots (count, average intensity and most frequently recorded feeling).
- Local-only storage (`localStorage`): no login, database, analytics or server transmission.
- Export journal entries as JSON; remove individual entries or all local records.
- Responsive layout, optional dark mode, accessible text labels and focusable wheel segments.

## Run locally
Open `index.html` in a browser. No build tools or dependencies required. The Google Fonts stylesheet is optional; system fonts are used if offline.

For local preview with a development server:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Publish using GitHub Pages
1. Create a repository named `Emotion-Compass`.
2. Upload `index.html`, `styles.css`, `app.js` and `README.md` to its default branch.
3. In **Settings → Pages**, under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The public site will be available at `https://YOUR-USERNAME.github.io/Emotion-Compass/` after GitHub Pages finishes building.

## Accessibility
- Visible focus states and screen-reader labels for interactive elements.
- Reduced-motion preferences respected.
- Emotion taxonomy is a reflection aid, not a diagnostic classification.

## Privacy and limitations
Journal entries stay in the browser used to create them, unless the visitor chooses to export them. Clearing browser data removes saved entries. Device-level privacy depends on the user's browser/device security. The emotion names and suggestions are educational prompts, not clinical assessment. The wheel is not a diagnostic tool and does not replace professional support.

## Inspiration
Built around the supplied **Emotion & Feeling Wheel** reference and the idea: *understanding and clearly describing a feeling can support greater self-awareness.* The original interface and implementation are independent of the reference illustration.

## Tech
Vanilla HTML, CSS and JavaScript; inline SVG generated from structured emotion data. No dependencies or tracking.
