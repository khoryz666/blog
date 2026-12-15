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

- 公司内部管道加工成本核算系统（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）的项目页面加载需 5 秒。通过并行执行页面查询，将加载时间缩短至 0.8 秒，速度提升 6 倍以上。
- 通过消除冗余的数据库写入，将项目保存延迟降低 60%。
- 请购流程原本在系统外处理。设计并交付带权限控制和 Excel 导出功能的请购模块，将采购流程纳入系统。

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 关键词搜索无法找到措辞不同的合同条款。使用 Rust 开发按语义检索条款的 AI 搜索引擎，基于微调的 all-MiniLM-L6-v2 模型，在改写查询上的排序质量接近关键词搜索的 4 倍（nDCG@10 0.39 对 BM25 的 0.10）。
- 律所不能将客户文件上传至云端。系统可在普通笔记本电脑上完全离线运行，支持索引 PDF、Word 和文本文件，在 CPU 上检索 37,626 个段落仅需 32 毫秒。

### [Waypoint：AI 辅助的 Android 目标追踪应用](https://github.com/khoryz666/waypoint)

- 开发 Android 应用，通过自然语言记录追踪目标、专注时间、开支和睡眠，并调用 DeepSeek API 起草计划、生成每周进度回顾。
- 多数目标类应用将个人数据存储在第三方服务器上。本应用所有数据均保存在设备本地，可选加密备份至用户自己的 Google Drive，核心功能无需 AI 亦可使用。

### [nixos-config：可复现的桌面环境](https://github.com/khoryz666/nixos-config)

- 手动配置工作站耗时且容易出错。在最小化 NixOS 安装之上，用单个 Nix flake 声明完整桌面环境，涵盖登录、应用、设置、中文输入和指纹认证。
- 在新硬件上只需两条安装命令和简短的引导设置，即可还原完全相同的系统。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
