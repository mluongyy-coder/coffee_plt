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
    handleClaim() {
      common_vendor.index.__f__("log", "at pages/map/map.vue:78", "关注小红书领取");
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: $data.totalNavHeight + "px",
    c: common_vendor.o((...args) => $options.handleClaim && $options.handleClaim(...args)),
    d: $data.totalNavHeight + "px"
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e06b858f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/map/map.js.map
