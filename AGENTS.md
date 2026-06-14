# Project: Wispr Windows — Landing Website
# Agent Rules for Cursor / Windsurf

---

## 🧠 Project Overview

Build a marketing landing website for a Windows voice-to-text desktop app (similar to WisprType).
The website is built with **Next.js 14 + TypeScript + Tailwind CSS**, deployed on **Vercel**.
The download button will link to a `.exe` installer hosted on GitHub Releases.

---


## 🎨 Colour Palette

Always use these exact colours. Never use random colours.

```
Background:        #FFFFEB  (warm cream)
Primary text:      #1A1A1A  (near black)
Secondary text:    #6B6B6B  (medium grey)
Cards/sections:    #F5F5DC  (slightly darker cream)
Borders:           #E5E5E5  (light grey)
Download button:   #000000  (black)
Button text:       #FFFFFF  (white)
Pill — Recording:  #FF4500  (red/orange glow)
Pill — Transcribing: #8B5CF6 (purple glow)
Pill — Inserting:  #22C55E  (green glow)
```

Add these to `tailwind.config.ts` as custom colours:

```ts
colors: {
  brand: {
    bg: '#FFFFEB',
    card: '#F5F5DC',
    border: '#E5E5E5',
    text: '#1A1A1A',
    muted: '#6B6B6B',
    btn: '#000000',
  },
  pill: {
    recording: '#FF4500',
    transcribing: '#8B5CF6',
    inserting: '#22C55E',
  }
}
```

---

## 🔤 Typography Rules

- **Font:** Geist Sans (already in Next.js default) or Inter
- **Hero headline:** `text-5xl md:text-6xl font-bold`
- **Section heading:** `text-3xl md:text-4xl font-semibold`
- **Card title:** `text-xl font-semibold`
- **Body text:** `text-base` (16px), colour `#1A1A1A`
- **Small/muted text:** `text-sm` (14px), colour `#6B6B6B`
- **Never use default black** — always use `#1A1A1A`

---

## 📐 Layout Rules

- **Max width:** `max-w-5xl` (1100px) centered with `mx-auto`
- **Section padding:** `py-20 md:py-28 px-6 md:px-12`
- **Card border radius:** `rounded-2xl` (16px)
- **Card style:** `border border-[#E5E5E5] bg-[#F5F5DC] shadow-sm`
- **Spacing between sections:** Always use `py-20` minimum
- **Mobile first** — always write mobile styles first, then `md:` breakpoint

---
## 🧩 UI Rule — shadcnblocks.com ONLY

Everything — blocks AND components — must be installed from https://www.shadcnblocks.com/

How to install (IDE Extension in Cursor):


Open the shadcnblocks IDE Extension inside Cursor
Search for the block or component you need
Preview it and click Install
It gets added directly into your project automatically
Only change text content and copy to match this project


How to install (Shadcn CLI):

bashnpx shadcn@latest add https://www.shadcnblocks.com/r/[block-or-component-name]


Never build any UI from scratch
Never write custom HTML/CSS for anything that exists on shadcnblocks
Only modify text, copy, and colours after installing
All base ShadCN files live in /components/ui/ — never modify these files



📦 Components to Install from shadcnblocks.com

Install ALL of these components from https://www.shadcnblocks.com/components before building:

Buttons & Actions


Button → https://www.shadcnblocks.com/components/button
Button Group → https://www.shadcnblocks.com/components/button-group
Border Button → https://www.shadcnblocks.com/components/border-button


Display & Layout


Badge → https://www.shadcnblocks.com/components/badge
Card → https://www.shadcnblocks.com/components/card
Separator → https://www.shadcnblocks.com/components/separator
Pill → https://www.shadcnblocks.com/components/pill
Avatar → https://www.shadcnblocks.com/components/avatar
Announcement → https://www.shadcnblocks.com/components/announcement


Navigation


Navigation Menu → https://www.shadcnblocks.com/components/navigation-menu
Tabs → https://www.shadcnblocks.com/components/tabs


Content & Data


Accordion → https://www.shadcnblocks.com/components/accordion
Table → https://www.shadcnblocks.com/components/table
List Panel → https://www.shadcnblocks.com/components/list-panel


Interactive


Switch → https://www.shadcnblocks.com/components/switch
Toggle → https://www.shadcnblocks.com/components/toggle
Marquee → https://www.shadcnblocks.com/components/marquee


Feedback & Status


Spinner → https://www.shadcnblocks.com/components/spinner
Status → https://www.shadcnblocks.com/components/status
Tooltip → https://www.shadcnblocks.com/components/tooltip



🗂️ Blocks to Install from shadcnblocks.com

Install each section block from https://www.shadcnblocks.com/blocks in this order:

