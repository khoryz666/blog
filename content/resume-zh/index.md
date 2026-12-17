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

**编程语言：** TypeScript, JavaScript, SQL, Python, Rust, Kotlin, Bash

**前端：** React, TanStack Query, React Router, Tailwind CSS, Radix UI, Vite, PWA

**后端与数据：** PostgreSQL, Supabase (Auth, Row Level Security, Edge Functions), Node.js, npm

**云服务：** Cloudflare, AWS

**CI/CD 与 DevOps：** Docker, GitHub Actions, Nix, Git, Linux

**移动端：** Android (Kotlin)

**AI 与大语言模型：** Agentic AI, PyTorch, DeepSeek API, Sentence Embeddings

## 教育背景

**拉曼大学 (Universiti Tunku Abdul Rahman)** | CGPA 3.95/4.0 | *计算机科学学士* | *预计 2027 年 12 月毕业*

**日新国民型中学 (SMJK Jit Sin)** | *SPM 10A* | *理科* | *2022 年 2 月*

## 工作经历

### KYODO ENGINEERING SDN BHD | 软件工程师（自由职业） *2026 年 3 月至今*

- 参与开发公司内部的管道加工成本核算系统（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）。该系统基于 React、TypeScript 和 Supabase，供设计、采购、管理员和仓管人员使用。贡献了全部 1,486 次提交中的 783 次。
- 为系统的第五次迭代开发库存台账、管材预留和出库功能。扩展 Supabase Edge Function 中的背包切割算法，使其优先使用库存管材，并将大型方案拆分为批次，确保每批不超过边缘函数的 CPU 限制。
- 项目页面原需 5 秒加载。通过并行加载项目、子项目和基础数据，将加载时间缩短至 0.8 秒。通过消除冗余的数据库写入，将保存延迟降低 60%，并使行级安全检查从每行执行一次改为每次查询只执行一次。
- 在 PostgreSQL 层而非界面层实施各角色的访问控制。行级安全策略确保草稿项目保持私密、成本利润率仅对审核人员可见，登录仅限受邀用户，并用 25 套 SQL 测试检验库存、成本和访问规则。
- 将请购流程纳入系统，提供权限控制和 Excel 导出，并将应用做成可安装的 PWA，提供离线提示和更新提示。

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 用 Rust 构建搜索引擎，配合 React 和 TypeScript 界面，通过 localhost 提供服务，每次 API 调用都需要会话令牌。系统按语义检索合同条款，在改写查询上的排序质量接近关键词搜索的 4 倍，在笔记本电脑 CPU 上检索 37,626 个段落仅需 32 毫秒。

### [Waypoint：Android 每日时间追踪应用](https://github.com/khoryz666/waypoint)

- 开发 Android 应用，用 Work、Self、Sleep 三个计时器记录时间，把一整天显示为一条时间轴，并统计用户所选应用中的刷屏时间。刷屏满 10 分钟时提示用 10 分钟工作替代，并根据手机静置的时段自动补全夜间睡眠。使用 Kotlin 编写，不依赖任何第三方库，以 Nix 而非 Gradle 构建，APK 仅 195 KB。数据保存在手机本地，可选备份到用户自己的 Google Drive。

### [nixos-config：可复现的桌面环境](https://github.com/khoryz666/nixos-config)

- 用单个 Nix flake 声明完整桌面环境，涵盖登录、应用、设置、中文输入和指纹认证。在新硬件上只需两条安装命令即可还原完全相同的系统。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
