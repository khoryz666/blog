---
title: Khor Yu Zhuang
summary: Resume of Khor Yu Zhuang (systems and AI)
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
: Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

AI & LLMs
: Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, Claude API, DeepSeek API

Search & Data
: BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

CI/CD & DevOps
: Nix, Linux, Docker, GitHub Actions, Git

Cloud
: AWS, Cloudflare

Mobile
: Android (Kotlin)

Frontend
: React, Node.js, Tailwind CSS, Vite

## Education

### Universiti Tunku Abdul Rahman *Expected December 2027*

B.S. Computer Science, CGPA 3.95/4.0

### SMJK Jit Sin *February 2022*

SPM 10A, Science Stream

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search misses contract clauses phrased in different words. On such queries nDCG@10 rose from 0.10 with BM25 to 0.39 (p = 0.004). Built an offline semantic search engine in Rust that runs the embedding model on the CPU with candle.
- General embedding models ranked legal clauses poorly. Fine-tuning raised nDCG@10 from 0.17 to 0.42, ahead of three larger models (best 0.23). Trained all-MiniLM-L6-v2 on 6,771 clause pairs from the CUAD dataset, and chose settings by leave-one-category-out cross-validation.
- Law firms cannot send client files to the cloud. Everything runs on a laptop, and searching 37,626 passages takes 32 ms on a 2019 CPU. Designed the pipeline from PDF, Word and text extraction to clause-based chunks, SQLite storage and Reciprocal Rank Fusion with BM25.
- Moving a model from Python to Rust can change its output. The embeddings match Python sentence-transformers (cosine above 0.99), which CI checks on Linux and Windows. Indexing is also 2.1x faster, by embedding four batches at once.

### [Wau: Study Coach for University Courses](https://github.com/khoryz666/wau)

- Students often revise without knowing which topics matter. Wau turns their lecture notes and past papers into course maps, lessons and mock exams, and grades written answers. Built it on LLMs, with every reply checked against a Zod schema.
- Sending the same notes with every LLM call is wasteful. The notes are now cached and simple jobs can run on cheaper models. Added prompt caching and a separate Claude or OpenAI-compatible model for each job.

### [nixos-config: Reproducible Desktop Environment](https://github.com/khoryz666/nixos-config)

- Setting up a workstation by hand is slow and error-prone. New hardware now gets an identical desktop from one install command and a guided setup. Declared everything in a single Nix flake, from login and applications to Chinese input.

### [Waypoint: Day Tracker for Android](https://github.com/khoryz666/waypoint)

- Time spent scrolling is easy to miss. Waypoint shows the whole day as one strip and offers 10 minutes of work after 10 minutes of scrolling. Wrote it in Kotlin with no libraries, as a 195 KB app whose day logic and screens are tested without a phone.

## Work Experience

### KYODO ENGINEERING SDN BHD, Software Engineer (Freelance) *March 2026 - Present*

- The in-house pipe costing system ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) planned every cut on new pipes and ignored those in stock. Version 5 uses stock pipes first. Built its stock ledger, reservations and issuing in an installable React, TypeScript and Supabase app, and extended the knapsack cutting plan to match.
- Large cutting plans hit the CPU limit of a Supabase Edge Function. They now finish within it, because each plan is split into batches.
- Project pages took 5 seconds to load and saving costs was slow. Pages now load in 0.8 seconds and write latency is 60% lower, after sequential requests were replaced with parallel ones.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