#Sectionshadcnblocks Block Category1Navbarhttps://www.shadcnblocks.com/blocks/navbar2Herohttps://www.shadcnblocks.com/blocks/hero3How It Workshttps://www.shadcnblocks.com/blocks/feature4Use Cases Gridhttps://www.shadcnblocks.com/blocks/feature5Smart Typinghttps://www.shadcnblocks.com/blocks/compare6Dictionaryhttps://www.shadcnblocks.com/blocks/feature7Features Gridhttps://www.shadcnblocks.com/blocks/feature8Pill Demohttps://www.shadcnblocks.com/blocks/stats9Comparison Tablehttps://www.shadcnblocks.com/blocks/compare10Privacyhttps://www.shadcnblocks.com/blocks/banner11Models & Providershttps://www.shadcnblocks.com/blocks/pricing12Install Stepshttps://www.shadcnblocks.com/blocks/download13FAQhttps://www.shadcnblocks.com/blocks/faq14CTA Sectionhttps://www.shadcnblocks.com/blocks/cta15Footerhttps://www.shadcnblocks.com/blocks/footer


--- 


## 🗂️ Component File Structure

Create all components inside `/components`. One file per component.

```
/components
  Navbar.tsx
  HeroSection.tsx
  HowItWorks.tsx
  UseCasesGrid.tsx
  SmartTypingSection.tsx
  DictionarySection.tsx
  FeaturesGrid.tsx
  PillDemo.tsx
  ComparisonTable.tsx
  PrivacySection.tsx
  ModelsSection.tsx
  InstallSteps.tsx
  FAQ.tsx
  CTASection.tsx
  Footer.tsx
```

Import and use all components in `/app/page.tsx` in this exact order.

---

## 🧩 Component Details

### 1. Navbar
- Logo text on the left (app name, bold)
- Download button on the right (black, rounded, small)
- Version badge below logo: `"v1.0.0 · Windows · Free"`
- Sticky top, `backdrop-blur-sm`, no heavy shadow
- Height: `h-16`

### 2. HeroSection
- Small badge pill at top: `"v1.0.0 · Windows · Free"`
- Big headline: `"Voice to text, anywhere."`
- Subtitle: one paragraph explaining the app
- Download button: black, rounded-full, `px-8 py-3`
- Small link below button: `"First time? See install steps"`
- 4 trust badges in a row: `Windows · 100% On-device · Free forever · No account`
- Animated demo card showing fake text being typed by voice
- Background: `#FFFFEB`

### 3. HowItWorks
- Section title: `"Three steps. No setup required."`
- 3 columns side by side (stack on mobile)
- Each step: step number (large, light grey) + title + one line description
- Step 1: Hold — Press and hold your hotkey
- Step 2: Speak — Talk naturally while the pill glows
- Step 3: Release — Your words are transcribed and pasted instantly

### 4. UseCasesGrid
- Section title: `"Write everywhere you type."`
- 6 cards in a `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3` grid
- Cards: Email & long replies, Code comments & PRs, Slack & Teams, Docs & notes, Forms & search bars, Terminal commands
- Each card: title + 2 line description
- Card style: border, cream background, rounded-2xl, padding

### 5. SmartTypingSection
- Section title: `"Speak how you actually speak."`
- Before/After comparison card:
  - "What you said" → show messy text with fillers
  - "What gets typed" → show clean polished text
- 3 sub-feature pills below: `Fillers · Punctuation · Self-corrections`
- Small toggle UI showing "Always optional"

### 6. DictionarySection
- Section title: `"Your words, your way."`
- 4 cards in a row: Names, Technical, Medical, Legal
- Each card lists 4-6 sample words inside
- Cards have a clean list style inside

### 7. FeaturesGrid
- Section title: `"Everything you need."`
- 9 cards in a `grid grid-cols-1 md:grid-cols-3` grid
- Each card: emoji + title + 2 line description
- Features:
  - 🧠 Runs entirely on your PC
  - ✨ Smart Typing cleanup
  - 📖 Custom dictionary
  - ⌨️ Push-to-talk, your key
  - 💊 Floating status pill
  - 🔑 Bring your own API key
  - ⚡ Always ready
  - 📋 Pastes anywhere
  - 🎚️ Choose your engine

### 8. PillDemo
- Section title: `"A glance is all it takes."`
- Animated pill cycling through 6 states:
  - Recording → red/orange glow `#FF4500`
  - Transcribing → purple glow `#8B5CF6`
  - Cleaning → blue glow `#3B82F6`
  - Inserting → green glow `#22C55E`
  - Loading → grey glow `#9CA3AF`
  - Idle → no glow
