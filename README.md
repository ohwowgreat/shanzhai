# Shanzhai 山寨

An interactive lesson microsite for Art History / Theory, built with React and Vite.

The lesson explores the concept of *shanzhai* (山寨) — the Chinese practice of copying, adapting, and transforming existing products — as a lens for questioning Western assumptions about originality, authorship, and the value system of the art market.

## What the lesson covers

Seven sequential sections guide students through the material:

1. **Opening Question** — Students encounter the untranslatability of 山寨 into English and reflect on what that gap reveals about taken-for-granted concepts like "fake" or "knockoff."
2. **Byung-Chul Han** — Close reading of paraphrased excerpts from *Shanzhai: Deconstruction in Chinese* (2011), with an expandable glossary and per-excerpt response fields.
3. **Benjamin vs. Han** — A comparison of Walter Benjamin's concept of *aura* with Han's theory of transformation, including an interactive phrase-sorter activity with answer checking.
4. **Artist Cases** — Case studies of Xu Zhen / MadeIn Company and Guan Xiao, with discussion questions and response fields.
5. **Sorter Activity** — Students drag-and-drop statements into four categories (Original, Copy, Transformation, Unstable/Unclear) and reflect on which category resists definition.
6. **Concept Constellation** — An SVG diagram of interconnected key concepts (originality, aura, authorship, authenticity, market value, contingency, etc.) with click-to-reveal definitions.
7. **Final Reflection** — A synthesis writing prompt with optional sentence starters.

## Editing content

All lesson text, questions, and configuration lives in a single `LESSON_DATA` object at the top of `src/App.jsx`. No other files need to change for content edits.

- Toggle sections on/off: set `visible: false` on any section object.
- Add artist images: set the `image` property in `LESSON_DATA.artists.cases[n]` to an image path (e.g. `"/images/xu-zhen.jpg"`).
- Edit sorter statements: modify `LESSON_DATA.activity.statements`.
- Edit constellation nodes and connections: modify `LESSON_DATA.constellation.nodes` and `.connections`.

## Tech stack

- React 19
- Vite 8
- No external UI libraries — styling is inline CSS-in-JS with CSS custom properties

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
