---
title: Khor Yu Zhuang
summary: Resume Khor Yu Zhuang (sistem dan AI, Bahasa Melayu)
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**Senarai Presiden ×5 · Komiter GitHub ke-45, Malaysia · Tempat ke-18 Hackathon AWS · Sebutan Kehormat Hackathon MUBA**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## Kemahiran Teknikal

**Bahasa Pengaturcaraan:** Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

**AI & LLM:** Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, DeepSeek API

**Carian & Data:** BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

**CI/CD & DevOps:** Nix, Linux, Docker, GitHub Actions, Git

**Awan:** AWS, Cloudflare

**Mudah Alih:** Android (Kotlin)

**Frontend:** React, Node.js, Tailwind CSS, Vite

## Pendidikan

**Universiti Tunku Abdul Rahman** | PNGK 3.95/4.0 | *Sarjana Muda Sains Komputer* | *Dijangka tamat pada Disember 2027*

**SMJK Jit Sin** | *SPM 10A* | *Aliran Sains* | *Februari 2022*

## Projek

### [QorFinder: Carian Semantik Luar Talian untuk Dokumen Undang-Undang](https://github.com/khoryz666/qorfinder)

- Carian kata kunci terlepas klausa kontrak yang ditulis dengan perkataan berbeza. Membina enjin carian semantik luar talian dalam Rust yang menjalankan model embedding pada CPU dengan candle. Pada kueri parafrasa, ia mencapai nDCG@10 0.39 berbanding 0.10 untuk BM25 (p = 0.004).
- Menala halus all-MiniLM-L6-v2 pada 6,771 pasangan klausa daripada set data undang-undang CUAD dengan negatif dalam kelompok. Ini menaikkan kualiti susunan hasil daripada 0.17 kepada 0.42 nDCG@10, mengatasi tiga model 12 lapisan yang lebih besar (terbaik 0.23). Model dan tetapan dipilih melalui pengesahan silang tinggal-satu-kategori, jadi tiada kueri dinilai dengan tetapan yang ditala padanya.
- Mereka bentuk keseluruhan saluran proses. Ia mengekstrak fail PDF, Word dan teks, lalu membahagikannya mengikut klausa bernombor kepada cebisan 200 token yang mengekalkan kedudukan asalnya. Vektor disimpan dalam fail rata di sebelah SQLite, dan Reciprocal Rank Fusion menggabungkan susunan semantik dan BM25.
- Firma guaman tidak boleh menghantar fail klien ke awan, jadi semuanya berjalan pada komputer riba. Ia mencari 37,626 petikan dalam 32 ms pada CPU tahun 2019, dan embedding empat kelompok serentak menjadikan pengindeksan 2.1 kali lebih pantas. CI pada Linux dan Windows menyemak bahawa embedding Rust sepadan dengan Python sentence-transformers (kosinus melebihi 0.99).

### [nixos-config: Persekitaran Desktop Boleh Dihasilkan Semula](https://github.com/khoryz666/nixos-config)

- Persediaan stesen kerja secara manual adalah lambat dan mudah tersilap. Mentakrifkan persekitaran desktop lengkap dalam satu Nix flake, merangkumi log masuk, aplikasi, tetapan, input bahasa Cina dan pengesahan cap jari, di atas pemasangan NixOS minimum.
- Memulihkan sistem yang sama pada perkakasan baharu dengan dua arahan pemasangan dan persediaan berpandu yang ringkas.

### [Waypoint: Penjejak Hari untuk Android](https://github.com/khoryz666/waypoint)

- Membina aplikasi Android dengan tiga pemasa, Work, Self dan Sleep, yang mengira masa menatal dalam aplikasi pilihan pengguna dan menawarkan 10 minit kerja selepas 10 minit menatal. Ia mengisi waktu malam berdasarkan tempoh telefon tidak digunakan, dan pengguna mengesahkan atau membetulkannya.
- Aplikasi Android lazimnya bergantung pada Gradle dan banyak pustaka. Menulisnya dalam Kotlin tanpa sebarang pustaka, membinanya dengan Nix dan R8 menjadi APK bersaiz 195 KB, dan menyimpan logik hari serta setiap skrin dalam Kotlin biasa, diliputi 50 ujian yang berjalan tanpa telefon.

## Pengalaman Kerja

### KYODO ENGINEERING SDN BHD | Jurutera Perisian (Pekerja Bebas) *Mac 2026 - Kini*

- Menulis 783 daripada 1,486 commit dalam sistem pengekosan fabrikasi paip syarikat ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)). Memperluas algoritma pelan pemotongan knapsack supaya menyusun bahagian pada paip stok dahulu, berjalan dalam edge function yang membahagikan pelan besar kepada kelompok supaya kekal di bawah had CPU.
- Mengurangkan masa muat halaman projek daripada 5 saat kepada 0.8 saat dengan menjalankan kueri secara selari, dan kependaman simpanan sebanyak 60% dengan menghapuskan penulisan pangkalan data yang berlebihan. Menjadikan semakan row-level security PostgreSQL berjalan sekali setiap kueri, bukan sekali setiap baris.

## Anugerah dan Penghargaan

- **AWS Cendekiawan Hackathon 2026**: Mendapat tempat ke-18 bersama [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), dron bantuan bencana dikuasakan AI. Saya membina aplikasi SOS dan melaksanakan deployment AWS.
- **MUBA Blockchain Hackathon 2026**: Meraih Sebutan Kehormat bersama [GasX](https://github.com/zishaan1911/GASX). Membaiki pepijat frontend dan menyediakan persekitaran Docker.
- **Top Coders 2026**: mewakili UTAR dalam pertandingan pengaturcaraan kompetitif.
