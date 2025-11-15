# Bloom 项目更新说明

## 📋 更新内容

### 1. Camera 页面增强 ✅
- 添加了 **Bloom 标题**（页面顶部中央，Praise 字体，80px）
- 添加了 **Brew Guides 版块**（位于页面下方，带有圆点图标）
- 调整了 My Beans 标题位置
- 为前两个咖啡卡片添加了点击跳转功能

### 2. 新增详情页面 (Detail.vue) ✅
创建了咖啡豆详情页面，包含：
- **咖啡豆基本信息**
  - 名称（如 Anthracite Coffee / Captain George）
  - 中文副标题（如 夏目漱石 / 黑猫）
  - 产地信息（多行显示）
  - 烘焙日期
  
- **Tasting Note（风味标签）**
  - 显示 3 个主要风味（柑橘、杏仁、牛奶巧克力等）
  - 每个风味可配图标
  
- **Flavor Profile（风味轮廓）**
  - 酸度 (Acidity)
  - 甜度 (Sweetness)
  - 醇厚度 (Body)
  - 苦度 (Bitterness)
  - 使用图标指示器显示
  
- **Roasting Level（烘焙程度）**
  - 可视化进度条显示烘焙深度
  - 0-100 数值控制
  
- **Degassing Period（养豆期日历）**
  - 双月份日历视图（September + October）
  - 颜色标记不同阶段：
    - 绿色：Degassing Period（养豆期）
    - 橙色：Optimal Drinking（最佳饮用期）
    - 棕色：Past Peak Period（过期阶段）

### 3. 新增组件 ✅

#### FlavorProfile.vue
显示咖啡的四维风味特征（酸度、甜度、醇厚度、苦度），每个维度用图标表示。

#### RoastingLevel.vue
烘焙程度指示器组件：
- 白色背景轨道
- 黑色填充显示烘焙深度
- 右侧箭头图标

#### CalendarView.vue
日历视图组件：
- 双月份展示（September + October）
- 星期标题行
- 日期网格（7列布局）
- 阶段标记（不同颜色的椭圆背景）
- 图例说明

### 4. 路由配置 ✅
添加了详情页路由：
```javascript
{
  path: '/detail/:id',
  name: 'Detail',
  component: () => import('../views/Detail.vue'),
  meta: { title: 'Coffee Detail - Bloom', requiresAuth: true }
}
```

支持动态参数：
- `/detail/dou1` - Anthracite Coffee 详情
- `/detail/dou2` - Captain George 详情

### 5. 数据结构

详情页支持两种咖啡豆数据：

**dou1 (Anthracite Coffee)**
```javascript
{
  title: 'Anthracite Coffee',
  subtitle: '夏目漱石',
  origins: ['危地马拉 埃塞尔比亚', '哥伦比亚'],
  roastDate: '14/09/2025',
  flavors: ['柑橘', '杏仁', '牛奶巧克力'],
  profile: { acidity: 80, sweetness: 70, body: 60, bitterness: 50 },
  roastLevel: 70
}
```

**dou2 (Captain George)**
```javascript
{
  title: 'Captain George',
  subtitle: '黑猫',
  origins: ['哥伦比亚 洪都拉斯', '埃塞俄比亚'],
  roastDate: '14/09/2025',
  flavors: ['黄油', '坚果', '牛奶巧克力'],
  profile: { acidity: 60, sweetness: 85, body: 70, bitterness: 55 },
  roastLevel: 60
}
```

## 🎨 设计还原

所有页面和组件都严格按照 Figma 设计实现：
- ✅ 使用 Tailwind CSS 自定义配置
- ✅ 精确的定位和尺寸（absolute positioning）
- ✅ 正确的字体（Praise, Inria Serif, PingFang HK）
- ✅ 设计稿中的所有图片资源（7天有效期）
- ✅ 圆角、颜色、透明度等细节

## 📱 交互功能

1. **Camera 页面**
   - 点击 "Anthracite Coffee" 卡片 → 跳转到 `/detail/dou1`
   - 点击 "Captain George" 卡片 → 跳转到 `/detail/dou2`
   - 横向滚动查看所有咖啡豆
   - 分页指示器显示当前位置

2. **Detail 页面**
   - 根据路由参数显示对应咖啡豆信息
   - 日历区域可垂直滚动
   - 点击返回图标可返回上一页

## 🚀 运行项目

```bash
npm run dev
```

访问：
- 首页：http://localhost:5173/
- 登录后自动跳转到 Camera 页面
- 点击咖啡卡片查看详情

## 📌 注意事项

1. **图片资源有效期**：Figma API 返回的图片 URL 有 7 天有效期，过期后需要重新获取
2. **字体加载**：确保 Google Fonts 正常加载（Praise, Inria Serif）
3. **认证状态**：详情页需要登录后才能访问（requiresAuth: true）
4. **响应式**：当前为固定尺寸设计（440x956px），适配 iPhone 尺寸

## 🎯 待扩展功能

可继续添加：
- ✨ dou3 页面数据
- ✨ 更多咖啡豆信息
- ✨ 日历交互（点击日期查看详细信息）
- ✨ 分享功能
- ✨ 收藏功能
- ✨ 烘焙记录追踪
