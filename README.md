<div align="center">

# Boblii

### Small steps. Big discoveries.

**Learn, communicate, move, and grow — at every child’s own pace.**

An inclusive learning platform connecting children, families, and the professionals who support them.

**Team 95 · Challenge Projets d’Entreprendre · IMT Starter**

[Try the live demo](https://boblii-imt-starter.vercel.app) · [Explore the pitch](Boblii_Slides/Boblii_Pitch_Canva.pptx) · [See the solution](Boblii_Slides/Boblii_Solution_Slides.pdf) · [Run locally](#run-boblii-locally)

</div>

![Boblii’s actual landing page, introducing its four learning worlds](docs/screenshots/landing-desktop.png)

## The idea: turn everyday moments into opportunities to learn

Counting three apples. Asking for help. Copying a movement. Getting a school bag ready.

These small achievements are building blocks of independence. For children with Down syndrome, visual guidance, repetition, and activities that follow their pace can make learning more approachable. Families and educators also need practical ways to connect learning with everyday life.

Yet support often means switching between worksheets, games, calendars, and notes, then adapting each resource to the child.

**Boblii brings playful activities and everyday support into one place.** Children explore through images, sound, touch, and movement. Parents organize routines and follow their child’s experience. Specialists prepare activities and record observations around individual needs.

Our ambition is simple: help children participate, express themselves, and become more independent, while making their support network’s work easier.

## Four worlds to explore

| World | What children practice | Why it matters |
| --- | --- | --- |
| **Learn** | Counting, matching pictures and words, building words, and solving simple problems | Make early learning concrete and interactive |
| **Communicate** | Expressing needs, identifying emotions, building simple sentences, and practicing social situations | Give children more ways to express themselves |
| **Move** | Following gestures, directions, and movement sequences in camera-supported activities | Make physical participation part of play |
| **Grow** | Following morning, evening, and school-preparation routines step by step | Connect practice with everyday independence |

Activities use visual instructions and audio in French or Arabic where content is available. Adults can adjust levels, choices, and hints. Some activities also change difficulty through explicit progression rules.

![The child’s home screen with Learn, Communicate, Move, and Grow](docs/screenshots/child-home.png)

## One child, a connected circle of support

### Children: learn by doing

Short activities invite children to choose, drag, match, count, or move. Clear visual cues and opportunities to repeat help them explore at their own pace.

![A real counting activity: touching apples and choosing the matching number](docs/screenshots/counting-activity.png)

### Parents: bring learning into daily life

The parent dashboard brings together a child’s profile, activity overview, calendar, and routines. Parents can describe interests, strengths, and support needs, and break everyday tasks into manageable steps.

![The parent dashboard with Peter’s overview, activity summaries, and calendar access](docs/screenshots/parent-dashboard.png)

### Specialists: support each child individually

A searchable directory opens individual child dossiers, activity tools, and observations. In the full application, an association code links a parent and a specialist to the same child profile so they can share profile information.

![The specialist’s directory with fictional children and their individual activity summaries](docs/screenshots/specialist-dashboard.png)

**A day with Boblii:** a parent prepares a school-bag routine with small steps. The child follows those steps in their own space and checks them off. Later, the child practices counting through a visual game. A specialist can consult the associated profile to understand the child’s interests and support needs. Routine and activity records currently remain local to each browser and account.

<details>
<summary><strong>See the mobile experience and role selection</strong></summary>

The interface also adapts to smaller screens. These screenshots were captured from the running application with temporary, fictional accounts.

<img src="docs/screenshots/child-mobile.png" alt="Boblii child home on a mobile-sized screen" width="300" />

![Choose between the child, parent, and specialist spaces](docs/screenshots/choose-your-space.png)

</details>

## What makes the approach interesting?

- **Learning goes beyond exercises.** Words and numbers sit alongside communication, movement, and real-life routines.
- **Children can participate in different ways.** Activities combine pictures, audio, touch interactions, and gestures where supported.
- **Adults have a meaningful role.** Families and specialists can shape the experience around a child’s needs.
- **Progress happens in small steps.** Repetition, adjustable help, and manageable tasks support practice at an individual pace.

Camera features track body positions and gestures in selected activities. The full local application also includes on-device face recognition as a child access shortcut. Current difficulty adaptation uses rules; the prototype does not provide an automated clinical assessment.

## From prototype to impact

Boblii’s first intended audience is **children aged 5–15 with Down syndrome**, their families, and supporting institutions. The prototype also contains early-learning levels labeled 3/4/5; these levels do not establish suitability for every age or support need in that target audience.

The next step envisioned in the pitch is supervised pilots with families and professionals, evaluating accessibility, activity relevance, participation, and everyday usefulness. Educational impact remains to be evaluated with intended users.

The proposed business model combines a free family offering, an optional Premium plan, and institutional licenses. Pricing, growth targets, and financial projections in the pitch are planning assumptions to validate.

## Presentation materials

| Resource | Open |
| --- | --- |
| Complete project pitch | [PowerPoint](Boblii_Slides/Boblii_Pitch_Canva.pptx) |
| Solution presentation | [PDF](Boblii_Slides/Boblii_Solution_Slides.pdf) · [Editable PowerPoint](Boblii_Slides/Boblii_Solution_Slides.pptx) |
| One-slide overview | [PDF](Boblii_Slides/Boblii_One_Slide.pdf) |
| Presenter notes | [Notes](Boblii_Slides/Presenter_Notes.txt) |

## Run Boblii locally

You need **Node.js 22.13 or newer** and **npm**.

From the repository root:

```bash
cd EduApp-main
npm ci
npm run dev
```

Open **http://localhost:5173**, or the address printed in the terminal. Choose a child, parent, or specialist space. In the full local application, adults can create accounts backed by the Node server and a local SQLite database.

To build and serve the full application locally:

```bash
npm run build
npm start
```

Open **http://localhost:5174**. The full application requires the Node server for adult accounts and shared profiles. Recorded audio is not included in Git; follow the [audio guide](EduApp-main/docs/audio-pipeline.md) to generate or install it.

### Presentation demo on Vercel

**[Open the live Boblii demo](https://boblii-imt-starter.vercel.app)** — choose a role, then select **Explorer la démo**. The application interface is currently in French.

The Vercel deployment uses a separate presentation build with **one-click entry and fictional profiles**. No account or password is required. Demo changes stay in the browser; cross-account association and server-based photo verification are unavailable. Please use fictional information only.

```bash
npm run build:demo
```

`vercel.json` builds the app from `EduApp-main/`, publishes its `dist/` directory, and supports direct links to application routes. The demo flag is enabled only by the presentation build; ordinary local builds retain server authentication.

## For developers

| Location | Contents |
| --- | --- |
| `EduApp-main/` | React application, Node server, and scripts |
| `Boblii_Slides/` | Pitch, slides, exports, and presentation assets |
| `docs/screenshots/` | Screenshots captured from the running application with fictional data |
| [Technical README](EduApp-main/README.md) | Architecture, accounts, profiles, audio, and full-server deployment |

**Built with:** React 18, Vite 6, React Router, Tailwind CSS, Framer Motion, dnd-kit, MediaPipe, and SQLite for full-server accounts and profiles.

To check the application, run `npm run build` and `npm run test:auth` from `EduApp-main/`. The screenshot capture script uses a locally installed Playwright package and Chrome, runs the real app against an in-memory database, and creates no permanent accounts.