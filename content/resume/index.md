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

- Project pages in the company's in-house pipe fabrication costing system ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) took 5 seconds to load. Reduced load time to 0.8 seconds, over 6x faster, by parallelising page queries.
- Reduced project save latency by 60% by eliminating redundant database writes.
- Purchase requisitions were handled outside the system. Designed and delivered a requisition module with access control and Excel export, bringing the purchasing workflow into the application.

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search fails to find contract clauses phrased in different words. Developed an AI search engine in Rust that retrieves clauses by meaning, achieving nearly 4x the ranking quality of keyword search on paraphrased queries (nDCG@10 0.39 vs 0.10 for BM25) with a fine-tuned all-MiniLM-L6-v2 model.
- Law firms cannot send client documents to the cloud. Engineered the system to run entirely offline on a standard laptop, indexing PDF, Word and text files and searching 37,626 passages in 32 ms on the CPU.

### [Waypoint: AI-Assisted Goal Tracking for Android](https://github.com/khoryz666/waypoint)

- Developed an Android app that tracks goals, focus time, spending and sleep from natural-language entries, using the DeepSeek API to draft plans and generate weekly progress reviews.
- Most goal apps store personal data on third-party servers. Kept all data on the device, with optional encrypted backup to the user's own Google Drive, and core features work without AI.

### [nixos-config: Reproducible Desktop Environment](https://github.com/khoryz666/nixos-config)

- Manual workstation setup is slow and error-prone. Declared a complete desktop environment in a single Nix flake, covering login, applications, settings, Chinese input and fingerprint authentication, on top of a minimal NixOS install.
- Restores an identical system on new hardware with two install commands and a short guided setup.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
