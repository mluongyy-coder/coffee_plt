"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_layout = require("../../utils/layout.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: utils_layout.layout.statusBarHeight,
      totalNavHeight: utils_layout.layout.totalNavHeight
    };
  },
  methods: {
    handleSave() {
      common_vendor.index.__f__("log", "at pages/result/result.vue:118", "保存卡片");
      common_vendor.index.showToast({
        title: "保存成功",
        icon: "success"
      });
    },
    handleShare() {
      common_vendor.index.__f__("log", "at pages/result/result.vue:125", "转发好友");
      common_vendor.index.navigateTo({
        url: "/pages/map/map"
      });
    },
    handleExplore() {
      common_vendor.index.__f__("log", "at pages/result/result.vue:132", "探索星球全貌");
      common_vendor.index.navigateTo({
        url: "/pages/map/map"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: $data.totalNavHeight + "px",
    c: common_vendor.o((...args) => $options.handleSave && $options.handleSave(...args)),
    d: common_vendor.o((...args) => $options.handleShare && $options.handleShare(...args)),
    e: common_vendor.o((...args) => $options.handleExplore && $options.handleExplore(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b615976f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/result/result.js.map
