---
title: Khor Yu Zhuang
summary: Resume of Khor Yu Zhuang
language: en
highlights:
  - "President's List ×5"
  - "AWS Hackathon 18th"
  - "MUBA Hackathon Hon. Mention"
cascade:
  layout: resume # every language uses layouts/resume.html
layout: resume
---

## Technical Skills

Languages
: TypeScript, JavaScript, SQL, Python, Rust, C++, Kotlin, Bash

Frontend
: React, TanStack Query, React Router, Tailwind CSS, Radix UI, Vite, PWA

Backend & Data
: PostgreSQL, Supabase (Auth, Row Level Security, Edge Functions), SQLite, Node.js, Hono, npm

Cloud
: Cloudflare, AWS

CI/CD & DevOps
: Docker, GitHub Actions, Nix, Git, Linux

Mobile
: Android (Kotlin)

AI & LLMs
: Agentic AI, PyTorch, Claude API, DeepSeek API, Sentence Embeddings

## Education

### Universiti Tunku Abdul Rahman *Expected December 2027*

B.S. Computer Science, CGPA 3.95/4.0

### SMJK Jit Sin *February 2022*

SPM 10A, Science Stream

## Work Experience

### KYODO ENGINEERING SDN BHD, Software Engineer (Freelance) *March 2026 - Present*

- The in-house pipe costing system ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) planned every cut on new pipes and ignored those in stock. Version 5 uses stock pipes first. Built its stock ledger, reservations and issuing in an installable React, TypeScript and Supabase app, and extended the knapsack cutting plan to match.
- Large cutting plans hit the CPU limit of a Supabase Edge Function. They now finish within it, because each plan is split into batches.
- Project pages took 5 seconds to load and saving costs was slow. Pages now load in 0.8 seconds and write latency is 60% lower, after sequential requests were replaced with parallel ones.
- Access rules in a UI can be bypassed by calling the API directly. Draft projects and cost margins now stay hidden from the wrong roles, enforced by PostgreSQL row-level security and checked by SQL tests.
- Purchase requisitions were made outside the system. Purchasers now prepare them inside it, with access control and Excel export.

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search misses contract clauses phrased in different words. QorFinder ranks them nearly 4x better and answers in 32 ms on a laptop CPU. Built a Rust engine that searches by meaning, with a React and TypeScript UI.

### [Wau: Study Coach for University Courses](https://github.com/khoryz666/wau)

- Students often revise without knowing which topics matter. Wau turns their lecture notes and past papers into a course map, five-minute lessons and mock exams. Built it in TypeScript with React, a Hono API and SQLite, sharing one set of rules and schemas.

### Jelas: Records and Sales for an Optical Shop

- An optical shop kept customer records and sales in an old, unencrypted system. Jelas replaces it with an encrypted program that works offline, now in beta. Built it in C++ and Qt, with staff and admin roles, signed updates and an import that checks totals against the old data.

### [Waypoint: Day Tracker for Android](https://github.com/khoryz666/waypoint)

- Time spent scrolling is easy to miss. Waypoint shows the whole day as one strip and offers 10 minutes of work after 10 minutes of scrolling. Wrote it in Kotlin with no libraries, as a 195 KB app that keeps its data on the phone.

### [nixos-config: Reproducible Desktop Environment](https://github.com/khoryz666/nixos-config)

- Setting up a workstation by hand is slow and error-prone. New hardware now gets an identical desktop from one install command and a guided setup. Declared everything in a single Nix flake, from login and applications to Chinese input.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
