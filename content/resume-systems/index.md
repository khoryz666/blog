---
title: Khor Yu Zhuang
summary: Resume of Khor Yu Zhuang (systems and AI)
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**President's List ×5 · #45 GitHub Committer, Malaysia · AWS Hackathon 18th · MUBA Hackathon Hon. Mention**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## Technical Skills

**Languages:** Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

**AI & LLMs:** Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, DeepSeek API

**Search & Data:** BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

**CI/CD & DevOps:** Nix, Linux, Docker, GitHub Actions, Git

**Cloud:** AWS, Cloudflare

**Mobile:** Android (Kotlin)

**Frontend:** React, Node.js, Tailwind CSS, Vite

## Education

**Universiti Tunku Abdul Rahman** | CGPA 3.95/4.0 | *B.S. Computer Science* | *Expected December 2027*

**SMJK Jit Sin** | *SPM 10A* | *Science Stream* | *February 2022*

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search misses contract clauses phrased in different words. Built an offline semantic search engine in Rust that runs the embedding model on the CPU with candle. On paraphrased queries it scores nDCG@10 0.39 against 0.10 for BM25 (p = 0.004).
- Fine-tuned all-MiniLM-L6-v2 on 6,771 clause pairs from the CUAD legal dataset with in-batch negatives. This raised ranking quality from 0.17 to 0.42 nDCG@10, ahead of three larger 12-layer models (best 0.23). Models and settings were chosen by leave-one-category-out cross-validation, so no query was scored with a setting tuned on it.
- Designed the whole pipeline. It extracts PDF, Word and text files and splits them on numbered clauses into 200-token chunks that keep their source offsets. Vectors sit in a flat file beside SQLite, and Reciprocal Rank Fusion merges the semantic and BM25 rankings.
- Law firms cannot send client files to the cloud, so everything runs on a laptop. It searches 37,626 passages in 32 ms on a 2019 CPU, and embedding four batches at once made indexing 2.1x faster. CI on Linux and Windows checks that the Rust embeddings match Python sentence-transformers (cosine above 0.99).

### [nixos-config: Reproducible Desktop Environment](https://github.com/khoryz666/nixos-config)

- Manual workstation setup is slow and error-prone. Declared a complete desktop environment in a single Nix flake, covering login, applications, settings, Chinese input and fingerprint authentication, on top of a minimal NixOS install.
- Restores an identical system on new hardware with two install commands and a short guided setup.

### [Waypoint: Day Tracker for Android](https://github.com/khoryz666/waypoint)

- Built an Android app with three timers, Work, Self and Sleep, that counts scrolling time in the apps the user picks and offers 10 minutes of work after 10 minutes of scrolling. It fills in the night from when the phone lay still, and the user confirms or fixes it.
- Android apps usually depend on Gradle and many libraries. Wrote it in Kotlin with none, built with Nix and R8 into a 195 KB APK, and kept the day logic and every screen in plain Kotlin, covered by 50 tests that run without a phone.

## Work Experience

### KYODO ENGINEERING SDN BHD | Software Engineer (Freelance) *March 2026 - Present*

- Wrote 783 of the 1,486 commits in the company's pipe fabrication costing system ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)). Extended its knapsack cutting-plan algorithm to pack parts onto stock pipes first, running in an edge function that splits large plans into batches to stay under its CPU limit.
- Cut project page load from 5 seconds to 0.8 seconds by running queries in parallel, and save latency by 60% by removing redundant database writes. Made PostgreSQL row-level security checks run once per query instead of once per row.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
