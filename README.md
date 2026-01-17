# TuneLocale.ai — Week 1 Sprint Plan (MVP)

## 🎯 Goal
Build the core MVP flow for TuneLocale.ai:

**Upload → Job queue → Process → Status → Download**

![Core MVP Flow](https://placehold.co/800x150/f5b84d/1f1d1a/png?text=Upload+%E2%86%92+Job+Queue+%E2%86%92+Process+%E2%86%92+Status+%E2%86%92+Download)

---

## ✨ Product Vision
TuneLocale.ai is not just a music translation tool—it’s a global music localization platform. It enables creators to re-sing and localize songs across languages while preserving melody, rhythm, and emotion—turning every song into a worldwide hit.

---

## 🎬 Watch the Demo

[**See TuneLocale.ai in action (1-min demo)**](https://www.youtube.com/watch?v=lcTcEalQ4Yg)

---

## 🚀 Why TuneLocale.ai?
*   **Clear Roadmap:** A step-by-step growth plan from MVP to a full SaaS ensures reliability and real user value.
*   **Strong Technical Foundation:** Built on Next.js + Tailwind for speed, scalability, and a modern user experience.
*   **AI-First, Human-Centered:** We prioritize features like editable translations, making the AI output practical and genuinely usable.
*   **Smart AI Pipeline:** A complete workflow covering transcription, rhythm-friendly translation, and a user-friendly editing UI, with a clear path to adding stem separation and AI singing.
*   **User-First Experience:** Designed for simplicity—from easy uploads and smart language detection to a clear preview-and-edit process.

---

## 📌 Week 1 (Daily Breakdown)

| Day | Date | Goal | Tasks | Status |
|-----|------|------|-------|--------|
| ☀️ Day 1 | 2026-01-20 | 🏗️ Setup & Project Foundation | Repo setup; Install dependencies; Setup NextJS + Tailwind; Setup backend framework; Setup DB (Postgres) | Not Started |
| ☀️ Day 2 | 2026-01-21 | 🎨 Basic UI + Layout | Create basic pages: Home, Upload, Status; Setup layout + navigation; Add Inter font | Not Started |
| ☀️ Day 3 | 2026-01-22 | 📤 Upload UI + Backend API | Build upload form; File validation (mp3/wav); Backend upload API; Save file to local storage or S3 | Not Started |
| ☀️ Day 4 | 2026-01-23 | 🔄 Job Queue Basics | Setup Redis + Bull/Celery; Create job model (status, logs); Create job creation API; Connect upload to job creation | Not Started |
| ☀️ Day 5 | 2026-01-24 | 🛠️ Job Processing Pipeline | Create worker to process jobs; Add placeholder steps (transcription, translation); Update job status in DB | Not Started |
| ☀️ Day 6 | 2026-01-25 | 📊 Progress UI & Status Page | Build job status page; Poll job status; Show step progress UI; Show logs/errors | Not Started |
| ☀️ Day 7 | 2026-01-26 | 📥 Download + QA | Create download API; Provide download link after job complete; Basic testing; Fix bugs | Not Started |

---

## ✅ Expected Outcome (End of Week 1)
By the end of this week, the MVP should have a working core pipeline:

**Upload → Job created → Job processed (placeholder) → Status updates → Download**

This will allow us to test the end-to-end flow and prepare for Week 2 (Transcription).

---

## 🧠 Notes
- AI features like stem separation and singing voice synthesis are placeholders for now.
- The main focus is building a **stable pipeline** and **clean UI/UX**.

---

## 📌 Next Week (Week 2 Preview)
Week 2 will focus on:

- Reliable transcription flow
- Language detection
- Chunking
- Retry & error handling
- Progress UI for transcription

---

## 📌 How to Use This README
- Update the **Status** column daily.
- Add subtasks under each day as needed.
- Use this as your weekly sprint reference.

---

## 🙌 Let’s build something amazing!
