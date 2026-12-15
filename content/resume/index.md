---
title: Khor Yu Zhuang
summary: Resume of Khor Yu Zhuang
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

President's List ×5 · Dean's List · #45 GitHub Committer, Malaysia · Hackathons: AWS 18th, MUBA Hon. Mention · Top Coders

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

- Project pages in the in-house pipe costing app ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) took 5s to load; made them over 6x faster (0.8s) by running page queries in parallel.
- Saving a project lagged; cut save latency by 60% by removing redundant database writes.
- Purchasers had to raise requisitions outside the app; they now raise them in-app through a requisition module I built with access control and Excel export.

## Projects

### [QorFinder: Offline Semantic Search for Legal Documents](https://github.com/khoryz666/qorfinder)

- Keyword search misses reworded contract clauses; beat BM25 nearly 4x on paraphrased queries (nDCG@10 0.39 vs 0.10) with a fine-tuned all-MiniLM-L6-v2.
- Law firms cannot send client files to the cloud; searches 37,626 chunks in 32 ms fully offline on an ordinary laptop by running the model on the CPU in a Rust search engine.

### [Traffic Sign Recognition](https://github.com/khoryz666/traffic-sign-recognition)

- Recognising Chinese traffic signs without deep learning; reached 98.98% test accuracy and 100% on 84 blind images by segmenting signs by colour and shape, extracting HOG and HSV features, and comparing four classifiers.

### [Godot DQN Agent](https://github.com/khoryz666/godot-dqn-agent)

- A custom Godot 4 platformer needed an agent to play it; ran three hyperparameter searches at once, keeping the best model from each, by training a PyTorch DQN against live Godot instances.

### [Waypoint](https://github.com/khoryz666/waypoint)

- Goal trackers keep your plans on someone else's server; built a Kotlin Android goal tracker with DeepSeek built in that keeps all data on the phone.

### [ytcut](https://github.com/khoryz666/ytcut)

- Saving and trimming YouTube audio took several tools; built a Rust terminal player that saves, trims and plays it in one place on Linux and Windows.

### [nixos-config](https://github.com/khoryz666/nixos-config)

- Rebuilding a desktop by hand is slow and error-prone; the whole desktop now restores with two install commands from one Nix flake.

### [LogicKlub](https://github.com/khoryz666/logicklub.pages.dev)

- A tech club needed a website; shipped a multi-page static site with event and workshop pages and a light and dark theme, built with HTML, CSS, JavaScript, Bootstrap and jQuery.

## Honours and Awards

- **AWS Cendekiawan Hackathon 2026**: 18th with [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), AI relief drones. Built its SOS app and AWS deploy.
- **MUBA Blockchain Hackathon 2026**: Honourable Mention with [GasX](https://github.com/zishaan1911/GASX). Fixed frontend bugs and set up Docker.
- **Top Coders 2026**: represented UTAR in a competitive programming contest.
