# 微信小程序部署说明

## 方案一: 使用Web-View(推荐用于快速部署)

### 步骤:

1. 将游戏部署到服务器(需要HTTPS)
2. 在小程序中使用web-view组件加载

```xml
<!-- pages/game/game.wxml -->
<web-view src="https://your-domain.com/my-game/"></web-view>
```

### 注意事项:
- 域名必须在小程序后台配置业务域名
- 必须使用HTTPS协议
- 需要在服务器根目录放置校验文件

## 方案二: 原生Canvas实现(推荐用于最佳性能)

### 步骤:

1. 使用提供的微信小程序文件:
   - `wechat-miniprogram/app.json`
   - `wechat-miniprogram/pages/game/game.wxml`
   - `wechat-miniprogram/pages/game/game.wxss`
   - `wechat-miniprogram/pages/game/game.js`

2. 将web版的`game.js`逻辑适配到小程序:
   - 替换`document`为小程序API
   - 替换`localStorage`为`wx.setStorageSync`
   - 替换`requestAnimationFrame`为小程序版本

3. 完整的游戏逻辑适配:

```javascript
// 在game.js中替换浏览器API
// localStorage -> wx.setStorageSync/wx.getStorageSync
// document.getElementById -> this.selectComponent
// requestAnimationFrame -> 小程序的canvas.requestAnimationFrame
```

## 方案三: 混合方案

使用原生组件作为UI层,Canvas作为游戏渲染层:
- 菜单界面使用原生组件
- 游戏画面使用Canvas
- 获得最佳的性能和用户体验

## 开发工具

1. 下载[微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 创建小程序项目
3. 将文件复制到项目中
4. 在开发者工具中预览和调试

## 性能优化建议

1. **降低Canvas分辨率**: 根据设备性能动态调整
2. **对象池**: 复用子弹、粒子等对象
3. **减少绘制调用**: 合并绘制操作
4. **使用离屏Canvas**: 预渲染复杂图形

## 发布流程

1. 在微信公众平台注册小程序
2. 配置小程序信息
3. 上传代码
4. 提交审核
5. 审核通过后发布

---

**提示**: 如果只是想快速体验,推荐使用方案一(Web-View)。如果追求最佳性能和完整功能,推荐使用方案二(原生Canvas)。
