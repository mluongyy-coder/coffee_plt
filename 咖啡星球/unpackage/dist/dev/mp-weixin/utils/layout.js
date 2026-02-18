"use strict";
const common_vendor = require("../common/vendor.js");
const systemInfo = common_vendor.index.getSystemInfoSync();
const statusBarHeight = systemInfo.statusBarHeight || 0;
const menuButtonInfo = common_vendor.index.getMenuButtonBoundingClientRect();
const navBarHeight = menuButtonInfo.height + (menuButtonInfo.top - statusBarHeight) * 2;
const totalNavHeight = statusBarHeight + navBarHeight;
const layout = {
  statusBarHeight,
  // 状态栏高度
  navBarHeight,
  // 导航栏高度
  totalNavHeight,
  // 总高度
  menuButtonInfo
  // 胶囊按钮信息
};
exports.layout = layout;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/layout.js.map
