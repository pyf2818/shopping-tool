# 项目结构说明

## 📁 文件清单

```
vibe-coding-shopping/
├── index.html              # 🎯 主应用文件（Vue 3 + Tailwind CSS）
├── server.js               # 🖥️ 本地开发服务器（Express）
├── api/
│   └── generate.js         # ☁️ Vercel Serverless Function（云端部署用）
├── vercel.json             # 📦 Vercel配置文件
├── package.json            # 📋 项目依赖管理
├── .env.example            # 🔑 环境变量模板
├── .gitignore              # Git忽略规则
├── README.md               # 📖 用户文档
└── PROJECT_SUMMARY.md      # 本文件（项目说明）
```

---

## 🏗️ 架构说明

### 前端（单页面应用）
- **技术栈**：Vue 3（CDN引入）+ Tailwind CSS（CDN）
- **特点**：零构建工具，单文件即完整应用
- **状态管理**：Vue 3 Composition API（ref, computed）
- **数据存储**：localStorage（历史记录、收藏、配置）
- **UI组件**：自定义封装，无第三方UI库依赖

### 后端（API代理）
- **本地开发**：Express server.js（3000端口）
- **云端部署**：Vercel Serverless Functions
- **功能**：
  - 接收前端请求，转发给Claude API
  - 保护API密钥（不暴露给前端）
  - 解决CORS跨域问题

---

## 🔌 API接口

### POST /api/generate
**请求**：
```json
{
  "prompt": "完整的Prompt文本"
}
```

**响应**：
```json
{
  "success": true,
  "content": "AI生成的内容文本",
  "usage": {
    "input_tokens": 123,
    "output_tokens": 456
  }
}
```

---

## 📝 核心功能模块

### 1. 商品卖点生成器（已完成）
- 输入：商品名称、属性、人群、风格
- 输出：钩子、卖点、场景、行动号召、标签
- 数据格式：JSON（结构化）

### 2. 短视频脚本生成器（已完成）
- 输入：商品信息、视频风格
- 输出：分镜脚本、台词、BGM、拍摄要点
- 数据格式：JSON

### 3. 直播话术库（已完成）
- 输入：商品信息
- 输出：开场白、产品介绍、QA、逼单话术、下播预告
- 数据格式：JSON

### 4. 热门标题生成（已完成）
- 输入：商品关键词
- 输出：悬念式、数字式、痛点式等多种标题
- 数据格式：JSON

### 5. 文案润色（已完成）
- 输入：原始文案、目标风格
- 输出：多版本优化文案+优化说明
- 数据格式：JSON

---

## 🎨 设计规范

