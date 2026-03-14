# A Proposal for Megan

A heartfelt, interactive web experience asking Megan to be my girlfriend — built with love, animations, and music.

## The Flow

1. **Landing** — A mysterious opening: *"Everything changed for us when...?"* with a single "Find out" button.
2. **Our Story** — A personal message about four years of knowing each other and late night conversations. Ed Sheeran's "Perfect" plays in the background.
3. **The Question** — *"Will you do me the honor of being my girlfriend?"* with Bruno Mars' "Risk It All" crossfading in. A "Yes" button (that grows bigger) and a playful "Maybe?" button that dodges away.
4. **Celebration** — Confetti, hearts, and a final message: *"I knew it. You just made me the happiest guy."* — Taku

## Running Locally

**Install dependencies:**

```bash
npm i
```

**Add your audio clips** to `public/audio/`:
- `perfect-clip.mp3` — Ed Sheeran "Perfect" trimmed to 1:53–2:23
- `risk-it-all-clip.mp3` — Bruno Mars "Risk It All" trimmed to 1:38–2:08

**Start the development server:**

```bash
npm run dev
```

The site will open at `http://localhost:5173`.

## Tech Stack

- React + TypeScript
- Framer Motion (motion/react)
- Tailwind CSS
- canvas-confetti
- Vite

## Project Structure

- `LandingScene.tsx` — Mysterious opening screen
- `ProposalScene.tsx` — Two-tab story and question with audio crossfade
- `CelebrationScene.tsx` — Confetti celebration on "Yes"
- `FloatingBackground.tsx` — Persistent animated background (hearts, stars, sparkles)
- `App.tsx` — 3-step flow controller
