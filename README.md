# Emotion Compass ✳

### [🌐 Open the live Emotion Compass website](https://xiaowen-chen-learner.github.io/Emotion-Compass/)

**[Launch interactive emotion wheel →](https://xiaowen-chen-learner.github.io/Emotion-Compass/)** · [Source code](https://github.com/Xiaowen-CHEN-Learner/Emotion-Compass)

An interactive, responsive emotion and feeling wheel for identifying, naming, and reflecting on feelings.

> **Core idea:** When a feeling becomes easier to describe, it may become easier to understand and respond to intentionally.

## Features
- **Three-ring interactive wheel:** six broad emotion families → more specific categories → individual feelings (84 specific feelings).
- Live searchable feeling finder with selectable results and keyboard-accessible segments.
- Contextual descriptions, self-reflection prompts, and gentle next-step suggestions.
- Original illustrated SVG scenes representing the selected emotion, with a mood-specific expressive character and feeling-specific visual symbol.
- American English pronunciation via browser speech synthesis (`en-US`) for every selected wheel word, subject to device/browser voice availability.
- **Clear, unique meanings for all 118 wheel labels:** six core emotions, 28 middle-ring categories, and 84 specific feelings. Definitions distinguish easily confused feelings (such as envy versus jealousy).
- **Immersive second-person mini-stories for all 118 labels:** original everyday scenes with sensory details, inner reactions, and a vivid emotional moment. Each story invites readers to imagine the feeling without presenting a universal script.
- **Private feeling journal** with intensity slider, triggers, needs, and simple trend snapshots (count, average intensity and most frequently recorded feeling).
- Local-only storage (`localStorage`): no login, database, analytics or server transmission. Speech uses built-in browser speech synthesis; voice availability and whether a voice is processed locally or by the browser's speech service depend on the user's browser/device.
- Export journal entries as JSON; remove individual entries or all local records.
- Responsive layout, optional dark mode, accessible text labels and focusable wheel segments.

## Run locally
Open `index.html` in a browser. No build tools or dependencies required. The Google Fonts stylesheet is optional; system fonts are used if offline.

For local preview with a development server:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Live deployment
The website is published at **https://xiaowen-chen-learner.github.io/Emotion-Compass/** using GitHub Pages from the `main` branch (repository root). To manage deployment, open **Settings → Pages** in this repository.

To display the link in GitHub's **About → Website** field as well, select the gear icon next to About on the repository homepage and enter `https://xiaowen-chen-learner.github.io/Emotion-Compass/`.

## Editorial approach
Every wheel term now has a concise, tailored meaning and a sensory, second-person scenario. The scenes are fictional illustrations, not universal emotional scripts or clinical definitions. Some terms—such as *hysterical* and *depressed*—require especially careful interpretation; the guide provides context without labeling the reader.

## Accessibility
- Visible focus states and screen-reader labels for interactive elements.
- Reduced-motion preferences respected.
- Emotion taxonomy is a reflection aid, not a diagnostic classification.

## Privacy and limitations
Journal entries stay in the browser used to create them, unless the visitor chooses to export them. Clearing browser data removes saved entries. Device-level privacy depends on the user's browser/device security. The emotion names and suggestions are educational prompts, not clinical assessment. The wheel is not a diagnostic tool and does not replace professional support.

## Inspiration
Built around the supplied **Emotion & Feeling Wheel** reference and the idea: *understanding and clearly describing a feeling can support greater self-awareness.* The original interface and implementation are independent of the reference illustration.

## Tech
Vanilla HTML, CSS and JavaScript; inline SVG generated from structured emotion data. `emotion-examples.js` (original icons and legacy story fallback) and `emotion-guide.js` (118 definitions and immersive scenes) must load before `app.js`. No dependencies or tracking.
