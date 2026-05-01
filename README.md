# JS / TS / Vue — 动效展示

通过交互式 Canvas 动画，直观感受 JavaScript、TypeScript 和 Vue 的核心特性。

## 项目简介

纯前端实现的动效展示网站，零依赖、零构建，开箱即用。包含 **10 种 Canvas 动画**，覆盖粒子物理、算法可视化、响应式系统等主题。

## 动效一览

| 语言 | 动效 | 说明 |
|------|------|------|
| JavaScript | 粒子爆炸 | 点击画布生成粒子，模拟爆炸与重力 |
| JavaScript | 弹性小球 | 带碰撞检测的物理模拟 |
| JavaScript | 星空连线 | 星点随机分布，鼠标附近自动连线 |
| JavaScript | 正弦波纹 | 叠加正弦函数生成波浪动画 |
| TypeScript | 类型矩阵雨 | 类型关键字下落，致敬黑客帝国 |
| TypeScript | 排序可视化 | 实时展示排序算法执行过程 |
| TypeScript | AST 树生长 | 抽象语法树节点逐步展开 |
| Vue | 组件依赖图 | 可视化 Vue 组件间的依赖关系 |
| Vue | 响应式信号 | 模拟 Vue 响应式系统的追踪与触发 |
| Vue | 虚拟 DOM Diff | 展示虚拟 DOM 的对比与更新过程 |

## 页面结构

- **首页** — 语言特性简介与入口
- **语言对比** — JS / TS / Vue 多维度对比表格
- **JS 动效** — 4 种 JavaScript Canvas 动画
- **TS 动效** — 3 种 TypeScript Canvas 动画
- **Vue 动效** — 3 种 Vue Canvas 动画

## 本地运行

```bash
node server.js
```

访问 `http://localhost:3000` 即可浏览。

## 技术栈

- HTML / CSS / JavaScript（原生，无框架）
- Canvas 2D API
- Node.js（仅用于本地静态服务器）

## 项目结构

```
├── index.html              # 首页
├── compare.html            # 语言对比页
├── demos-js.html           # JS 动效页
├── demos-ts.html           # TS 动效页
├── demos-vue.html          # Vue 动效页
├── server.js               # 本地开发服务器
├── css/                    # 样式文件
│   ├── common.css          # 公共样式与 CSS 变量
│   ├── index.css           # 首页样式
│   ├── compare.css         # 对比页样式
│   └── demos.css           # 动效页共用样式
└── js/
    ├── common.js           # 公共工具函数
    ├── compare.js          # 对比页交互
    └── demos/
        ├── engine.js       # 动效引擎（注册/切换/调度）
        ├── js-*.js         # JS 动效模块
        ├── ts-*.js         # TS 动效模块
        └── vue-*.js        # Vue 动效模块
```
