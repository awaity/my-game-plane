// pages/game/game.js
Page({
  data: {
    score: 0,
    stage: 1
  },

  onLoad() {
    // 获取Canvas实例
    const query = wx.createSelectorQuery()
    query.select('#gameCanvas')
      .fields({ node: true, size: true })
      .exec((res) => {
        const canvas = res[0].node
        const ctx = canvas.getContext('2d')
        
        // 设置Canvas尺寸
        const dpr = wx.getSystemInfoSync().pixelRatio
        canvas.width = res[0].width * dpr
        canvas.height = res[0].height * dpr
        ctx.scale(dpr, dpr)
        
        // 初始化游戏
        this.initGame(canvas, ctx)
      })
  },

  initGame(canvas, ctx) {
    // 这里可以复用web版的game.js逻辑
    // 或者重新实现游戏逻辑
    console.log('游戏初始化', canvas, ctx)
    
    // 示例:简单的游戏循环
    this.gameLoop(ctx, canvas.width, canvas.height)
  },

  gameLoop(ctx, width, height) {
    // 清空画布
    ctx.fillStyle = '#0a0e27'
    ctx.fillRect(0, 0, width, height)
    
    // 游戏逻辑更新
    // ...
    
    // 继续循环
    requestAnimationFrame(() => this.gameLoop(ctx, width, height))
  },

  onTouchStart(e) {
    const touch = e.touches[0]
    // 处理触摸开始
    console.log('触摸开始', touch.x, touch.y)
  },

  onTouchMove(e) {
    const touch = e.touches[0]
    // 处理触摸移动
    console.log('触摸移动', touch.x, touch.y)
  },

  onTouchEnd(e) {
    // 处理触摸结束
    console.log('触摸结束')
  },

  onUnload() {
    // 清理资源
  }
})
