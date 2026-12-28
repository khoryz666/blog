---
title: 许淯粧
summary: 许淯粧的简历（中文）
language: zh
highlights:
  - "校长嘉许名单 ×5"
  - "AWS 黑客松第 18 名"
  - "MUBA 黑客松荣誉提名"
---

## 专业技能

编程语言
: TypeScript, JavaScript, SQL, Python, Rust, C++, Kotlin, Bash

前端
: React, TanStack Query, React Router, Tailwind CSS, Radix UI, Vite, PWA

后端与数据
: PostgreSQL, Supabase (Auth, Row Level Security, Edge Functions), SQLite, Node.js, Hono, npm

云服务
: Cloudflare, AWS

CI/CD 与 DevOps
: Docker, GitHub Actions, Nix, Git, Linux

移动端
: Android (Kotlin)

AI 与大语言模型
: Agentic AI, PyTorch, Claude API, DeepSeek API, Sentence Embeddings

## 教育背景

### 拉曼大学 (Universiti Tunku Abdul Rahman) *预计 2027 年 12 月毕业*

计算机科学学士，CGPA 3.95/4.0

### 日新国民型中学 (SMJK Jit Sin) *2022 年 2 月*

SPM 10A，理科

## 工作经历

### KYODO ENGINEERING SDN BHD，软件工程师（自由职业） *2026 年 3 月至今*

- 公司内部的管道成本核算系统（[kefos.kyodo-eng.com](https://kefos.kyodo-eng.com)）原本只按新管材安排切割，忽略了库存。第五版优先使用库存管材。为此在可安装的 React、TypeScript 和 Supabase 应用中开发库存台账、预留和出库功能，并扩展背包切割算法。
- 大型切割方案会超出 Supabase Edge Function 的 CPU 限制。现在均能在限制内完成，因为每个方案都会拆分为批次。
- 项目页面需 5 秒加载，保存成本也很慢。现在页面 0.8 秒即可加载，写入延迟降低 60%，做法是将顺序请求改为并行请求。
- 只在界面层限制访问，直接调用 API 即可绕过。现在草稿项目和成本利润率对无关角色不可见，由 PostgreSQL 行级安全策略强制执行，并以 SQL 测试检验。
- 请购原本在系统之外进行。现在采购人员可直接在系统内编制请购单，并有权限控制和 Excel 导出。

## 项目

### [QorFinder：法律文档离线语义搜索](https://github.com/khoryz666/qorfinder)

- 合同条款换一种措辞，关键词搜索就找不到。QorFinder 对这类查询的排序质量接近关键词搜索的 4 倍，在笔记本电脑 CPU 上仅需 32 毫秒。用 Rust 构建按语义检索的引擎，配合 React 和 TypeScript 界面。

### [Wau：大学课程学习教练](https://github.com/khoryz666/wau)

- 学生复习时往往不知道哪些内容重要。Wau 将课堂笔记和历年试卷转化为课程地图、五分钟微课和模拟考试。使用 TypeScript 开发，以 React、Hono API 和 SQLite 构建，前后端共用一套规则与数据结构。

### Jelas：眼镜店客户记录与销售系统

- 一家眼镜店的客户记录和销售数据存放在未加密的旧系统中。Jelas 以加密的离线程序取代它，目前为测试版。使用 C++ 和 Qt 开发，区分员工与管理员权限，更新须经签名，导入时会与旧数据核对总数。

### [Waypoint：Android 每日时间追踪应用](https://github.com/khoryz666/waypoint)

- 刷手机花掉的时间很容易被忽略。Waypoint 把一整天显示为一条时间轴，并在刷手机满 10 分钟时提示用 10 分钟工作替代。使用 Kotlin 编写，不依赖任何第三方库，应用仅 195 KB，数据保存在手机本地。

### [nixos-config：可复现的桌面环境](https://github.com/khoryz666/nixos-config)

- 手动配置工作站耗时且容易出错。现在新硬件只需一条安装命令和引导设置，即可获得完全相同的桌面。用单个 Nix flake 声明了从登录、应用到中文输入的全部配置。

## 荣誉奖项

- **AWS Cendekiawan 黑客松 2026**：凭 [Noah's Ark](https://github.com/zishaan1911/Noah-Ark)（AI 救灾无人机）获得第 18 名，负责 SOS 应用开发及 AWS 部署。
- **MUBA 区块链黑客松 2026**：凭 [GasX](https://github.com/zishaan1911/GASX) 获得荣誉提名，修复前端 bug 并配置 Docker 环境。
- **Top Coders 2026**：代表拉曼大学参加编程竞赛。
