---
title: 许淯粧
summary: 许淯粧的简历（系统与 AI，中文）
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**校长嘉许名单 ×5 · GitHub 马来西亚提交者第 45 名 · AWS 黑客松第 18 名 · MUBA 黑客松荣誉提名**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## 专业技能

**编程语言：** Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

**AI 与大语言模型：** Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, DeepSeek API

**搜索与数据：** BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

**CI/CD 与 DevOps：** Nix, Linux, Docker, GitHub Actions, Git

**云服务：** AWS, Cloudflare

**移动端：** Android (Kotlin)

**前端：** React, Node.js, Tailwind CSS, Vite

## 教育背景

**拉曼大学 (Universiti Tunku Abdul Rahman)** | CGPA 3.95/4.0 | *计算机科学学士* | *预计 2027 年 12 月毕业*

**日新国民型中学 (SMJK Jit Sin)** | *SPM 10A* | *理科* | *2022 年 2 月*

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 措辞略有不同，关键词搜索就找不到对应的合同条款。用 Rust 构建离线语义搜索引擎，借助 candle 在 CPU 上运行嵌入模型。在改写查询上，nDCG@10 达到 0.39，而 BM25 仅为 0.10（p = 0.004）。
- 使用批内负样本，在 CUAD 法律数据集的 6,771 对条款上微调 all-MiniLM-L6-v2，排序质量从 nDCG@10 0.17 提升至 0.42，超过三个更大的 12 层模型（最佳为 0.23）。模型和参数均通过留一类别交叉验证选定，确保任何查询都不会用针对它调优的参数来评分。
- 设计完整的处理流程。系统从 PDF、Word 和文本文件中提取内容，按编号条款切分为 200 token 的文本块，并保留其在原文中的位置。向量存放在 SQLite 数据库旁的平铺文件中，并将语义检索与 BM25 的排序结果以倒数排名融合（RRF）合并。
- 律所不能将客户文件上传至云端，因此系统完全在笔记本电脑上离线运行。在 2019 年的 CPU 上检索 37,626 个段落仅需 32 毫秒，并行嵌入四个批次使建索引速度提升 2.1 倍。Linux 和 Windows 上的 CI 会检查 Rust 生成的向量与 Python sentence-transformers 是否一致（余弦相似度高于 0.99）。

### [nixos-config：可复现的桌面环境](https://github.com/khoryz666/nixos-config)

- 手动配置工作站耗时且容易出错。在最小化安装的 NixOS 基础上，用单个 Nix flake 声明完整桌面环境，涵盖登录、应用、设置、中文输入和指纹认证。
- 在新硬件上只需两条安装命令和简短的引导设置，即可还原完全相同的系统。

### [Waypoint：Android 每日时间追踪应用](https://github.com/khoryz666/waypoint)

- 开发 Android 应用，用 Work、Self、Sleep 三个计时器记录时间，统计用户所选应用中的刷屏时间，刷屏满 10 分钟时提示用 10 分钟工作替代。根据手机静置的时段自动补全夜间睡眠，由用户确认或修改。
- Android 应用通常依赖 Gradle 和大量第三方库。本应用用 Kotlin 编写，不依赖任何库，以 Nix 和 R8 构建出仅 195 KB 的 APK；每日逻辑和所有界面都用纯 Kotlin 实现，由 50 个无需手机即可运行的测试覆盖。

## 工作经历

### KYODO ENGINEERING SDN BHD | 软件工程师（自由职业） *2026 年 3 月至今*

- 参与开发公司内部的管道加工成本核算系统（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)），贡献了 1,486 次提交中的 783 次。扩展其背包切割算法，使切割方案优先使用库存管材。该算法运行在边缘函数中，并将大型方案拆分为多批，确保每批不超过 CPU 限制。
- 通过并行执行查询，将项目页面加载时间从 5 秒缩短至 0.8 秒。通过消除冗余的数据库写入，将保存延迟降低 60%。同时将 PostgreSQL 的行级安全检查从每行执行一次改为每次查询只执行一次。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
