# 使用GitHub Pages部署测评小程序

本指南将详细介绍如何使用GitHub Pages免费托管您的测评小程序，使其可以在公网访问。

## GitHub Pages简介

GitHub Pages是GitHub提供的静态网站托管服务，完全免费，无需配置服务器，非常适合托管纯前端项目。

**优点**：
- 完全免费
- 无需管理服务器
- 支持HTTPS
- 自动构建和部署
- 可绑定自定义域名

**限制**：
- 仅支持静态网站（HTML、CSS、JavaScript）
- 存储空间限制（1GB）
- 月流量限制（100GB）
- 构建时间限制（10分钟）

## 部署步骤

### 1. 准备GitHub账号

如果您还没有GitHub账号，请先注册：
1. 访问 https://github.com/
2. 点击"Sign up"按钮
3. 按照提示完成注册流程

### 2. 创建GitHub仓库

1. 登录GitHub账号
2. 点击右上角的"+"图标，选择"New repository"
3. 填写仓库信息：
   - **Repository name**：输入一个名称，如"assessment-app"
   - **Description**（可选）：输入项目描述
   - **Visibility**：选择"Public"（公开仓库可免费使用GitHub Pages）
   - 勾选"Add a README file"
4. 点击"Create repository"按钮

### 3. 上传项目文件

有两种方式上传项目文件：

#### 方式一：使用GitHub网页界面上传（简单）

1. 进入刚创建的仓库
2. 点击"Add file"按钮，选择"Upload files"
3. 拖拽项目文件到上传区域，或点击"choose your files"选择文件
4. 选择项目中的所有文件（index.html、test.html、README.md等）
5. 滚动到底部，填写提交信息（如"Initial commit"）
6. 点击"Commit changes"按钮

#### 方式二：使用Git命令行上传（推荐）

1. 安装Git（如未安装）：
   - Windows：下载并安装Git for Windows (https://git-scm.com/download/win)
   - Mac：使用Homebrew安装 `brew install git`
   - Linux：使用包管理器安装，如 `sudo apt install git`

2. 配置Git：
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "your.email@example.com"
   ```

3. 克隆仓库：
   ```bash
   git clone https://github.com/your-username/assessment-app.git
   cd assessment-app
   ```

4. 复制项目文件到仓库目录

5. 提交并推送文件：
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

### 4. 配置GitHub Pages

1. 进入仓库页面
2. 点击顶部导航栏中的"Settings"选项
3. 在左侧边栏中找到并点击"Pages"
4. 在"Source"部分：
   - 从下拉菜单中选择分支（通常是"main"或"master"）
   - 选择文件夹（通常是"/root"）
5. 点击"Save"按钮
6. 等待几分钟，GitHub Pages会自动构建您的网站
7. 构建完成后，页面顶部会显示您的网站URL（格式：`https://your-username.github.io/assessment-app/`）

### 5. 测试部署

1. 访问GitHub Pages提供的URL
2. 测试所有功能是否正常工作：
   - 管理员登录
   - 测评用户登录
   - 数据保存和加载

## 数据共享解决方案

由于GitHub Pages仅支持静态网站，无法直接运行后端代码，我们需要使用第三方服务来实现数据共享。

### 方案：使用SheetDB（推荐）

SheetDB可以将Google Sheets作为数据库使用，非常适合小型应用的数据存储需求。

**优点**：
- 免费额度足够使用（每月1000次请求）
- 设置简单，无需编程知识
- 可以通过Google Sheets直接查看和管理数据
- 提供REST API，易于集成

**步骤**：

1. 创建Google Sheets：
   - 登录Google账号
   - 访问 https://sheets.new 创建新表格
   - 按照以下结构设置表格：
     - Sheet1（命名为"adminData"）：存储管理员配置
     - Sheet2（命名为"ratingLevels"）：存储评价等级
     - Sheet3（命名为"subjects"）：存储被测评者信息
     - Sheet4（命名为"assessmentRecords"）：存储测评记录

2. 注册SheetDB账号：
   - 访问 https://sheetdb.io/ 并注册免费账号

3. 创建SheetDB API：
   - 登录SheetDB
   - 点击"Create new API"
   - 连接您的Google Sheets
   - 获取API端点URL

4. 修改项目代码：
   - 创建一个新文件 `sheetdb-data.js`
   - 实现数据存储和读取功能
   - 在index.html中引入该文件

### 替代方案：使用Firebase

Firebase提供了实时数据库和云存储服务，适合需要实时数据同步的应用。

**优点**：
- 免费额度足够小型应用使用
- 支持实时数据同步
- 提供完整的后端服务

**缺点**：
- 设置相对复杂
- 需要编写更多代码

## 自定义域名（可选）

如果您有自己的域名，可以将其绑定到GitHub Pages：

1. 在域名注册商处设置DNS记录：
   - 添加CNAME记录，将您的域名指向 `your-username.github.io`

2. 在GitHub Pages设置中：
   - 输入您的自定义域名
   - 点击"Save"
   - 勾选"Enforce HTTPS"（如果可用）

## 更新部署

当您需要更新应用时，只需将修改后的文件推送到GitHub仓库：

```bash
git add .
git commit -m "Update description"
git push origin main
```

GitHub Pages会自动重新构建您的网站。

## 常见问题解决

### 1. 页面显示空白

**解决方案**：
- 检查浏览器控制台是否有错误信息
- 确保所有文件都已正确上传
- 检查文件路径是否正确

### 2. 资源加载失败

**解决方案**：
- 确保所有资源文件（CSS、JavaScript、图片）都已上传
- 检查资源引用路径是否正确（建议使用相对路径）

### 3. 数据不共享

**解决方案**：
- 确保正确配置了数据共享服务（SheetDB或Firebase）
- 检查浏览器控制台是否有API调用错误
- 验证API密钥和端点URL是否正确

### 4. 部署后样式丢失

**解决方案**：
- 检查CSS文件是否已上传
- 确保CSS引用路径正确
- 尝试清除浏览器缓存

## 性能优化

为了提高网站加载速度，建议：

1. 压缩HTML、CSS和JavaScript文件
2. 优化图片大小和格式
3. 使用CDN加载第三方库
4. 启用浏览器缓存

## 安全建议

1. 不要在代码中硬编码敏感信息（如API密钥）
2. 使用环境变量或配置文件存储敏感信息
3. 配置适当的数据访问权限
4. 定期备份数据

---

完成以上步骤后，您的测评小程序将成功部署到GitHub Pages，可以支持100多人同时访问和填写测评。如有任何问题，请参考本指南的故障排除部分或咨询专业技术人员。