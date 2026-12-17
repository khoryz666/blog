---
title: Khor Yu Zhuang
summary: Resume Khor Yu Zhuang (Bahasa Melayu)
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**Senarai Presiden ×5 · Komiter GitHub ke-45, Malaysia · Tempat ke-18 Hackathon AWS · Sebutan Kehormat Hackathon MUBA**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## Kemahiran Teknikal

**Bahasa Pengaturcaraan:** TypeScript, JavaScript, SQL, Python, Rust, Kotlin, Bash

**Frontend:** React, TanStack Query, React Router, Tailwind CSS, Radix UI, Vite, PWA

**Backend & Data:** PostgreSQL, Supabase (Auth, Row Level Security, Edge Functions), Node.js, npm

**Awan:** Cloudflare, AWS

**CI/CD & DevOps:** Docker, GitHub Actions, Nix, Git, Linux

**Mudah Alih:** Android (Kotlin)

**AI & LLM:** Agentic AI, PyTorch, DeepSeek API, Sentence Embeddings

## Pendidikan

**Universiti Tunku Abdul Rahman** | PNGK 3.95/4.0 | *Sarjana Muda Sains Komputer* | *Dijangka tamat pada Disember 2027*

**SMJK Jit Sin** | *SPM 10A* | *Aliran Sains* | *Februari 2022*

## Pengalaman Kerja

### KYODO ENGINEERING SDN BHD | Jurutera Perisian (Pekerja Bebas) *Mac 2026 - Kini*

- Membangunkan ciri dalam sistem pengekosan fabrikasi paip dalaman syarikat ([kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)), aplikasi React, TypeScript dan Supabase untuk pereka, pembeli, pentadbir dan penjaga stor. Menulis 783 daripada 1,486 commit.
- Membina lejar stok, tempahan paip dan pengeluaran paip untuk iterasi kelima sistem. Memperluas pelan pemotongan knapsack dalam Supabase Edge Function supaya menggunakan paip stok dahulu, dan membahagikan pelan besar kepada kelompok supaya setiap satu kekal di bawah had CPU edge.
- Halaman projek mengambil masa 5 saat untuk dimuatkan. Mengurangkannya kepada 0.8 saat dengan memuatkan projek, sub-projek dan data rujukan secara selari. Mengurangkan kependaman simpanan sebanyak 60% dengan menghapuskan penulisan pangkalan data yang berlebihan, dan menjadikan semakan row-level security berjalan sekali setiap kueri, bukan sekali setiap baris.
- Menguatkuasakan akses setiap peranan dalam PostgreSQL, bukan dalam UI. Row-level security memastikan draf projek kekal peribadi dan margin kos hanya dilihat oleh penyemak, log masuk hanya melalui jemputan, dan 25 suite ujian SQL menyemak peraturan stok, pengekosan dan akses.
- Membawa permohonan pembelian ke dalam sistem dengan kawalan akses dan eksport Excel, dan menjadikan aplikasi sebuah PWA boleh dipasang dengan notis luar talian dan gesaan kemas kini.

## Projek

### [QorFinder: Carian Semantik Luar Talian untuk Dokumen Undang-Undang](https://github.com/khoryz666/qorfinder)

- Membina enjin carian dalam Rust dengan UI React dan TypeScript yang dihidangkan pada localhost, dengan setiap panggilan API memerlukan token sesi. Ia mencari klausa kontrak mengikut makna, dengan kualiti susunan hasil hampir 4 kali ganda carian kata kunci pada kueri parafrasa, dan mencari 37,626 petikan dalam 32 ms pada CPU komputer riba.

### [Waypoint: Penjejak Hari untuk Android](https://github.com/khoryz666/waypoint)

- Membina aplikasi Android dengan tiga pemasa, Work, Self dan Sleep, yang memaparkan seluruh hari sebagai satu jalur dan mengira masa menatal dalam aplikasi pilihan pengguna. Selepas 10 minit menatal, ia menawarkan 10 minit kerja, dan ia mengisi waktu malam berdasarkan tempoh telefon tidak digunakan. Ditulis dalam Kotlin tanpa sebarang pustaka dan dibina dengan Nix, bukan Gradle, menjadi APK bersaiz 195 KB. Data kekal dalam telefon, dengan sandaran pilihan ke Google Drive milik pengguna sendiri.

### [nixos-config: Persekitaran Desktop Boleh Dihasilkan Semula](https://github.com/khoryz666/nixos-config)

- Mentakrifkan persekitaran desktop lengkap dalam satu Nix flake, merangkumi log masuk, aplikasi, tetapan, input bahasa Cina dan pengesahan cap jari. Ia memulihkan sistem yang sama pada perkakasan baharu dengan dua arahan pemasangan.

## Anugerah dan Penghargaan

- **AWS Cendekiawan Hackathon 2026**: Mendapat tempat ke-18 bersama [Noah's Ark](https://github.com/zishaan1911/Noah-Ark), dron bantuan bencana dikuasakan AI. Saya membina aplikasi SOS dan melaksanakan deployment AWS.
- **MUBA Blockchain Hackathon 2026**: Meraih Sebutan Kehormat bersama [GasX](https://github.com/zishaan1911/GASX). Membaiki pepijat frontend dan menyediakan persekitaran Docker.
- **Top Coders 2026**: mewakili UTAR dalam pertandingan pengaturcaraan kompetitif.
