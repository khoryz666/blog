---
title: Khor Yu Zhuang
summary: Khor Yu Zhuang 的简历（中文）
type: resume # adds the Download PDF button and resume styles
hideMeta: true
ShowPostNavLinks: false
---

**校长嘉许名单 ×5 · GitHub 马来西亚提交者第 45 名 · AWS 黑客松第 18 名 · MUBA 黑客松荣誉提名**

[khoryz666@gmail.com](mailto:khoryz666@gmail.com) · [github](https://github.com/khoryz666) · [linkedin](https://www.linkedin.com/in/khoryuzhuang/) · [blog](https://hongyeblog.pages.dev)

## 技术技能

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

### KYODO ENGINEERING SDN BHD | 软件工程师（自由职业） *2026 年 3 月 - 至今*

- 公司内部管道成本核算应用（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）的项目页面加载需 5 秒；通过并行执行页面查询，提速 6 倍以上（0.8 秒）。
- 保存项目时卡顿；通过去除冗余的数据库写入，将保存延迟降低 60%。
- 采购人员原本要在应用外提交请购单；我开发了带权限控制和 Excel 导出的请购模块，现在可直接在应用内提交。

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 关键词搜索会漏掉改写过的合同条款；使用微调后的 all-MiniLM-L6-v2，在改写查询上的效果接近 BM25 的 4 倍（nDCG@10 0.39 对 0.10）。
- 律所不能把客户文件上传到云端；用 Rust 搜索引擎在 CPU 上运行模型，在普通笔记本电脑上完全离线搜索 37,626 个文本块仅需 32 毫秒。

### [交通标志识别](https://github.com/khoryz666/traffic-sign-recognition)

- 不用深度学习识别中国交通标志；按颜色和形状分割标志、提取 HOG 和 HSV 特征并比较四种分类器，测试准确率达 98.98%，84 张盲测图片全部识别正确。

### [Godot DQN 智能体](https://github.com/khoryz666/godot-dqn-agent)

- 自制的 Godot 4 平台游戏需要一个会玩的智能体；用 PyTorch DQN 直接对接运行中的 Godot 实例训练，同时进行三组超参数搜索，并保留每组的最佳模型。

### [Waypoint](https://github.com/khoryz666/waypoint)

- 目标追踪应用通常把你的计划存在别人的服务器上；用 Kotlin 开发了内置 DeepSeek 的 Android 目标追踪应用，所有数据只保存在手机上。

### [ytcut](https://github.com/khoryz666/ytcut)

- 保存和剪辑 YouTube 音频要用好几个工具；用 Rust 开发了终端播放器，在 Linux 和 Windows 上一站式保存、剪辑和播放。

### [nixos-config](https://github.com/khoryz666/nixos-config)

- 手动重装桌面环境又慢又容易出错；现在整个桌面由一个 Nix flake 描述，两条安装命令即可恢复。

### [LogicKlub](https://github.com/khoryz666/logicklub.pages.dev)

- 一个科技社团需要网站；用 HTML、CSS、JavaScript、Bootstrap 和 jQuery 搭建了多页面静态网站，包含活动与工作坊页面及明暗主题。

## 荣誉与奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获第 18 名。负责 SOS 应用和 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获荣誉提名。修复前端漏洞并配置 Docker。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
