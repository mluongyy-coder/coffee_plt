// 获取系统信息和导航栏高度
const systemInfo = uni.getSystemInfoSync()

// 状态栏高度
const statusBarHeight = systemInfo.statusBarHeight || 0

// 胶囊按钮信息
const menuButtonInfo = uni.getMenuButtonBoundingClientRect()

// 导航栏高度 = 胶囊按钮高度 + (胶囊按钮top - 状态栏高度) * 2
const navBarHeight = menuButtonInfo.height + (menuButtonInfo.top - statusBarHeight) * 2

// 总的顶部高度 = 状态栏高度 + 导航栏高度
const totalNavHeight = statusBarHeight + navBarHeight

export default {
  statusBarHeight, // 状态栏高度
  navBarHeight, // 导航栏高度
  totalNavHeight, // 总高度
  menuButtonInfo // 胶囊按钮信息
}

