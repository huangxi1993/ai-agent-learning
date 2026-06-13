# AI Agent 学习记录网站

一个用于记录和分享AI Agent学习历程的个人网站，包含学习笔记、项目展示、资源收藏和进度追踪四个核心模块。

## 🌟 特性

- **📝 学习笔记** - 时间线布局展示学习历程，支持Markdown渲染和标签分类
- **🚀 项目展示** - 卡片式项目展示，包含状态管理、技术栈标签和详情查看
- **📚 资源收藏** - 分类展示学习资源，支持搜索和筛选
- **📊 进度追踪** - 可视化进度条、里程碑时间线和技能掌握程度展示

## 🛠️ 技术栈

- **纯静态架构** - HTML/CSS/JavaScript，无需构建工具
- **响应式设计** - 移动优先，适配各种屏幕尺寸
- **数据管理** - JSON文件存储内容，便于维护
- **Markdown支持** - 使用 marked.js 渲染笔记内容

## 📁 项目结构

```
D:\Claude\test/
├── index.html              # 主页
├── css/
│   └── style.css          # 全局样式
├── js/
│   └── main.js            # 交互逻辑
├── notes/
│   └── index.html         # 学习笔记页面
├── projects/
│   └── index.html         # 项目展示页面
├── resources/
│   └── index.html         # 资源收藏页面
├── progress/
│   └── index.html         # 进度追踪页面
├── data/
│   ├── notes.json         # 笔记数据
│   ├── projects.json      # 项目数据
│   └── resources.json     # 资源数据
├── .nojekyll              # GitHub Pages配置
└── README.md              # 项目说明
```

## 🚀 部署到 GitHub Pages

### 方法一：直接上传

1. 在GitHub创建新仓库
2. 上传所有文件到仓库
3. 进入仓库 Settings → Pages
4. 选择 Source: Deploy from a branch
5. 选择 Branch: main (或 master)，Folder: /(root)
6. 点击 Save，等待部署完成

### 方法二：使用 Git 命令

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: AI Agent learning website"

# 连接远程仓库
git remote add origin https://github.com/yourusername/ai-agent-learning.git

# 推送
git push -u origin main
```

然后在GitHub仓库设置中启用Pages。

### 访问地址

部署成功后，网站地址为：
```
https://yourusername.github.io/ai-agent-learning/
```

## 📝 如何添加内容

### 添加学习笔记

编辑 `data/notes.json` 文件：

```json
{
  "notes": [
    {
      "id": "6",
      "title": "新笔记标题",
      "date": "2024-04-01",
      "content": "笔记内容，支持Markdown格式",
      "tags": ["标签1", "标签2"]
    }
  ]
}
```

### 添加项目

编辑 `data/projects.json` 文件：

```json
{
  "projects": [
    {
      "id": "6",
      "title": "项目名称",
      "description": "项目描述",
      "tech": ["技术栈1", "技术栈2"],
      "status": "进行中",
      "github": "https://github.com/example/project",
      "demo": "https://demo.example.com",
      "details": "项目详情说明"
    }
  ]
}
```

### 添加资源

编辑 `data/resources.json` 文件：

```json
{
  "resources": [
    {
      "id": "11",
      "title": "资源标题",
      "description": "资源描述",
      "url": "https://example.com",
      "category": "教程",
      "addedDate": "2024-04-01"
    }
  ]
}
```

## 💻 本地预览

### 使用 Python

```bash
python -m http.server 8000
```

访问 http://localhost:8000

### 使用 Node.js

```bash
npx serve
```

### 使用 Live Server (VS Code)

安装 Live Server 扩展，右键点击 `index.html` 选择 "Open with Live Server"

## 🎨 自定义样式

### 修改配色

编辑 `css/style.css` 中的 CSS 变量：

```css
:root {
  --primary-color: #3B82F6;  /* 主色 */
  --accent-color: #10B981;   /* 强调色 */
  --bg-color: #F9FAFB;       /* 背景色 */
  /* ... 更多颜色变量 */
}
```

### 修改进度数据

编辑 `progress/index.html` 中的进度数值：

```html
<div class="skill-item" data-progress="60">
  <span class="skill-name">技能名称</span>
  <span class="skill-level">60%</span>
  ...
</div>
```

## 📋 后续优化建议

- [ ] 添加评论系统（如 Giscus）
- [ ] 集成访问统计（如 Google Analytics）
- [ ] 添加深色模式切换
- [ ] 实现数据自动同步功能
- [ ] 集成更多可视化图表
- [ ] 添加RSS订阅功能

## 📄 许可证

本项目采用 MIT 许可证。

## 🙏 致谢

感谢以下开源项目：
- [marked.js](https://marked.js.org/) - Markdown渲染
- [GitHub Pages](https://pages.github.com/) - 静态网站托管

---

**持续学习，不断成长** 🚀