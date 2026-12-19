<div align="center">

<img src="public/images/logo-mark.svg" alt="EduVoice logo" width="72" />

# EduVoice

### Learn anything by talking to an AI tutor you designed.

Pick a subject, give your tutor a name, a voice and a personality, then just start speaking.<br/>
It listens, explains, checks your understanding and writes down the whole conversation.

<a href="https://eduvoice-ai.vercel.app"><strong>Try the live app →</strong></a>

<br/><br/>

![Next.js](https://img.shields.io/badge/Next.js_15-000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232a?logo=react&logoColor=61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_4-0f172a?logo=tailwindcss&logoColor=38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-1c1c1c?logo=supabase&logoColor=3ecf8e)
![Clerk](https://img.shields.io/badge/Clerk-6c47ff?logo=clerk&logoColor=white)
![Vapi](https://img.shields.io/badge/Vapi_Voice_AI-5b5bd6)
![Vercel](https://img.shields.io/badge/Vercel-000?logo=vercel&logoColor=white)

<br/>

<img src="docs/screenshots/landing-dark.jpg" alt="EduVoice landing page in dark mode" width="100%" />

</div>

---

## Why I built this

Most learning apps are still **reading apps**: slides, videos and walls of text. Yet the way people actually understand hard things is by *talking them through* with a patient tutor who answers follow-ups and notices when they're lost.

Private tutors are expensive and not available at 2 a.m. the night before an exam. EduVoice asks a simple question:

> **What if anyone could spin up their own tutor for any topic, in seconds, and just talk to it?**

The result is a voice-first learning SaaS where the conversation *is* the product, with accounts, subscription plans, usage limits and learning history built in, the way a real startup would ship it.

---

## The experience

<table>
<tr>
<td width="50%" valign="top">

**1. Build a companion**<br/>
Choose a subject (maths, coding, science, language, history or economics), a topic like *"Derivatives & Integrals"*, a male or female voice, a casual or formal style, and a session length.

**2. Talk to it**<br/>
Press **Start session** and speak. The tutor greets you, teaches the topic and adapts to your questions in real time. You can interrupt it, mute yourself or end the session at any moment.

**3. Keep the conversation**<br/>
Every word appears in a live chat transcript, with the tutor on one side and you on the other. When you're done, **download it as `.txt` or `.md`** or copy it in one click.

**4. Track your journey**<br/>
Completed lessons are saved to *My Journey*, alongside the companions you created and bookmarked.

</td>
<td width="50%" valign="top">

<img src="docs/screenshots/session-transcript.jpg" alt="A live voice session with the chat transcript" />

<sub>A live session: the tutor is speaking, the transcript updates in real time, and the lesson can be downloaded.</sub>

</td>
</tr>
</table>

---

## Highlights

| | |
| :--- | :--- |
| 🎙️ **Real-time voice conversations** | Speech-to-text, an LLM and text-to-speech chained into a natural back-and-forth conversation, all in the browser. No app to install. |
| 🧑‍🏫 **Tutors you design** | Every companion has its own subject, topic, voice and teaching style, turned into a tailored system prompt on the fly. |
| 💬 **Live, downloadable transcript** | A chat-style transcript separates tutor and learner messages, shows words while they're still being spoken, and exports to text or Markdown. |
| 🔐 **Auth and billing out of the box** | Sign-in, subscription plans and feature gating through Clerk. Each plan limits how many companions a user can create. |
| 📈 **Learning history** | Session history, recent lessons, "my companions" and bookmarks, all stored in Postgres via Supabase. |
| 🌗 **Polished, themeable UI** | An animated landing page, light, dark and system themes without a flash on load, and responsive layouts from phone to desktop. |
| 🛡️ **Production hygiene** | Sentry error monitoring, a daily Vercel Cron keep-alive so the free-tier database never pauses, and server-side data access through Next.js server actions. |

<div align="center">
<img src="docs/screenshots/landing-light.jpg" alt="EduVoice landing page in light mode" width="49%" />
<img src="docs/screenshots/features.jpg" alt="EduVoice feature overview" width="49%" />
<br/><sub>Light theme · Feature overview</sub>
</div>

---

## How it works

```mermaid
flowchart LR
    U(["🧑 Learner<br/>browser + mic"])

    subgraph App["Next.js 15 app on Vercel"]
        UI["React 19 UI<br/>landing · library · session"]
        SA["Server actions<br/>companions · history · bookmarks"]
        CRON["/api/keep-alive<br/>daily Vercel Cron"]
    end

    subgraph Voice["Vapi voice pipeline"]
        STT["Deepgram Nova-3<br/>speech → text"]
        LLM["OpenAI GPT-4<br/>tutor brain"]
        TTS["ElevenLabs<br/>text → speech"]
    end

    U <--> UI
    UI -- "WebRTC audio + live transcript events" --> STT
    STT --> LLM --> TTS
    TTS -- "spoken reply" --> UI
    UI --> SA
    SA --> DB[("Supabase Postgres")]
    CRON --> DB
    UI <--> CLERK["Clerk<br/>auth · plans · billing"]
    SA --> CLERK
    App -.-> SENTRY["Sentry<br/>monitoring"]
```

**Under the hood:**

- **A tutor, built at call time.** When a session starts, the companion's subject, topic, style and chosen voice are turned into a Vapi assistant configuration: a system prompt that keeps the tutor on topic and conversational, plus the matching ElevenLabs voice. Nothing has to be pre-provisioned per companion.
- **Transcript as a stream of events.** Vapi emits partial and final transcript events for both speakers. The UI keeps them in order with timestamps and shows in-progress speech as a live "typing" bubble, which is also what makes the export possible.
- **Plan-aware limits.** Before a companion is created, a server action asks Clerk which plan or feature the user has (`pro`, `3_companion_limit` or `10_companion_limit`), counts their existing companions in Supabase and allows or blocks the action.
- **Free-tier resilience.** Supabase pauses inactive free projects. A Vercel Cron job pings the database daily through `/api/keep-alive`, protected by an optional `CRON_SECRET`.

### Tech stack

| Layer | Tools |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4, Radix UI / shadcn, Lucide, Lottie |
| **Voice AI** | Vapi Web SDK · Deepgram Nova-3 (STT) · OpenAI GPT-4 · ElevenLabs (TTS) |
| **Backend** | Next.js server actions and route handlers, Supabase (Postgres) |
| **Auth and payments** | Clerk (authentication, subscription plans, feature flags) |
| **Forms** | React Hook Form + Zod |
| **Ops** | Vercel (hosting + cron), Sentry, OpenTelemetry |

---

## Run it locally

You'll need **Node 18+** and free accounts on [Supabase](https://supabase.com), [Clerk](https://clerk.com) and [Vapi](https://vapi.ai).

```bash
git clone https://github.com/Mateeb-Haider/SAAS-APP.git
cd SAAS-APP
npm install
```

Create a `.env` file in the project root:

```bash
# Clerk
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/dashboard

# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=

# Vapi
NEXT_PUBLIC_VAPI_WEB_TOKEN=

# Optional: protects /api/keep-alive in production
CRON_SECRET=
```

<details>
<summary><strong>Database tables (Supabase)</strong></summary>

<br/>

| Table | Key columns |
| :--- | :--- |
| `companions` | `id` (uuid), `name`, `subject`, `topic`, `voice`, `style`, `duration`, `author` (Clerk user id), `created_at` |
| `session_history` | `id`, `companion_id` → `companions.id`, `user_id`, `created_at` |
| `bookmarks` | `id`, `companion_id` → `companions.id`, `user_id`, `created_at` |

Optional: create a Clerk JWT template named `supabase` so that requests carry the signed-in user's token (useful for Row Level Security). Without it, the app falls back to the anon key.

</details>

Then start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page is at `/`, and signed-in users get their dashboard at `/dashboard`.

### Project map

```text
app/
├── page.tsx               # Landing page
├── dashboard/             # Signed-in home: popular companions, recent sessions
├── companions/            # Library, /new (builder) and /[id] (live voice session)
├── my-journey/            # Profile: history, created and bookmarked companions
├── subscription/          # Clerk pricing table
└── api/keep-alive/        # Daily cron that keeps Supabase awake
components/
├── landing/               # Hero, subject explorer, session demo, feature grid
├── CompanionComponent.tsx # Voice session UI and transcript export
└── …                      # Navbar, theme toggle, forms, cards
lib/
├── actions/               # Server actions (Supabase + Clerk)
├── vapi.sdk.ts            # Vapi client
└── utils.ts               # Builds the tutor's assistant config
```

---

## What's next

Ideas I'm exploring to turn EduVoice from a great demo into a product people come back to every day:

- [ ] **AI lesson summaries:** key points, a mini quiz and flashcards generated from each transcript
- [ ] **Saved transcripts in My Journey,** so past lessons can be reread without downloading them
- [ ] **Bring your own material:** upload notes or a PDF and have the tutor teach from it (RAG)
- [ ] **Multilingual tutors** for language learners, with pronunciation feedback
- [ ] **Streaks and progress analytics** to build a daily learning habit
- [ ] **Shareable public companions** and a community library
- [ ] **Classroom mode** for teachers, with assigned companions and per-student reports

Have an idea, or want to build one of these together? [Open an issue](https://github.com/Mateeb-Haider/SAAS-APP/issues) or start a discussion.

---

## Contributing

Contributions are welcome, from a typo fix to a whole feature.

1. Fork the repo and create a branch: `git checkout -b feat/your-idea`
2. Make your change and check it locally with `npm run dev`
3. Open a pull request describing **what** you changed and **why**

---

<div align="center">

Built by **[Mateeb Haider](https://github.com/Mateeb-Haider)**: full-stack engineer building AI-powered SaaS products.

If this project sparked an idea, a ⭐ helps others find it, and I'm always happy to talk product, AI or startups.

</div>
