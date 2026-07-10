# PTE Superior Trainer

A locally run study app for **PTE Academic**, built for one job: reaching **Superior English** for the Australian **subclass 189** (Skilled Independent) visa, worth **20 points** on the points test.

Built as an **Angular 20 + TypeScript** single-page app. The Angular CLI dev server runs on **Vite/esbuild** under the hood, so `npm start` gives you the standard fast Vite dev experience. No backend, no accounts, no data leaves your machine.

---

## The targets this app trains for (important!)

The rules changed on **7 August 2025**. For PTE Academic sat on or after that date, Home Affairs requires, in a **single sitting**:

| Skill     | Superior (20 pts) | Proficient (10 pts) |
| --------- | ----------------- | ------------------- |
| Listening | **69**            | 58                  |
| Reading   | **70**            | 59                  |
| Writing   | **85**            | 69                  |
| Speaking  | **88**            | 76                  |

The old "79 in each band" only applies to tests taken on or before 6 Aug 2025. **Speaking 88 and Writing 85 are the real fight**, and the study plan inside the app is weighted accordingly. The test itself also changed: 22 scored question types, including two new ones (Respond to a Situation, Summarize Group Discussion), both covered in the app.

Verify before booking: [Home Affairs - Superior English](https://immi.homeaffairs.gov.au/help-support/meeting-our-requirements/english-language/superior-english) · [Pearson - 2025 test updates](https://www.pearsonpte.com/pte-updates-2025/)

---

## Prerequisites

- **Node.js 20.19+ or 22.x (LTS recommended)** - download from [nodejs.org](https://nodejs.org) (npm is included).
- Check what you have:

```bash
node -v
npm -v
```

- A Chromium browser (Chrome or Edge) is recommended: they ship the best built-in text-to-speech voices, which the listening/speaking drills use.

## Run it

```bash
cd pte-superior
npm install
npm start
```

`npm start` builds, opens `http://localhost:4200` and hot-reloads on changes. First `npm install` takes a few minutes; everything after that is fast.

Production build (optional):

```bash
npm run build
# output in dist/pte-superior/browser - serve with any static file server
```

## Browser permissions

- **Microphone**: the Speaking tab records your responses (Read Aloud, Describe Image, etc.). Allow mic access when prompted. Recordings stay in memory in your browser and are never uploaded.
- **Audio**: Repeat Sentence, Re-tell Lecture, dictation and group discussions are spoken by your browser's built-in speech engine (offline, free). If audio sounds robotic, try Chrome/Edge, or install extra English voices in your OS settings (an en-AU or en-GB voice is ideal).

---

## What is inside

| Section            | What you get                                                                                                                                                    |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Dashboard**      | Score targets, test-date countdown, 6-week study plan with checkboxes, daily-core checklist with streak tracking, and your best quiz scores                      |
| **Question Guide** | All 22 scored question types: task, timing, strategy, frameworks, traps, and a priority rating tuned to the L69/R70/W85/S88 targets                              |
| **Speaking**       | Read Aloud, Repeat Sentence (audio), Describe Image (real charts), Re-tell Lecture (audio), Respond to a Situation, Summarize Group Discussion (3-voice audio), Short Questions - all with prep timers, a recorder, and model answers |
| **Writing**        | Summarize Written Text and Essay practice with test-accurate timers, live word counts, single-sentence validation, model answers, and a grammar-range toolkit    |
| **Reading**        | Fill-in-the-Blanks (dropdown and word-bank), Re-order Paragraphs with adjacent-pair scoring, MCQs with negative marking - all auto-scored                         |
| **Listening**      | Write from Dictation trainer with word-by-word scoring (the app's crown jewel), Summarize Spoken Text, Highlight Incorrect Words                                  |
| **Flashcards**     | Six decks: collocations, academic vocabulary, audio spelling traps, linking phrases, response frameworks, short-question bank - with per-deck mastery tracking     |
| **Exam Tips**      | Cross-scoring map, test-day protocol, mock-test schedule, official links                                                                                          |

Progress (plan checkboxes, streaks, quiz bests, flashcard mastery, test date) is saved in your browser's localStorage. Clearing site data resets it.

## Suggested weekly rhythm (5-8 weeks out, starting from 65-78)

1. **Week 1** - learn the format cold, record baselines, memorise frameworks.
2. **Week 2** - speaking offensive: fluency, no restarts, frameworks with real content.
3. **Week 3** - writing offensive: 4 timed essays, daily SWT, spelling discipline.
4. **Week 4** - reading + listening precision, timed section blocks.
5. **Week 5** - two full mocks (one official Pearson Scored Practice Test), then surgical drilling.
6. **Week 6** - taper, final mock early, sleep, exam-day rehearsal.

The **daily core** (on the Dashboard) runs every single day regardless of week: 15 Repeat Sentences, 5 Read Alouds, 2 Describe Images, 10 dictations, 1 FIB set, 10 minutes shadowing, 20 flashcards. Roughly 60-90 minutes. This alone moves Speaking and Listening more than anything else.

## Extending the content

All practice content lives in plain TypeScript files under `src/app/data/`:

- `speaking-data.ts` - add Read Alouds, Repeat Sentences, images, lectures, situations, discussions
- `listening-data.ts` - add dictation sentences (the more the better), lectures, highlight texts
- `reading-data.ts` - add FIB sets, re-order sets, MCQs
- `writing-data.ts` - add SWT passages and essay prompts
- `flashcards.ts` - add cards to any deck

Follow the existing object shapes; the UI picks new items up automatically.

## Troubleshooting

| Problem                       | Fix                                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------------------- |
| `ng: command not found`       | Use `npm start` / `npm run build` (they call the local CLI); no global install needed         |
| Port 4200 busy                | `npm start -- --port 4300`                                                                    |
| No audio on play buttons      | Use Chrome/Edge; check OS has English TTS voices installed; interact with the page once first |
| Mic button shows an error     | Allow the microphone in the address bar; the app must run on `localhost` (it does via `npm start`) |
| Progress disappeared          | localStorage was cleared or you switched browsers/profiles                                    |

---

*Not migration advice. Score requirements are set by the Department of Home Affairs and can change; verify on the official pages linked above before booking your test and lodging your application.*
