# Gamma内容获取解决方案

## 问题描述

Gamma.app拒绝了iframe嵌入请求，显示"gamma.app拒绝了我们的连接请求"。这是因为Gamma.app使用了X-Frame-Options头部和Cloudflare保护，防止在iframe中嵌入。

## 解决方案

我们创建了一个代理服务器，通过fetch API获取Gamma内容，然后嵌入到页面中。

### 代理配置

- **代理类型**: HTTP
- **代理地址**: 127.0.0.1
- **代理端口**: 1082

### 文件说明

1. **gamma_content_fetcher.py** - 主代理服务器，使用HTTP代理
2. **simple_proxy.py** - 简化版代理服务器，使用HTTP代理
3. **start_proxy.sh** - 启动脚本
4. **WorkflowCards.js** - 已修改，使用GammaContentView组件
5. **BiddingDocumentView.js** - 已修改，使用GammaContentView组件

### 使用方法

1. **启动代理服务器**（选择一种方式）：
   
   方式1：使用主代理服务器（HTTP代理）
   ```bash
   python3 gamma_content_fetcher.py
   ```
   
   方式2：使用简化版代理服务器（HTTP代理）
   ```bash
   python3 simple_proxy.py
   ```
   
   方式3：使用启动脚本
   ```bash
   chmod +x start_proxy.sh
   ./start_proxy.sh
   ```

2. **启动Web应用**：
   ```bash
   # 在另一个终端中运行
   python3 -m http.server 3000
   # 或者
   node app.js
   ```

3. **访问应用**：
   打开浏览器访问 http://localhost:3000

### 注意事项

1. 确保代理服务器（127.0.0.1:1082）已启动并可访问
2. 如果遇到Cloudflare挑战页面，可能需要：
   - 直接在浏览器中访问Gamma链接
   - 等待一段时间后重试
   - 联系Gamma.app获取嵌入权限

### 故障排除

1. **代理连接失败**：
   - 检查代理服务器是否运行在127.0.0.1:1082
   - 确认代理类型设置为HTTP

2. **Cloudflare挑战**：
   - 代理服务器会检测并报告Cloudflare挑战
   - 尝试直接访问Gamma链接以通过挑战

3. **CORS错误**：
   - 代理服务器已添加CORS头部
   - 确保使用正确的代理端点