### 色彩方案
- **主色**：Orange (#f97316) → Pink (#ec4899)
- **背景**：Gray 50 (#f9fafb)
- **卡片**：White (#ffffff)
- **文字**：Gray 900 (#111827) / Gray 700 (#374151)
- **边框**：Gray 200 (#e5e7eb)

### 字体
- 系统默认无衬线字体（-apple-system, BlinkMacSystemFont, "Segoe UI", ...）
- 字号：base=16px

### 响应式断点
- Tailwind默认断点（sm: 640px, md: 768px, lg: 1024px, xl: 1280px）

---

## 🚦 开发状态

| 模块 | 状态 | 完成度 |
|------|------|--------|
| 商品卖点生成器 | ✅ 已完成 | 100% |
| 短视频脚本生成 | ✅ 已完成 | 100% |
| 直播话术库 | ✅ 已完成 | 100% |
| 热门标题生成 | ✅ 已完成 | 100% |
| 文案润色 | ✅ 已完成 | 100% |
| 历史记录功能 | ✅ 已完成 | 100% |
| 收藏功能 | ✅ 已完成 | 100% |
| 合规检测 | ⚠️ 待完善 | 0% |
| 批量生成 | ❌ 计划中 | 0% |

---

## 🧪 测试指南

### 本地测试
```bash
# 1. 确保已安装Node.js（>=16）
node --version

# 2. 安装依赖
npm install

# 3. 配置.env.local
#    编辑该文件，添加：ANTHROPIC_API_KEY=your-key

# 4. 启动开发服务器
npm start

# 5. 浏览器访问 http://localhost:3000

# 6. 测试生成功能
#    - 输入商品名称
#    - 选择目标人群
#    - 点击"立即生成内容"
#    - 等待3-5秒查看结果
```

### 常见问题
1. **API密钥错误**
   - 检查 `.env.local` 是否配置正确
   - 访问 https://console.anthropic.com/ 确认密钥有效
   - 确认账号有足够余额

2. **端口占用**
   - 修改 `server.js` 中的 `PORT` 变量
   - 或使用 `PORT=8080 npm start`

3. **依赖安装失败**
   - 清除 npm 缓存：`npm cache clean --force`
   - 删除 `node_modules` 和 `package-lock.json`，重新 `npm install`

---

## 📦 部署到Vercel

### 准备代码
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Vercel部署步骤
1. 访问 https://vercel.com/new
2. 选择你的Git仓库
3. Framework Preset 选 "Other"
4. Build Command 留空（不需要构建）
5. Output Directory 留空
6. 点击 "Deploy"

### 配置环境变量
1. 进入Vercel Dashboard → 你的项目
2. Settings → Environment Variables
3. 添加 `ANTHROPIC_API_KEY`，值为你的API密钥
4. 点击 "Save"
5. Redeploy项目

### 域名绑定
- Vercel自动分配：`your-project.vercel.app`
- 可自定义域名（Settings → Domains）

---

## 🔒 安全注意事项

1. **API密钥保护**
   - ✅ 使用环境变量存储（不提交到Git）
   - ✅ 仅在Server端调用Claude API
   - ❌ 禁止在前端直接调用Claude API

2. **数据隐私**
   - localStorage数据仅存储在用户浏览器
   - 生成数据不会上传到任何第三方（除Claude API）
   - 用户可随时清空历史记录

3. **合规性**
   - 用户在生成内容中应遵守抖音平台规范
   - 工具不负责内容合规审核（需用户自行检查）

---

## 💡 使用技巧

### 高质量Prompt技巧
1. **商品名称具体化**
   - ❌ "耳机"
   - ✅ "StrokeLens T29 降噪蓝牙耳机"

2. **属性详细化**
   - ❌ "质量好"
   - ✅ "意大利头层小牛皮，手工缝制，质保3年"

3. **人群精准化**
   - ❌ "年轻人"
   - ✅ "一线城市25-35岁白领女性，月收入1-2万"

4. **风格灵活切换**
   - 激情种草 → 情绪感染力强，多用感叹号、网络热词
   - 理性测评 → 数据支撑，客观对比，避免过度承诺
   - 幽默搞笑 → 包袱、反转、梗

---

## 📈 后续优化方向

1. **功能增强**
   - [ ] 多语言支持（英语、日语等）
   - [ ] 自定义Prompt模板
   - [ ] 批量生成（一次10个商品）
   - [ ] 导出功能（Word/PDF/Excel）
   - [ ] 图片生成集成（DALL-E/Midjourney）

2. **性能优化**
   - [ ] 流式响应（Server-Sent Events）
   - [ ] 结果缓存（相同商品避免重复调用）
   - [ ] 预生成（热门商品提前生成）

3. **用户体验**
   - [ ] 拖拽排序（手动调整生成结果）
   - [ ] 评分反馈（标记优质文案）
   - [ ] 数据可视化（API调用统计、热门标签云）

4. **商业化**
   - [ ] 用户注册登录
   - [ ] 订阅制（免费额度+付费套餐）
   - [ ] 团队协作（多人共享历史）
   - [ ] 模板市场（用户上传下载）

---

## 📞 技术支持

- **Issues**: 在GitHub仓库提交Issue
- **文档**: 阅读 README.md
- **API参考**: https://docs.anthropic.com/

---

**最后更新**: 2025-06-03
**版本**: 1.0.0
**状态**: ✅ 生产就绪
