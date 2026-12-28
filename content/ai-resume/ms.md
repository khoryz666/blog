---
title: Khor Yu Zhuang
summary: Resume Khor Yu Zhuang (sistem dan AI, Bahasa Melayu)
language: ms
highlights:
  - "Senarai Presiden ×5"
  - "Tempat ke-18 Hackathon AWS"
  - "Sebutan Kehormat Hackathon MUBA"
---

## Kemahiran Teknikal

Bahasa Pengaturcaraan
: Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

AI & LLM
: Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, Claude API, DeepSeek API

Carian & Data
: BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

CI/CD & DevOps
: Nix, Linux, Docker, GitHub Actions, Git

Awan
: AWS, Cloudflare

Mudah Alih
: Android (Kotlin)

Frontend
: React, Node.js, Tailwind CSS, Vite

## Pendidikan

### Universiti Tunku Abdul Rahman *Dijangka tamat pada Disember 2027*

Sarjana Muda Sains Komputer, PNGK 3.95/4.0

### SMJK Jit Sin *Februari 2022*

SPM 10A, Aliran Sains

## Projek

### [QorFinder: Carian Semantik Luar Talian untuk Dokumen Undang-Undang](https://github.com/khoryz666/qorfinder)

- Carian kata kunci terlepas klausa kontrak yang ditulis dengan perkataan berbeza. Pada kueri sebegini, nDCG@10 meningkat daripada 0.10 dengan BM25 kepada 0.39 (p = 0.004). Membina enjin carian semantik luar talian dalam Rust yang menjalankan model embedding pada CPU dengan candle.
- Model embedding umum lemah dalam menyusun klausa undang-undang. Penalaan halus menaikkan nDCG@10 daripada 0.17 kepada 0.42, mengatasi tiga model yang lebih besar (terbaik 0.23). Melatih all-MiniLM-L6-v2 pada 6,771 pasangan klausa CUAD, dan memilih tetapan melalui pengesahan silang tinggal-satu-kategori.
- Firma guaman tidak boleh menghantar fail klien ke awan. Semuanya berjalan pada komputer riba, dan carian 37,626 petikan mengambil masa 32 ms pada CPU tahun 2019. Mereka bentuk saluran proses daripada pengekstrakan fail kepada cebisan mengikut klausa, storan SQLite dan Reciprocal Rank Fusion dengan BM25.
- Memindahkan model daripada Python ke Rust boleh mengubah outputnya. Embedding sepadan dengan Python sentence-transformers (kosinus melebihi 0.99), disemak oleh CI pada Linux dan Windows. Pengindeksan juga 2.1 kali lebih pantas dengan embedding empat kelompok serentak.

### [Wau: Jurulatih Belajar untuk Kursus Universiti](https://github.com/khoryz666/wau)

- Pelajar sering mengulang kaji tanpa mengetahui topik yang penting. Wau menukar nota kuliah dan kertas peperiksaan lepas kepada peta kursus, pelajaran dan peperiksaan percubaan. Membinanya dengan LLM, cache prompt untuk nota yang berulang, dan skema Zod yang menyemak setiap balasan.

### [nixos-config: Persekitaran Desktop Boleh Dihasilkan Semula](https://github.com/khoryz666/nixos-config)

- Menyediakan stesen kerja secara manual adalah lambat dan mudah tersilap. Perkakasan baharu kini mendapat desktop yang sama dengan satu arahan pemasangan dan persediaan berpandu. Mentakrifkan semuanya dalam satu Nix flake.

### [Waypoint: Penjejak Hari untuk Android](https://github.com/khoryz666/waypoint)

- Masa menatal mudah terlepas pandang. Waypoint menawarkan 10 minit kerja selepas 10 minit menatal. Menulisnya dalam Kotlin tanpa pustaka, sebagai aplikasi 195 KB yang diuji tanpa telefon.

## Pengalaman Kerja

### KYODO ENGINEERING SDN BHD, Jurutera Perisian (Pekerja Bebas) *Mac 2026 - Kini*

- Sistem pengekosan paip dalaman syarikat ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)) merancang setiap potongan pada paip baharu dan mengabaikan paip dalam stok. Versi 5 menggunakan paip stok dahulu. Membina lejar stok, tempahan dan pengeluaran paip dalam aplikasi React, TypeScript dan Supabase yang boleh dipasang, dan memperluas pelan pemotongan knapsack.
- Pelan pemotongan besar melebihi had CPU Supabase Edge Function. Pelan itu kini selesai dalam had tersebut kerana dibahagikan kepada kelompok.
- Halaman projek mengambil masa 5 saat untuk dimuatkan dan simpanan kos adalah perlahan. Halaman kini dimuatkan dalam 0.8 saat dan kependaman penulisan berkurang 60%, selepas permintaan berturutan diganti dengan permintaan selari.

## Anugerah dan Penghargaan

- **AWS Cendekiawan Hackathon 2026**: Mendapat tempat ke-18 bersama [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), dron bantuan bencana dikuasakan AI. Saya membina aplikasi SOS dan melaksanakan deployment AWS.
- **MUBA Blockchain Hackathon 2026**: Meraih Sebutan Kehormat bersama [GasX](https://github.com/zishaan1911/GASX). Membaiki pepijat frontend dan menyediakan persekitaran Docker.
- **Top Coders 2026**: mewakili UTAR dalam pertandingan pengaturcaraan kompetitif.
