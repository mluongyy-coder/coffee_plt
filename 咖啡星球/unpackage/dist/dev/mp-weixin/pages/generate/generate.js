"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_layout = require("../../utils/layout.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: utils_layout.layout.statusBarHeight,
      totalNavHeight: utils_layout.layout.totalNavHeight,
      // 动画状态控制
      isGenerating: false,
      cardEject: false,
      // Phase 1: 相纸吐出
      cameraExit: false,
      // Phase 2: 相机退场
      cardCenter: false,
      // Phase 3: 卡片定格
      panelShow: false,
      // Phase 3: 按钮面板显示
      // 生成的动态数据
      generatedID: "#00888",
      generatedAnswer: "有些事情就像这一张相纸，在黑暗中沉淀越久，显影时的回甘就越醇厚。",
      originalWish: "希望2026年能够实现所有的梦想",
      illustrationUrl: "/static/zodiac_sheep.png",
      avatarUrl: "/static/avatar_default.png",
      nickName: "咖啡星球访客",
      zodiacCoord: "白羊座 · 东经120°"
    };
  },
  onLoad(options) {
    if (options.wish) {
      this.originalWish = decodeURIComponent(options.wish);
    }
    if (options.zodiac) {
      this.zodiacCoord = decodeURIComponent(options.zodiac);
    }
    setTimeout(() => {
      common_vendor.index.redirectTo({
        url: "/pages/result/result"
      });
    }, 2e3);
  },
  methods: {
    handleGenerate() {
      this.isGenerating = true;
      this.generateData();
      setTimeout(() => {
        this.cardEject = true;
      }, 100);
      setTimeout(() => {
        this.cameraExit = true;
      }, 3300);
      setTimeout(() => {
        this.cardCenter = true;
      }, 3300);
      setTimeout(() => {
        this.panelShow = true;
      }, 3800);
    },
    generateData() {
      const randomId = Math.floor(Math.random() * 99999).toString().padStart(5, "0");
      this.generatedID = `#${randomId}`;
    },
    handleSave() {
      common_vendor.index.showToast({
        title: "保存成功",
        icon: "success"
      });
    },
    handleShare() {
      common_vendor.index.showShareMenu({
        withShareTicket: true
      });
    },
    handleExplore() {
      common_vendor.index.navigateTo({
        url: "/pages/map/map"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.statusBarHeight + "px",
    b: $data.totalNavHeight + "px",
    c: common_assets._imports_0,
    d: common_assets._imports_1,
    e: common_vendor.t($data.generatedID),
    f: $data.illustrationUrl,
    g: common_vendor.t($data.generatedAnswer),
    h: common_vendor.t($data.originalWish),
    i: $data.avatarUrl,
    j: common_vendor.t($data.nickName),
    k: common_vendor.t($data.zodiacCoord),
    l: $data.cardEject ? 1 : "",
    m: $data.cardCenter ? 1 : "",
    n: $data.cameraExit ? 1 : "",
    o: common_vendor.o((...args) => $options.handleSave && $options.handleSave(...args)),
    p: common_vendor.o((...args) => $options.handleShare && $options.handleShare(...args)),
    q: common_vendor.o((...args) => $options.handleExplore && $options.handleExplore(...args)),
    r: $data.panelShow ? 1 : "",
    s: !$data.isGenerating
  }, !$data.isGenerating ? {
    t: common_vendor.o((...args) => $options.handleGenerate && $options.handleGenerate(...args))
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-53b419dc"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/generate/generate.js.map
