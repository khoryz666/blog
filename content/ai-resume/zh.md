---
title: 许淯粧
summary: 许淯粧的简历（系统与 AI，中文）
language: zh
highlights:
  - "校长嘉许名单 ×5"
  - "AWS 黑客松第 18 名"
  - "MUBA 黑客松荣誉提名"
---

## 专业技能

编程语言
: Rust, Python, SQL, Bash, Kotlin, TypeScript, JavaScript

AI 与大语言模型
: Sentence Embeddings, Fine-tuning, PyTorch, sentence-transformers, candle, Retrieval Evaluation (nDCG, MRR), Agentic AI, Claude API, DeepSeek API

搜索与数据
: BM25 (tantivy), Hybrid Search (RRF), SQLite, PostgreSQL, Supabase

CI/CD 与 DevOps
: Nix, Linux, Docker, GitHub Actions, Git

云服务
: AWS, Cloudflare

移动端
: Android (Kotlin)

前端
: React, Node.js, Tailwind CSS, Vite

## 教育背景

### 拉曼大学 (Universiti Tunku Abdul Rahman) *预计 2027 年 12 月毕业*

计算机科学学士，CGPA 3.95/4.0

### 日新国民型中学 (SMJK Jit Sin) *2022 年 2 月*

SPM 10A，理科

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 合同条款换一种措辞，关键词搜索就找不到。在这类查询上，nDCG@10 从 BM25 的 0.10 提升至 0.39（p = 0.004）。用 Rust 构建离线语义搜索引擎，借助 candle 在 CPU 上运行嵌入模型。
- 通用嵌入模型对法律条款的排序效果不佳。微调后 nDCG@10 从 0.17 提升至 0.42，超过三个更大的模型（最佳为 0.23）。使用 CUAD 数据集的 6,771 对条款训练 all-MiniLM-L6-v2，并通过留一类别交叉验证选定参数。
- 律所不能将客户文件上传至云端。系统完全在笔记本电脑上运行，在 2019 年的 CPU 上检索 37,626 个段落仅需 32 毫秒。设计了完整流程：从 PDF、Word 和文本文件中提取内容，按条款切分，存入 SQLite，并以倒数排名融合（RRF）结合 BM25。
- 将模型从 Python 移植到 Rust 可能改变输出。生成的向量与 Python sentence-transformers 一致（余弦相似度高于 0.99），由 Linux 和 Windows 上的 CI 检查。同时并行嵌入四个批次，使建索引速度提升 2.1 倍。

### [Wau：大学课程学习教练](https://github.com/khoryz666/wau)

- 学生复习时往往不知道哪些内容重要。Wau 将课堂笔记和历年试卷转化为课程地图、微课和模拟考试，并批改书面答案。基于大语言模型开发，每次回复都用 Zod 数据结构校验。
- 每次调用大语言模型都重复发送相同笔记，十分浪费。现在笔记会被缓存，简单任务也可使用更便宜的模型。加入了提示词缓存，并让每类任务单独指定 Claude 或兼容 OpenAI 接口的模型。

### [nixos-config：可复现的桌面环境](https://github.com/khoryz666/nixos-config)

- 手动配置工作站耗时且容易出错。现在新硬件只需一条安装命令和引导设置，即可获得完全相同的桌面。用单个 Nix flake 声明了从登录、应用到中文输入的全部配置。

### [Waypoint：Android 每日时间追踪应用](https://github.com/khoryz666/waypoint)

- 刷手机花掉的时间很容易被忽略。Waypoint 把一整天显示为一条时间轴，并在刷手机满 10 分钟时提示用 10 分钟工作替代。使用 Kotlin 编写，不依赖任何第三方库，应用仅 195 KB，核心逻辑和界面无需手机即可测试。

## 工作经历

### KYODO ENGINEERING SDN BHD，软件工程师（自由职业） *2026 年 3 月至今*

- 公司内部的管道成本核算系统（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）原本只按新管材安排切割，忽略了库存。第五版优先使用库存管材。为此在可安装的 React、TypeScript 和 Supabase 应用中开发库存台账、预留和出库功能，并扩展背包切割算法。
- 大型切割方案会超出 Supabase Edge Function 的 CPU 限制。现在均能在限制内完成，因为每个方案都会拆分为批次。
- 项目页面需 5 秒加载，保存成本也很慢。现在页面 0.8 秒即可加载，写入延迟降低 60%，做法是将顺序请求改为并行请求。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
