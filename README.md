# LexTech Brasil

Brazilian Legal Portuguese for Legal Engineers.

A Duolingo-style mobile + web app teaching Brazilian legal terminology to legal engineers navigating Brazil's court systems, LGPD compliance, and legal tech platforms.

---

## What It Is

The company is expanding operations into Brazil. Legal engineers need to:
- Read and draft documents in Portuguese
- Navigate PJe (electronic court filing)
- Understand LGPD data privacy requirements
- Communicate with Brazilian lawyers and judges

This app covers 500+ terms across 11 modules with spaced repetition (SM-2), XP/streaks, and pre-scripted conversation scenarios.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React Native + Expo 55 |
| Web Deploy | Netlify (PWA) |
| Mobile | EAS Build → App Stores |
| Backend | Supabase (PostgreSQL + Auth) |
| Styling | NativeWind (Tailwind) |
| State | Zustand |
| CI/CD | GitHub Actions |

---

## Getting Started

### Prerequisites

- Node.js 20+
- A [Supabase](https://supabase.com) project

### 1. Clone and install

```bash
git clone https://github.com/your-org/LexTech-Brasil.git
cd LexTech-Brasil
npm install
```

### 2. Environment

```bash
cp .env.example .env
```

Fill in your Supabase credentials from **Settings → API**:

```
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGc...   ← anon public key, NOT service_role
```

### 3. Database

In the Supabase SQL Editor, run in order:

```
supabase/migrations/001_initial.sql   ← schema + RLS
supabase/seed.sql                     ← modules, achievements, 143 vocab items
```

### 4. Run

```bash
# Web (browser)
npx expo start --web

# iOS simulator
npx expo start --ios

# Android emulator
npx expo start --android
```

Open [http://localhost:8081](http://localhost:8081).

---

## Project Structure

```
src/
├── app/                    # Expo Router screens
│   ├── (auth)/             # Sign-in
│   ├── (tabs)/             # Home, Modules, Profile
│   ├── lesson/[id].tsx     # Flashcard session
│   └── conversation/[id].tsx  # Branching dialogue
├── components/
│   ├── flashcard/          # FlashCard (swipe + flip)
│   └── common/             # XPBar, StreakBadge, AchievementToast
├── lib/
│   ├── spaced-repetition/  # SM-2 algorithm
│   ├── gamification/       # XP, streak, achievements
│   ├── api/                # Supabase client
│   └── content/            # Conversation scenarios, Document Lab
├── stores/                 # Zustand (user, lesson)
├── types/                  # TypeScript interfaces
├── constants/              # Levels, XP values, colors, modules
└── i18n/                   # English + Turkish translations
supabase/
├── migrations/001_initial.sql
└── seed.sql
```

---

## Learning Modules

| # | Module | Unlocks |
|---|--------|---------|
| 1 | 🛡️ LGPD & Data Privacy | Level 1 (default) |
| 2 | ⚖️ Civil Procedure | Level 2 |
| 3 | 📋 Appeals | Level 3 |
| 4 | 📝 Contracts | Level 3 |
| 5 | 👷 Labor Law | Level 4 |
| 6 | 🏛️ Legal Tech & PJe | Level 4 |
| 7 | 👨‍⚖️ Parties & Actors | Level 5 |
| 8 | 📁 Types of Action | Level 5 |
| 9 | 🔨 Enforcement | Level 6 |
| 10 | ⚡ Urgent Measures | Level 6 |
| 11 | 🏛️ Latin Expressions | Level 7 |

---

## Gamification

**Levels:** Estagiário → Analista Júnior → Analista Pleno → Analista Sênior → Coordenador Legal Tech → Gerente de Operações → Diretor Jurídico → Sócio

**XP Sources:**
- Flashcard correct: +10 XP
- Streak bonus (5+ correct): +25 XP
- Lesson completed: +50 XP
- Conversation session: +75 XP
- Daily goal: +50 XP bonus

**Streaks:** Daily streak with freeze mechanic. Prompt at 8pm if not studied.

---

## Deployment

### Web (Netlify)

Connect the GitHub repo to Netlify. Build settings are in `netlify.toml`:
- Build command: `npx expo export --platform web`
- Publish directory: `dist`

Set `EXPO_PUBLIC_SUPABASE_URL` and `EXPO_PUBLIC_SUPABASE_ANON_KEY` in Netlify environment variables.

### Native (EAS)

```bash
npm install -g eas-cli
eas build:configure
eas build --platform all --profile preview
```

Only proceed after PWA beta shows >50% Day-7 retention.

---

## Development Notes

- **No AI/LLM** — all conversation scenarios are pre-scripted branching JSON
- **Turkish UI** supported via `src/i18n/tr.json` (TR market deployment)
- **LGPD module is P0** — first module unlocked, most comprehensive content
- Supabase RLS enforced on all tables — users can only read/write their own rows
- `anon` key is safe to expose in the client; never commit `service_role` key
