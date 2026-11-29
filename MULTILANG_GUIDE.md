# Next.js Multi-Language (i18n) Architecture & Migration Guide

This document explains the lightweight, high-performance client-side internationalization (i18n) architecture implemented in **Blel Trading PLC**, and provides a ready-to-use blueprint for adapting it to your other website supporting **English (`en`)** and **French (`fr`)**.

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [How It Works in This Project (English & Arabic)](#2-how-it-works-in-this-project-english--arabic)
   - [File 1: Store/useAppStore.js](#file-1-storeuseappstorejs)
   - [File 2: utils/data.js](#file-2-utilsdatajs)
   - [File 3: components/layout/LocalePathSync.jsx](#file-3-componentslayoutlocalepathsyncjsx)
   - [File 4: components/layout/LanguageSwitcher.jsx](#file-4-componentslayoutlanguageswitcherjsx)
   - [File 5: Component Consumption Pattern](#file-5-component-consumption-pattern)
3. [Step-by-Step Migration for English & French (`en` + `fr`)](#3-step-by-step-migration-for-english--french-en--fr)
   - [Step 1: Install Dependencies](#step-1-install-dependencies)
   - [Step 2: Create Store/useAppStore.js](#step-2-create-storeuseappstorejs)
   - [Step 3: Create utils/data.js (with French Dictionaries)](#step-3-create-utilsdatajs-with-french-dictionaries)
   - [Step 4: Create components/layout/LocalePathSync.jsx](#step-4-create-componentslayoutlocalepathsyncjsx)
   - [Step 5: Create components/layout/LanguageSwitcher.jsx](#step-5-create-componentslayoutlanguageswitcherjsx)
   - [Step 6: Mount in app/layout.jsx and Navbar](#step-6-mount-in-applayoutjsx-and-navbar)
   - [Step 7: Convert Hardcoded Components to Bilingual](#step-7-convert-hardcoded-components-to-bilingual)
4. [Key Differences Between French (`fr`) and Arabic (`ar`)](#4-key-differences-between-french-fr-and-arabic-ar)
5. [Summary Checklist](#5-summary-checklist)

---

## 1. Architecture Overview

### Why This Pattern?
Most traditional Next.js i18n setups rely on subpath routing (`/en/...`, `/fr/...`) or server middleware. While powerful, they create friction when:
- Exporting static websites (`output: 'export'`).
- Deploying to Apache / cPanel / static S3 / Netlify without a Node.js server.
- Managing fast, flicker-free language toggling without full page reloads.

### The 4 Core Pillars:
```
┌────────────────────────────────────────────────────────┐
│                   utils/data.js                        │
│   Single source of truth dictionary: { en: "", fr: "" } │
│   Helper: languageTranslate(language, nodeOrKey)       │
└───────────────────────────┬────────────────────────────┘
                            │
┌───────────────────────────▼────────────────────────────┐
│                Store/useAppStore.js                    │
│   Zustand store: holds current active language state   │
│   Persists selection to browser localStorage           │
└───────────────────────────┬────────────────────────────┘
                            │
            ┌───────────────┴───────────────┐
            ▼                               ▼
┌───────────────────────────────┐ ┌───────────────────────────────┐
│ components/LocalePathSync.jsx │ │ components/LanguageSwitcher   │
│ Restores saved lang on mount  │ │ Dropdown to switch 'en' / 'fr'│
│ Updates <html lang="...">     │ │ Triggers setLanguage()        │
└───────────────────────────────┘ └───────────────────────────────┘
```

---

## 2. How It Works in This Project (English & Arabic)

### File 1: `Store/useAppStore.js`
Uses **Zustand** to hold the reactive `language` state across all components:
```javascript
import { create } from "zustand";

const useAppStore = create((set, get) => ({
  // Starts as "en" for SSR/hydration consistency
  language: "en",

  setLanguage: (language) => {
    set({ language });
    try {
      localStorage.setItem("language", language);
    } catch {
      // Safe fallback if localStorage is blocked
    }
  },

  getLanguage: () => get().language,
}));

export default useAppStore;
```

### File 2: `utils/data.js`
Holds all text copy and translation logic:
1. **`ui` dictionary**: Short reusable strings (buttons, nav items, labels).
2. **`content` dictionary**: Full section paragraphs, descriptions, and metadata.
3. **`languageTranslate(lang, keyOrNode)`**: Resolves a string key or an object node `{ en, ar }` with automatic English fallback.

```javascript
export const ui = {
  selectLanguage: { en: "Language", ar: "اللغة" },
  english: { en: "English", ar: "الإنجليزية" },
  orderNow: { en: "Order Now", ar: "اطلب الآن" },
};

export const content = {
  home: {
    hero: {
      title: { en: "Exporting Premium Harvest", ar: "تصدير أجود المحاصيل" },
    },
  },
};

export function languageTranslate(lang, keyOrNode) {
  if (!keyOrNode) return "";
  const node = typeof keyOrNode === "string" ? ui[keyOrNode] : keyOrNode;
  if (!node) return "";
  return node[lang] ?? node.en ?? "";
}
```

### File 3: `components/layout/LocalePathSync.jsx`
Runs invisibly on client mount:
1. Reads `localStorage.getItem("language")` and syncs the Zustand store.
2. Updates `<html lang="...">` and `<html dir="...">` in the DOM so accessibility tools and CSS styles adapt immediately.

```javascript
"use client";

import { useEffect } from "react";
import useAppStore from "@/Store/useAppStore";

export default function LocalePathSync() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved && (saved === "ar" || saved === "en") && saved !== language) {
        setLanguage(saved);
      }
    } catch {}
  }, [language, setLanguage]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return null;
}
```

### File 4: `components/layout/LanguageSwitcher.jsx`
A UI dropdown placed in the Header/Navbar that calls `setLanguage(val)`.

### File 5: Component Consumption Pattern
In any client component, you consume translations like this:
```javascript
"use client";

import useAppStore from "@/Store/useAppStore";
import { content, languageTranslate } from "@/utils/data";

export default function HeroSection() {
  const language = useAppStore((state) => state.language);
  const t = (node) => languageTranslate(language, node);

  return (
    <div>
      {/* 1. Using a content tree node: */}
      <h1>{t(content.home.hero.title)}</h1>

      {/* 2. Using a reusable UI string key: */}
      <button>{t("orderNow")}</button>
    </div>
  );
}
```

---

## 3. Step-by-Step Migration for English & French (`en` + `fr`)

Follow these exact steps in your other website:

### Step 1: Install Dependencies
If not already installed, add Zustand:
```bash
npm install zustand
```

---

### Step 2: Create `Store/useAppStore.js`
Create the file at `Store/useAppStore.js` (or `store/useAppStore.js`):

```javascript
// Store/useAppStore.js
import { create } from "zustand";

const useAppStore = create((set, get) => ({
  // Default to English for consistent initial server rendering / first paint
  language: "en",

  setLanguage: (language) => {
    set({ language });
    try {
      localStorage.setItem("language", language);
    } catch {
      // Handles private browsing or environments where localStorage is restricted
    }
  },

  getLanguage: () => get().language,
}));

export default useAppStore;
```

---

### Step 3: Create `utils/data.js` (with French Dictionaries)
Create `utils/data.js`. Replace the Arabic entries with French (`fr`):

```javascript
// utils/data.js

// ---------------------------------------------------------------------------
// 1. Reusable UI Strings (buttons, nav links, short labels)
// ---------------------------------------------------------------------------
export const ui = {
  // Language Switcher
  selectLanguage: { en: "Language", fr: "Langue" },
  english: { en: "English", fr: "Anglais" },
  french: { en: "French", fr: "Français" },

  // Navigation
  navHome: { en: "Home", fr: "Accueil" },
  navAbout: { en: "About Us", fr: "À Propos" },
  navServices: { en: "Services", fr: "Services" },
  navProducts: { en: "Products", fr: "Produits" },
  navContact: { en: "Contact Us", fr: "Contactez-nous" },

  // Generic Actions & Buttons
  learnMore: { en: "Learn More", fr: "En Savoir Plus" },
  contactUs: { en: "Contact Us", fr: "Contactez-nous" },
  getStarted: { en: "Get Started", fr: "Commencer" },
  submit: { en: "Submit", fr: "Envoyer" },
  readMore: { en: "Read More", fr: "Lire la suite" },
  backToHome: { en: "Back to Home", fr: "Retour à l'accueil" },

  // Form Labels
  namePlaceholder: { en: "Your Full Name", fr: "Votre Nom Complet" },
  emailPlaceholder: { en: "Your Email Address", fr: "Votre Adresse E-mail" },
  messagePlaceholder: { en: "Your Message...", fr: "Votre Message..." },

  // Footer
  allRightsReserved: { en: "All rights reserved.", fr: "Tous droits réservés." },
};

// ---------------------------------------------------------------------------
// 2. Page Content Dictionaries
// ---------------------------------------------------------------------------
export const content = {
  home: {
    hero: {
      eyebrow: { en: "Welcome to Our Platform", fr: "Bienvenue sur notre plateforme" },
      title: {
        en: "Building Modern Digital Experiences",
        fr: "Création d'expériences numériques modernes",
      },
      subtitle: {
        en: "We empower global businesses with intelligent, scalable solutions.",
        fr: "Nous aidons les entreprises mondiales avec des solutions intelligentes et évolutives.",
      },
      ctaPrimary: { en: "Get Started", fr: "Commencer" },
      ctaSecondary: { en: "Learn More", fr: "En savoir plus" },
    },
    aboutSnippet: {
      title: { en: "Who We Are", fr: "Qui Sommes-Nous" },
      body: {
        en: "Our team has over a decade of experience delivering high quality services.",
        fr: "Notre équipe possède plus de dix ans d'expérience dans la fourniture de services de haute qualité.",
      },
    },
  },

  about: {
    hero: {
      title: { en: "About Our Company", fr: "À Propos de Notre Entreprise" },
      description: {
        en: "Dedicated to excellence, innovation, and long-term client success.",
        fr: "Dévoués à l'excellence, à l'innovation et au succès à long terme de nos clients.",
      },
    },
  },
};

// ---------------------------------------------------------------------------
// 3. Translation Helper
// ---------------------------------------------------------------------------
export function languageTranslate(lang, keyOrNode) {
  if (!keyOrNode) return "";

  // Accepts either a string key ('navHome') or an object node ({ en: '', fr: '' })
  const node = typeof keyOrNode === "string" ? ui[keyOrNode] : keyOrNode;
  if (!node) return "";

  // Fallback order: Requested language -> English -> Empty string
  return node[lang] ?? node.en ?? "";
}

export const LANGUAGES = [
  { value: "en", label: "English", dir: "ltr" },
  { value: "fr", label: "Français", dir: "ltr" },
];
```

---

### Step 4: Create `components/layout/LocalePathSync.jsx`
Create `components/layout/LocalePathSync.jsx`. 

> **Important Note:** Unlike Arabic, **French is a Left-to-Right (LTR) language**, so `dir` remains `"ltr"` for both English and French!

```javascript
// components/layout/LocalePathSync.jsx
"use client";

import { useEffect } from "react";
import useAppStore from "@/Store/useAppStore";

export default function LocalePathSync() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  // 1. Restore saved language on client mount (prevents SSR hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem("language");
      if (saved && (saved === "en" || saved === "fr") && saved !== language) {
        setLanguage(saved);
      }
    } catch {}
  }, [language, setLanguage]);

  // 2. Keep <html lang="..."> in sync with the current language
  useEffect(() => {
    document.documentElement.lang = language;
    // Both English and French are Left-To-Right
    document.documentElement.dir = "ltr";
  }, [language]);

  return null;
}
```

---

### Step 5: Create `components/layout/LanguageSwitcher.jsx`
You can implement this with standard HTML/Tailwind or your existing UI library (e.g. Radix / Shadcn UI):

#### Option A: Clean Tailwind Dropdown (No Extra UI Library Required)
```javascript
// components/layout/LanguageSwitcher.jsx
"use client";

import useAppStore from "@/Store/useAppStore";

export default function LanguageSwitcher() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  return (
    <div className="relative inline-block text-left">
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        aria-label="Select Language"
        className="cursor-pointer appearance-none bg-transparent border border-gray-300 dark:border-gray-700 rounded-full py-1.5 pl-3 pr-8 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        <option value="en">English (EN)</option>
        <option value="fr">Français (FR)</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-gray-500">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
```

#### Option B: Toggle Button (EN | FR)
If you prefer a 2-button toggle pill:
```javascript
// components/layout/LanguageSwitcher.jsx
"use client";

import useAppStore from "@/Store/useAppStore";

export default function LanguageSwitcher() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  return (
    <div className="inline-flex rounded-full border border-gray-200 p-0.5 text-xs font-semibold">
      <button
        onClick={() => setLanguage("en")}
        className={`px-2.5 py-1 rounded-full transition ${
          language === "en"
            ? "bg-black text-white dark:bg-white dark:text-black"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("fr")}
        className={`px-2.5 py-1 rounded-full transition ${
          language === "fr"
            ? "bg-black text-white dark:bg-white dark:text-black"
            : "text-gray-500 hover:text-gray-900"
        }`}
      >
        FR
      </button>
    </div>
  );
}
```

---

### Step 6: Mount in `app/layout.jsx` and Navbar

In your root layout (`app/layout.jsx`), mount `<LocalePathSync />` inside `<body>`:

```javascript
// app/layout.jsx
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LocalePathSync from "@/components/layout/LocalePathSync";

export default function RootLayout({ children }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body>
        {/* Syncs saved locale on mount without causing hydration mismatch */}
        <LocalePathSync />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
```

Place `<LanguageSwitcher />` inside your Navbar:
```javascript
// components/layout/Navbar.jsx
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Logo />
      <nav className="...">...</nav>
      <div className="flex items-center gap-4">
        <LanguageSwitcher />
      </div>
    </header>
  );
}
```

---

### Step 7: Convert Hardcoded Components to Bilingual

Whenever you have an existing component with hardcoded English text, convert it using this simple pattern:

#### Before (Hardcoded English):
```javascript
export default function Hero() {
  return (
    <section>
      <h1>Building Modern Digital Experiences</h1>
      <p>We empower global businesses with intelligent, scalable solutions.</p>
      <button>Get Started</button>
    </section>
  );
}
```

#### After (Bilingual EN / FR):
```javascript
"use client";

import useAppStore from "@/Store/useAppStore";
import { content, languageTranslate } from "@/utils/data";

export default function Hero() {
  const language = useAppStore((state) => state.language);
  const t = (node) => languageTranslate(language, node);
  const hero = content.home.hero;

  return (
    <section>
      <h1>{t(hero.title)}</h1>
      <p>{t(hero.subtitle)}</p>
      <button>{t("getStarted")}</button>
    </section>
  );
}
```

---

## 4. Key Differences Between French (`fr`) and Arabic (`ar`)

| Feature | English & Arabic (`en` + `ar`) | English & French (`en` + `fr`) |
| :--- | :--- | :--- |
| **Reading Direction** | Mixed: English is `ltr`, Arabic is `rtl` | **Uniform**: Both English & French are **`ltr`** |
| **HTML Attribute** | `dir={language === 'ar' ? 'rtl' : 'ltr'}` | Always `dir="ltr"` |
| **Icons & Arrows** | Arrow icons flip direction (`fa-arrow-left` in RTL) | No arrow flips needed; arrows point normally |
| **Typography / Fonts** | Often needs separate Arabic font (e.g. Cairo, Amiri) | Latin fonts (Inter, Roboto, Sans) support French accents naturally |
| **Accents & Punctuation** | Non-Latin characters | Standard Latin characters with accents (`é`, `à`, `ç`, `è`, `ê`) |
| **Spacing around colons** | Standard spacing (`Contact: info`) | French typographic rule: space before colon/question mark (`Contact : info`, `Pourquoi ?`) |

---

## 5. Summary Checklist

When migrating your second website to English & French:
- [ ] 1. Run `npm install zustand`.
- [ ] 2. Copy `Store/useAppStore.js` into your project.
- [ ] 3. Create `utils/data.js` containing your bilingual dictionaries (`{ en: "...", fr: "..." }`) and `languageTranslate()`.
- [ ] 4. Create `components/layout/LocalePathSync.jsx` (ensures `document.documentElement.lang = language`).
- [ ] 5. Create `components/layout/LanguageSwitcher.jsx` (select dropdown or toggle).
- [ ] 6. Include `<LocalePathSync />` in `app/layout.jsx` and `<LanguageSwitcher />` in your navigation.
- [ ] 7. In your page components, add `"use client"` at the top, call `useAppStore()`, and wrap text strings with `t()`.
- [ ] 8. Test in your browser: clicking the language toggle will instantly translate all text, update `<html lang="fr">`, and save the user's preference in `localStorage`.
