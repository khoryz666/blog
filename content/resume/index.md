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

**Languages:** Python, Rust, TypeScript, JavaScript, Kotlin, Bash, SQL

**Frontend:** React, Tailwind CSS, Vite, HTML, CSS

**Backend & Data:** Node.js, npm, PostgreSQL, Supabase

**Cloud:** Cloudflare, AWS

**CI/CD & DevOps:** Docker, GitHub Actions, Nix, Git, Linux

**Mobile:** Android (Kotlin)

**AI & LLMs:** Agentic AI, PyTorch, DeepSeek API, Sentence Embeddings

## Education

**Universiti Tunku Abdul Rahman** | CGPA 3.95/4.0 | *B.S. Computer Science | Expected December 2027*

**SMJK Jit Sin** | *SPM 10A | Science Stream | February 2022*

## Work Experience

### KYODO ENGINEERING SDN BHD | Software Engineer (Freelance) *March 2026 - Present*

- Project pages in the app Kyodo Engineering uses to price pipe fabrication jobs ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) took 5 seconds to open. Made them over 6x faster, down to 0.8 seconds, by loading page data in parallel.
- Saving a project lagged. Cut save time by 60% by removing redundant database writes.
- Purchasers had to raise purchase requests outside the app. Built a requisition module with access control and Excel export, so they now raise and export them in the app.

## Projects

### [QorFinder: Private AI Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search misses a contract clause when it is worded differently. Built an AI search that finds clauses by meaning and ranks results nearly 4x better than keyword search on reworded questions (nDCG@10 0.39 vs 0.10 for BM25), using a fine-tuned all-MiniLM-L6-v2 model.
- Law firms cannot upload client files to the cloud. QorFinder runs fully offline on an ordinary laptop, reads PDF, Word and text files, and searches 37,626 passages in 32 ms, faster than a blink. A Rust engine runs the model on the CPU.

### [Waypoint: AI Goal Coach for Android](https://github.com/khoryz666/waypoint)

- Goal apps keep your plans on someone else's server. Built an Android app that tracks goals, focus time, money and sleep from plain-language notes, with DeepSeek AI drafting plans and writing weekly reviews.
- All data stays on the phone, with an optional encrypted backup to the user's own Google Drive. The app still works without AI.

### [nixos-config: A Whole Desktop in Two Commands](https://github.com/khoryz666/nixos-config)

- Setting up a new computer by hand is slow and easy to get wrong. Turned a bare NixOS install, which boots to a text console, into a full desktop with a login screen, apps, settings, Chinese input and fingerprint unlock, all declared in one Nix flake.
- A new computer gets the same system back with two install commands and a short setup dialog.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
