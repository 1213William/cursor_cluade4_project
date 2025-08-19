# 左侧菜单栏授权系统

一个现代化的左侧菜单栏系统，支持基于角色的权限控制，仅展示图标和名称，采用上下居中对齐布局。

## 功能特性

### 🎯 核心功能
- **权限控制**: 根据用户角色动态显示菜单项
- **简洁设计**: 仅显示图标+名称，无多余元素
- **居中对齐**: 菜单项采用上下垂直居中布局
- **响应式设计**: 支持移动端和桌面端适配

### 🔐 权限角色
- **管理员 (admin)**: 可访问所有菜单项
- **编辑员 (editor)**: 可访问部分编辑相关功能
- **查看员 (viewer)**: 仅可访问基础查看功能

### 🎨 界面特性
- 现代化渐变背景设计
- 平滑过渡动画效果
- 悬停状态视觉反馈
- 折叠/展开功能
- 键盘快捷键支持

## 使用方法

### 启动项目
1. 直接在浏览器中打开 `index.html`
2. 或使用本地服务器：
   ```bash
   # 使用Python
   python -m http.server 8000
   
   # 使用Node.js
   npx serve .
   ```

### 权限演示
点击页面中的权限切换按钮：
- **管理员权限**: 显示所有9个菜单项
- **编辑员权限**: 显示7个菜单项（隐藏用户管理、系统设置）
- **查看员权限**: 显示5个菜单项（仅显示查看类功能）

### 快捷键
- `Alt + M`: 切换菜单折叠状态
- `Alt + 1-9`: 快速导航到对应菜单项

## 技术实现

### 菜单配置
每个菜单项包含以下配置：
```javascript
{
    id: 'dashboard',           // 唯一标识
    name: '仪表盘',            // 显示名称
    icon: 'fas fa-tachometer-alt', // FontAwesome图标
    url: '#dashboard',         // 链接地址
    roles: ['admin', 'editor', 'viewer'] // 允许访问的角色
}
```

### 权限控制
- 动态过滤: 根据当前用户角色过滤菜单项
- 实时更新: 角色切换时立即重新渲染菜单
- 权限检查: 提供权限检查函数供外部调用

### CSS 关键实现
菜单项垂直居中的核心CSS：
```css
.nav-link {
    display: flex;
    align-items: center;        /* 水平居中对齐 */
    min-height: 50px;          /* 最小高度确保居中效果 */
    vertical-align: middle;     /* 垂直居中 */
}

.nav-link .icon,
.nav-link .text {
    display: flex;
    align-items: center;        /* 图标和文字都垂直居中 */
    justify-content: center;    /* 图标水平居中 */
}
```

## 文件结构
```
/workspace/
├── index.html      # 主页面结构
├── styles.css      # 样式文件
├── script.js       # JavaScript逻辑
└── README.md       # 说明文档
```

## 浏览器兼容性
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 自定义扩展

### 添加新菜单项
在 `script.js` 的 `menuConfig` 数组中添加新项：
```javascript
{
    id: 'new-menu',
    name: '新功能',
    icon: 'fas fa-star',
    url: '#new-menu',
    roles: ['admin']
}
```

### 修改权限角色
在 `setUserRole` 函数中添加新角色：
```javascript
const roleNames = {
    'admin': '管理员',
    'editor': '编辑员',
    'viewer': '查看员',
    'custom': '自定义角色'  // 新增角色
};
```

## 特色亮点

1. **纯CSS实现居中**: 使用Flexbox确保图标和文字完美垂直居中
2. **权限动态控制**: JavaScript实时过滤和渲染授权菜单
3. **优雅动画效果**: 菜单项加载、切换、悬停都有平滑动画
4. **响应式适配**: 移动端自动折叠，桌面端可手动控制
5. **无障碍支持**: 键盘导航和语义化HTML结构

立即体验这个现代化的菜单系统吧！🚀