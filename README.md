# Emotion Compass

Sometimes “I feel bad” is as far as you get. Pick a word on the wheel and read an everyday scene that puts the feeling in context. If *annoyed* sounds closer than *furious*, you can save that word and a note about what happened.

[Open Emotion Compass](https://xiaowen-chen-learner.github.io/Emotion-Compass/) · [Source code](https://github.com/Xiaowen-CHEN-Learner/Emotion-Compass)

## Using the wheel

The middle starts with six broad emotions. The next ring has 28 categories, and the outer ring has 84 more specific feelings. You can also search for a word or move through the wheel with the keyboard.

All 118 labels have a definition, an illustration and a short fictional scene written from your point of view. The examples help distinguish words people often confuse, like *envy* and *jealousy*. Each entry includes a question to think about and a small action you might take. Words like *depressed* describe a feeling in this guide. They cannot establish a diagnosis.

Use the pronunciation button to hear a word in American English when your device has a suitable voice. The browser handles speech synthesis (`en-US`), and some voices use the browser’s speech service.

## Keeping a journal

Choose a feeling, rate its intensity and write down what happened or what you might need. After a few check-ins, the journal shows how many entries you have, their average intensity and the feeling you record most often.

Notes stay in this browser’s `localStorage`. There is no account, server database or analytics. You can export your notes as JSON, remove one entry or delete them all. Clearing your browser data also deletes them. Anyone with access to your browser profile may be able to read them.

## Access and limitations

The wheel works on phones and larger screens. It has keyboard controls, screen-reader labels and visible focus states, supports dark mode and respects reduced-motion preferences. Its examples and prompts are for self-reflection. For clinical assessment or mental health support, speak with a qualified professional.

## Run locally

Open `index.html` in a browser. The site uses system fonts when the optional Google Fonts stylesheet is unavailable. To run a local server:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Implementation and deployment

The site uses HTML, CSS, JavaScript and inline SVG. Load `emotion-examples.js` (original icons and fallback stories) and `emotion-guide.js` (the definitions and scenes) before `app.js`. There are no build dependencies.

GitHub Pages publishes the root of `main`. Manage publishing in the repository’s Pages settings. To add the live URL to the repository’s About panel, enter `https://xiaowen-chen-learner.github.io/Emotion-Compass/` in the Website field.

The Emotion & Feeling Wheel inspired the project. The interface, illustrations and implementation were developed separately from that reference.
