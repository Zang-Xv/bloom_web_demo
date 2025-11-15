# Bloom 项目规划文档

## 项目概述
Bloom 是一个基于 Vite + Vue 3 的咖啡豆管理应用，包含首页、登录页和咖啡豆拍照管理等功能。

## 技术栈
- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **路由**: Vue Router
- **状态管理**: Pinia
- **样式**: CSS3 (不使用 Tailwind，使用原生 CSS)
- **字体**: Praise, Inria Serif, PingFang HK, SF Pro

## 页面结构

### 1. 首页 (Home/Splash)
- **路由**: `/`
- **文件**: `src/views/Home.vue`
- **描述**: 启动页面，展示 Bloom Logo
- **主要元素**:
  - 背景图片 (纸质纹理)
  - Bloom 标题 (Praise 字体, 80px)
  - iPhone 状态栏
  - Home Indicator

### 2. 登录页 (Login)
- **路由**: `/login`
- **文件**: `src/views/Login.vue`
- **描述**: 用户登录/注册页面
- **主要元素**:
  - Bloom 白色标题
  - Name 输入框 (圆角白色背景)
  - Password 输入框 (圆角白色背景)
  - 记住密码复选框
  - 提示文字: "Please log in with your registered account. New users should sign up first."
  - Sign Up 按钮 (圆角白色背景)
  - 深色渐变背景遮罩

### 3. 拍照页 (Camera/Gallery)
- **路由**: `/camera`
- **文件**: `src/views/Camera.vue`
- **描述**: 咖啡豆列表和拍照功能页面
- **主要元素**:
  - 用户头像按钮 (右上角)
  - "My Beans" 标题和圆点图标
  - 水平滚动的咖啡豆卡片列表:
    - Anthracite Coffee (夏目漱石)
    - Captain George (黑猫)
    - Xunmu Coffee (红波旁)
    - Capime Coffee (Costa Rica)
    - Koffee Mameya (Rose Coffee Roasters)
    - 添加按钮卡片
  - 进度指示器 (4个点)
  - 底部拍照按钮 (圆形，相机图标)

## 项目文件结构

```
bloom_demo/
├── public/
│   └── fonts/                    # 自定义字体文件
│       ├── Praise-Regular.ttf
│       ├── InriaSerif-Bold.ttf
│       ├── InriaSerif-Light.ttf
│       └── PingFangHK-Light.ttf
├── src/
│   ├── assets/
│   │   ├── images/               # 图片资源
│   │   │   ├── bg-texture.jpg    # 背景纹理
│   │   │   ├── coffee-1.jpg      # 咖啡豆图片
│   │   │   ├── coffee-2.jpg
│   │   │   └── ...
│   │   └── styles/
│   │       ├── main.css          # 全局样式
│   │       ├── variables.css     # CSS 变量
│   │       └── fonts.css         # 字体定义
│   ├── components/
│   │   ├── StatusBar.vue         # iPhone 状态栏组件
│   │   ├── HomeIndicator.vue     # Home Indicator 组件
│   │   ├── CoffeeCard.vue        # 咖啡豆卡片组件
│   │   ├── InputField.vue        # 输入框组件
│   │   └── Button.vue            # 按钮组件
│   ├── views/
│   │   ├── Home.vue              # 首页
│   │   ├── Login.vue             # 登录页
│   │   └── Camera.vue            # 拍照页
│   ├── router/
│   │   └── index.js              # 路由配置
│   ├── stores/
│   │   └── user.js               # 用户状态管理
│   ├── App.vue                   # 根组件
│   └── main.js                   # 入口文件
├── index.html
├── package.json
├── vite.config.js
└── PROJECT_PLAN.md              # 本文件

```

## 路由配置

```javascript
const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { title: 'Bloom' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { title: 'Login - Bloom' }
  },
  {
    path: '/camera',
    name: 'Camera',
    component: () => import('../views/Camera.vue'),
    meta: { title: 'My Beans - Bloom', requiresAuth: true }
  }
]
```

## 样式设计规范

### 颜色方案
- **主背景色**: `#F4F1EC` (米色)
- **白色**: `#FFFFFF`
- **黑色**: `#000000`
- **灰色**: `#CDCDCD` (进度指示器)

### 尺寸规范
- **页面宽度**: 440px (iPhone 尺寸)
- **页面高度**: 956px
- **圆角**: 
  - 输入框/按钮: 90px
  - 卡片: 30px
  - 页面容器: 60px
- **字体大小**:
  - Bloom 标题: 80px
  - 页面标题: 20px
  - 正文: 16px
  - 小字: 10px

### 组件样式
1. **输入框**:
   - 背景: 白色
   - 圆角: 90px
   - 高度: 92px
   - 宽度: 360px

2. **按钮**:
   - 背景: 白色
   - 圆角: 90px
   - 高度: 80px
   - 宽度: 360px

3. **咖啡豆卡片**:
   - 背景: 白色
   - 圆角: 30px
   - 尺寸: 240px × 331px
   - 间距: 20px

## 开发步骤

1. ✅ 创建项目规划文档
2. ⬜ 使用 Vite 创建 Vue 3 项目
3. ⬜ 安装必要依赖 (vue-router, pinia)
4. ⬜ 配置路由系统
5. ⬜ 创建公共组件 (StatusBar, HomeIndicator)
6. ⬜ 开发首页组件
7. ⬜ 开发登录页组件
8. ⬜ 开发拍照页组件
9. ⬜ 添加样式和字体
10. ⬜ 处理图片资源
11. ⬜ 测试和优化

## 功能特性

### 首页
- 自动跳转到登录页 (3秒延迟)
- 展示品牌 Logo

### 登录页
- 用户名和密码输入
- 记住密码功能
- 表单验证
- 注册跳转

### 拍照页
- 展示用户的咖啡豆收藏
- 水平滚动浏览
- 添加新咖啡豆
- 拍照功能
- 用户资料访问

## 图片资源 URL (临时，7天有效)

### 首页背景
- `https://www.figma.com/api/mcp/asset/1b4ff267-2775-48a8-a632-d3d3a15444a3`

### 登录页背景
- `https://www.figma.com/api/mcp/asset/1f5b617b-939b-498d-88df-680fee80d511`

### 咖啡豆图片
- Anthracite Coffee: `https://www.figma.com/api/mcp/asset/beb9ceaa-71fd-411c-99ce-5c8bbecc80d0`
- Captain George: `https://www.figma.com/api/mcp/asset/71a9b32b-94df-413e-afc3-d5b2ad4ee7a5`
- Capime Coffee: `https://www.figma.com/api/mcp/asset/77f02376-c0da-47b5-9591-f347a8ca9a51`
- Koffee Mameya: `https://www.figma.com/api/mcp/asset/0e1c8060-43a5-4a29-9c02-14af9b517b07`

### 图标
- 相机按钮: `https://www.figma.com/api/mcp/asset/fdd281da-fbbb-459c-bb4c-d2d66db06fa2`
- 用户头像: `https://www.figma.com/api/mcp/asset/7d0f854a-019f-43d9-a381-97f16a09d471`

## 注意事项

1. **图片资源**: Figma 导出的图片链接只有7天有效期，需要下载到本地或使用长期存储方案
2. **字体加载**: 确保自定义字体正确加载，提供降级方案
3. **响应式**: 当前设计针对 iPhone 尺寸，可考虑添加响应式支持
4. **性能优化**: 图片懒加载、路由懒加载
5. **浏览器兼容**: 测试主流浏览器兼容性

## 下一步行动

按照开发步骤，开始创建 Vite + Vue 项目并实现各个页面组件。
