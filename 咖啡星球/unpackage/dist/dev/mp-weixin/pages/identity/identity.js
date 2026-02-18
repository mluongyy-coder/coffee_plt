"use strict";
const common_vendor = require("../../common/vendor.js");
const utils_layout = require("../../utils/layout.js");
const _sfc_main = {
  data() {
    return {
      statusBarHeight: utils_layout.layout.statusBarHeight,
      totalNavHeight: utils_layout.layout.totalNavHeight,
      selectedZodiac: "",
      wishText: "",
      zodiacList: [
        { id: "aries", name: "白羊", color: "#F5DEB3" },
        { id: "taurus", name: "金牛", color: "#D4A574" },
        { id: "gemini", name: "双子", color: "#B8956A" },
        { id: "cancer", name: "巨蟹", color: "#E8B86D" },
        { id: "leo", name: "狮子", color: "#D4A574" },
        { id: "virgo", name: "处女", color: "#F5DEB3" },
        { id: "libra", name: "天秤", color: "#E8D4B8" },
        { id: "scorpio", name: "天蝎", color: "#B8956A" },
        { id: "sagittarius", name: "射手", color: "#D4A574" },
        { id: "capricorn", name: "摩羯", color: "#F5DEB3" },
        { id: "aquarius", name: "水瓶", color: "#E8B86D" },
        { id: "pisces", name: "双鱼", color: "#D4A574" }
      ]
    };
  },
  methods: {
    selectZodiac(id) {
      this.selectedZodiac = id;
    },
    onWishInput(e) {
      this.wishText = e.detail.value;
    },
    handleSubmit() {
      var _a;
      if (!this.selectedZodiac) {
        common_vendor.index.showToast({
          title: "请选择星座",
          icon: "none"
        });
        return;
      }
      common_vendor.index.__f__("log", "at pages/identity/identity.vue:98", "提交", this.selectedZodiac, this.wishText);
      const zodiacName = ((_a = this.zodiacList.find((item) => item.id === this.selectedZodiac)) == null ? void 0 : _a.name) || "";
      common_vendor.index.navigateTo({
        url: `/pages/generate/generate?wish=${encodeURIComponent(this.wishText)}&zodiac=${encodeURIComponent(zodiacName)}`
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.statusBarHeight + "px",
    b: $data.totalNavHeight + "px",
    c: common_vendor.f($data.zodiacList, (item, index, i0) => {
      return {
        a: item.color,
        b: common_vendor.t(item.name),
        c: index,
        d: $data.selectedZodiac === item.id ? 1 : "",
        e: common_vendor.o(($event) => $options.selectZodiac(item.id), index)
      };
    }),
    d: $data.wishText,
    e: common_vendor.o((...args) => $options.onWishInput && $options.onWishInput(...args)),
    f: common_vendor.t($data.wishText.length),
    g: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args))
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3712ab3a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/identity/identity.js.map