- Use `useState` + `useEffect` with `setInterval` to auto-cycle every 2 seconds
- Pill style: `rounded-full px-6 py-2 backdrop-blur-md`

### 9. ComparisonTable
- Section title: `"Built for the way you actually work."`
- Table with 3 columns: Your App | Windows Dictation | Cloud apps
- 6 rows:
  - 100% on-device processing
  - Fast local transcription
  - Choose your own model
  - Custom hotkey, push-to-talk
  - No subscription, no account
  - Pastes into any focused app
- Use ✓ for yes, "Partial" for partial, ✗ for no
- Your App column highlighted with black header

### 10. PrivacySection
- Dark card (`bg-[#1A1A1A]` with white text)
- 3 badges in a row: `On-device processing · No cloud required · No data collection`
- Short privacy statement below

### 11. ModelsSection
- Section title: `"Choose your engine."`
- Two columns:
  - Left: Local models (Tiny ~75MB, Base ~150MB, Small ~500MB, Medium ~1.5GB, Large v3 ~3GB)
  - Right: Cloud providers (OpenAI, Groq, Deepgram) — optional, bring your own key
- Badge on each: "Recommended" on Base model

### 12. InstallSteps
- Section title: `"Got the download? Here's how to run it."`
- 2 numbered steps:
  - 01: Run the installer — Double-click the `.exe` and follow the setup wizard
  - 02: Launch the app — Open it, grant Microphone permissions, hold your hotkey to start
- Simple numbered card layout

### 13. FAQ
- Section title: `"Common questions."`
- 7 accordion items, expand/collapse on click
- Use `useState` to track open item
- No heavy borders — just a subtle divider line between items
- Questions:
  1. Is this app really free?
  2. Does it work offline?
  3. What is Smart Typing?
  4. Does it send my voice to the cloud?
  5. Can I change the hotkey?
  6. Which model should I use?
  7. Does it work in every app?

### 14. CTASection
- Big centered headline: `"Start speaking, stop typing."`
- Short subtitle
- Download button (black, large, rounded-full)
- Small note: `"Free download · Windows 10/11 · No account required"`

### 15. Footer
- Logo + tagline on the left
- 3 link columns: Product · Tools · Company
- Copyright line at bottom: `© 2026 YourAppName. All rights reserved.`
- Background: slightly darker than page `#F5F5DC`

---

## ✅ Coding Rules

- Always use **TypeScript** — no plain `.js` files
- Always use **Tailwind CSS** for styling — no inline styles, no CSS modules
- Every component must be a **named export** e.g. `export default function Navbar()`
- Use **`"use client"`** only when the component needs `useState` or `useEffect`
- Keep components **clean and readable** — one component per file
- All images use `next/image` with proper `alt` text
- All links use `next/link`
- Mobile responsive **always** — test every component at 375px width
- No placeholder `lorem ipsum` text — use real meaningful copy
- Download button `href` should be `"#"` for now with a `TODO` comment

---

## 📁 Page Structure (`/app/page.tsx`)

```tsx
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import HowItWorks from '@/components/HowItWorks'
import UseCasesGrid from '@/components/UseCasesGrid'
import SmartTypingSection from '@/components/SmartTypingSection'
import DictionarySection from '@/components/DictionarySection'
import FeaturesGrid from '@/components/FeaturesGrid'
import PillDemo from '@/components/PillDemo'
import ComparisonTable from '@/components/ComparisonTable'
import PrivacySection from '@/components/PrivacySection'
import ModelsSection from '@/components/ModelsSection'
import InstallSteps from '@/components/InstallSteps'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-[#FFFFEB] text-[#1A1A1A]">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <UseCasesGrid />
      <SmartTypingSection />
      <DictionarySection />
      <FeaturesGrid />
      <PillDemo />
      <ComparisonTable />
      <PrivacySection />
      <ModelsSection />
      <InstallSteps />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  )
}
```

---

## 🚫 What NOT to Do

- Do NOT use any CSS framework other than Tailwind
- Do NOT use random colours outside the palette defined above
- Do NOT create all components in one file
- Do NOT use `<a>` tags — always use `next/link`
- Do NOT use `<img>` tags — always use `next/image`
- Do NOT add unnecessary dependencies
- Do NOT make the design dark mode — this is a light theme only
- Do NOT skip mobile responsiveness

---

## 🏁 Build Order

Build components in this exact order, one at a time:

1. Set up `tailwind.config.ts` with custom colours
2. Navbar
3. HeroSection
4. HowItWorks
5. UseCasesGrid
6. SmartTypingSection
7. DictionarySection
8. FeaturesGrid
9. PillDemo
10. ComparisonTable
11. PrivacySection
12. ModelsSection
13. InstallSteps
14. FAQ
15. CTASection
16. Footer