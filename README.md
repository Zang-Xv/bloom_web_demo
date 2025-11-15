# Bloom Demo

基于 Figma 设计的 Vite + Vue 3 咖啡豆管理应用

## 项目说明

这是一个根据 Figma UI 设计文件生成的可运行 Demo，包含三个主要页面：

- **首页** - 启动页，展示 Bloom Logo，3秒后自动跳转到登录页
- **登录页** - 用户登录/注册页面
- **拍照页** - 咖啡豆列表展示和拍照功能

## 技术栈

- Vue 3 (Composition API)
- Vite
- Vue Router
- Pinia (状态管理)
- 原生 CSS (无 Tailwind)

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产构建：
```bash
npm run preview
```

## 项目结构

详见 `PROJECT_PLAN.md` 文件，包含完整的路由配置、文件结构和开发规范。

## 注意事项

1. **图片资源**: 当前使用 Figma API 提供的临时图片链接（7天有效）
2. **字体**: 使用了 Google Fonts 的 Web 字体作为替代方案
3. **适配**: 设计基于 iPhone 尺寸 (440x956px)

## 功能特性

- ✅ 路由导航
- ✅ 状态管理（Pinia）
- ✅ 页面过渡动画
- ✅ 响应式布局
- ✅ 移动端优化
- ✅ 本地存储（登录状态持久化）

## 开发说明

项目采用 Vue 3 的 Composition API 和 `<script setup>` 语法，所有样式使用原生 CSS，不依赖 Tailwind CSS。

页面路由配置：
- `/` - 首页
- `/login` - 登录页
- `/camera` - 拍照页（需要登录）
