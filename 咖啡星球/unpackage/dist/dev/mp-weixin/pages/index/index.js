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
    handleAuth() {
      common_vendor.index.__f__("log", "at pages/index/index.vue:70", "授权登录");
      common_vendor.index.navigateTo({
        url: "/pages/identity/identity"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: $data.totalNavHeight + "px",
    c: common_vendor.o((...args) => $options.handleAuth && $options.handleAuth(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
