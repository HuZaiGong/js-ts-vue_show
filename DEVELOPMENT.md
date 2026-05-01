# 开发指南

本项目采用**模块化动效架构**，每个 Canvas 动画为独立文件，通过统一引擎注册和调度。

---

## 项目结构

```
AAA/
├── index.html              # 主页（入口）
├── compare.html            # 语言对比页
├── demos-js.html           # JS 动效页（加载 4 个 JS 动效文件）
├── demos-ts.html           # TS 动效页（加载 3 个 TS 动效文件）
├── demos-vue.html          # Vue 动效页（加载 3 个 Vue 动效文件）
├── server.js               # Node.js 本地服务器
├── DEVELOPMENT.md          # 本文件
│
├── css/
│   ├── common.css          # 公共：Reset / CSS 变量 / 毛玻璃 / 导航 / 环境光
│   ├── index.css           # 主页专属样式
│   ├── compare.css         # 对比页专属样式
│   └── demos.css           # 动效页专属样式（三个 demos-*.html 共用）
│
└── js/
    ├── common.js           # 公共：Utils 工具集 / fitCanvas / 导航高亮
    ├── compare.js          # 对比页：滚动入场动画
    └── demos/
        ├── engine.js       # 动效引擎（register / switchTo / boot）
        ├── js-particles.js # JS 动效 1：粒子爆炸
        ├── js-bouncing.js  # JS 动效 2：弹性小球
        ├── js-starfield.js # JS 动效 3：星空连线
        ├── js-wave.js      # JS 动效 4：正弦波纹
        ├── ts-matrix.js    # TS 动效 1：类型矩阵雨
        ├── ts-sort.js      # TS 动效 2：排序可视化
        ├── ts-ast.js       # TS 动效 3：AST 树生长
        ├── vue-graph.js    # Vue 动效 1：组件依赖图
        ├── vue-reactive.js # Vue 动效 2：响应式信号
        └── vue-vdom.js     # Vue 动效 3：虚拟 DOM Diff
```

---

## 核心架构

### 1. 全局工具层 — `js/common.js`

所有页面共享，挂载 `Utils` 全局对象和 `fitCanvas` 函数。

```js
// 可用工具
Utils.lerp(a, b, t)     // 线性插值
Utils.rand(min, max)     // 随机浮点
Utils.randInt(min, max)  // 随机整数
Utils.pick(array)        // 随机选取
Utils.TAU                // Math.PI * 2
Utils.swapRemove(arr, i) // O(1) 无序删除

fitCanvas(canvas, container) // 适配 DPR，返回 { ctx, w, h, dpr }
```

### 2. 动效引擎 — `js/demos/engine.js`

提供 `window.DemoEngine` 全局对象，动效文件通过它注册自己。

```js
// DemoEngine API
DemoEngine.register(id, config)  // 注册一个动效
DemoEngine.switchTo(id)          // 切换到指定动效
DemoEngine.boot()                // 初始化：绑定 Tab、启动首个、监听 resize

// 透传的 Utils（动效文件直接解构使用）
DemoEngine.lerp / .rand / .randInt / .pick / .TAU / .swapRemove
DemoEngine.demoArea              // Canvas 容器 DOM 元素
```

### 3. 动效文件规范

每个动效文件是一个 IIFE，调用 `DemoEngine.register()` 注册。

---

## 如何新增一个动效

### 步骤 1：创建文件

在 `js/demos/` 下新建文件，命名规则：`{语言}-{标识}.js`

```
js/demos/js-mydemo.js    # JS 动效
js/demos/ts-mydemo.js    # TS 动效
js/demos/vue-mydemo.js   # Vue 动效
```

### 步骤 2：编写动效模块

```js
/* JS Demo: 我的动效 — 简短描述 */
;(() => {
  // 1. 从引擎解构需要的工具
  const { register, rand, TAU, demoArea } = DemoEngine;

  // 2. 模块级状态（闭包私有）
  let particles = [];
  let cw, ch;

  // 3. 注册动效
  register('mydemo', {          // id 必须与 HTML 中 data-demo 属性一致
    title: 'JavaScript — 我的动效',   // 卡片标题
    desc: '点击画布触发效果',          // 卡片描述
    code: '<span class="c-js">const</span> x = <span class="c-js">new</span> Demo()',  // 底部代码徽章

    /**
     * 初始化函数（可选）
     * @param {CanvasRenderingContext2D} c - 绘图上下文
     * @param {number} w - 画布逻辑宽度
     * @param {number} h - 画布逻辑高度
     * @returns {Function|void} 清理函数（可选，切换动效时自动调用）
     */
    init(c, w, h) {
      cw = w; ch = h;
      particles.length = 0;

      // 如需 DOM 事件，在此绑定并返回清理函数
      const handler = e => { /* ... */ };
      demoArea.addEventListener('click', handler);
      return () => demoArea.removeEventListener('click', handler);
    },

    /**
     * 每帧更新函数（必须）
     * @param {number} dt - 帧间隔秒数（已 clamp 到 0.05）
     * @param {CanvasRenderingContext2D} c - 绘图上下文
     * @param {number} w - 画布逻辑宽度
     * @param {number} h - 画布逻辑高度
     */
    update(dt, c, w, h) {
      // 更新逻辑
      for (const p of particles) p.update(dt);

      // 绘制逻辑
      c.globalAlpha = 1;
      c.fillStyle = '#fff';
      // ...
    }
  });
})();
```

