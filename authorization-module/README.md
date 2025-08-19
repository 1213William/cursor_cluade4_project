# 授权管理系统

一个现代化的企业级授权管理系统，提供直观的用户界面和完整的API支持。

## 功能特性

### 🔐 核心功能
- **授权管理**: 创建、编辑、删除授权项
- **状态监控**: 实时显示连接状态
- **知识库关联**: 支持多知识库授权管理
- **搜索过滤**: 多条件搜索和筛选
- **批量操作**: 支持批量删除和导出

### 🎨 界面特性
- **现代化设计**: 采用渐变色和阴影效果
- **响应式布局**: 支持桌面端和移动端
- **动画效果**: 流畅的交互动画
- **实时反馈**: 操作状态提示和验证

### 🔧 技术特性
- **前端**: 原生HTML5 + CSS3 + JavaScript ES6+
- **后端**: Node.js + Express.js
- **数据持久化**: LocalStorage + 可选数据库
- **API设计**: RESTful API规范

## 快速开始

### 1. 安装依赖
```bash
cd authorization-module
npm install
```

### 2. 启动开发服务器
```bash
# 启动API服务器
npm run dev

# 或者启动静态文件服务器
npm run serve
```

### 3. 访问应用
- 前端界面: http://localhost:8080
- API服务: http://localhost:3000

## 项目结构

```
authorization-module/
├── index.html          # 主页面
├── css/
│   └── styles.css      # 样式文件
├── js/
│   └── auth.js         # 前端逻辑
├── api/
│   └── auth-api.js     # 后端API
├── package.json        # 项目配置
└── README.md          # 项目文档
```

## API 接口

### 授权管理
- `GET /api/authorizations` - 获取授权列表
- `GET /api/authorizations/:id` - 获取授权详情
- `POST /api/authorizations` - 创建新授权
- `PUT /api/authorizations/:id` - 更新授权
- `DELETE /api/authorizations/:id` - 删除授权
- `DELETE /api/authorizations/batch` - 批量删除
- `POST /api/authorizations/:id/test` - 测试连接

### 统计信息
- `GET /api/authorizations/stats` - 获取统计数据
- `GET /api/knowledge-bases` - 获取知识库列表

## 使用说明

### 基本操作

1. **新增授权**
   - 点击"新增授权"按钮
   - 填写授权名称（必填）
   - 选择关联知识库（必填）
   - 设置状态和描述
   - 点击"保存"

2. **编辑授权**
   - 点击表格中的"编辑"按钮
   - 修改相关信息
   - 点击"保存"

3. **删除授权**
   - 点击表格中的"删除"按钮
   - 确认删除操作

4. **搜索过滤**
   - 在搜索框中输入授权名称
   - 选择状态和知识库进行筛选
   - 点击刷新按钮重新加载数据

### 高级功能

- **键盘快捷键**:
  - `Ctrl/Cmd + N`: 新增授权
  - `Ctrl/Cmd + R`: 刷新数据
  - `ESC`: 关闭模态框

- **数据导入导出**:
  - 在控制台执行 `exportAuthData()` 导出数据
  - 在控制台执行 `importAuthData()` 导入数据

## 开发指南

### 自定义样式
修改 `css/styles.css` 文件来自定义界面样式。

### 扩展功能
在 `js/auth.js` 中的 `AuthorizationManager` 类中添加新方法。

### API扩展
在 `api/auth-api.js` 中添加新的路由和处理逻辑。

### 数据库集成
将模拟数据存储替换为真实数据库：

```javascript
// 示例：使用MongoDB
const mongoose = require('mongoose');

const AuthSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    knowledge: { type: String, required: true },
    status: { type: String, enum: ['已连接', '未连接'], default: '未连接' },
    description: String,
    creator: String,
    createTime: { type: Date, default: Date.now },
    modifier: String,
    modifyTime: { type: Date, default: Date.now }
});

const Auth = mongoose.model('Authorization', AuthSchema);
```

## 部署说明

### 生产环境部署

1. **构建项目**
```bash
npm run build
```

2. **配置环境变量**
```bash
export NODE_ENV=production
export PORT=3000
export DB_URL=your_database_url
```

3. **启动服务**
```bash
npm start
```

### Docker部署

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 安全考虑

- 实施输入验证和XSS防护
- 添加CSRF保护
- 实现用户认证和授权
- 使用HTTPS加密传输
- 定期更新依赖包

## 性能优化

- 实现分页和虚拟滚动
- 添加缓存机制
- 优化数据库查询
- 使用CDN加速静态资源

## 许可证

MIT License - 详见 LICENSE 文件

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 支持

如有问题或建议，请创建 Issue 或联系开发团队。