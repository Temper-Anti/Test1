# 上古玉魄属性分析器 - 多平台构建指南

## 当前系统限制

**Windows系统无法直接构建MacOS应用程序**。electron-builder要求在目标平台上构建对应平台的应用程序。

## 获取MacOS版本的方法

### 方法1：使用GitHub Actions自动构建（推荐）

这是最简单的方法，不需要Mac电脑：

1. **将代码推送到GitHub仓库**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/你的用户名/你的仓库名.git
   git push -u origin main
   ```

2. **触发自动构建**
   - 推送代码后会自动触发构建
   - 或者在GitHub仓库页面点击 "Actions" 标签
   - 选择 "Build Electron App" workflow
   - 点击 "Run workflow" 按钮

3. **下载构建结果**
   - 构建完成后，在Actions页面找到最新的构建记录
   - 在 "Artifacts" 部分下载 `macos-dmg` 文件
   - 解压后得到 `.dmg` 安装文件

### 方法2：在MacOS系统上构建

如果您有Mac电脑：

1. **克隆项目到Mac**
   ```bash
   git clone https://github.com/你的用户名/你的仓库名.git
   cd 你的仓库名
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **生成MacOS图标**
   ```bash
   node generate-icon-mac.js
   ```

4. **构建MacOS应用**
   ```bash
   npm run electron:build:mac
   ```

5. **获取构建结果**
   - 构建完成后，在 `electron-dist` 目录下找到 `.dmg` 文件
   - 文件名格式：`上古玉魄属性分析器-1.1.0.dmg`

## 构建命令说明

- `npm run electron:build` - 构建Windows版本
- `npm run electron:build:mac` - 构建MacOS版本（仅在MacOS上可用）
- `npm run electron:build:all` - 构建所有平台版本（需要在对应平台上分别执行）

## 支持的平台

- **Windows**: x64架构，提供NSIS安装程序
- **MacOS**: x64和arm64架构，提供DMG安装文件

## 构建产物位置

所有构建产物都存放在 `electron-dist` 目录下：

- Windows: `上古玉魄属性分析器 Setup 1.1.0.exe`
- MacOS: `上古玉魄属性分析器-1.1.0.dmg` (arm64) 和 `上古玉魄属性分析器-1.1.0.dmg` (x64)

## 注意事项

1. **代码签名**: 当前配置未包含代码签名，首次运行时可能需要允许未签名的应用
2. **权限**: MacOS应用包含必要的entitlements以支持Electron功能
3. **架构**: MacOS版本同时支持Intel (x64) 和 Apple Silicon (arm64) 芯片

## 故障排除

### MacOS构建失败

如果遇到构建错误，请检查：
- Node.js版本是否为20或更高
- 是否已安装所有依赖：`npm install`
- 图标文件是否存在：`assets/icon-512.png`
- entitlements文件是否存在：`build/entitlements.mac.plist`

### GitHub Actions构建失败

如果GitHub Actions构建失败：
1. 检查仓库是否已正确配置
2. 确认workflow文件路径正确：`.github/workflows/build.yml`
3. 查看Actions日志获取详细错误信息
