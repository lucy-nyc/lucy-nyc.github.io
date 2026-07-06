# Test Maker — Design System

A design system for **Test Maker**, a small study tool: you paste in class material (notes, a chapter, a study guide) and it generates a mock test — multiple choice, true/false, and short answer — grounded strictly in what you pasted. It supports PDF import (of your material) and PDF export (a blank test or a full answer key).

The brand reads like **warm exam paper**: cream backgrounds, brown ink, a terracotta/rust accent, and a scholarly Georgia serif in the product itself. The marketing site keeps the same warm palette but switches to a clean system sans-serif.

## Sources

This system was reverse-engineered from the product's own code — those are the source of truth:

- **Codebase:** `test maker/` (mounted locally). Key files: `public/index.html` (the app UI — all styles live inline here), `docs/index.html` (the marketing landing page), `lib/generate.js` (question-generation logic + prompt copy), `README.md`.
- **GitHub:** [`lucy-nyc/test-maker`](https://github.com/lucy-nyc/test-maker) (private). Explore it for deeper context on how the app is built.
- **Live app** and marketing site are deployed on Vercel (see the repo's `docs/index.html` for the link).

> No design-system definition, Figma file, or slide template was provided — the two HTML files are the entire visual record, so this system codifies exactly what they contain and nothing more.

## No logo, no imagery, no icons

The source contains **no logo, brand mark, icons, illustrations, or photography**. The wordmark is simply the text "Test Maker" set in the heading font. Accordingly:

- Wherever a mark would go, this system renders the brand name in plain type. **No logo has been invented** — if you have one, add it to `assets/` and update the UI kits.
- There is no icon set. See the **Iconography** section below.
- The marketing page embeds a `demo.mp4` that is **not** in the repo; the marketing UI kit uses a placeholder play button in its place.

---

## Content fundamentals

How Test Maker writes copy, drawn from the app, the marketing site, and the generation prompt:

- **Voice — plain, direct, second person.** It talks to *you* about *your* material: "Paste your class materials — get a mock test back." "Turn your notes into a mock test." Never corporate, never hype-y.
- **Sentence case everywhere.** Headings and buttons are sentence case ("Generate test", "Show answers", "What it does"), never Title Case. The one exception is the small uppercase field labels (see below).
- **Uppercase micro-labels.** Form labels and pills are ALL-CAPS with wide letter-spacing and bold weight ("CLASS MATERIAL", "# QUESTIONS", the "MULTIPLE CHOICE" type tag).
- **Verb-first buttons.** "Generate test", "Import PDF", "Export PDF", "Show answers". Short and imperative.
- **The em-dash and the middot are house punctuation.** Taglines use em-dashes ("Paste your class materials — get a mock test back"); metadata uses a spaced middot ("Built with Google Gemini · Source on GitHub"). Arrows appear on forward CTAs ("Try it live →").
- **Honest, grounded promise.** The product's whole pitch is *no made-up facts*: "Every question is answerable from the text you paste — no made-up facts." "grounded strictly in what you gave it." Keep this trustworthy, non-boastful register.
- **Italics for the soft aside.** The app tagline and empty/hint states are italic ("Your generated questions will appear here.").
- **No emoji.** The product uses none. Don't add them.

---

## Visual foundations

**Palette — warm study paper.** Backgrounds are warm creams (`#f4f1ea` app, `#faf8f4` marketing), never pure white. Card surfaces are a very warm off-white (`#fffdf8`) in the app and true white (`#ffffff`) in marketing. Text is a warm near-black (`#2c2a26`) with a brown-grey muted (`#6b665c`). The single accent is a **terracotta/rust** — `#b5552d` in the app, a slightly redder `#b5563f` in marketing. A muted **green** (`#3f7d52`) is reserved exclusively for correct answers / answer keys. There are no other hues; there is no dark mode.

**Type.** Two families, both system stacks (no webfonts):
- **App → Georgia serif.** Gives the product its exam-paper, scholarly feel. Display title ~2.1rem with tight `-0.5px` tracking; body 1rem at 1.5 line-height.
- **Marketing → system sans** (`-apple-system, BlinkMacSystemFont, "Segoe UI"…`). Hero uses `clamp(34px, 6vw, 52px)` with `-0.02em` tracking and 1.6 body line-height.
- Uppercase labels (both surfaces) are bold, ~0.85rem, `0.5px` tracking.

**Spacing & layout.** A rem rhythm (0.4 / 0.6 / 0.9 / 1.2 / 1.5rem). Single centered content column — 860px in the app, 880px in marketing. Everything is a vertical stack of cards; no sidebars, no multi-column app chrome. The app is one screen.

**Backgrounds.** Flat warm color only. **No gradients** anywhere in the source (the one gradient in the marketing UI kit is a stand-in for the missing demo video, not a brand element), no textures, no patterns, no full-bleed imagery.

**Corners & borders.** Soft, consistent radii: `4px` (answer callout), `8px` (inputs & app buttons), `10px` (marketing buttons), `12px` (cards), `16px` (marketing video card), `20px`/`999px` (pills & badges). Borders are always a **1px warm hairline** (`#e3ddd0` app, `#e7e2d8` marketing) — never heavy, never colored except the 3px green left-bar on the answer callout.

**Shadows.** Extremely restrained. App cards get a barely-there `0 1px 2px rgba(0,0,0,.03)`. Marketing lifts more: `0 12px 40px rgba(0,0,0,.06)` on the video card, and a rust-tinted glow `0 6px 18px rgba(181,86,63,.28)` on primary-button hover.

**Motion & states.** Minimal. Buttons transition `opacity`/`box-shadow` over ~0.15s; marketing buttons nudge down 1px on `:active` (`translateY(1px)`) — a press, not a bounce. The only looping animation is the loading **spinner** (0.7s linear). Disabled = `opacity: 0.5` + `not-allowed` cursor. Hover on the primary CTA adds the rust glow; hover on secondary adds a soft neutral shadow. No blur, no transparency/glassmorphism, no scroll effects.

**Cards.** Warm fill + 1px hairline + generous ~1.4rem padding + tiny shadow. Rounded 12px. That single card pattern carries the whole app.

---

## Iconography

**There is no icon system.** The source uses **zero icons** — no icon font, no SVG set, no PNG glyphs, no emoji, no unicode symbol characters used as icons. Interface affordances are **text-only**: buttons say "Import PDF" / "Export PDF" / "Show answers" in words rather than showing a paperclip or eye. Lettered options (A. B. C.) are generated with a CSS counter, and the only non-text glyphs are the em-dash, the spaced middot (·), and a right arrow (→) in marketing CTAs — all typographic characters, not icons.

**Guidance for new work:** stay text-first. If an icon is genuinely required for a new surface, introduce a **thin-stroke, minimal line set** (e.g. Lucide at ~1.5px stroke) sized to sit beside the serif/sans text, keep it monochrome in `--text-muted` or `--accent`, and document the addition here. Do not add filled or duotone icon styles, and do not use emoji.

---

## Index — what's in this system

**Foundations**
- `styles.css` — the entry point consumers link; `@import`s the tokens below.
- `tokens/colors.css` — paper/ink neutrals, rust accent, answer-key green (base + semantic aliases).
- `tokens/typography.css` — serif & sans families, type scale, weights, tracking.
- `tokens/spacing.css` — spacing rhythm, radii, shadows, transitions.
- `guidelines/*.card.html` — specimen cards (colors, type, radii, shadows, spacing) shown in the Design System tab.

**Components** (`components/`) — the brand's reusable primitives, all derived from the source:
- `core/` — **Button** (primary / secondary / ghost), **Card** (warm / plain / feature / video).
- `forms/` — **FieldLabel**, **Textarea**, **Input**, **Select**, **Checkbox**.
- `feedback/` — **Badge** (type pill / marketing outline), **Spinner**, **AnswerCallout**, **QuestionItem** (a fully rendered test question).

Each component directory has `<Name>.jsx`, `<Name>.d.ts`, `<Name>.prompt.md`, and a `*.card.html` specimen.

**UI kits** (`ui_kits/`)
- `app/` — interactive recreation of the mock-test generator (paste → generate → reveal answers).
- `marketing/` — the landing page (hero, demo, feature grid).

**Meta**
- `SKILL.md` — makes this system usable as a downloadable Agent Skill.

### Intentional additions
None beyond what the source defines. **QuestionItem** and **AnswerCallout** are lifted directly from the app's `.q` / `.answer` markup — they are core to the product, not inventions. No standard-library primitives (Toast, Tabs, Tooltip, etc.) were added, because the source has none.

## Caveats / font substitution
No webfonts are substituted — the source deliberately uses system stacks (Georgia + system sans), so this system does too. If you want a hosted brand face, swap `--font-serif` / `--font-sans` in `tokens/typography.css` and the whole system re-flows.
