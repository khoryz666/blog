---
title: 许淯粧
summary: 许淯粧的简历（中文）
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**校长嘉许名单 ×5 · GitHub 马来西亚提交者第 45 名 · AWS 黑客松第 18 名 · MUBA 黑客松荣誉提名**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## 专业技能

**编程语言：** Python, Rust, TypeScript, JavaScript, Kotlin, Bash, SQL

**前端：** React, Tailwind CSS, Vite, HTML, CSS

**后端与数据：** Node.js, npm, PostgreSQL, Supabase

**云服务：** Cloudflare, AWS

**CI/CD 与 DevOps：** Docker, GitHub Actions, Nix, Git, Linux

**移动端：** Android (Kotlin)

**AI 与大语言模型：** Agentic AI, PyTorch, DeepSeek API, Sentence Embeddings

## 教育背景

**拉曼大学 (Universiti Tunku Abdul Rahman)** | CGPA 3.95/4.0 | *计算机科学学士 | 预计 2027 年 12 月毕业*

**日新国民型中学 (SMJK Jit Sin)** | *SPM 10A | 理科 | 2022 年 2 月*

## 工作经历

### KYODO ENGINEERING SDN BHD | 软件工程师（自由职业） *2026 年 3 月至今*

- Kyodo Engineering 用来为管道加工项目报价的应用（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）中，项目页面原本需要 5 秒才能打开。我将页面数据改为并行加载，打开时间缩短至 0.8 秒，速度提升 6 倍以上。
- 保存项目时存在卡顿。我移除了冗余的数据库写入，保存时间缩短了 60%。
- 采购人员原本需要在应用之外提交采购申请。我开发了带权限控制和 Excel 导出功能的请购模块，现在他们可以直接在应用内提交和导出。

## 项目

### [QorFinder：保护隐私的法律文档 AI 搜索](https://github.com/khoryz666/qorfinder)

- 合同条款换一种说法，关键词搜索就找不到。我开发了按语义查找条款的 AI 搜索，在改写过的问题上，排序效果接近关键词搜索的 4 倍（nDCG@10 0.39 对 BM25 的 0.10），使用的是微调后的 all-MiniLM-L6-v2 模型。
- 律所不能把客户文件上传到云端。QorFinder 在普通笔记本电脑上完全离线运行，可读取 PDF、Word 和文本文件，检索 37,626 个段落只需 32 毫秒，比眨眼还快。模型由 Rust 引擎在 CPU 上运行。

### [Waypoint：Android 上的 AI 目标教练](https://github.com/khoryz666/waypoint)

- 常见的目标应用会把你的计划保存在第三方服务器上。我开发了一款 Android 应用，用日常语言记录即可追踪目标、专注时间、开支和睡眠，并由 DeepSeek AI 起草计划、撰写每周回顾。
- 所有数据都保存在手机本地，可选择加密备份到用户自己的 Google Drive。即使不用 AI，应用也能正常使用。

### [nixos-config：两条命令还原整套桌面](https://github.com/khoryz666/nixos-config)

- 手动配置一台新电脑既慢又容易出错。我把只能进入文字终端的 NixOS 基础系统，变成带登录界面、应用、设置、中文输入和指纹解锁的完整桌面，全部写在一个 Nix flake 里。
- 新电脑只需两条安装命令和一个简短的设置向导，就能还原同一套系统。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
