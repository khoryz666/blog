---
title: Khor Yu Zhuang
summary: Resume of Khor Yu Zhuang
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**President's List ×5 · #45 GitHub Committer, Malaysia · AWS Hackathon 18th · MUBA Hackathon Hon. Mention**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## Technical Skills

**Languages:** TypeScript, JavaScript, SQL, Python, Rust, Kotlin, Bash

**Frontend:** React, TanStack Query, React Router, Tailwind CSS, Radix UI, Vite, PWA

**Backend & Data:** PostgreSQL, Supabase (Auth, Row Level Security, Edge Functions), Node.js, npm

**Cloud:** Cloudflare, AWS

**CI/CD & DevOps:** Docker, GitHub Actions, Nix, Git, Linux

**Mobile:** Android (Kotlin)

**AI & LLMs:** Agentic AI, PyTorch, DeepSeek API, Sentence Embeddings

## Education

**Universiti Tunku Abdul Rahman** | CGPA 3.95/4.0 | *B.S. Computer Science* | *Expected December 2027*

**SMJK Jit Sin** | *SPM 10A* | *Science Stream* | *February 2022*

## Work Experience

### KYODO ENGINEERING SDN BHD | Software Engineer (Freelance) *March 2026 - Present*

- Developed features across the company's in-house pipe fabrication costing system ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)), a React, TypeScript and Supabase app for designers, purchasers, admins and storekeepers. Wrote 783 of its 1,486 commits.
- Built the stock ledger, pipe reservations and issuing for the system's fifth iteration. Extended the knapsack cutting plan in a Supabase Edge Function to use stock pipes first, and split large plans into batches so each stays under the edge CPU limit.
- Project pages took 5 seconds to load. Cut this to 0.8 seconds by loading a project, its sub-projects and reference data in parallel. Reduced save latency by 60% by removing redundant database writes, and made row-level security checks run once per query instead of once per row.
- Enforced each role's access in PostgreSQL rather than in the UI. Row-level security keeps draft projects private and cost margins visible only to reviewers, logins are invite-only, and 25 SQL test suites check stock, costing and access rules.
- Brought purchase requisitions into the system with access control and Excel export, and made the app an installable PWA with an offline notice and update prompt.

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Built a Rust search engine with a React and TypeScript UI served on localhost, where every API call needs a per-session token. It finds contract clauses by meaning, at nearly 4x the ranking quality of keyword search on paraphrased queries, and searches 37,626 passages in 32 ms on a laptop CPU.

### [Waypoint: Day Tracker for Android](https://github.com/khoryz666/waypoint)

- Built an Android app with three timers, Work, Self and Sleep, that shows the whole day as one strip and counts scrolling time in the apps the user picks. After 10 minutes of scrolling it offers 10 minutes of work, and it fills in the night from when the phone lay still. Written in Kotlin with no libraries and built with Nix instead of Gradle into a 195 KB APK. Data stays on the phone, with optional backup to the user's own Google Drive.

### [nixos-config: Reproducible Desktop Environment](https://github.com/khoryz666/nixos-config)

- Declared a complete desktop environment in a single Nix flake, covering login, applications, settings, Chinese input and fingerprint authentication. It restores an identical system on new hardware with two install commands.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
