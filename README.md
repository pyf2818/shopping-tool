# 抖音电商内容助手

一个专为抖音电商卖家设计的AI内容创作工具，快速生成商品卖点文案、短视频脚本、直播话术等。

---

## ✨ 核心功能

1. **商品卖点生成器** - 基于商品信息生成爆款钩子、核心卖点、场景描述、行动号召、话题标签
2. **短视频脚本生成** - 自动生成完整拍摄脚本（开发中）
3. **直播话术库** - 一键生成直播逐字稿（开发中）
4. **热门标题生成** - 吸引眼球的标题推荐（开发中）
5. **文案润色** - 优化现有文案，提升转化率（开发中）

---

## 🚀 快速开始

### 方式一：本地运行（推荐开发测试）

#### 选项A：使用Express本地服务器（简单）

1. **安装依赖**：
   ```bash
   npm install
   ```

2. **配置环境变量**：
   - 复制 `.env.example` 为 `.env.local`
   - 编辑 `.env.local`，填入你的Anthropic API密钥
   - 申请地址：https://console.anthropic.com/

3. **启动服务器**：
   ```bash
   npm start
   # 或
   node server.js
   ```

4. **打开浏览器**访问：`http://localhost:3000`

#### 选项B：使用Vercel CLI（功能更全）

1. **安装Vercel CLI**：
   ```bash
   npm install -g vercel
   ```

2. **配置环境变量**（同上）

3. **启动开发服务器**：
   ```bash
   vercel dev
   ```

4. **打开浏览器**访问：`http://localhost:3000`

---

### 方式二：直接部署到Vercel（推荐生产使用）

1. **推送代码到Git仓库**（GitHub / GitLab / Bitbucket）

2. **在Vercel导入项目**：
   - 访问 https://vercel.com/new
   - 选择你的代码仓库
   - Framework Preset选择"Other"
   - Root Directory留空

3. **设置环境变量**：
   - 在Vercel Dashboard → Project Settings → Environment Variables
   - 添加 `ANTHROPIC_API_KEY`，值填入你的Claude API密钥

4. **点击Deploy**，等待部署完成

5. **访问你的网站**（如：`https://your-project.vercel.app`）

---

## 🛠️ 技术架构

```
├── index.html              # 主页面（Vue 3 + Tailwind CSS）
├── vercel.json             # Vercel配置文件
├── package.json            # 项目依赖（可选，如果使用npm）
├── api/
│   └── generate.js         # Claude API代理（Serverless Function）
├── .env.example            # 环境变量模板
└── README.md               # 项目说明
```

**技术栈**：
- 前端：Vue 3 (CDN) + Tailwind CSS + Font Awesome
- 后端：Vercel Serverless Functions (Node.js)
- AI：Claude 3.5 Sonnet API
- 部署：Vercel（免费额度足够个人使用）

---

## ⚙️ 环境变量配置

| 变量名 | 必需 | 说明 | 获取方式 |
|--------|------|------|----------|
| `ANTHROPIC_API_KEY` | ✅ | Anthropic Claude API密钥 | [console.anthropic.com](https://console.anthropic.com/) |

### 获取API密钥步骤：
1. 访问 https://console.anthropic.com/
2. 注册/登录账号
3. 进入 API Keys 页面
4. 点击 "Create Key" 生成新密钥
5. 复制密钥，粘贴到 `.env.local` 或 Vercel 环境变量

---

## 💰 成本估算

| 项目 | 价格 |
|------|------|
| Vercel 托管 | 免费（Hobby Plan） |
| Claude API | $3 / 1M tokens（首30天免费额度） |
| 月度预估 | ¥0 - ¥100（取决于使用量） |

**API调用成本**：
- 一次商品卖点生成约消耗 500-800 tokens
- 每1美元可处理约 **333,333 tokens**
- 每天生成100条文案 ≈ ¥6/月

---

## 📱 使用教程

### 生成商品卖点文案：

1. **填写商品信息**
   - 商品名称：*「无线蓝牙耳机」*（必填）
   - 商品属性：*「价格199元，续航30小时，主动降噪」*（选填）
   - 目标人群：*「学生党」*（选填）
   - 内容风格：*「激情种草」*（可选）

2. **点击「立即生成内容」**

3. **等待3-5秒**，AI自动生成：
   - 3个爆款钩子（吸引点击）
   - 5-7个核心卖点
   - 3个场景化描述
   - 3个行动号召（促单话术）
   - 8个热门话题标签

4. **一键复制**：点击每个卡片右上角的复制按钮，或使用「复制全部」

5. **保存收藏**：点击「收藏」按钮保存到本地，方便后续使用

---

## 🔒 数据隐私说明

- **生成内容**：API调用时，你的商品信息会发送给Claude AI进行处理
- **本地存储**：历史记录和收藏保存在浏览器localStorage，**不上传服务器**
- **无追踪**：本工具不会收集或上传任何用户数据
- **API日志**：Anthropic会保留API调用日志（用于安全和计费）

---

## 🐛 常见问题

### Q1: 点击生成按钮没反应？
A: 检查浏览器控制台（F12）是否有错误：
- 确保后端已启动（`vercel dev`）
- 检查 `.env.local` 是否配置了 `ANTHROPIC_API_KEY`
- 验证API密钥是否有效（访问 https://console.anthropic.com/ 查看使用情况）

### Q2: 部署到Vercel后500错误？
A:
1. 确认在Vercel Dashboard设置了 `ANTHROPIC_API_KEY` 环境变量
2. 重新部署（环境变量只对新部署生效）
3. 查看Vercel Function Logs，定位具体错误

### Q3: API调用受限？
A:
- 检查Anthropic账号余额：https://console.anthropic.com/
- 免费额度使用完后需要绑定付款方式
- 每月的API调用限制取决于账号类型（免费版$5额度）

### Q4: 如何自定义生成风格？
A:
- 当前版本提供5种预设风格（标准/激情/理性/幽默/情感）
- 高级选项中可以指定特别强调的卖点和避免使用的词
- 后续版本将支持自定义Prompt模板

---

## 📄 许可证

本项目仅供学习和个人使用。商业使用请遵守 Anthropic API 服务条款。

---

## 🤝 贡献

欢迎提交Issue和Pull Request！

---

## 📞 支持

如有问题，请在GitHub Issues中反馈。
