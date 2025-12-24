# 上古玉魄属性分析器 - MacOS版本构建说明

## 重要提示

**Windows系统无法直接构建MacOS应用程序**。electron-builder要求在目标平台上构建对应平台的应用程序。

## 快速获取MacOS版本

### 推荐：使用GitHub Actions自动构建

这是最简单的方法，无需Mac电脑：

#### 步骤1：创建GitHub仓库并推送代码

```bash
# 初始化Git仓库（如果还没有）
git init
git add .
git commit -m "Add MacOS build support"
git branch -M main

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/你的仓库名.git

# 推送代码
git push -u origin main
```

#### 步骤2：触发自动构建

1. 访问你的GitHub仓库
2. 点击 "Actions" 标签
3. 选择 "Build Electron App" workflow
4. 点击 "Run workflow" 按钮
5. 选择分支（main），点击 "Run workflow"

#### 步骤3：下载构建结果

1. 等待构建完成（约2-3分钟）
2. 在Actions页面找到最新的构建记录
3. 向下滚动到 "Artifacts" 部分
4. 点击 "macos-dmg" 下载
5. 解压下载的zip文件
6. 得到 `.dmg` 安装文件

### 备选：在MacOS系统上构建

如果您有Mac电脑：

```bash
# 1. 克隆项目
git clone https://github.com/你的用户名/你的仓库名.git
cd 你的仓库名

# 2. 安装依赖
npm install

# 3. 生成MacOS图标
node generate-icon-mac.js

# 4. 构建MacOS应用
npm run electron:build:mac

# 5. 构建产物在 electron-dist 目录下
```

## 文件说明

已为您创建的文件：

- `.github/workflows/build.yml` - GitHub Actions自动构建配置
- `build/entitlements.mac.plist` - MacOS应用权限配置
- `assets/icon-512.png` - MacOS应用图标（512x512）
- `MAC_BUILD_GUIDE.md` - 详细的构建指南

## 构建产物

构建成功后，您将获得：

- **DMG安装文件**: `上古玉魄属性分析器-1.1.0-arm64.dmg` (Apple Silicon)
- **DMG安装文件**: `上古玉魄属性分析器-1.1.0-x64.dmg` (Intel)

## 安装说明

1. 下载对应的DMG文件
2. 双击打开DMG文件
3. 将应用拖拽到Applications文件夹
4. 在Applications中找到并运行应用

## 注意事项

- 首次运行可能需要允许未签名的应用
- 应用同时支持Intel和Apple Silicon芯片
- 如遇到问题，请查看 `MAC_BUILD_GUIDE.md` 获取详细帮助