### 步骤 3：注册到 HTML

在对应语言的 HTML 文件中添加 `<script>` 标签：

```html
<!-- demos-js.html -->
<script src="js/common.js"></script>
<script src="js/demos/engine.js"></script>
<script src="js/demos/js-particles.js"></script>
<!-- ... 已有动效 ... -->
<script src="js/demos/js-mydemo.js"></script>   <!-- 新增 -->
<script>DemoEngine.boot();</script>              <!-- 必须在最后 -->
```

### 步骤 4：添加 Tab 按钮

在 HTML 的 `.demo-tabs` 区域添加按钮：

```html
<div class="demo-tabs">
  <button class="demo-btn active" data-demo="particles">粒子爆炸</button>
  <!-- ... 已有按钮 ... -->
  <button class="demo-btn" data-demo="mydemo">我的动效</button>  <!-- 新增 -->
</div>
```

> `data-demo` 的值必须与 `register()` 的第一个参数 `id` 完全一致。

---

## config 对象完整字段

| 字段 | 类型 | 必须 | 说明 |
|------|------|------|------|
| `title` | string | ✅ | 卡片标题，格式：`语言 — 动效名` |
| `desc` | string | ✅ | 卡片描述文字 |
| `code` | string | ✅ | 底部代码徽章 HTML（支持 `.c-js` `.c-ts` `.c-vue` class） |
| `init` | function | ❌ | 初始化，接收 `(ctx, w, h)`，可返回清理函数 |
| `update` | function | ✅ | 每帧更新，接收 `(dt, ctx, w, h)` |

---

## 编码规范

### 性能规则

1. **禁止 `splice(i, 1)` 删除动画对象** — 使用 `Utils.swapRemove(arr, i)`
2. **禁止每帧 `new` 不可回收对象** — 配置对象在模块顶部预创建
3. **字体字符串必须缓存** — 在模块顶部定义 `const FONT = '...'`
4. **`setLineDash` 按批次调用** — 先画所有 dashed，再画所有 solid
5. **Canvas 状态批量设置** — 同一 `fillStyle` 的对象一起绘制
6. **O(n²) 嵌套循环必须优化** — 使用空间分区（grid/kd-tree）

### 代码风格

```js
// ✅ 正确：IIFE 自包含，不污染全局
;(() => {
  const { register, rand, TAU } = DemoEngine;
  // ...
  register('id', { ... });
})();

// ❌ 错误：直接写全局代码
const x = rand(0, 100);  // 污染全局作用域
```

### 状态管理

```js
// ✅ 正确：模块级闭包变量
;(() => {
  let state = [];           // 闭包私有
  register('id', {
    init() { state.length = 0; },  // init 时重置
    update(dt, c) { /* 使用 state */ }
  });
})();

// ❌ 错误：把状态存在 config 对象上
register('id', {
  state: [],                // config 不是状态容器
  update(dt, c) { this.state.push(...); }
});
```

### 事件处理

```js
// ✅ 正确：init 返回清理函数
init(c, w, h) {
  const handler = e => { /* ... */ };
  demoArea.addEventListener('click', handler);
  return () => demoArea.removeEventListener('click', handler);
}

// ❌ 错误：不清理事件
init() {
  demoArea.onclick = e => { /* 切换后旧 handler 仍存在 */ };
}
```

---

## 三种语言的分类约定

| 语言 | 文件前缀 | HTML 页面 | 颜色变量 | Tab 按钮 |
|------|----------|-----------|----------|----------|
| JavaScript | `js-` | `demos-js.html` | `var(--js)` #f0db4f | `data-demo` 不含前缀 |
| TypeScript | `ts-` | `demos-ts.html` | `var(--ts)` #3178c6 | `data-demo` 不含前缀 |
| Vue | `vue-` | `demos-vue.html` | `var(--vue)` #42b883 | `data-demo` 不含前缀 |

---

## CSS 扩展

### 新增公共样式

编辑 `css/common.css`，使用 CSS 变量保持一致性。

### 新增动效页专属样式

编辑 `css/demos.css`（三个 demos 页面共用），遵循 BEM 命名：

```css
.demo-area .my-element { /* ... */ }
```

### 毛玻璃组件

```html
<div class="glass">内容</div>
```

自动获得：半透明背景 + `backdrop-filter` + 顶部高光线 + `@supports` 降级。

---

## 本地开发

```bash
# 启动服务器
node server.js

# 后台运行
nohup node server.js &

# 停止
kill $(lsof -t -i:3000)
```

访问：
- `http://localhost:3000` — 主页
- `http://localhost:3000/demos-js.html` — JS 动效
- `http://localhost:3000/demos-ts.html` — TS 动效
- `http://localhost:3000/demos-vue.html` — Vue 动效
- `http://localhost:3000/compare.html` — 语言对比

---

## 添加新语言（如 React）

1. 新建 `css/demos.css` 中无需改动（共用样式）
2. 新建 `demos-react.html`，复制 `demos-js.html` 结构，修改 Tab 按钮和 script 引用
3. 新建 `js/demos/react-*.js` 动效文件
4. 在所有 HTML 的导航栏添加链接
5. 在 `css/common.css` 的 `:root` 添加 `--react: #61dafb`
