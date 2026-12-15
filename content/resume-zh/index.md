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

- 公司内部管道成本核算应用（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）的项目页面原本需要 5 秒才能加载；将页面查询改为并行执行后，加载时间缩短至 0.8 秒，速度提升 6 倍以上。
- 保存项目时存在卡顿；移除冗余的数据库写入后，保存延迟降低了 60%。
- 采购人员原本需要在应用之外提交请购单；我开发了带权限控制和 Excel 导出功能的请购模块，现在他们可以直接在应用内提交。

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 关键词搜索容易漏掉换了一种说法的合同条款；使用微调后的 all-MiniLM-L6-v2 模型，在改写查询上的检索效果达到 BM25 的近 4 倍（nDCG@10 0.39 对 0.10）。
- 律所不能把客户文件上传到云端；我用 Rust 编写搜索引擎，在 CPU 上运行模型，普通笔记本电脑即可完全离线检索 37,626 个文本片段，仅需 32 毫秒。

### [交通标志识别](https://github.com/khoryz666/traffic-sign-recognition)

- 无需深度学习即可识别中国交通标志。通过按颜色和形状分割标志、提取 HOG 和 HSV 特征并对比四种分类器，测试准确率达到 98.98%，84 张盲测图片全部识别正确。

### [Godot DQN 智能体](https://github.com/khoryz666/godot-dqn-agent)

- 自制的 Godot 4 平台跳跃游戏需要一个能自动游玩的智能体。我用 PyTorch 实现 DQN，直接连接运行中的 Godot 实例训练，同时进行三组超参数搜索，并保留每组表现最好的模型。

### [Waypoint](https://github.com/khoryz666/waypoint)

- 常见的目标追踪应用会把计划保存在第三方服务器上；我用 Kotlin 开发了一款内置 DeepSeek 的 Android 目标追踪应用，所有数据都只保存在手机本地。

### [ytcut](https://github.com/khoryz666/ytcut)

- 保存和剪辑 YouTube 音频往往需要多个工具；我用 Rust 开发了一款终端播放器，在 Linux 和 Windows 上即可一站式完成保存、剪辑和播放。

### [nixos-config](https://github.com/khoryz666/nixos-config)

- 手动重装和配置桌面既慢又容易出错；现在整套桌面环境都写在一个 Nix flake 里，只需两条安装命令就能恢复。

### [LogicKlub](https://github.com/khoryz666/logicklub.pages.dev)

- 一个科技社团需要搭建网站；我用 HTML、CSS、JavaScript、Bootstrap 和 jQuery 为其制作了多页面静态网站，包含活动和工作坊页面，并支持明暗两种主题。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
