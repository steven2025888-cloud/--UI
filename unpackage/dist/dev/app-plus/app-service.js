if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global = uni.requireGlobal();
  ArrayBuffer = global.ArrayBuffer;
  Int8Array = global.Int8Array;
  Uint8Array = global.Uint8Array;
  Uint8ClampedArray = global.Uint8ClampedArray;
  Int16Array = global.Int16Array;
  Uint16Array = global.Uint16Array;
  Int32Array = global.Int32Array;
  Uint32Array = global.Uint32Array;
  Float32Array = global.Float32Array;
  Float64Array = global.Float64Array;
  BigInt64Array = global.BigInt64Array;
  BigUint64Array = global.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const _sfc_main$w = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyword = vue.ref("");
      const groups = vue.ref([
        {
          title: "布局类",
          sub: "结构 / 容器 / 排版",
          items: [
            { title: "栅格布局", tip: "布局示例与间距", emoji: "🧱", path: "/pages/showcase/layout" },
            { title: "宫格", tip: "九宫格/菜单", emoji: "🟦", path: "/pages/showcase/gird" },
            { title: "面板", tip: "分组与折叠", emoji: "🗂️", path: "/pages/showcase/panel" },
            { title: "订单", tip: "业务面板示例", emoji: "🧾", path: "/pages/showcase/order_panels" }
          ]
        },
        {
          title: "数据展示",
          sub: "列表 / 卡片 / 滑动",
          items: [
            { title: "列表", tip: "列表项/分割线", emoji: "📋", path: "/pages/showcase/list" },
            { title: "卡片", tip: "卡片布局与阴影", emoji: "🪪", path: "/pages/showcase/card" },
            { title: "滑动组件", tip: "横滑与滚动", emoji: "🧊", path: "/pages/showcase/hscroll" }
          ]
        },
        {
          title: "基础组件",
          sub: "标题栏 / 颜色 / 按钮",
          items: [
            { title: "标题栏", tip: "通用头部布局", emoji: "🧷", path: "/pages/showcase/title" },
            { title: "颜色", tip: "色板与复制", emoji: "🎨", path: "/pages/showcase/color" },
            { title: "按钮", tip: "按钮状态与样式", emoji: "🧩", path: "/pages/showcase/button" }
          ]
        }
      ]);
      const filteredGroups = vue.computed(() => {
        const kw = keyword.value.trim().toLowerCase();
        if (!kw)
          return groups.value;
        const match = (s) => s.toLowerCase().includes(kw);
        return groups.value.map((g) => ({
          ...g,
          items: g.items.filter((i) => match(i.title) || match(i.tip) || match(i.path))
        })).filter((g) => g.items.length > 0);
      });
      function go(url) {
        uni.navigateTo({ url });
      }
      const __returned__ = { keyword, groups, filteredGroups, go };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  const _imports_0$3 = "/static/logo.png";
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  function _sfc_render$v(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "hero" }, [
        vue.createElementVNode("view", { class: "brand" }, [
          vue.createElementVNode("image", {
            class: "logo",
            src: _imports_0$3,
            mode: "aspectFit"
          }),
          vue.createElementVNode("view", { class: "brandText" }, [
            vue.createElementVNode("text", { class: "name" }, "织梦AI · UI Showcase"),
            vue.createElementVNode("text", { class: "desc" }, "快速浏览与跳转组件示例")
          ])
        ]),
        vue.createElementVNode("view", { class: "searchWrap" }, [
          vue.createElementVNode("view", { class: "searchBox" }, [
            vue.createElementVNode("text", { class: "searchIcon" }, "🔎"),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "searchInput",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
                placeholder: "搜索：卡片 / 颜色 / 标题栏...",
                "placeholder-class": "ph",
                "confirm-type": "search"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.keyword]
            ]),
            $setup.keyword ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "clearBtn",
              onClick: _cache[1] || (_cache[1] = ($event) => $setup.keyword = "")
            }, "清除")) : vue.createCommentVNode("v-if", true)
          ])
        ]),
        vue.createElementVNode("view", { class: "quickRow" }, [
          vue.createElementVNode("view", {
            class: "quickBtn",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.go("/pages/showcase/dragdeck"))
          }, [
            vue.createElementVNode("text", { class: "qIcon" }, "🎨"),
            vue.createElementVNode("text", { class: "qText" }, "颜色")
          ]),
          vue.createElementVNode("view", {
            class: "quickBtn",
            onClick: _cache[3] || (_cache[3] = ($event) => $setup.go("/pages/showcase/button"))
          }, [
            vue.createElementVNode("text", { class: "qIcon" }, "🧩"),
            vue.createElementVNode("text", { class: "qText" }, "按钮")
          ]),
          vue.createElementVNode("view", {
            class: "quickBtn",
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.go("/pages/showcase/title"))
          }, [
            vue.createElementVNode("text", { class: "qIcon" }, "🧷"),
            vue.createElementVNode("text", { class: "qText" }, "标题栏")
          ])
        ])
      ]),
      vue.createElementVNode("scroll-view", {
        class: "content",
        "scroll-y": ""
      }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.filteredGroups, (group) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: group.title,
              class: "group"
            }, [
              vue.createElementVNode("view", { class: "groupHead" }, [
                vue.createElementVNode(
                  "text",
                  { class: "groupTitle" },
                  vue.toDisplayString(group.title),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "groupSub" },
                  vue.toDisplayString(group.sub),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "grid" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList(group.items, (item) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      key: item.path,
                      class: "card",
                      "hover-class": "cardHover",
                      onClick: ($event) => $setup.go(item.path)
                    }, [
                      vue.createElementVNode("view", { class: "cardTop" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "emoji" },
                          vue.toDisplayString(item.emoji),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode("view", { class: "meta" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "title" },
                            vue.toDisplayString(item.title),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode(
                            "text",
                            { class: "tip" },
                            vue.toDisplayString(item.tip),
                            1
                            /* TEXT */
                          )
                        ])
                      ]),
                      vue.createElementVNode("view", { class: "cardBottom" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "path" },
                          vue.toDisplayString(item.path),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode("text", { class: "arrow" }, "›")
                      ])
                    ], 8, ["onClick"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        vue.createElementVNode("view", { class: "footer" }, [
          vue.createElementVNode("text", { class: "footText" }, "Made with Zhimo UI · Uni-app Vue3")
        ])
      ])
    ]);
  }
  const PagesIndex = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["render", _sfc_render$v], ["__scopeId", "data-v-02281a80"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/index.vue"]]);
  const _sfc_main$v = /* @__PURE__ */ vue.defineComponent({
    __name: "z-row",
    props: {
      /**
       * Flex layout switch. Default true because grid is based on flex.
       */
      flex: { type: Boolean, default: true },
      /**
       * Whether to wrap columns. Default true.
       */
      wrap: { type: Boolean, default: true },
      /**
       * Horizontal alignment.
       */
      justify: { type: String, default: "start" },
      /**
       * Vertical alignment.
       */
      align: { type: String, default: "stretch" }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const mapJustify = (j) => {
        switch (j) {
          case "center":
            return "center";
          case "end":
            return "flex-end";
          case "between":
            return "space-between";
          case "around":
            return "space-around";
          case "evenly":
            return "space-evenly";
          default:
            return "flex-start";
        }
      };
      const mapAlign = (a) => {
        switch (a) {
          case "center":
            return "center";
          case "end":
            return "flex-end";
          case "start":
            return "flex-start";
          case "baseline":
            return "baseline";
          default:
            return "stretch";
        }
      };
      const rowStyle = vue.computed(() => {
        if (!props.flex)
          return "";
        return {
          display: "flex",
          flexWrap: props.wrap ? "wrap" : "nowrap",
          justifyContent: mapJustify(props.justify),
          alignItems: mapAlign(props.align)
        };
      });
      const __returned__ = { props, mapJustify, mapAlign, rowStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$u(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "z-row",
        style: vue.normalizeStyle($setup.rowStyle)
      },
      [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      4
      /* STYLE */
    );
  }
  const ZRow = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["render", _sfc_render$u], ["__scopeId", "data-v-7f3448fb"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-layout/z-row.vue"]]);
  const _sfc_main$u = /* @__PURE__ */ vue.defineComponent({
    __name: "z-col",
    props: {
      /**
       * Base span (0~24). Used when breakpoint-specific value is not provided.
       */
      span: { type: Number, default: 0 },
      /**
       * Offset (0~24)
       */
      offset: { type: Number, default: 0 },
      /**
       * Push/Pull for re-ordering (0~24). Implemented via relative positioning.
       */
      push: { type: Number, default: 0 },
      pull: { type: Number, default: 0 },
      /**
       * Breakpoint spans (0~24). Example: :xs="8" :sm="6" ...
       */
      xs: { type: Number, default: -1 },
      sm: { type: Number, default: -1 },
      md: { type: Number, default: -1 },
      lg: { type: Number, default: -1 },
      xl: { type: Number, default: -1 }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const bp = vue.ref("xs");
      const widthPx = vue.ref(0);
      const pickBP = (w) => {
        if (w >= 1200)
          return "xl";
        if (w >= 992)
          return "lg";
        if (w >= 768)
          return "md";
        if (w >= 576)
          return "sm";
        return "xs";
      };
      const updateBP = (w) => {
        var _a;
        const ww = typeof w === "number" ? w : ((_a = uni.getSystemInfoSync) == null ? void 0 : _a.call(uni).windowWidth) ?? 375;
        widthPx.value = ww;
        bp.value = pickBP(ww);
      };
      let offResize = null;
      let h5Handler = null;
      vue.onMounted(() => {
        updateBP();
        if (typeof uni.onWindowResize === "function") {
          const cb = (res) => {
            var _a;
            return updateBP((_a = res == null ? void 0 : res.size) == null ? void 0 : _a.windowWidth);
          };
          uni.onWindowResize(cb);
          offResize = () => {
            if (typeof uni.offWindowResize === "function")
              uni.offWindowResize(cb);
          };
        }
        const g = typeof window !== "undefined" ? window : null;
        if (g && typeof g.addEventListener === "function") {
          h5Handler = () => updateBP(g.innerWidth);
          g.addEventListener("resize", h5Handler, { passive: true });
        }
      });
      vue.onBeforeUnmount(() => {
        try {
          offResize == null ? void 0 : offResize();
        } catch (_) {
        }
        const g = typeof window !== "undefined" ? window : null;
        if (g && h5Handler) {
          g.removeEventListener("resize", h5Handler);
        }
      });
      const clamp24 = (n) => {
        if (!Number.isFinite(n))
          return 0;
        return Math.min(24, Math.max(0, Math.round(n)));
      };
      const getSpanByBP = (b) => {
        const v = props[b];
        if (typeof v === "number" && v >= 0)
          return v;
        return props.span;
      };
      const activeSpan = vue.computed(() => clamp24(getSpanByBP(bp.value)));
      const activeOffset = vue.computed(() => clamp24(props.offset));
      const activePush = vue.computed(() => clamp24(props.push));
      const activePull = vue.computed(() => clamp24(props.pull));
      const percent = (n) => `${n / 24 * 100}%`;
      const colStyle = vue.computed(() => {
        const span = activeSpan.value;
        const style = {
          boxSizing: "border-box",
          minHeight: "1px"
        };
        if (span === 0) {
          style.flex = "1 1 0";
          style.maxWidth = "100%";
        } else {
          const w = percent(span);
          style.flex = `0 0 ${w}`;
          style.maxWidth = w;
          style.width = w;
        }
        const offset = activeOffset.value;
        if (offset > 0)
          style.marginLeft = percent(offset);
        const push = activePush.value;
        const pull = activePull.value;
        if (push > 0 || pull > 0) {
          style.position = "relative";
          if (push > 0)
            style.left = percent(push);
          if (pull > 0)
            style.right = percent(pull);
        }
        return style;
      });
      const __returned__ = { props, bp, widthPx, pickBP, updateBP, get offResize() {
        return offResize;
      }, set offResize(v) {
        offResize = v;
      }, get h5Handler() {
        return h5Handler;
      }, set h5Handler(v) {
        h5Handler = v;
      }, clamp24, getSpanByBP, activeSpan, activeOffset, activePush, activePull, percent, colStyle };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$t(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "z-col",
        style: vue.normalizeStyle($setup.colStyle)
      },
      [
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      4
      /* STYLE */
    );
  }
  const ZCol = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["render", _sfc_render$t], ["__scopeId", "data-v-c6cdcc8e"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-layout/z-col.vue"]]);
  const _sfc_main$t = /* @__PURE__ */ vue.defineComponent({
    __name: "layout",
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = { ZRow, ZCol };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$s(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "head" }, [
        vue.createElementVNode("text", { class: "title" }, "Zhimo Grid (z-row / z-col)"),
        vue.createElementVNode("text", { class: "sub" }, "24 栅格 · xs/sm/md/lg/xl 响应式实时生效")
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec-title" }, "基础布局"),
        vue.createVNode($setup["ZRow"], null, {
          default: vue.withCtx(() => [
            vue.createVNode($setup["ZCol"], { span: 6 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__a" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 6 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__b" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 6 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__c" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 6 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__d" })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec-title" }, "偏移 offset"),
        vue.createVNode($setup["ZRow"], null, {
          default: vue.withCtx(() => [
            vue.createVNode($setup["ZCol"], {
              span: 6,
              offset: 6
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__a" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 6 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__b" })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec-title" }, "推拉 push / pull"),
        vue.createVNode($setup["ZRow"], null, {
          default: vue.withCtx(() => [
            vue.createVNode($setup["ZCol"], {
              span: 12,
              push: 12
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__c" }, [
                  vue.createElementVNode("text", { class: "txt" }, "push 12")
                ])
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], {
              span: 12,
              pull: 12
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__d" }, [
                  vue.createElementVNode("text", { class: "txt" }, "pull 12")
                ])
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec-title" }, "响应式（四块始终同一行）"),
        vue.createVNode($setup["ZRow"], { wrap: false }, {
          default: vue.withCtx(() => [
            vue.createVNode($setup["ZCol"], {
              xs: 8,
              sm: 6,
              md: 4,
              lg: 3,
              xl: 1
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-color__black" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], {
              xs: 4,
              sm: 6,
              md: 8,
              lg: 9,
              xl: 11
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-color__yellow" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], {
              xs: 4,
              sm: 6,
              md: 8,
              lg: 9,
              xl: 11
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-color__black" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], {
              xs: 8,
              sm: 6,
              md: 4,
              lg: 3,
              xl: 1
            }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-color__yellow" })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        }),
        vue.createElementVNode("view", { class: "tips" }, [
          vue.createElementVNode("text", { class: "tip" }, "提示：在 H5 里拖动浏览器宽度、或真机横竖屏切换，比例会实时变化（无需刷新）。")
        ])
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec-title" }, "对齐方式（justify / align）"),
        vue.createVNode($setup["ZRow"], {
          justify: "between",
          align: "center"
        }, {
          default: vue.withCtx(() => [
            vue.createVNode($setup["ZCol"], { span: 5 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__a" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 5 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__b" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 5 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__c" })
              ]),
              _: 1
              /* STABLE */
            }),
            vue.createVNode($setup["ZCol"], { span: 5 }, {
              default: vue.withCtx(() => [
                vue.createElementVNode("view", { class: "z-col__item z-c__d" })
              ]),
              _: 1
              /* STABLE */
            })
          ]),
          _: 1
          /* STABLE */
        })
      ])
    ]);
  }
  const PagesShowcaseLayout = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["render", _sfc_render$s], ["__scopeId", "data-v-78dc7886"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/layout.vue"]]);
  const _sfc_main$s = /* @__PURE__ */ vue.defineComponent({
    __name: "z-title",
    props: {
      title: { type: String, required: false, default: "" },
      desc: { type: String, required: false, default: "" },
      bg: { type: String, required: false, default: "transparent" },
      padding: { type: [Number, String, Array], required: false, default: 0 },
      radius: { type: [Number, String], required: false, default: 0 },
      marginTop: { type: [Number, String], required: false, default: 0 },
      marginBottom: { type: [Number, String], required: false, default: 0 },
      size: { type: Number, required: false, default: 32 },
      weight: { type: [Number, String], required: false, default: 600 },
      color: { type: String, required: false, default: "#111827" },
      ellipsis: { type: Boolean, required: false, default: false },
      descSize: { type: Number, required: false, default: 18 },
      descScale: { type: Number, required: false, default: 1 },
      descColor: { type: String, required: false, default: "#6B7280" },
      descEllipsis: { type: Boolean, required: false, default: true },
      line: { type: Boolean, required: false, default: false },
      lineWidth: { type: Number, required: false, default: 6 },
      lineHeight: { type: Number, required: false, default: 30 },
      lineRadius: { type: Number, required: false, default: 8 },
      lineColor: { type: String, required: false, default: "#7C3AED" },
      lineGradient: { type: String, required: false, default: "" },
      lineGap: { type: Number, required: false, default: 14 },
      divider: { type: Boolean, required: false, default: false },
      dividerColor: { type: String, required: false, default: "rgba(17,24,39,0.08)" },
      dividerThickness: { type: Number, required: false, default: 2 },
      dividerInset: { type: Number, required: false, default: 0 },
      clickable: { type: Boolean, required: false, default: false },
      compact: { type: Boolean, required: false, default: false }
    },
    emits: ["click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const rpx = (v) => typeof v === "number" ? `${v}rpx` : v;
      const rootStyle = vue.computed(() => {
        let pad = "0";
        if (Array.isArray(props.padding)) {
          pad = `${rpx(props.padding[0])} ${rpx(props.padding[1])}`;
        } else {
          pad = rpx(props.padding);
        }
        return {
          background: props.bg,
          padding: pad,
          borderRadius: rpx(props.radius),
          marginTop: rpx(props.marginTop),
          marginBottom: rpx(props.marginBottom)
        };
      });
      const lineStyle = vue.computed(() => ({
        width: `${props.lineWidth}rpx`,
        height: `${props.lineHeight}rpx`,
        borderRadius: `${props.lineRadius}rpx`,
        marginRight: `${props.lineGap}rpx`,
        background: props.lineGradient && props.lineGradient.length > 0 ? props.lineGradient : props.lineColor
      }));
      const titleTextStyle = vue.computed(() => ({
        fontSize: `${props.size}rpx`,
        fontWeight: String(props.weight),
        color: props.color
      }));
      const descTextStyle = vue.computed(() => ({
        fontSize: `${props.descSize}rpx`,
        color: props.descColor,
        display: "inline-block",
        transform: props.descScale && props.descScale !== 1 ? `scale(${props.descScale})` : "scale(1)",
        transformOrigin: "left top"
      }));
      const dividerStyle = vue.computed(() => ({
        height: `${props.dividerThickness}rpx`,
        background: props.dividerColor,
        marginLeft: `${props.dividerInset}rpx`,
        marginRight: `${props.dividerInset}rpx`,
        marginTop: props.compact ? "10rpx" : "16rpx"
      }));
      function onTap() {
        if (!props.clickable)
          return;
        emit("click");
      }
      const __returned__ = { props, emit, rpx, rootStyle, lineStyle, titleTextStyle, descTextStyle, dividerStyle, onTap };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$r(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", {
      class: vue.normalizeClass(["z-title", [$props.compact ? "is-compact" : "", $props.clickable ? "is-clickable" : ""]]),
      style: vue.normalizeStyle($setup.rootStyle),
      "hover-class": $props.clickable ? "z-title--hover" : "",
      "hover-stay-time": "80",
      onClick: $setup.onTap
    }, [
      vue.createElementVNode("view", { class: "z-title__row" }, [
        _ctx.$slots.left ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "z-title__left"
        }, [
          vue.renderSlot(_ctx.$slots, "left", {}, void 0, true)
        ])) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("view", { class: "z-title__main" }, [
          vue.createElementVNode("view", { class: "z-title__headline" }, [
            $props.line ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "z-title__line",
                style: vue.normalizeStyle($setup.lineStyle)
              },
              null,
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true),
            vue.createElementVNode("view", { class: "z-title__titlewrap" }, [
              vue.createElementVNode(
                "text",
                {
                  class: vue.normalizeClass(["z-title__text", [$props.ellipsis ? "is-ellipsis" : ""]]),
                  style: vue.normalizeStyle($setup.titleTextStyle)
                },
                [
                  vue.renderSlot(_ctx.$slots, "default", {}, () => [
                    vue.createTextVNode(
                      vue.toDisplayString($props.title),
                      1
                      /* TEXT */
                    )
                  ], true)
                ],
                6
                /* CLASS, STYLE */
              ),
              _ctx.$slots.after ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "z-title__after"
              }, [
                vue.renderSlot(_ctx.$slots, "after", {}, void 0, true)
              ])) : vue.createCommentVNode("v-if", true)
            ])
          ]),
          $props.desc ? (vue.openBlock(), vue.createElementBlock(
            "text",
            {
              key: 0,
              class: vue.normalizeClass(["z-title__desc", [$props.descEllipsis ? "is-ellipsis" : ""]]),
              style: vue.normalizeStyle($setup.descTextStyle)
            },
            vue.toDisplayString($props.desc),
            7
            /* TEXT, CLASS, STYLE */
          )) : vue.createCommentVNode("v-if", true)
        ]),
        _ctx.$slots.right ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "z-title__right"
        }, [
          vue.renderSlot(_ctx.$slots, "right", {}, void 0, true)
        ])) : vue.createCommentVNode("v-if", true)
      ]),
      $props.divider ? (vue.openBlock(), vue.createElementBlock(
        "view",
        {
          key: 0,
          class: "z-title__divider",
          style: vue.normalizeStyle($setup.dividerStyle)
        },
        null,
        4
        /* STYLE */
      )) : vue.createCommentVNode("v-if", true)
    ], 14, ["hover-class"]);
  }
  const __easycom_0$8 = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["render", _sfc_render$r], ["__scopeId", "data-v-c4c962dc"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-title/z-title.vue"]]);
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  function resolveEasycom(component, easycom) {
    return typeof component === "string" ? easycom : component;
  }
  const _sfc_main$r = /* @__PURE__ */ vue.defineComponent({
    __name: "z-grid-item",
    props: {
      highlight: { type: Boolean, required: false, default: true },
      backgroundColor: { type: String, required: false, default: "transparent" },
      index: { type: Number, required: false, default: 0 }
    },
    emits: ["click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const grid = vue.inject("zGrid");
      const w = vue.computed(() => (grid == null ? void 0 : grid.width.value) || "");
      const h = vue.computed(() => (grid == null ? void 0 : grid.height.value) || "");
      const showBorder = vue.computed(() => (grid == null ? void 0 : grid.showBorder.value) ?? true);
      const borderColor = vue.computed(() => (grid == null ? void 0 : grid.borderColor.value) ?? "#EEEEEE");
      const ready = vue.computed(() => !!w.value);
      const outerStyle = vue.computed(() => {
        const ww = w.value;
        const hh = h.value;
        return `width:${ww};${hh ? `height:${hh};` : ""}`;
      });
      const boxStyle = vue.computed(() => ({
        "border-right-color": borderColor.value,
        "border-bottom-color": borderColor.value,
        "border-top-color": borderColor.value,
        backgroundColor: props.backgroundColor
      }));
      function onClick() {
        var _a;
        const evt = { detail: { index: props.index } };
        (_a = grid == null ? void 0 : grid.handleItemClick) == null ? void 0 : _a.call(grid, evt);
        emit("click", evt);
      }
      const __returned__ = { props, emit, grid, w, h, showBorder, borderColor, ready, outerStyle, boxStyle, onClick };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$q(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.ready ? (vue.openBlock(), vue.createElementBlock(
      "view",
      {
        key: 0,
        class: "z-grid-item",
        style: vue.normalizeStyle($setup.outerStyle)
      },
      [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["z-grid-item__box", [{ "is-border": $setup.showBorder, "is-highlight": $props.highlight }]]),
            style: vue.normalizeStyle($setup.boxStyle),
            onClick: $setup.onClick
          },
          [
            vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ],
          6
          /* CLASS, STYLE */
        )
      ],
      4
      /* STYLE */
    )) : vue.createCommentVNode("v-if", true);
  }
  const __easycom_1$3 = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["render", _sfc_render$q], ["__scopeId", "data-v-62290d2b"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-grid-item/z-grid-item.vue"]]);
  const _sfc_main$q = /* @__PURE__ */ vue.defineComponent({
    __name: "z-grid",
    props: {
      columns: { type: Number, required: false, default: 3 },
      showBorder: { type: Boolean, required: false, default: true },
      borderColor: { type: String, required: false, default: "#EEEEEE" },
      square: { type: Boolean, required: false, default: true },
      between: { type: Boolean, required: false, default: false },
      emptyElements: { type: [Number, String], required: false, default: 0 }
    },
    emits: ["click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const rootRef = vue.ref(null);
      const elemId = `zg_${Math.ceil(Math.random() * 1e6).toString(36)}`;
      const width = vue.ref("0");
      const height = vue.ref("");
      const isShow = vue.ref(false);
      const seats = vue.ref([]);
      const gridStyle = vue.computed(() => ({
        "border-left-color": props.borderColor,
        "border-top-color": props.borderColor
      }));
      const seatStyle = vue.computed(() => {
        const w = width.value;
        const h = height.value;
        return `width:${w};${h ? `height:${h};` : ""}`;
      });
      function buildSeats(val) {
        const n = Number(val);
        if (!n || n <= 0) {
          seats.value = [];
          return;
        }
        const arr = [];
        for (let i = 0; i < n; i++)
          arr.push(i);
        seats.value = arr;
      }
      function handleItemClick(evt) {
        emit("click", evt);
      }
      async function init() {
        isShow.value = false;
        await vue.nextTick();
        setTimeout(() => {
          calcItemSize((w, h) => {
            width.value = w;
            height.value = h;
            isShow.value = true;
          });
        }, 50);
      }
      function calcItemSize(done) {
        let isNoSupported = false;
        const cols = Math.max(1, Number(props.columns) || 1);
        let w = 100 / cols + "%";
        let h = props.square ? height.value : "";
        if (props.square || isNoSupported) {
          const inst = vue.getCurrentInstance();
          const proxy = inst == null ? void 0 : inst.proxy;
          uni.createSelectorQuery().in(proxy).select(`#${elemId}`).boundingClientRect().exec((ret) => {
            const rect = ret == null ? void 0 : ret[0];
            if (!(rect == null ? void 0 : rect.width)) {
              done(w, props.square ? "" : h);
              return;
            }
            let px = (rect.width - 1) / cols;
            px = parseInt(px * 10) / 10;
            const pxStr = `${px}px`;
            if (props.square)
              h = pxStr;
            done(w, h);
          });
        } else {
          done(w, h);
        }
      }
      vue.provide("zGrid", {
        width,
        height,
        showBorder: vue.computed(() => props.showBorder),
        borderColor: vue.computed(() => props.borderColor),
        handleItemClick
      });
      vue.watch(() => props.columns, () => init());
      vue.watch(() => props.emptyElements, (v) => buildSeats(v));
      vue.onMounted(() => {
        buildSeats(props.emptyElements);
        init();
      });
      const __returned__ = { props, emit, rootRef, elemId, width, height, isShow, seats, gridStyle, seatStyle, buildSeats, handleItemClick, init, calcItemSize };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["z-grid__wrap", [$setup.isShow ? "is-show" : "is-hidden"]])
      },
      [
        vue.createElementVNode(
          "view",
          {
            id: $setup.elemId,
            ref: "rootRef",
            class: vue.normalizeClass(["z-grid", [{ "is-border": $props.showBorder, "is-between": $props.between }]]),
            style: vue.normalizeStyle($setup.gridStyle)
          },
          [
            vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ],
          6
          /* CLASS, STYLE */
        )
      ],
      2
      /* CLASS */
    );
  }
  const __easycom_2 = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$p], ["__scopeId", "data-v-bb5d1c6f"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-grid/z-grid.vue"]]);
  const _sfc_main$p = /* @__PURE__ */ vue.defineComponent({
    __name: "gird",
    setup(__props, { expose: __expose }) {
      __expose();
      const nums = Array.from({ length: 9 });
      function onGridClick(e) {
        var _a;
        formatAppLog("log", "at pages/showcase/gird.vue:63", "grid click", (_a = e == null ? void 0 : e.detail) == null ? void 0 : _a.index);
      }
      const __returned__ = { nums, onGridClick };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    const _component_z_grid_item = resolveEasycom(vue.resolveDynamicComponent("z-grid-item"), __easycom_1$3);
    const _component_z_grid = resolveEasycom(vue.resolveDynamicComponent("z-grid"), __easycom_2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createVNode(_component_z_title, {
        title: "Grid",
        desc: "宫格组件示例（z-grid）",
        line: ""
      }),
      vue.createElementVNode("view", { class: "block" }, [
        vue.createVNode(_component_z_title, {
          title: "九宫格",
          padding: [18, 18],
          line: "",
          divider: ""
        }),
        vue.createVNode(_component_z_grid, { onClick: $setup.onGridClick }, {
          default: vue.withCtx(() => [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.nums, (_, i) => {
                return vue.openBlock(), vue.createBlock(_component_z_grid_item, {
                  key: i,
                  index: i
                }, {
                  default: vue.withCtx(() => [
                    vue.createElementVNode("view", { class: "cell" }, [
                      vue.createElementVNode("image", {
                        src: _imports_0$3,
                        class: "icon",
                        mode: "widthFix"
                      }),
                      vue.createElementVNode("text", { class: "label" }, "Grid")
                    ])
                  ]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["index"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      vue.createElementVNode("view", { class: "block" }, [
        vue.createVNode(_component_z_title, {
          title: "高度自适应",
          padding: [18, 18],
          line: "",
          divider: ""
        }),
        vue.createVNode(_component_z_grid, { square: false }, {
          default: vue.withCtx(() => [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.nums, (_, i) => {
                return vue.openBlock(), vue.createBlock(_component_z_grid_item, {
                  key: "a" + i,
                  index: i
                }, {
                  default: vue.withCtx(() => [
                    vue.createElementVNode("view", { class: "cell pad" }, [
                      vue.createElementVNode("image", {
                        src: _imports_0$3,
                        class: "icon2",
                        mode: "widthFix"
                      }),
                      vue.createElementVNode("text", { class: "label" }, "Auto")
                    ])
                  ]),
                  _: 2
                  /* DYNAMIC */
                }, 1032, ["index"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          _: 1
          /* STABLE */
        })
      ])
    ]);
  }
  const PagesShowcaseGird = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["render", _sfc_render$o], ["__scopeId", "data-v-e8ab844e"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/gird.vue"]]);
  const DEFAULT_BG = "";
  const DEFAULT_TEXT = "";
  const DEFAULT_DESC = "";
  const DEFAULT_INFO = "";
  const DEFAULT_BORDER = "";
  const _sfc_main$o = {
    __name: "z-panel",
    props: {
      // 面板数据，键名可通过 fields 属性配置
      panelData: { type: Object, default: () => ({}) },
      // 面板数据源键名（key）
      fields: { type: Object, default: () => ({}) },
      // 背景色
      background: { type: String, default: DEFAULT_BG },
      // 是否有点击效果
      highlight: { type: Boolean, default: true },
      // 内容垂直对齐：true=顶部对齐；false=居中对齐
      flexStart: { type: Boolean, default: false },
      // 图文左右排列方向
      rowReverse: { type: Boolean, default: false },
      marginTop: { type: [Number, String], default: 0 },
      marginBottom: { type: [Number, String], default: 0 },
      // 左右间距
      padding: { type: [Number, String], default: 32 },
      // header 底部分割线
      hdBorder: { type: Boolean, default: true },
      hdLeft: { type: [Number, String], default: 32 },
      hdRight: { type: [Number, String], default: 0 },
      hdBackground: { type: String, default: "#fff" },
      headSize: { type: [Number, String], default: 32 },
      headColor: { type: String, default: DEFAULT_TEXT },
      // body 分割线
      bdBorder: { type: Boolean, default: true },
      bdLeft: { type: [Number, String], default: 32 },
      bdRight: { type: [Number, String], default: 0 },
      // 图片宽高
      width: { type: [Number, String], default: 100 },
      height: { type: [Number, String], default: 100 },
      radius: { type: [Number, String], default: 0 },
      // 标题
      size: { type: [Number, String], default: 28 },
      color: { type: String, default: DEFAULT_TEXT },
      fontWeight: { type: [Number, String], default: "normal" },
      // 描述
      descSize: { type: [Number, String], default: 20 },
      descColor: { type: String, default: DEFAULT_DESC },
      // 信息
      infoSize: { type: [Number, String], default: 20 },
      infoColor: { type: String, default: DEFAULT_INFO },
      // 底部“查看更多”
      showMore: { type: Boolean, default: false },
      moreText: { type: String, default: "查看更多" },
      moreIcon: { type: Boolean, default: true },
      moreSize: { type: [Number, String], default: 26 },
      moreColor: { type: String, default: "" },
      // 边框色
      borderColor: { type: String, default: DEFAULT_BORDER },
      // 是否需要 panel 外层上下线条
      isBorder: { type: Boolean, default: true }
    },
    emits: ["click", "more"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const keyMap = vue.computed(() => {
        const f = props.fields || {};
        return {
          head: f.head || "head",
          list: f.list || "list",
          src: f.src || "src",
          title: f.title || "title",
          desc: f.desc || "desc",
          source: f.source || "source",
          time: f.time || "time",
          extra: f.extra || "extra"
        };
      });
      const head = vue.computed(() => keyMap.value.head);
      const list = vue.computed(() => keyMap.value.list);
      const src2 = vue.computed(() => keyMap.value.src);
      const title = vue.computed(() => keyMap.value.title);
      const desc = vue.computed(() => keyMap.value.desc);
      const source = vue.computed(() => keyMap.value.source);
      const time = vue.computed(() => keyMap.value.time);
      const extra = vue.computed(() => keyMap.value.extra);
      const listData = vue.computed(() => {
        const val = props.panelData || {};
        const k = list.value;
        const arr = val && Array.isArray(val[k]) ? val[k].slice() : null;
        return arr || [val];
      });
      function handleClick(index) {
        const item = listData.value[index] || {};
        emit("click", { index, ...item });
      }
      function handleMore() {
        emit("more");
      }
      const __returned__ = { DEFAULT_BG, DEFAULT_TEXT, DEFAULT_DESC, DEFAULT_INFO, DEFAULT_BORDER, props, emit, keyMap, head, list, src: src2, title, desc, source, time, extra, listData, handleClick, handleMore, computed: vue.computed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["z-panel__wrap", { "z-panel__unlined": !$props.isBorder, "z-panel__background": !$props.background }]),
        style: vue.normalizeStyle({ background: $props.background, "border-top-color": $props.borderColor, "border-bottom-color": $props.borderColor, marginTop: $props.marginTop + "rpx", marginBottom: $props.marginBottom + "rpx" })
      },
      [
        $props.panelData[$setup.head] ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: "z-panel__hd",
            style: vue.normalizeStyle({ background: $props.hdBackground, paddingLeft: $props.padding + "rpx", paddingRight: $props.padding + "rpx" })
          },
          [
            vue.createElementVNode(
              "text",
              {
                class: vue.normalizeClass({ "z-panel__title-color": !$props.headColor }),
                style: vue.normalizeStyle({ fontSize: $props.headSize + "rpx", color: $props.headColor })
              },
              vue.toDisplayString($props.panelData[$setup.head] || ""),
              7
              /* TEXT, CLASS, STYLE */
            ),
            $props.hdBorder ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                style: vue.normalizeStyle({ background: $props.borderColor, left: $props.hdLeft + "rpx", right: $props.hdRight + "rpx" }),
                class: vue.normalizeClass(["z-panel__border", { "z-panel__border-color": !$props.borderColor }])
              },
              null,
              6
              /* CLASS, STYLE */
            )) : vue.createCommentVNode("v-if", true)
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true),
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.listData, (item, index) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              class: vue.normalizeClass(["z-panel__mediabox", { "z-mediabox__center": !$props.flexStart, "z-panel__hover-weex": $props.highlight, "z-panel__mediabox-row": !$props.rowReverse, "z-panel__row-reverse": $props.rowReverse }]),
              style: vue.normalizeStyle({ paddingLeft: $props.padding + "rpx", paddingRight: $props.padding + "rpx" }),
              key: index,
              "hover-class": $props.highlight ? "z-panel__hover" : "",
              "hover-stay-time": 150,
              onClick: ($event) => $setup.handleClick(index)
            }, [
              item[$setup.src] ? (vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: 0,
                  class: vue.normalizeClass(["z-panel__mb-hd", [$props.rowReverse ? "z-panel__mb-hdright" : "z-panel__mb-hdleft"]]),
                  style: vue.normalizeStyle({ width: $props.width + "rpx", height: $props.height + "rpx" })
                },
                [
                  vue.createElementVNode("image", {
                    class: "z-panel__mb-thumb",
                    src: item[$setup.src],
                    mode: "widthFix",
                    style: vue.normalizeStyle({ width: $props.width + "rpx", height: $props.height + "rpx", borderRadius: $props.radius + "rpx" })
                  }, null, 12, ["src"])
                ],
                6
                /* CLASS, STYLE */
              )) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("view", { class: "z-panel__mb-bd" }, [
                item[$setup.title] ? (vue.openBlock(), vue.createElementBlock(
                  "text",
                  {
                    key: 0,
                    class: vue.normalizeClass(["z-panel__mb-title", { "z-panel__title-color": !$props.color }]),
                    style: vue.normalizeStyle({ color: $props.color, fontSize: $props.size + "rpx", fontWeight: $props.fontWeight })
                  },
                  vue.toDisplayString(item[$setup.title] || ""),
                  7
                  /* TEXT, CLASS, STYLE */
                )) : vue.createCommentVNode("v-if", true),
                item[$setup.desc] ? (vue.openBlock(), vue.createElementBlock(
                  "text",
                  {
                    key: 1,
                    class: vue.normalizeClass(["z-panel__mb-desc", { "z-panel__sub-color": !$props.descColor }]),
                    style: vue.normalizeStyle({ color: $props.descColor, fontSize: $props.descSize + "rpx" })
                  },
                  vue.toDisplayString(item[$setup.desc] || ""),
                  7
                  /* TEXT, CLASS, STYLE */
                )) : vue.createCommentVNode("v-if", true),
                item[$setup.source] || item[$setup.time] || item[$setup.extra] ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 2,
                  class: "z-panel__mb-info"
                }, [
                  item[$setup.source] ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 0,
                      class: vue.normalizeClass(["z-panel__info-meta", { "z-panel__info-color": !$props.infoColor }]),
                      style: vue.normalizeStyle({ color: $props.infoColor, fontSize: $props.infoSize + "rpx" })
                    },
                    vue.toDisplayString(item[$setup.source] || ""),
                    7
                    /* TEXT, CLASS, STYLE */
                  )) : vue.createCommentVNode("v-if", true),
                  item[$setup.time] ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 1,
                      class: vue.normalizeClass(["z-panel__info-meta", { "z-panel__info-color": !$props.infoColor }]),
                      style: vue.normalizeStyle({ color: $props.infoColor, fontSize: $props.infoSize + "rpx" })
                    },
                    vue.toDisplayString(item[$setup.time] || ""),
                    7
                    /* TEXT, CLASS, STYLE */
                  )) : vue.createCommentVNode("v-if", true),
                  item[$setup.extra] ? (vue.openBlock(), vue.createElementBlock(
                    "text",
                    {
                      key: 2,
                      class: vue.normalizeClass(["z-panel__info-extra", { "z-panel__info-color": !$props.infoColor, "z-panel__extra-bcolor": !$props.infoColor }]),
                      style: vue.normalizeStyle({ color: $props.infoColor, fontSize: $props.infoSize + "rpx", "border-left-color": $props.infoColor })
                    },
                    vue.toDisplayString(item[$setup.extra] || ""),
                    7
                    /* TEXT, CLASS, STYLE */
                  )) : vue.createCommentVNode("v-if", true)
                ])) : vue.createCommentVNode("v-if", true)
              ]),
              $props.bdBorder && index !== $setup.listData.length - 1 ? (vue.openBlock(), vue.createElementBlock(
                "view",
                {
                  key: 1,
                  style: vue.normalizeStyle({ background: $props.borderColor, left: $props.bdLeft + "rpx", right: $props.bdRight + "rpx" }),
                  class: vue.normalizeClass(["z-panel__border", { "z-panel__border-color": !$props.borderColor }])
                },
                null,
                6
                /* CLASS, STYLE */
              )) : vue.createCommentVNode("v-if", true)
            ], 14, ["hover-class", "onClick"]);
          }),
          128
          /* KEYED_FRAGMENT */
        )),
        $props.showMore ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "z-panel__more",
          style: vue.normalizeStyle({ paddingLeft: $props.padding + "rpx", paddingRight: $props.padding + "rpx" }),
          "hover-class": $props.highlight ? "z-panel__hover" : "",
          "hover-stay-time": 150,
          onClick: vue.withModifiers($setup.handleMore, ["stop"])
        }, [
          vue.createElementVNode("view", { class: "z-panel__more-inner" }, [
            vue.createElementVNode(
              "text",
              {
                class: vue.normalizeClass(["z-panel__more-text", { "z-panel__info-color": !$props.moreColor }]),
                style: vue.normalizeStyle({ color: $props.moreColor || $props.infoColor, fontSize: $props.moreSize + "rpx" })
              },
              vue.toDisplayString($props.moreText),
              7
              /* TEXT, CLASS, STYLE */
            ),
            $props.moreIcon ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "z-panel__more-arrow",
                style: vue.normalizeStyle({ "border-right-color": $props.moreColor || $props.infoColor, "border-bottom-color": $props.moreColor || $props.infoColor })
              },
              null,
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true)
          ]),
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["z-panel__border z-panel__more-border", { "z-panel__border-color": !$props.borderColor }]),
              style: vue.normalizeStyle({ background: $props.borderColor, left: $props.bdLeft + "rpx", right: $props.bdRight + "rpx" })
            },
            null,
            6
            /* CLASS, STYLE */
          )
        ], 12, ["hover-class"])) : vue.createCommentVNode("v-if", true),
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_0$7 = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__scopeId", "data-v-b0c3c80d"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-panel/z-panel.vue"]]);
  const _imports_0$2 = "/static/images/index/light/icon_member_3x.png";
  const _sfc_main$n = {
    __name: "panel",
    setup(__props, { expose: __expose }) {
      __expose();
      const panelData = vue.reactive({
        src: "/static/logo.png",
        title: "基础使用",
        desc: "织梦 UI 组件库：基于 uni-app 的轻量跨平台移动端组件库，适合快速搭建业务页面。"
      });
      const panelData2 = vue.reactive({
        head: "图文左右互换",
        src: "/static/logo.png",
        title: "织梦 UI 组件库",
        desc: "组件化、可复用、易扩展、低耦合，让页面搭建更高效。"
      });
      const panelData3 = vue.reactive({
        head: "织梦 UI 介绍（列表）",
        list: [
          {
            src: "/static/logo.png",
            title: "更专注业务落地",
            desc: "覆盖常用交互与展示场景，减少重复造轮子。"
          },
          {
            src: "/static/logo.png",
            title: "多端一致",
            desc: "支持 H5 / 小程序 / App，多端一致的开发体验与展示效果。"
          }
        ]
      });
      const panelData4 = vue.reactive({
        head: "设置图片大小",
        list: [
          {
            src: "/static/logo.png",
            title: "织梦 UI 组件库",
            desc: "支持自定义图片宽高与圆角。"
          },
          {
            src: "/static/logo.png",
            title: "跨平台组件库",
            desc: "统一交互与视觉，减少适配成本。"
          }
        ]
      });
      const panelData5 = vue.reactive({
        head: "附加信息",
        list: [
          {
            title: "织梦 UI 组件库",
            desc: "基于 uni-app 的轻量跨平台组件库，帮助你更快实现页面搭建。",
            source: "文档中心",
            time: "2026-01-29"
          },
          {
            title: "织梦 UI 跨平台组件库",
            desc: "组件化设计，按需引入；适配多端，减少重复开发。",
            source: "GitHub",
            time: "2026-01-29",
            extra: "MIT"
          }
        ]
      });
      const panelData6 = vue.reactive({
        head: "纯文本列表",
        list: [
          {
            title: "标题一",
            desc: "这里是描述内容，适合无图的文本信息展示。"
          },
          {
            title: "标题二",
            desc: "仍然支持点击事件，保持原版交互风格。"
          }
        ]
      });
      const panelData7 = vue.reactive({
        head: "紧凑模式",
        list: [
          {
            src: "/static/logo.png",
            title: "更小 padding",
            desc: "适合列表密度更高的页面。"
          },
          {
            src: "/static/logo.png",
            title: "保持原版样式",
            desc: "只做代码优化，不改整体风格。"
          }
        ]
      });
      const panelData8 = vue.reactive({
        head: "插槽扩展",
        src: "/static/logo.png",
        title: "在底部放操作区",
        desc: "不侵入原结构，通过 slot 扩展底部区域。"
      });
      const colors = vue.ref([
        "#181818",
        "#2D2F36",
        "#465CFF",
        "#14C184",
        "#FF8A34",
        "#FF4D4F",
        "#9B51E0",
        "#00B8D9",
        "#FFC53D",
        "#F1F3F5",
        "#8C8C8C",
        "#222222",
        "#0F172A",
        "#334155",
        "#64748B",
        "#94A3B8",
        "#E2E8F0",
        "#10B981",
        "#22C55E",
        "#06B6D4",
        "#3B82F6",
        "#6366F1",
        "#A855F7",
        "#EC4899"
      ]);
      function itemClick(e) {
        formatAppLog("log", "at pages/showcase/panel.vue:165", "panel click:", e);
        uni.showToast({
          title: (e == null ? void 0 : e.title) || "点击",
          icon: "none"
        });
      }
      function more(key) {
        uni.showToast({
          title: "查看更多：" + key,
          icon: "none"
        });
      }
      function vip() {
        uni.showToast({
          title: "织梦 UI",
          icon: "none"
        });
      }
      const __returned__ = { panelData, panelData2, panelData3, panelData4, panelData5, panelData6, panelData7, panelData8, colors, itemClick, more, vip, reactive: vue.reactive, ref: vue.ref };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_panel = resolveEasycom(vue.resolveDynamicComponent("z-panel"), __easycom_0$7);
    return vue.openBlock(), vue.createElementBlock("view", { class: "z-wrap" }, [
      vue.createElementVNode("view", { class: "z-page__hd" }, [
        vue.createElementVNode("view", {
          class: "z-page__title z-align__center",
          onClick: $setup.vip
        }, [
          vue.createTextVNode(" Panel "),
          vue.createElementVNode("image", {
            class: "z-title__icon",
            src: _imports_0$2,
            mode: "aspectFit"
          })
        ]),
        vue.createElementVNode("view", { class: "z-page__desc" }, "Panel 面板，常用的布局组件。")
      ]),
      vue.createElementVNode("view", { class: "z-page__bd" }, [
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData,
          radius: "24",
          fontWeight: "600"
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData2,
          marginTop: 24,
          rowReverse: "",
          size: 28,
          descSize: 20
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData3,
          marginTop: 24,
          showMore: "",
          onMore: _cache[0] || (_cache[0] = ($event) => $setup.more("intro")),
          onClick: $setup.itemClick
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData4,
          marginTop: 24,
          width: 88,
          height: 88,
          radius: "16"
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData5,
          marginTop: 24,
          padding: 32,
          infoSize: 24,
          descSize: 20,
          showMore: "",
          moreText: "查看更多",
          onMore: _cache[1] || (_cache[1] = ($event) => $setup.more("news")),
          onClick: $setup.itemClick
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData6,
          marginTop: 24,
          width: 0,
          height: 0,
          padding: 32,
          descSize: 20,
          onClick: $setup.itemClick
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData7,
          marginTop: 24,
          padding: 24,
          headSize: 28,
          size: 28,
          descSize: 20,
          bdBorder: true,
          hdBorder: true,
          onClick: $setup.itemClick
        }, null, 8, ["panelData"]),
        vue.createVNode(_component_z_panel, {
          panelData: $setup.panelData8,
          marginTop: 24,
          padding: 32,
          onClick: $setup.itemClick
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "z-panel__actions" }, [
              vue.createElementVNode("view", {
                class: "z-act",
                onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => $setup.more("doc"), ["stop"]))
              }, "查看文档"),
              vue.createElementVNode("view", {
                class: "z-act z-act--ghost",
                onClick: _cache[3] || (_cache[3] = vue.withModifiers(($event) => $setup.more("github"), ["stop"]))
              }, "GitHub")
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["panelData"]),
        vue.createElementVNode("view", { class: "z-palette" }, [
          vue.createElementVNode("view", { class: "z-palette__title" }, "更多颜色"),
          vue.createElementVNode("view", { class: "z-palette__row" }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.colors, (c, i) => {
                return vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: i,
                    class: "z-palette__item",
                    style: vue.normalizeStyle({ background: c })
                  },
                  null,
                  4
                  /* STYLE */
                );
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])
      ])
    ]);
  }
  const PagesShowcasePanel = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__scopeId", "data-v-005c2359"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/panel.vue"]]);
  const _sfc_main$m = /* @__PURE__ */ vue.defineComponent({
    __name: "z-order-card",
    props: {
      title: { type: String, required: true },
      status: { type: String, required: false, default: "" },
      statusColor: { type: String, required: false, default: "" },
      amount: { type: String, required: false, default: "" },
      sub: { type: String, required: false, default: "" },
      statusType: { type: String, required: false, default: "pending_ship" },
      autoTag: { type: Boolean, required: false, default: true },
      tag: { type: String, required: false, default: "" },
      tagBg: { type: String, required: false, default: "" },
      tagColor: { type: String, required: false, default: "" },
      tagBorder: { type: String, required: false, default: "" },
      rows: { type: Array, required: true },
      actions: { type: Array, required: false, default: () => [] },
      divider: { type: Boolean, required: false, default: true },
      rowDivider: { type: Boolean, required: false, default: true },
      dense: { type: Boolean, required: false, default: true },
      outlined: { type: Boolean, required: false, default: true },
      soft: { type: Boolean, required: false, default: false },
      dividerInset: { type: Number, required: false, default: 0 }
    },
    emits: ["action"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const STATUS_STYLE = {
        pending_pay: { text: "待付款", color: "#B45309", bg: "rgba(245,158,11,0.12)", bd: "rgba(245,158,11,0.22)" },
        pending_ship: { text: "待发货", color: "#1D4ED8", bg: "rgba(59,130,246,0.10)", bd: "rgba(59,130,246,0.18)" },
        shipping: { text: "已发货", color: "#6D28D9", bg: "rgba(124,58,237,0.10)", bd: "rgba(124,58,237,0.18)" },
        pending_receive: { text: "待收货", color: "#0E7490", bg: "rgba(6,182,212,0.10)", bd: "rgba(6,182,212,0.18)" },
        done: { text: "已完成", color: "#15803D", bg: "rgba(34,197,94,0.10)", bd: "rgba(34,197,94,0.18)" },
        refund: { text: "售后中", color: "#B91C1C", bg: "rgba(239,68,68,0.10)", bd: "rgba(239,68,68,0.18)" },
        closed: { text: "已关闭", color: "rgba(17,24,39,0.65)", bg: "rgba(17,24,39,0.06)", bd: "rgba(17,24,39,0.10)" }
      };
      const statusPreset = vue.computed(() => STATUS_STYLE[props.statusType] || STATUS_STYLE.pending_ship);
      const tagText = vue.computed(() => {
        if (props.tag)
          return props.tag;
        return props.autoTag ? statusPreset.value.text : "";
      });
      const tagStyle = vue.computed(() => ({
        backgroundColor: props.tagBg || statusPreset.value.bg,
        color: props.tagColor || statusPreset.value.color,
        borderColor: props.tagBorder || statusPreset.value.bd
      }));
      const dividerStyle = vue.computed(() => ({
        marginLeft: `${props.dividerInset}rpx`,
        marginRight: `${props.dividerInset}rpx`
      }));
      const rowLineStyle = vue.computed(() => ({
        left: `${props.dividerInset}rpx`,
        right: `${props.dividerInset}rpx`
      }));
      function onAction(index) {
        const a = props.actions[index];
        if (!a || a.disabled)
          return;
        emit("action", { index, item: a });
      }
      const __returned__ = { props, emit, STATUS_STYLE, statusPreset, tagText, tagStyle, dividerStyle, rowLineStyle, onAction };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["z-oc", [$props.dense ? "is-dense" : "", $props.outlined ? "is-outlined" : "", $props.soft ? "is-soft" : ""]])
      },
      [
        vue.createElementVNode("view", { class: "z-oc__hd" }, [
          vue.createElementVNode("view", { class: "z-oc__hd-left" }, [
            $setup.tagText ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "z-oc__tag",
                style: vue.normalizeStyle($setup.tagStyle)
              },
              [
                vue.createElementVNode(
                  "text",
                  { class: "z-oc__tagtext" },
                  vue.toDisplayString($setup.tagText),
                  1
                  /* TEXT */
                )
              ],
              4
              /* STYLE */
            )) : vue.createCommentVNode("v-if", true),
            vue.createElementVNode(
              "text",
              { class: "z-oc__title" },
              vue.toDisplayString($props.title),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "z-oc__hd-right" }, [
            $props.status ? (vue.openBlock(), vue.createElementBlock(
              "text",
              {
                key: 0,
                class: "z-oc__status",
                style: vue.normalizeStyle({ color: $props.statusColor || $setup.statusPreset.color })
              },
              vue.toDisplayString($props.status),
              5
              /* TEXT, STYLE */
            )) : vue.createCommentVNode("v-if", true),
            $props.amount ? (vue.openBlock(), vue.createElementBlock(
              "text",
              {
                key: 1,
                class: "z-oc__amount"
              },
              vue.toDisplayString($props.amount),
              1
              /* TEXT */
            )) : vue.createCommentVNode("v-if", true)
          ])
        ]),
        $props.sub ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "z-oc__sub"
        }, [
          vue.createElementVNode(
            "text",
            { class: "z-oc__subtext" },
            vue.toDisplayString($props.sub),
            1
            /* TEXT */
          )
        ])) : vue.createCommentVNode("v-if", true),
        $props.divider ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 1,
            class: "z-oc__line",
            style: vue.normalizeStyle($setup.dividerStyle)
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("view", { class: "z-oc__bd" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($props.rows, (row, idx) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: idx,
                class: "z-oc__row"
              }, [
                vue.createElementVNode("view", { class: "z-oc__row-left" }, [
                  row.icon ? (vue.openBlock(), vue.createElementBlock("image", {
                    key: 0,
                    class: "z-oc__icon",
                    src: row.icon,
                    mode: "aspectFit"
                  }, null, 8, ["src"])) : vue.createCommentVNode("v-if", true),
                  vue.createElementVNode(
                    "text",
                    { class: "z-oc__label" },
                    vue.toDisplayString(row.label),
                    1
                    /* TEXT */
                  )
                ]),
                vue.createElementVNode(
                  "text",
                  {
                    class: vue.normalizeClass(["z-oc__value", [row.muted ? "is-muted" : "", row.emph ? "is-emph" : ""]])
                  },
                  vue.toDisplayString(row.value),
                  3
                  /* TEXT, CLASS */
                ),
                $props.rowDivider && idx !== $props.rows.length - 1 ? (vue.openBlock(), vue.createElementBlock(
                  "view",
                  {
                    key: 0,
                    class: "z-oc__rowline",
                    style: vue.normalizeStyle($setup.rowLineStyle)
                  },
                  null,
                  4
                  /* STYLE */
                )) : vue.createCommentVNode("v-if", true)
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        $props.divider && $props.actions.length ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 2,
            class: "z-oc__line",
            style: vue.normalizeStyle($setup.dividerStyle)
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true),
        $props.actions.length ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 3,
          class: "z-oc__ft"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($props.actions, (a, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: i,
                class: vue.normalizeClass(["z-oc__btn", [a.type ? "is-" + a.type : "is-ghost", a.disabled ? "is-disabled" : ""]]),
                "hover-class": a.disabled ? "" : "is-press",
                "hover-stay-time": "80",
                onClick: ($event) => $setup.onAction(i)
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "z-oc__btntext" },
                  vue.toDisplayString(a.text),
                  1
                  /* TEXT */
                )
              ], 10, ["hover-class", "onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true)
      ],
      2
      /* CLASS */
    );
  }
  const __easycom_0$6 = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-25888b98"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-order-card/z-order-card.vue"]]);
  const _sfc_main$l = /* @__PURE__ */ vue.defineComponent({
    __name: "order_panels",
    setup(__props, { expose: __expose }) {
      __expose();
      function onAction(which, e) {
        formatAppLog("log", "at pages/showcase/order_panels.vue:116", "action", which, e);
      }
      const I = {
        pay: "/static/icons/pay.png",
        ship: "/static/icons/truck.png",
        addr: "/static/icons/location.png",
        time: "/static/icons/time.png",
        coupon: "/static/icons/coupon.png",
        store: "/static/icons/store.png"
      };
      const orderA = [
        { label: "商品", value: "奶香燕麦饼干*2", icon: I.coupon },
        { label: "配送", value: "同城速达", icon: I.ship },
        { label: "地址", value: "东京·新宿区（已隐藏）", icon: I.addr, muted: true },
        { label: "优惠", value: "-￥10", icon: I.coupon, emph: true },
        { label: "支付", value: "微信支付", icon: I.pay }
      ];
      const orderB = [
        { label: "规格", value: "白色 / L", icon: I.coupon },
        { label: "运费", value: "包邮", icon: I.ship },
        { label: "发货", value: "今日 16:20", icon: I.time },
        { label: "收货", value: "智能柜 / 可改地址", icon: I.addr, muted: true }
      ];
      const orderC = [
        { label: "订单号", value: "20260129-88012", muted: true },
        { label: "支付方式", value: "余额支付" },
        { label: "配送方式", value: "自提" },
        { label: "备注", value: "少冰 · 少糖", muted: true }
      ];
      const orderD = [
        { label: "原因", value: "尺码不合适", icon: I.coupon },
        { label: "状态", value: "平台介入处理中", icon: I.time, emph: true },
        { label: "退款金额", value: "￥268.00", icon: I.pay, emph: true }
      ];
      const orderE = [
        { label: "门店", value: "涩谷店", icon: I.store },
        { label: "取货时间", value: "今日 18:00-20:00", icon: I.time },
        { label: "联系人", value: "Star（尾号 0020）", icon: I.addr, muted: true }
      ];
      const __returned__ = { onAction, I, orderA, orderB, orderC, orderD, orderE };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_order_card = resolveEasycom(vue.resolveDynamicComponent("z-order-card"), __easycom_0$6);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "gap" }),
      vue.createVNode(_component_z_order_card, {
        tag: "待付款",
        tagBg: "#D97706",
        tagColor: "#ffffff",
        title: "订单号 20260130-1048",
        status: "剩余 14:32",
        statusColor: "#D97706",
        amount: "￥129.00",
        rows: $setup.orderA,
        actions: [
          { text: "取消订单", type: "ghost" },
          { text: "去支付", type: "primary" }
        ],
        divider: "",
        rowDivider: "",
        dense: "",
        outlined: "",
        onAction: _cache[0] || (_cache[0] = ($event) => $setup.onAction("A", $event))
      }),
      vue.createElementVNode("view", { class: "gap" }),
      vue.createVNode(_component_z_order_card, {
        tag: "已发货",
        title: "春季新款 · 速干T恤",
        status: "预计 2-3 天送达",
        statusColor: "rgba(17,24,39,0.70)",
        amount: "￥89.00",
        rows: $setup.orderB,
        actions: [
          { text: "查看物流", type: "primary" },
          { text: "联系客服", type: "ghost" }
        ],
        divider: "",
        rowDivider: false,
        dense: "",
        outlined: "",
        onAction: _cache[1] || (_cache[1] = ($event) => $setup.onAction("B", $event))
      }),
      vue.createElementVNode("view", { class: "gap" }),
      vue.createVNode(_component_z_order_card, {
        tag: "已完成",
        title: "订单已完成",
        status: "2026-01-29 21:18",
        amount: "￥39.90",
        rows: $setup.orderC,
        actions: [
          { text: "再来一单", type: "primary" },
          { text: "开发票", type: "ghost" }
        ],
        divider: "",
        rowDivider: "",
        dense: "",
        outlined: "",
        onAction: _cache[2] || (_cache[2] = ($event) => $setup.onAction("C", $event))
      }),
      vue.createElementVNode("view", { class: "gap" }),
      vue.createVNode(_component_z_order_card, {
        tag: "售后中",
        title: "退款申请已提交",
        status: "等待商家处理",
        statusColor: "#EF4444",
        amount: "￥268.00",
        rows: $setup.orderD,
        actions: [
          { text: "撤销申请", type: "danger" },
          { text: "查看进度", type: "primary" }
        ],
        divider: "",
        rowDivider: "",
        dense: "",
        outlined: "",
        onAction: _cache[3] || (_cache[3] = ($event) => $setup.onAction("D", $event))
      }),
      vue.createElementVNode("view", { class: "gap" }),
      vue.createVNode(_component_z_order_card, {
        tag: "已签收",
        title: "到店自提 · 取货码 8842",
        status: "今日 18:22",
        amount: "￥58.00",
        rows: $setup.orderE,
        actions: [
          { text: "评价", type: "primary" },
          { text: "售后", type: "ghost" }
        ],
        divider: "",
        rowDivider: "",
        dense: "",
        outlined: "",
        soft: "",
        onAction: _cache[4] || (_cache[4] = ($event) => $setup.onAction("E", $event))
      }),
      vue.createElementVNode("view", { class: "gap" })
    ]);
  }
  const PagesShowcaseOrderPanels = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__scopeId", "data-v-cfc515f6"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/order_panels.vue"]]);
  const _sfc_main$k = /* @__PURE__ */ Object.assign({ name: "z-list" }, {
    __name: "z-list",
    props: {
      /** list margin-top（rpx） */
      marginTop: { type: [Number, String], default: 0 },
      /** title */
      title: { type: String, default: "" },
      titleColor: { type: String, default: "#7F7F7F" },
      titleSize: { type: [Number, String], default: 28 },
      /** title padding: [top,right,bottom,left] */
      titlePadding: { type: Array, default: () => ["32rpx", "32rpx", "20rpx", "32rpx"] },
      titleBackground: { type: String, default: "transparent" },
      /** footer */
      footer: { type: String, default: "" },
      footerColor: { type: String, default: "#7F7F7F" },
      footerSize: { type: [Number, String], default: 28 },
      footerPadding: { type: Array, default: () => ["20rpx", "32rpx", "0", "32rpx"] },
      /** list borders */
      topBorder: { type: Boolean, default: true },
      bottomBorder: { type: Boolean, default: false },
      borderColor: {
        type: String,
        default: ""
      },
      topLeft: { type: [Number, String], default: 0 },
      topRight: { type: [Number, String], default: 0 },
      bottomLeft: { type: [Number, String], default: 0 },
      bottomRight: { type: [Number, String], default: 0 },
      /** items mode: render cells automatically */
      items: { type: Array, default: () => [] },
      /** defaults for cell (when item doesn't provide) */
      cellPadding: { type: Array, default: () => [] },
      // [] -> use default ['32rpx','32rpx']
      cellBackground: { type: String, default: "" },
      // '' -> use CSS var default
      cellHighlight: { type: Boolean, default: true },
      cellArrowColor: { type: String, default: "" },
      cellBorderColor: { type: String, default: "" },
      cellBottomLeft: { type: [Number, String], default: -1 }
      // -1 -> default 32
    },
    emits: ["cellClick", "click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit = __emit;
      const props = __props;
      function toRpx(v) {
        if (v == null || v === "")
          return "0";
        if (typeof v === "number")
          return `${v}rpx`;
        const s = String(v).trim();
        if (/(rpx|px|rem|em|vh|vw|%)$/.test(s))
          return s;
        if (/^-?\d+(\.\d+)?$/.test(s))
          return `${s}rpx`;
        return s;
      }
      function normalizePad(arr, fallback) {
        const a = Array.isArray(arr) && arr.length ? arr : fallback;
        const top = a[0] ?? 0;
        const right = a[1] ?? 0;
        const bottom = a[2] ?? a[0] ?? 0;
        const left = a[3] ?? a[1] ?? 0;
        return { top: top || 0, right: right || 0, bottom: bottom || 0, left: left || 0 };
      }
      const titlePad = vue.computed(() => normalizePad(props.titlePadding, ["32rpx", "32rpx", "20rpx", "32rpx"]));
      const footerPad = vue.computed(() => normalizePad(props.footerPadding, ["20rpx", "32rpx", "0", "32rpx"]));
      function getPadding(it) {
        const p = it == null ? void 0 : it.padding;
        if (Array.isArray(p) && p.length)
          return p;
        if (Array.isArray(props.cellPadding) && props.cellPadding.length)
          return props.cellPadding;
        return ["32rpx", "32rpx"];
      }
      function getBackground(it) {
        const nvDefault = "";
        const bg = it == null ? void 0 : it.background;
        if (bg !== void 0 && bg !== null && String(bg).length)
          return bg;
        if (props.cellBackground)
          return props.cellBackground;
        return nvDefault;
      }
      function getHighlight(it) {
        return (it == null ? void 0 : it.highlight) !== void 0 ? !!it.highlight : props.cellHighlight;
      }
      function getArrowColor(it) {
        return (it == null ? void 0 : it.arrowColor) || props.cellArrowColor || "#B2B2B2";
      }
      function getBorderColor(it) {
        return (it == null ? void 0 : it.borderColor) || props.cellBorderColor || "";
      }
      function getBottomLeft(it) {
        const left = it == null ? void 0 : it.bottomLeft;
        if (left !== void 0 && left !== null) {
          if (left === -1)
            return 32;
          return left;
        }
        if (props.cellBottomLeft === -1)
          return 32;
        return props.cellBottomLeft;
      }
      function getBottomBorder(it, idx) {
        if ((it == null ? void 0 : it.bottomBorder) !== void 0)
          return !!it.bottomBorder;
        return idx < props.items.length - 1;
      }
      function cellInlineStyle(it) {
        const pad = normalizePad(getPadding(it), ["32rpx", "32rpx"]);
        const bg = getBackground(it);
        return {
          paddingTop: pad.top || 0,
          paddingRight: pad.right || 0,
          paddingBottom: pad.bottom || pad.top || 0,
          paddingLeft: pad.left || pad.right || 0,
          background: bg || void 0,
          marginTop: toRpx((it == null ? void 0 : it.marginTop) ?? 0),
          marginBottom: toRpx((it == null ? void 0 : it.marginBottom) ?? 0),
          borderRadius: (it == null ? void 0 : it.radius) ?? "0"
        };
      }
      function onTap(it, idx) {
        if (it == null ? void 0 : it.disabled)
          return;
        const payload = { item: it, index: idx };
        emit("cellClick", payload);
        emit("click", payload);
      }
      function isDotBadge(it) {
        return (it == null ? void 0 : it.badge) === true || (it == null ? void 0 : it.badge) === "dot";
      }
      function badgeText(it) {
        if (isDotBadge(it))
          return "";
        return String(it.badge);
      }
      function isCircleBadge(it) {
        const t = badgeText(it);
        return t.length === 1;
      }
      const __returned__ = { emit, props, toRpx, normalizePad, titlePad, footerPad, getPadding, getBackground, getHighlight, getArrowColor, getBorderColor, getBottomLeft, getBottomBorder, cellInlineStyle, onTap, isDotBadge, badgeText, isCircleBadge, computed: vue.computed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "z-list__wrap",
        style: vue.normalizeStyle({ marginTop: $setup.toRpx($props.marginTop) })
      },
      [
        $props.title ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: "z-list__title",
            style: vue.normalizeStyle({
              paddingTop: $setup.titlePad.top,
              paddingRight: $setup.titlePad.right,
              paddingBottom: $setup.titlePad.bottom,
              paddingLeft: $setup.titlePad.left,
              background: $props.titleBackground
            })
          },
          [
            vue.createElementVNode(
              "text",
              {
                style: vue.normalizeStyle({ color: $props.titleColor, fontSize: $setup.toRpx($props.titleSize) })
              },
              vue.toDisplayString($props.title),
              5
              /* TEXT, STYLE */
            )
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("view", { class: "z-list__container" }, [
          $props.topBorder ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: vue.normalizeClass(["z-list__border-top", { "z-list__border-default": !$props.borderColor }]),
              style: vue.normalizeStyle({ background: $props.borderColor || void 0, left: $setup.toRpx($props.topLeft), right: $setup.toRpx($props.topRight) })
            },
            null,
            6
            /* CLASS, STYLE */
          )) : vue.createCommentVNode("v-if", true),
          $props.items && $props.items.length ? (vue.openBlock(), vue.createElementBlock("view", { key: 1 }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($props.items, (it, idx) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: it.key ?? it.id ?? idx,
                  class: vue.normalizeClass(["z-cell", {
                    "z-cell--press": $setup.getHighlight(it),
                    "z-cell--bg-default": !$setup.getBackground(it)
                  }]),
                  style: vue.normalizeStyle($setup.cellInlineStyle(it)),
                  onClick: ($event) => $setup.onTap(it, idx)
                }, [
                  !!it.topBorder ? (vue.openBlock(), vue.createElementBlock(
                    "view",
                    {
                      key: 0,
                      class: vue.normalizeClass(["z-cell__border-top", { "z-list__border-default": !$setup.getBorderColor(it) }]),
                      style: vue.normalizeStyle({ background: $setup.getBorderColor(it) || void 0, left: $setup.toRpx(it.topLeft ?? 0), right: $setup.toRpx(it.topRight ?? 0) })
                    },
                    null,
                    6
                    /* CLASS, STYLE */
                  )) : vue.createCommentVNode("v-if", true),
                  $setup.getBottomBorder(it, idx) ? (vue.openBlock(), vue.createElementBlock(
                    "view",
                    {
                      key: 1,
                      class: vue.normalizeClass(["z-cell__border-bottom", { "z-list__border-default": !$setup.getBorderColor(it) }]),
                      style: vue.normalizeStyle({ background: $setup.getBorderColor(it) || void 0, left: $setup.toRpx($setup.getBottomLeft(it)), right: $setup.toRpx(it.bottomRight ?? 0) })
                    },
                    null,
                    6
                    /* CLASS, STYLE */
                  )) : vue.createCommentVNode("v-if", true),
                  vue.renderSlot(_ctx.$slots, "cell", {
                    item: it,
                    index: idx
                  }, () => [
                    vue.createElementVNode("view", { class: "z-cell__left" }, [
                      it.icon ? (vue.openBlock(), vue.createElementBlock("image", {
                        key: 0,
                        class: "z-cell__icon",
                        src: it.icon,
                        mode: "widthFix"
                      }, null, 8, ["src"])) : vue.createCommentVNode("v-if", true),
                      vue.createElementVNode("view", { class: "z-cell__texts" }, [
                        vue.createElementVNode(
                          "text",
                          { class: "z-cell__title" },
                          vue.toDisplayString(it.title ?? ""),
                          1
                          /* TEXT */
                        ),
                        it.desc ? (vue.openBlock(), vue.createElementBlock(
                          "text",
                          {
                            key: 0,
                            class: "z-cell__desc"
                          },
                          vue.toDisplayString(it.desc),
                          1
                          /* TEXT */
                        )) : vue.createCommentVNode("v-if", true)
                      ])
                    ]),
                    vue.createElementVNode("view", { class: "z-cell__right" }, [
                      it.rightText ? (vue.openBlock(), vue.createElementBlock(
                        "text",
                        {
                          key: 0,
                          class: "z-cell__right-text"
                        },
                        vue.toDisplayString(it.rightText),
                        1
                        /* TEXT */
                      )) : vue.createCommentVNode("v-if", true),
                      it.badge !== void 0 && it.badge !== null && String(it.badge).length ? (vue.openBlock(), vue.createElementBlock(
                        "view",
                        {
                          key: 1,
                          class: vue.normalizeClass(["z-badge", { "z-badge--dot": $setup.isDotBadge(it), "z-badge--circle": $setup.isCircleBadge(it) }])
                        },
                        [
                          vue.createElementVNode(
                            "text",
                            { class: "z-badge__text" },
                            vue.toDisplayString($setup.badgeText(it)),
                            1
                            /* TEXT */
                          )
                        ],
                        2
                        /* CLASS */
                      )) : vue.createCommentVNode("v-if", true),
                      !!it.arrow ? (vue.openBlock(), vue.createElementBlock(
                        "view",
                        {
                          key: 2,
                          class: "z-cell__arrow",
                          style: vue.normalizeStyle({ borderColor: $setup.getArrowColor(it) })
                        },
                        null,
                        4
                        /* STYLE */
                      )) : vue.createCommentVNode("v-if", true)
                    ])
                  ], true)
                ], 14, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])) : vue.renderSlot(_ctx.$slots, "default", { key: 2 }, void 0, true)
        ]),
        $props.footer ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 1,
            class: "z-list__footer",
            style: vue.normalizeStyle({
              paddingTop: $setup.footerPad.top,
              paddingRight: $setup.footerPad.right,
              paddingBottom: $setup.footerPad.bottom,
              paddingLeft: $setup.footerPad.left
            })
          },
          [
            vue.createElementVNode(
              "text",
              {
                style: vue.normalizeStyle({ color: $props.footerColor, fontSize: $setup.toRpx($props.footerSize) })
              },
              vue.toDisplayString($props.footer),
              5
              /* TEXT, STYLE */
            )
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_0$5 = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__scopeId", "data-v-0ef70c8f"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-list/z-list.vue"]]);
  const _sfc_main$j = {
    __name: "list",
    setup(__props, { expose: __expose }) {
      __expose();
      const basic = vue.ref([
        { title: "标题文字" },
        { title: "标题文字", desc: "说明文字" },
        { title: "标题文字", arrow: true },
        { title: "标题文字", rightText: "说明文字", arrow: true },
        { title: "标题文字", badge: "1", arrow: true, bottomLeft: 0 }
      ]);
      const withTitle = vue.ref([
        { title: "无点击效果", highlight: false },
        { title: "禁用项", disabled: true, arrow: true }
      ]);
      const rich = vue.ref([
        { title: "带图标", icon: "/static/logo.png" },
        { title: "带图标 + 说明", icon: "/static/logo.png", rightText: "说明文字" },
        { title: "消息", icon: "/static/logo.png", badge: "9", arrow: true },
        { title: "小红点", icon: "/static/logo.png", badge: "dot", arrow: true }
      ]);
      function onCellClick(e) {
      }
      const __returned__ = { basic, withTitle, rich, onCellClick, ref: vue.ref };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_list = resolveEasycom(vue.resolveDynamicComponent("z-list"), __easycom_0$5);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page-wrap" }, [
      vue.createElementVNode("view", { class: "page-header" }, [
        vue.createElementVNode("view", { class: "page-title" }, "ZList"),
        vue.createElementVNode("view", { class: "page-desc" }, "单组件列表：只传 items，不用再写 cell 组件。")
      ]),
      vue.createElementVNode("view", { class: "page-body" }, [
        vue.createElementVNode("view", { class: "section-title" }, "基础"),
        vue.createVNode(_component_z_list, {
          items: $setup.basic,
          onCellClick: $setup.onCellClick
        }, null, 8, ["items"]),
        vue.createElementVNode("view", { class: "section-title" }, "带标题 / 底部"),
        vue.createVNode(_component_z_list, {
          title: "带标题的列表",
          footer: "底部说明文字",
          "bottom-border": true,
          items: $setup.withTitle
        }, null, 8, ["items"]),
        vue.createElementVNode("view", { class: "section-title" }, "图标 / 右侧文字 / 角标 / 箭头"),
        vue.createVNode(_component_z_list, {
          items: $setup.rich,
          onCellClick: $setup.onCellClick
        }, null, 8, ["items"])
      ])
    ]);
  }
  const PagesShowcaseList = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/list.vue"]]);
  const _sfc_main$i = {
    __name: "z-card",
    props: {
      /** card margin: [top, right, bottom, left] */
      margin: { type: Array, default: () => ["0", "0"] },
      /** header padding: [top, right, bottom, left] */
      padding: { type: Array, default: () => ["20rpx", "20rpx"] },
      full: { type: Boolean, default: false },
      /** full 模式下，突破父级 padding 的偏移量（如父级 padding: 20px，则设为 '20px'） */
      fullOffset: { type: String, default: "0" },
      background: { type: String, default: "#fff" },
      headerBackground: { type: String, default: "#fff" },
      radius: { type: String, default: "16rpx" },
      /** nvue box shadow */
      shadow: { type: String, default: "0 2rpx 4rpx 0 rgba(2, 4, 38, 0.05)" },
      showBorder: { type: Boolean, default: false },
      borderColor: { type: String, default: "#E5E7EB" },
      headerLine: { type: Boolean, default: true },
      footerLine: { type: Boolean, default: false },
      /** nvue divider color */
      lineColor: { type: String, default: "#E5E7EB" },
      src: { type: String, default: "" },
      /** big cover image */
      cover: { type: String, default: "" },
      /** cover placement: top | afterHeader | bottom */
      coverPlacement: { type: String, default: "afterHeader" },
      /** cover height */
      coverHeight: { type: [Number, String], default: 320 },
      /** cover image mode */
      coverMode: { type: String, default: "aspectFill" },
      /** cover overlay title */
      coverOverlayText: { type: String, default: "" },
      /** cover overlay subtitle */
      coverOverlaySubtext: { type: String, default: "" },
      /** cover overlay height */
      coverOverlayHeight: { type: [Number, String], default: 120 },
      /** cover overlay padding */
      coverOverlayPadding: { type: [Number, String], default: 24 },
      /** cover overlay align: left | center | right */
      coverOverlayAlign: { type: String, default: "left" },
      /** cover overlay background: css color or gradient */
      coverOverlayBg: { type: String, default: "linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,0))" },
      /** cover overlay title color */
      coverOverlayTextColor: { type: String, default: "#fff" },
      /** cover overlay subtitle color */
      coverOverlaySubtextColor: { type: String, default: "rgba(255,255,255,0.85)" },
      width: { type: [Number, String], default: 64 },
      height: { type: [Number, String], default: 64 },
      imageRadius: { type: String, default: "8rpx" },
      title: { type: String, default: "" },
      size: { type: [Number, String], default: 30 },
      color: { type: String, default: "#7F7F7F" },
      tag: { type: String, default: "" },
      tagSize: { type: [Number, String], default: 24 },
      tagColor: { type: String, default: "#b2b2b2" },
      index: { type: Number, default: 0 }
    },
    emits: ["click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit = __emit;
      const props = __props;
      const isNvue = () => {
        let v = false;
        return v;
      };
      const slots = vue.useSlots();
      const hasCoverOverlay = vue.computed(() => {
        return !!(slots["cover-overlay"] || props.coverOverlayText || props.coverOverlaySubtext);
      });
      const coverOverlayStyle = vue.computed(() => {
        const bg = (props.coverOverlayBg || "").trim();
        const isGradient = bg.startsWith("linear-gradient");
        return {
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: toUnit(props.coverOverlayHeight, "rpx"),
          display: "flex",
          alignItems: "flex-end",
          pointerEvents: "none",
          backgroundImage: isGradient ? bg : "none",
          backgroundColor: isGradient ? "transparent" : bg || "rgba(0,0,0,.55)"
        };
      });
      const coverOverlayInnerStyle = vue.computed(() => ({
        paddingLeft: toUnit(props.coverOverlayPadding, "rpx"),
        paddingRight: toUnit(props.coverOverlayPadding, "rpx"),
        paddingBottom: toUnit(props.coverOverlayPadding, "rpx"),
        textAlign: props.coverOverlayAlign
      }));
      const coverOverlayTextStyle = vue.computed(() => ({
        color: props.coverOverlayTextColor,
        fontSize: "30rpx",
        fontWeight: 600
      }));
      const coverOverlaySubtextStyle = vue.computed(() => ({
        marginTop: "8rpx",
        color: props.coverOverlaySubtextColor,
        fontSize: "24rpx",
        marginLeft: "20rpx"
      }));
      function normalizeBox(arr, fallback = ["0", "0", "0", "0"]) {
        if (!Array.isArray(arr) || arr.length === 0)
          return fallback;
        const a = arr.map((v) => v == null || v === "" ? null : String(v));
        if (a.length === 1)
          return [a[0] ?? fallback[0], a[0] ?? fallback[1], a[0] ?? fallback[2], a[0] ?? fallback[3]];
        if (a.length === 2)
          return [a[0] ?? fallback[0], a[1] ?? fallback[1], a[0] ?? fallback[2], a[1] ?? fallback[3]];
        if (a.length === 3)
          return [a[0] ?? fallback[0], a[1] ?? fallback[1], a[2] ?? fallback[2], a[1] ?? fallback[3]];
        return [
          a[0] ?? fallback[0],
          a[1] ?? fallback[1],
          a[2] ?? fallback[2],
          a[3] ?? fallback[3]
        ];
      }
      function toUnit(v, unit = "rpx") {
        if (v == null)
          return `0${unit}`;
        const s = String(v).trim();
        if (s === "")
          return `0${unit}`;
        if (/[a-z%]+$/i.test(s))
          return s;
        if (/^-?\d+(\.\d+)?$/.test(s))
          return `${s}${unit}`;
        return s;
      }
      const margin4 = vue.computed(() => normalizeBox(props.margin, ["0", "0", "0", "0"]));
      const padding4 = vue.computed(() => normalizeBox(props.padding, ["20rpx", "20rpx", "20rpx", "20rpx"]));
      const cardRadius = vue.computed(() => props.full ? "0" : props.radius);
      const wrapStyle = vue.computed(() => {
        const [mt, mr, mb, ml] = margin4.value;
        const radius = cardRadius.value;
        const style = {
          marginTop: mt || 0,
          marginBottom: mb || mt || 0,
          marginLeft: ml || mr || 0,
          marginRight: mr || 0,
          background: props.background,
          borderRadius: radius,
          boxSizing: "border-box",
          // share radius to pseudo elements
          "--z-card-radius": radius,
          "--z-card-border": isNvue ? props.borderColor : "var(--z-color-border, #EEEEEE)",
          "--z-card-divider": isNvue ? props.lineColor : "var(--z-color-border, #EEEEEE)",
          boxShadow: props.showBorder ? "none" : props.shadow,
          borderColor: isNvue ? props.borderColor : "transparent"
        };
        if (props.full) {
          const offset = props.fullOffset || "0";
          const negativeOffset = offset === "0" ? 0 : `-${offset}`;
          Object.assign(style, {
            marginLeft: negativeOffset,
            marginRight: negativeOffset,
            borderRadius: 0
          });
        }
        return style;
      });
      const headerStyle = vue.computed(() => {
        const [pt, pr, pb, pl] = padding4.value;
        const topRadius = props.cover && props.coverPlacement === "top" ? "0" : cardRadius.value;
        return {
          background: props.headerBackground,
          paddingTop: pt || 0,
          paddingRight: pr || 0,
          paddingBottom: pb || pt || 0,
          paddingLeft: pl || pr || 0,
          borderTopLeftRadius: topRadius,
          borderTopRightRadius: topRadius,
          borderBottomColor: isNvue && props.headerLine ? props.lineColor : "transparent"
        };
      });
      const footerStyle = vue.computed(() => {
        const bottomRadius = props.cover && props.coverPlacement === "bottom" ? "0" : cardRadius.value;
        return {
          borderBottomLeftRadius: bottomRadius,
          borderBottomRightRadius: bottomRadius
        };
      });
      const coverBase = vue.computed(() => ({
        width: "100%",
        height: toUnit(props.coverHeight, "rpx")
      }));
      const coverStyleTop = vue.computed(() => ({
        ...coverBase.value,
        borderTopLeftRadius: cardRadius.value,
        borderTopRightRadius: cardRadius.value,
        borderBottomLeftRadius: "0",
        borderBottomRightRadius: "0"
      }));
      const coverStyleAfterHeader = vue.computed(() => ({
        ...coverBase.value,
        borderRadius: "0"
      }));
      const coverStyleBottom = vue.computed(() => ({
        ...coverBase.value,
        borderTopLeftRadius: "0",
        borderTopRightRadius: "0",
        borderBottomLeftRadius: cardRadius.value,
        borderBottomRightRadius: cardRadius.value
      }));
      const thumbStyle = vue.computed(() => ({
        width: toUnit(props.width, "rpx"),
        height: toUnit(props.height, "rpx"),
        borderRadius: props.imageRadius
      }));
      const titleStyle = vue.computed(() => ({
        fontSize: toUnit(props.size, "rpx"),
        color: props.color
      }));
      const tagStyle = vue.computed(() => ({
        fontSize: toUnit(props.tagSize, "rpx"),
        color: props.tagColor
      }));
      function onTap() {
        emit("click", { index: props.index });
      }
      const __returned__ = { emit, props, isNvue, slots, hasCoverOverlay, coverOverlayStyle, coverOverlayInnerStyle, coverOverlayTextStyle, coverOverlaySubtextStyle, normalizeBox, toUnit, margin4, padding4, cardRadius, wrapStyle, headerStyle, footerStyle, coverBase, coverStyleTop, coverStyleAfterHeader, coverStyleBottom, thumbStyle, titleStyle, tagStyle, onTap, computed: vue.computed, useSlots: vue.useSlots };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["z-card", {
          "z-card--full": $props.full,
          "z-card--border": $props.showBorder
        }]),
        style: vue.normalizeStyle($setup.wrapStyle),
        onClick: $setup.onTap
      },
      [
        $props.cover && $props.coverPlacement === "top" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "z-card__cover-wrap"
        }, [
          vue.createElementVNode("image", {
            class: "z-card__cover",
            src: $props.cover,
            mode: $props.coverMode,
            style: vue.normalizeStyle($setup.coverStyleTop)
          }, null, 12, ["src", "mode"]),
          $setup.hasCoverOverlay ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "z-card__cover-overlay",
              style: vue.normalizeStyle($setup.coverOverlayStyle)
            },
            [
              vue.renderSlot(_ctx.$slots, "cover-overlay", {}, () => [
                vue.createElementVNode(
                  "view",
                  {
                    class: "z-card__cover-overlay-inner",
                    style: vue.normalizeStyle($setup.coverOverlayInnerStyle)
                  },
                  [
                    $props.coverOverlayText ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 0,
                        class: "z-card__cover-overlay-title",
                        style: vue.normalizeStyle($setup.coverOverlayTextStyle)
                      },
                      vue.toDisplayString($props.coverOverlayText),
                      5
                      /* TEXT, STYLE */
                    )) : vue.createCommentVNode("v-if", true),
                    $props.coverOverlaySubtext ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 1,
                        class: "z-card__cover-overlay-sub",
                        style: vue.normalizeStyle($setup.coverOverlaySubtextStyle)
                      },
                      vue.toDisplayString($props.coverOverlaySubtext),
                      5
                      /* TEXT, STYLE */
                    )) : vue.createCommentVNode("v-if", true)
                  ],
                  4
                  /* STYLE */
                )
              ], true)
            ],
            4
            /* STYLE */
          )) : vue.createCommentVNode("v-if", true)
        ])) : vue.createCommentVNode("v-if", true),
        $props.tag || $props.title || $props.src ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 1,
            class: vue.normalizeClass(["z-card__header", { "z-card__divider": $props.headerLine }]),
            style: vue.normalizeStyle($setup.headerStyle)
          },
          [
            vue.createElementVNode("view", { class: "z-card__header-left" }, [
              $props.src ? (vue.openBlock(), vue.createElementBlock("image", {
                key: 0,
                class: "z-card__thumb",
                src: $props.src,
                style: vue.normalizeStyle($setup.thumbStyle),
                mode: "aspectFill"
              }, null, 12, ["src"])) : vue.createCommentVNode("v-if", true),
              $props.title ? (vue.openBlock(), vue.createElementBlock(
                "text",
                {
                  key: 1,
                  class: "z-card__title",
                  style: vue.normalizeStyle($setup.titleStyle)
                },
                vue.toDisplayString($props.title),
                5
                /* TEXT, STYLE */
              )) : vue.createCommentVNode("v-if", true)
            ]),
            $props.tag ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "z-card__header-right"
            }, [
              vue.createElementVNode(
                "text",
                {
                  class: "z-card__tag",
                  style: vue.normalizeStyle($setup.tagStyle)
                },
                vue.toDisplayString($props.tag),
                5
                /* TEXT, STYLE */
              )
            ])) : vue.createCommentVNode("v-if", true)
          ],
          6
          /* CLASS, STYLE */
        )) : vue.createCommentVNode("v-if", true),
        $props.cover && $props.coverPlacement === "afterHeader" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "z-card__cover-wrap"
        }, [
          vue.createElementVNode("image", {
            class: "z-card__cover",
            src: $props.cover,
            mode: $props.coverMode,
            style: vue.normalizeStyle($setup.coverStyleAfterHeader)
          }, null, 12, ["src", "mode"]),
          $setup.hasCoverOverlay ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "z-card__cover-overlay",
              style: vue.normalizeStyle($setup.coverOverlayStyle)
            },
            [
              vue.renderSlot(_ctx.$slots, "cover-overlay", {}, () => [
                vue.createElementVNode(
                  "view",
                  {
                    class: "z-card__cover-overlay-inner",
                    style: vue.normalizeStyle($setup.coverOverlayInnerStyle)
                  },
                  [
                    $props.coverOverlayText ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 0,
                        class: "z-card__cover-overlay-title",
                        style: vue.normalizeStyle($setup.coverOverlayTextStyle)
                      },
                      "{ coverOverlayText }",
                      4
                      /* STYLE */
                    )) : vue.createCommentVNode("v-if", true),
                    $props.coverOverlaySubtext ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 1,
                        class: "z-card__cover-overlay-sub",
                        style: vue.normalizeStyle($setup.coverOverlaySubtextStyle)
                      },
                      "{ coverOverlaySubtext }",
                      4
                      /* STYLE */
                    )) : vue.createCommentVNode("v-if", true)
                  ],
                  4
                  /* STYLE */
                )
              ], true)
            ],
            4
            /* STYLE */
          )) : vue.createCommentVNode("v-if", true)
        ])) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["z-card__body", { "z-card__divider": $props.footerLine }])
          },
          [
            vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: "z-card__footer",
            style: vue.normalizeStyle($setup.footerStyle)
          },
          [
            vue.renderSlot(_ctx.$slots, "footer", {}, void 0, true)
          ],
          4
          /* STYLE */
        ),
        $props.cover && $props.coverPlacement === "bottom" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 3,
          class: "z-card__cover-wrap"
        }, [
          vue.createElementVNode("image", {
            class: "z-card__cover",
            src: $props.cover,
            mode: $props.coverMode,
            style: vue.normalizeStyle($setup.coverStyleBottom)
          }, null, 12, ["src", "mode"]),
          $setup.hasCoverOverlay ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "z-card__cover-overlay",
              style: vue.normalizeStyle($setup.coverOverlayStyle)
            },
            [
              vue.renderSlot(_ctx.$slots, "cover-overlay", {}, () => [
                vue.createElementVNode(
                  "view",
                  {
                    class: "z-card__cover-overlay-inner",
                    style: vue.normalizeStyle($setup.coverOverlayInnerStyle)
                  },
                  [
                    $props.coverOverlayText ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 0,
                        class: "z-card__cover-overlay-title",
                        style: vue.normalizeStyle($setup.coverOverlayTextStyle)
                      },
                      "{ coverOverlayText }",
                      4
                      /* STYLE */
                    )) : vue.createCommentVNode("v-if", true),
                    $props.coverOverlaySubtext ? (vue.openBlock(), vue.createElementBlock(
                      "text",
                      {
                        key: 1,
                        class: "z-card__cover-overlay-sub",
                        style: vue.normalizeStyle($setup.coverOverlaySubtextStyle)
                      },
                      "{ coverOverlaySubtext }",
                      4
                      /* STYLE */
                    )) : vue.createCommentVNode("v-if", true)
                  ],
                  4
                  /* STYLE */
                )
              ], true)
            ],
            4
            /* STYLE */
          )) : vue.createCommentVNode("v-if", true)
        ])) : vue.createCommentVNode("v-if", true)
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_1$2 = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__scopeId", "data-v-f51d51df"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-card/z-card.vue"]]);
  const src = "/static/logo.png";
  const cover = "/static/banner1.png";
  const _sfc_main$h = {
    __name: "card",
    setup(__props, { expose: __expose }) {
      __expose();
      const now = vue.ref((/* @__PURE__ */ new Date()).toLocaleString());
      function onCardClick(e) {
        formatAppLog("log", "at pages/showcase/card.vue:148", "card click", e);
      }
      function onAction() {
        uni.showToast({ title: "点击了页脚操作", icon: "none" });
      }
      const __returned__ = { src, cover, now, onCardClick, onAction, ref: vue.ref };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    const _component_z_card = resolveEasycom(vue.resolveDynamicComponent("z-card"), __easycom_1$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "demo-wrap" }, [
      vue.createElementVNode("view", { class: "demo-hd" }, [
        vue.createVNode(_component_z_title, {
          class: "demo-title",
          line: false,
          marginBottom: 8,
          title: "Card"
        }),
        vue.createElementVNode("text", { class: "demo-desc" }, "通用卡片组件：标题/头像/标签/边框/通栏/页脚插槽等。")
      ]),
      vue.createElementVNode("view", { class: "demo-bd" }, [
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "基础使用"
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "标题文字",
            tag: "额外信息",
            onClick: $setup.onCardClick
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "这是一个基础卡片示例，这里是自定义内容区域。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "无头像 + 无标签"
          }),
          vue.createVNode(_component_z_card, { title: "只有标题" }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "适合展示一段简短说明或内容摘要。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "自定义 header 背景 + 标题颜色"
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "强调标题",
            tag: "NEW",
            headerBackground: "#f8f8ff",
            color: "#2a2a2a",
            tagColor: "#7a5cff"
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, " 通过 props 控制 headerBackground / color / tagColor。 ")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "显示边框（无阴影）"
          }),
          vue.createVNode(_component_z_card, {
            showBorder: "",
            title: "边框样式"
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "showBorder=true 时，非 nvue 下会用 0.5px 细边框效果。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "通栏卡片"
          }),
          vue.createVNode(_component_z_card, {
            full: "",
            fullOffset: "20px",
            title: "通栏卡片"
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "full=true 时左右 margin 失效，并去掉圆角。 突破父级 padding。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "页脚插槽"
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "带页脚",
            tag: "Footer"
          }, {
            footer: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-footer" }, [
                vue.createElementVNode(
                  "text",
                  { class: "demo-footer__left" },
                  "更新时间：" + vue.toDisplayString($setup.now),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("text", {
                  class: "demo-footer__action",
                  onClick: vue.withModifiers($setup.onAction, ["stop"])
                }, "查看")
              ])
            ]),
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "正文内容区域。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "上面标题，下面大图"
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "标题在上",
            tag: "Cover",
            cover: $setup.cover,
            coverPlacement: "afterHeader",
            coverHeight: 360
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "适用于资讯/活动：先展示标题信息，再用大图呈现内容。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "上面大图，下面标题"
          }),
          vue.createVNode(_component_z_card, {
            title: "标题在下",
            tag: "Cover",
            cover: $setup.cover,
            coverPlacement: "top",
            coverHeight: 360
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "适用于封面卡：先用大图抓眼球，标题信息放在下方。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "图片遮罩文字"
          }),
          vue.createVNode(_component_z_card, {
            title: "封面图文",
            tag: "Overlay",
            cover: $setup.cover,
            coverPlacement: "top",
            coverHeight: 360,
            coverOverlayText: "织梦 UI",
            coverOverlaySubtext: "图片底部透明遮罩 + 文字"
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "适用于封面信息：文字直接叠在图片下方遮罩层上。")
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "demo-section" }, [
          vue.createVNode(_component_z_title, {
            size: 28,
            line: "",
            marginBottom: 20,
            title: "多种尺寸（头像/字体）"
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "更紧凑",
            tag: "S",
            width: 48,
            height: 48,
            ":size": 28,
            tagSize: 22,
            padding: ["16rpx", "16rpx"]
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "更小的头像和文字，适合列表型内容。")
            ]),
            _: 1
            /* STABLE */
          }),
          vue.createVNode(_component_z_card, {
            src: $setup.src,
            title: "更突出",
            tag: "L",
            width: 80,
            height: 80,
            size: 34,
            tagSize: 26,
            padding: ["24rpx", "24rpx"]
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "demo-content" }, "更大的头像和文字，适合主卡片展示。")
            ]),
            _: 1
            /* STABLE */
          })
        ])
      ])
    ]);
  }
  const PagesShowcaseCard = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__scopeId", "data-v-0b16ab09"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/card.vue"]]);
  const _sfc_main$g = /* @__PURE__ */ Object.assign({ name: "z-hscroll" }, {
    __name: "z-hscroll",
    props: {
      marginTop: { type: [String, Number], default: 0 },
      marginBottom: { type: [String, Number], default: 0 },
      /** 是否显示底部滚动条 */
      scroll: { type: Boolean, default: true },
      /** 滚动条背景长度（rpx） */
      scrollWidth: { type: [String, Number], default: 96 },
      /** 滚动条滑块长度（rpx） */
      scrollBarWidth: { type: [String, Number], default: 32 },
      /** 滚动条高度（rpx） */
      scrollHeight: { type: [String, Number], default: 8 },
      /** square | round */
      scrollCap: { type: String, default: "round" },
      /** 滑块颜色；不传则用 CSS 变量默认色 */
      scrollBarColor: { type: String, default: "" },
      /** 背景颜色 */
      background: { type: String, default: "#EEEEEE" },
      /** 滚动条距离内容间距（rpx） */
      scrollGap: { type: [String, Number], default: 24 }
    },
    emits: ["scrolltoupper", "scrolltolower"],
    setup(__props, { expose: __expose, emit: __emit }) {
      const emit = __emit;
      const props = __props;
      const rootRef = vue.ref(null);
      const indicatorRef = vue.ref(null);
      const widthPx = vue.ref(0);
      const bgWidthPx = vue.ref(0);
      const blockWidthPx = vue.ref(0);
      const blockHeightPx = vue.ref(0);
      const transform = vue.ref("translate3d(0,0,0)");
      function toEvenPxFromRpx(v) {
        let px = Math.floor(uni.upx2px(Number(v || 0)));
        return px % 2 === 0 ? px : px + 1;
      }
      function recalcBar() {
        bgWidthPx.value = toEvenPxFromRpx(props.scrollWidth || 96);
        blockWidthPx.value = toEvenPxFromRpx(props.scrollBarWidth || 32);
        blockHeightPx.value = toEvenPxFromRpx(props.scrollHeight || 8);
      }
      recalcBar();
      vue.watch(
        () => [props.scrollWidth, props.scrollBarWidth, props.scrollHeight],
        () => {
          recalcBar();
          init();
        }
      );
      const indicatorStyle = vue.computed(() => {
        let style = `height:${blockHeightPx.value}px;width:${blockWidthPx.value}px;`;
        const color = props.scrollBarColor;
        if (color)
          style += `background:${color};`;
        style += `transform:${transform.value};`;
        return style;
      });
      function emitEdge(edge) {
        emit(edge === "left" ? "scrolltoupper" : "scrolltolower");
      }
      function init() {
        setTimeout(() => getSize(), 80);
      }
      __expose({ init });
      function onScroll(e) {
        if (!props.scroll)
          return;
        const d = e.detail || {};
        const scrollWidth = d.scrollWidth || 0;
        const scrollLeft = d.scrollLeft || 0;
        const w = widthPx.value || 0;
        const barW = bgWidthPx.value;
        const blkW = blockWidthPx.value;
        const denom = scrollWidth - w;
        const x = denom > 0 ? scrollLeft / denom * (barW - blkW) : 0;
        transform.value = `translate3d(${x}px,0,0)`;
      }
      function onScrollToUpper() {
        emitEdge("left");
        transform.value = "translate3d(0,0,0)";
      }
      function onScrollToLower() {
        emitEdge("right");
        const x = bgWidthPx.value - blockWidthPx.value;
        transform.value = `translate3d(${x}px,0,0)`;
      }
      function getSize() {
        uni.createSelectorQuery().in(getCurrentInstanceProxy()).select(".z-hscroll").boundingClientRect().exec((ret) => {
          var _a;
          const w = ((_a = ret == null ? void 0 : ret[0]) == null ? void 0 : _a.width) || 0;
          if (w)
            widthPx.value = w;
        });
      }
      function getCurrentInstanceProxy() {
        const inst = vue.getCurrentInstance();
        return inst && inst.proxy ? inst.proxy : void 0;
      }
      vue.onMounted(async () => {
        await vue.nextTick();
        init();
      });
      const __returned__ = { emit, props, rootRef, indicatorRef, widthPx, bgWidthPx, blockWidthPx, blockHeightPx, transform, toEvenPxFromRpx, recalcBar, indicatorStyle, emitEdge, init, onScroll, onScrollToUpper, onScrollToLower, getSize, getCurrentInstanceProxy, ref: vue.ref, computed: vue.computed, watch: vue.watch, nextTick: vue.nextTick, onMounted: vue.onMounted, onBeforeUnmount: vue.onBeforeUnmount, getCurrentInstance: vue.getCurrentInstance };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "z-hscroll",
        style: vue.normalizeStyle({ marginTop: $props.marginTop + "rpx", marginBottom: $props.marginBottom + "rpx" }),
        ref: "rootRef"
      },
      [
        vue.createElementVNode(
          "scroll-view",
          {
            class: "z-hscroll__view",
            "scroll-x": true,
            "show-scrollbar": false,
            "upper-threshold": 0,
            "lower-threshold": 0,
            onScroll: $setup.onScroll,
            onScrolltoupper: $setup.onScrollToUpper,
            onScrolltolower: $setup.onScrollToLower
          },
          [
            vue.createElementVNode("view", { class: "z-hscroll__wrap" }, [
              vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
            ])
          ],
          32
          /* NEED_HYDRATION */
        ),
        $props.scroll ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 0,
            class: "z-hscroll__bar-wrap",
            style: vue.normalizeStyle({ marginTop: $props.scrollGap + "rpx" })
          },
          [
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["z-hscroll__bar", { "z-hscroll__radius": $props.scrollCap === "round" }]),
                style: vue.normalizeStyle({ height: $setup.blockHeightPx + "px", width: $setup.bgWidthPx + "px", background: $props.background })
              },
              [
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["z-hscroll__indicator", { "z-hscroll__radius": $props.scrollCap === "round", "z-hscroll__indicator-default": !$props.scrollBarColor }]),
                    style: vue.normalizeStyle($setup.indicatorStyle),
                    ref: "indicatorRef"
                  },
                  null,
                  6
                  /* CLASS, STYLE */
                )
              ],
              6
              /* CLASS, STYLE */
            )
          ],
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true)
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_0$4 = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-373f04d2"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-hscroll/z-hscroll.vue"]]);
  const _sfc_main$f = {
    __name: "hscroll",
    setup(__props, { expose: __expose }) {
      __expose();
      const cardList = vue.ref([
        { tag: "NEW", tone: "t-blue", title: "探索新主题", meta: "轻量组件 · 更顺滑" },
        { tag: "HOT", tone: "t-red", title: "热门合集", meta: "横滑卡片 · 常用布局" },
        { tag: "TIP", tone: "t-amber", title: "交互小技巧", meta: "边缘事件 · 指示条" },
        { tag: "PRO", tone: "t-green", title: "性能优化", meta: "nvue BindingX 支持" },
        { tag: "LAB", tone: "t-purple", title: "样式主题", meta: "变量化 · 易定制" },
        { tag: "UPD", tone: "t-blue", title: "持续迭代", meta: "更少文件 · 更易维护" }
      ]);
      const entryList = vue.ref([
        { text: "发现" },
        { text: "关注" },
        { text: "消息" },
        { text: "任务" },
        { text: "收藏" },
        { text: "活动" },
        { text: "榜单" },
        { text: "钱包" },
        { text: "优惠" },
        { text: "更多" },
        { text: "会员" },
        { text: "权益" },
        { text: "积分" },
        { text: "礼品" },
        { text: "订单" },
        { text: "售后" },
        { text: "地址" },
        { text: "设置" },
        { text: "帮助" },
        { text: "关于" }
      ]);
      const entryPages = vue.computed(() => {
        const perPage = 10;
        const cols = 5;
        const pages = [];
        const list = entryList.value || [];
        for (let i = 0; i < list.length; i += perPage) {
          const slice = list.slice(i, i + perPage);
          const rows = [];
          for (let r = 0; r < slice.length; r += cols)
            rows.push(slice.slice(r, r + cols));
          pages.push(rows);
        }
        return pages;
      });
      function onCardTap(item) {
      }
      function onEntryTap(item) {
      }
      const __returned__ = { cardList, entryList, entryPages, onCardTap, onEntryTap, ref: vue.ref, computed: vue.computed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_hscroll = resolveEasycom(vue.resolveDynamicComponent("z-hscroll"), __easycom_0$4);
    return vue.openBlock(), vue.createElementBlock("view", { class: "z-demo" }, [
      vue.createElementVNode("view", { class: "z-demo__hd" }, [
        vue.createElementVNode("view", { class: "z-demo__title" }, [
          vue.createElementVNode("text", { class: "z-demo__title-text" }, "z-hscroll"),
          vue.createElementVNode("image", {
            class: "z-demo__logo",
            src: _imports_0$3,
            mode: "aspectFit"
          })
        ]),
        vue.createElementVNode("view", { class: "z-demo__desc" }, " 横向滚动视图容器：适用于快捷入口、主题导航、横滑卡片等场景。 ")
      ]),
      vue.createElementVNode("view", { class: "z-demo__bd" }, [
        vue.createElementVNode("view", { class: "z-section" }, [
          vue.createElementVNode("view", { class: "z-section__hd" }, [
            vue.createElementVNode("text", { class: "z-section__title" }, "灵感卡片"),
            vue.createElementVNode("text", { class: "z-section__sub" }, "向左滑动查看更多")
          ]),
          vue.createVNode(_component_z_hscroll, {
            scrollWidth: 120,
            scrollBarWidth: 44,
            background: "rgba(70, 92, 255, .10)",
            scrollBarColor: "#465cff"
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "z-rail" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.cardList, (item, index) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      class: "z-card",
                      key: index,
                      onClick: ($event) => $setup.onCardTap(item)
                    }, [
                      vue.createElementVNode("view", { class: "z-card__top" }, [
                        vue.createElementVNode("image", {
                          class: "z-card__img",
                          src: _imports_0$3,
                          mode: "aspectFit"
                        }),
                        vue.createElementVNode(
                          "view",
                          {
                            class: vue.normalizeClass(["z-pill", item.tone])
                          },
                          [
                            vue.createElementVNode(
                              "text",
                              { class: "z-pill__text" },
                              vue.toDisplayString(item.tag),
                              1
                              /* TEXT */
                            )
                          ],
                          2
                          /* CLASS */
                        )
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "z-card__title" },
                        vue.toDisplayString(item.title),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "z-card__meta" },
                        vue.toDisplayString(item.meta),
                        1
                        /* TEXT */
                      )
                    ], 8, ["onClick"]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })
        ]),
        vue.createElementVNode("view", { class: "z-section" }, [
          vue.createElementVNode("view", { class: "z-section__hd" }, [
            vue.createElementVNode("text", { class: "z-section__title" }, "快捷入口"),
            vue.createElementVNode("text", { class: "z-section__sub" }, "两行五列，分页横滑")
          ]),
          vue.createVNode(_component_z_hscroll, {
            scrollWidth: 120,
            scrollBarWidth: 44
          }, {
            default: vue.withCtx(() => [
              vue.createElementVNode("view", { class: "z-pages" }, [
                (vue.openBlock(true), vue.createElementBlock(
                  vue.Fragment,
                  null,
                  vue.renderList($setup.entryPages, (page, pIndex) => {
                    return vue.openBlock(), vue.createElementBlock("view", {
                      class: "z-page",
                      key: pIndex
                    }, [
                      (vue.openBlock(true), vue.createElementBlock(
                        vue.Fragment,
                        null,
                        vue.renderList(page, (row, rowIndex) => {
                          return vue.openBlock(), vue.createElementBlock(
                            "view",
                            {
                              class: vue.normalizeClass(["z-grid-row", { "z-mtop": rowIndex !== 0 }]),
                              key: rowIndex
                            },
                            [
                              (vue.openBlock(true), vue.createElementBlock(
                                vue.Fragment,
                                null,
                                vue.renderList(row, (item, idx) => {
                                  return vue.openBlock(), vue.createElementBlock("view", {
                                    class: "z-entry",
                                    key: idx,
                                    onClick: ($event) => $setup.onEntryTap(item)
                                  }, [
                                    vue.createElementVNode("view", { class: "z-entry__icon" }, [
                                      vue.createElementVNode("image", {
                                        class: "z-entry__img",
                                        src: _imports_0$3,
                                        mode: "aspectFit"
                                      })
                                    ]),
                                    vue.createElementVNode(
                                      "text",
                                      { class: "z-entry__text" },
                                      vue.toDisplayString(item.text),
                                      1
                                      /* TEXT */
                                    )
                                  ], 8, ["onClick"]);
                                }),
                                128
                                /* KEYED_FRAGMENT */
                              ))
                            ],
                            2
                            /* CLASS */
                          );
                        }),
                        128
                        /* KEYED_FRAGMENT */
                      ))
                    ]);
                  }),
                  128
                  /* KEYED_FRAGMENT */
                ))
              ])
            ]),
            _: 1
            /* STABLE */
          })
        ])
      ])
    ]);
  }
  const PagesShowcaseHscroll = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/hscroll.vue"]]);
  const _sfc_main$e = /* @__PURE__ */ vue.defineComponent({
    __name: "z-dragdeck",
    props: {
      direction: { type: String, required: false, default: "all" },
      disabled: { type: Boolean, required: false, default: false },
      outOfBounds: { type: Boolean, required: false, default: false },
      inertia: { type: Boolean, required: false, default: true },
      damping: { type: Number, required: false, default: 20 },
      friction: { type: Number, required: false, default: 2 },
      x: { type: Number, required: false, default: 0 },
      y: { type: Number, required: false, default: 0 },
      areaStyle: { type: [String, Object], required: false },
      viewStyle: { type: [String, Object], required: false },
      zIndex: { type: Number, required: false, default: 1 }
    },
    emits: ["update:x", "update:y", "change", "touchstart", "touchend", "touchcancel"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const innerX = vue.ref(props.x);
      const innerY = vue.ref(props.y);
      vue.watch(() => props.x, (v) => {
        if (typeof v === "number")
          innerX.value = v;
      });
      vue.watch(() => props.y, (v) => {
        if (typeof v === "number")
          innerY.value = v;
      });
      const areaStyleNorm = vue.computed(() => {
        if (!props.areaStyle)
          return { width: "100%", height: "100%" };
        return props.areaStyle;
      });
      const viewStyleMerged = vue.computed(() => {
        const base = props.viewStyle || {};
        return { ...base, zIndex: String(props.zIndex) };
      });
      function onMoveChange(e) {
        const d = (e == null ? void 0 : e.detail) || {};
        if (typeof d.x === "number") {
          innerX.value = d.x;
          emit("update:x", d.x);
        }
        if (typeof d.y === "number") {
          innerY.value = d.y;
          emit("update:y", d.y);
        }
        emit("change", { x: innerX.value, y: innerY.value, source: d.source });
      }
      const __returned__ = { props, emit, innerX, innerY, areaStyleNorm, viewStyleMerged, onMoveChange };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "movable-area",
      {
        class: "z-dragdeck-area",
        style: vue.normalizeStyle($setup.areaStyleNorm)
      },
      [
        vue.createElementVNode("movable-view", {
          class: "z-dragdeck-view",
          style: vue.normalizeStyle($setup.viewStyleMerged),
          direction: $props.direction,
          disabled: $props.disabled,
          x: $setup.innerX,
          y: $setup.innerY,
          "out-of-bounds": $props.outOfBounds,
          inertia: $props.inertia,
          damping: $props.damping,
          friction: $props.friction,
          onChange: $setup.onMoveChange,
          onTouchstart: _cache[0] || (_cache[0] = ($event) => $setup.emit("touchstart", $event)),
          onTouchend: _cache[1] || (_cache[1] = ($event) => $setup.emit("touchend", $event)),
          onTouchcancel: _cache[2] || (_cache[2] = ($event) => $setup.emit("touchcancel", $event))
        }, [
          vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
        ], 44, ["direction", "disabled", "x", "y", "out-of-bounds", "inertia", "damping", "friction"])
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_0$3 = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-a6b88d47"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-dragdeck/z-dragdeck.vue"]]);
  const _sfc_main$d = /* @__PURE__ */ vue.defineComponent({
    __name: "dragdeck",
    setup(__props, { expose: __expose }) {
      __expose();
      const x1 = vue.ref(0), y1 = vue.ref(0);
      const x2 = vue.ref(0), y2 = vue.ref(200);
      const x3 = vue.ref(80), y3 = vue.ref(0);
      function toast(title) {
        uni.showToast({ title, icon: "none" });
      }
      const __returned__ = { x1, y1, x2, y2, x3, y3, toast };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_dragdeck = resolveEasycom(vue.resolveDynamicComponent("z-dragdeck"), __easycom_0$3);
    return vue.openBlock(), vue.createElementBlock("view", { class: "wrap" }, [
      vue.createElementVNode("view", { class: "page-hd" }, [
        vue.createElementVNode("view", { class: "title" }, "z-dragdeck（纯拖拽版）"),
        vue.createElementVNode("view", { class: "desc" }, " 已移除缩放功能，避免 H5 触摸冲突。下面 3 个按钮都可以在舞台中自由拖拽。 ")
      ]),
      vue.createElementVNode("view", { class: "stage" }, [
        vue.createVNode(_component_z_dragdeck, {
          class: "layer",
          areaStyle: { width: "100%", height: "100%" },
          x: $setup.x1,
          "onUpdate:x": _cache[1] || (_cache[1] = ($event) => $setup.x1 = $event),
          y: $setup.y1,
          "onUpdate:y": _cache[2] || (_cache[2] = ($event) => $setup.y1 = $event),
          zIndex: 1
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", {
              class: "fab",
              onClick: _cache[0] || (_cache[0] = vue.withModifiers(($event) => $setup.toast("编辑"), ["stop"]))
            }, [
              vue.createElementVNode("text", { class: "fab-text" }, "✎")
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["x", "y"]),
        vue.createVNode(_component_z_dragdeck, {
          class: "layer",
          areaStyle: { width: "100%", height: "100%" },
          x: $setup.x2,
          "onUpdate:x": _cache[4] || (_cache[4] = ($event) => $setup.x2 = $event),
          y: $setup.y2,
          "onUpdate:y": _cache[5] || (_cache[5] = ($event) => $setup.y2 = $event),
          zIndex: 2
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", {
              class: "fab fab-2",
              onClick: _cache[3] || (_cache[3] = vue.withModifiers(($event) => $setup.toast("分享"), ["stop"]))
            }, [
              vue.createElementVNode("text", { class: "fab-text" }, "⇪")
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["x", "y"]),
        vue.createVNode(_component_z_dragdeck, {
          class: "layer",
          areaStyle: { width: "100%", height: "100%" },
          x: $setup.x3,
          "onUpdate:x": _cache[7] || (_cache[7] = ($event) => $setup.x3 = $event),
          y: $setup.y3,
          "onUpdate:y": _cache[8] || (_cache[8] = ($event) => $setup.y3 = $event),
          zIndex: 3
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("view", {
              class: "fab fab-3",
              onClick: _cache[6] || (_cache[6] = vue.withModifiers(($event) => $setup.toast("新增"), ["stop"]))
            }, [
              vue.createElementVNode("text", { class: "fab-text" }, "＋")
            ])
          ]),
          _: 1
          /* STABLE */
        }, 8, ["x", "y"])
      ])
    ]);
  }
  const PagesShowcaseDragdeck = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-9afd32dd"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/dragdeck.vue"]]);
  const _sfc_main$c = {
    __name: "z-banner-curve",
    props: {
      /** 高度（rpx） */
      height: { type: [Number, String], default: 400 },
      /**
       * 弧度比率：
       * - H5/小程序：最小 1.2（越大弧度越小）
       * - nvue：最小 1.5
       */
      ratio: { type: [Number, String], default: 1.2 },
      /** 背景色/渐变 (CSS background) */
      background: { type: String, default: "" },
      /** 上下外边距（rpx） */
      marginTop: { type: [Number, String], default: 0 },
      marginBottom: { type: [Number, String], default: 0 }
    },
    emits: ["click"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const emit = __emit;
      const props = __props;
      const rootRef = vue.ref(null);
      const bannerWidthPx = vue.ref(375);
      const wrapStyle = vue.computed(() => ({
        height: `${props.height}rpx`,
        marginTop: `${props.marginTop}rpx`,
        marginBottom: `${props.marginBottom}rpx`
      }));
      const ratioNum = vue.computed(() => {
        const n = Number(props.ratio || 0);
        return n < 1.2 ? 1.2 : n;
      });
      const widthPercent = vue.computed(() => 100 * ratioNum.value);
      const padPercent = vue.computed(() => (widthPercent.value - 100) / 2);
      const innerStyleWeb = vue.computed(() => ({
        background: props.background,
        height: `${props.height}rpx`,
        width: `${widthPercent.value}%`,
        paddingLeft: `${padPercent.value}%`,
        paddingRight: `${padPercent.value}%`,
        left: `-${padPercent.value}%`
      }));
      const widthPx = vue.computed(() => {
        let w = Math.ceil(bannerWidthPx.value * ratioNum.value);
        w = w % 2 === 0 ? w : w + 1;
        return w;
      });
      const padPx = vue.computed(() => (widthPx.value - bannerWidthPx.value) / 2);
      const innerStyleNvue = vue.computed(() => ({
        background: props.background,
        height: `${widthPx.value}px`,
        width: `${widthPx.value}px`,
        paddingLeft: `${padPx.value}px`,
        paddingRight: `${padPx.value}px`,
        left: `-${padPx.value}px`
      }));
      function onTap() {
        emit("click", {});
      }
      const __returned__ = { emit, props, rootRef, bannerWidthPx, wrapStyle, ratioNum, widthPercent, padPercent, innerStyleWeb, widthPx, padPx, innerStyleNvue, onTap, computed: vue.computed, onMounted: vue.onMounted, ref: vue.ref, watch: vue.watch };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "z-banner-curve",
        ref: "rootRef",
        style: vue.normalizeStyle($setup.wrapStyle),
        onClick: $setup.onTap
      },
      [
        vue.createElementVNode(
          "view",
          {
            class: "z-banner-curve__inner",
            style: vue.normalizeStyle($setup.innerStyleWeb)
          },
          [
            vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
          ],
          4
          /* STYLE */
        )
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_1$1 = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-d3f1e772"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-banner-curve/z-banner-curve.vue"]]);
  const _imports_0$1 = "/static/banner1.png";
  const _sfc_main$b = {
    __name: "banner-curve",
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    const _component_z_banner_curve = resolveEasycom(vue.resolveDynamicComponent("z-banner-curve"), __easycom_1$1);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createVNode(_component_z_title, {
        title: "z-banner-curve 演示",
        subtitle: "JS 版 props，修复 vite Unexpected token"
      }),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createVNode(_component_z_title, {
          title: "图片弧度演示",
          subtitle: "/static/banner1.png"
        }),
        vue.createVNode(_component_z_banner_curve, {
          height: 200,
          ratio: 1.5,
          background: "#EDF9FF",
          marginTop: 24
        }, {
          default: vue.withCtx(() => [
            vue.createElementVNode("image", {
              class: "banner-img",
              src: _imports_0$1,
              mode: "widthFix",
              style: { "width": "100%" }
            })
          ]),
          _: 1
          /* STABLE */
        })
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createVNode(_component_z_banner_curve, {
          background: "#465CFF",
          marginTop: 24
        })
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createVNode(_component_z_banner_curve, {
          background: "linear-gradient(#6831FF,#465CFF)",
          height: 500,
          ratio: 1.5,
          marginTop: 24
        })
      ])
    ]);
  }
  const PagesShowcaseBannerCurve = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__scopeId", "data-v-e4497988"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/banner-curve.vue"]]);
  const _sfc_main$a = /* @__PURE__ */ vue.defineComponent({
    __name: "ui-spacer",
    props: {
      size: { type: [Number, String], required: false, default: 16 },
      background: { type: String, required: false, default: "transparent" }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      function toRpx(val) {
        const n = typeof val === "number" ? val : Number(val);
        const safe = Number.isFinite(n) ? n : 16;
        return `${safe}rpx`;
      }
      const styleObj = vue.computed(() => ({
        height: toRpx(props.size),
        width: "100%",
        backgroundColor: props.background || "transparent"
      }));
      const __returned__ = { props, toRpx, styleObj };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "ui-spacer",
        style: vue.normalizeStyle($setup.styleObj)
      },
      null,
      4
      /* STYLE */
    );
  }
  const __easycom_0$2 = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-17313c46"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/ui-spacer/ui-spacer.vue"]]);
  const _sfc_main$9 = /* @__PURE__ */ vue.defineComponent({
    __name: "spacer",
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_ui_spacer = resolveEasycom(vue.resolveDynamicComponent("ui-spacer"), __easycom_0$2);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("view", { class: "title" }, "Spacer（上下间距）"),
        vue.createElementVNode("view", { class: "desc" }, [
          vue.createTextVNode("只做“垂直间距”。传 "),
          vue.createElementVNode("text", { class: "code" }, "size"),
          vue.createTextVNode("（数字）即可，单位自动补 "),
          vue.createElementVNode("text", { class: "code" }, "rpx"),
          vue.createTextVNode("，默认 16rpx。")
        ])
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "label" }, "最直观的用法（黑块夹住 spacer）"),
        vue.createElementVNode("view", { class: "block" }),
        vue.createVNode(_component_ui_spacer, {
          size: 16,
          background: "#f5f5f5"
        }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createElementVNode("view", { class: "codebox" }, [
          vue.createElementVNode("text", { class: "code" }, '<view class="block"></view>'),
          vue.createElementVNode("text", { class: "code" }, '<ui-spacer :size="16" background="#f5f5f5" />'),
          vue.createElementVNode("text", { class: "code" }, '<view class="block"></view>')
        ])
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "label" }, "不同间距"),
        vue.createElementVNode("view", { class: "block" }),
        vue.createVNode(_component_ui_spacer, {
          size: 8,
          background: "#f5f5f5"
        }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createVNode(_component_ui_spacer, {
          size: 24,
          background: "#f5f5f5"
        }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createVNode(_component_ui_spacer, {
          size: 40,
          background: "#f5f5f5"
        }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createElementVNode("view", { class: "codebox" }, [
          vue.createElementVNode("text", { class: "code" }, '<ui-spacer :size="8" />'),
          vue.createElementVNode("text", { class: "code" }, '<ui-spacer :size="24" />'),
          vue.createElementVNode("text", { class: "code" }, '<ui-spacer :size="40" />')
        ])
      ]),
      vue.createElementVNode("view", { class: "card" }, [
        vue.createElementVNode("view", { class: "label" }, "实际业务更常见：不传 background"),
        vue.createElementVNode("view", { class: "block" }),
        vue.createVNode(_component_ui_spacer, { size: 32 }),
        vue.createElementVNode("view", { class: "block" }),
        vue.createElementVNode("view", { class: "codebox" }, [
          vue.createElementVNode("text", { class: "code" }, '<ui-spacer :size="32" />')
        ])
      ]),
      vue.createElementVNode("view", { class: "tip" }, " 小提示：background 仅用于演示/调试，发布时一般不需要传。 ")
    ]);
  }
  const PagesShowcaseSpacer = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-ca97a12a"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/spacer.vue"]]);
  const _sfc_main$8 = {
    __name: "z-bg-image",
    props: {
      /** 背景图片地址 */
      image: { type: String, default: "" },
      /** 容器背景（无图片时也可显示渐变/纯色） */
      background: { type: String, default: "transparent" },
      /** 层级（默认在底层） */
      zIndex: { type: [Number, String], default: -1 },
      /** 定位方式：fixed / absolute */
      position: { type: String, default: "fixed" },
      /** 图片显示方式：cover / contain / fill（会映射到 uni image mode） */
      fit: { type: String, default: "cover" },
      /** 图片透明度 */
      opacity: { type: [Number, String], default: 1 },
      /** 覆盖层（可做蒙版/渐变），例如：linear-gradient(...) */
      overlay: { type: String, default: "" },
      /** H5 生效：模糊（px），小程序/APP 会被忽略 */
      blur: { type: [Number, String], default: 0 }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const imgMode = vue.computed(() => {
        const f = (props.fit || "").toLowerCase();
        if (f === "contain")
          return "aspectFit";
        if (f === "fill")
          return "scaleToFill";
        return "aspectFill";
      });
      const wrapStyle = vue.computed(() => ({
        position: props.position === "absolute" ? "absolute" : "fixed",
        background: props.background,
        zIndex: props.zIndex
      }));
      const imgStyle = vue.computed(() => {
        const blur = Number(props.blur || 0);
        return {
          opacity: String(props.opacity),
          filter: blur > 0 ? `blur(${blur}px)` : "none",
          transform: blur > 0 ? "scale(1.06)" : "none"
          // 模糊时略放大避免边缘露底
        };
      });
      const __returned__ = { props, imgMode, wrapStyle, imgStyle, computed: vue.computed };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "ui-bg",
        style: vue.normalizeStyle($setup.wrapStyle)
      },
      [
        $props.image ? (vue.openBlock(), vue.createElementBlock("image", {
          key: 0,
          class: "ui-bg__img",
          src: $props.image,
          mode: $setup.imgMode,
          style: vue.normalizeStyle($setup.imgStyle)
        }, null, 12, ["src", "mode"])) : vue.createCommentVNode("v-if", true),
        $props.overlay ? (vue.openBlock(), vue.createElementBlock(
          "view",
          {
            key: 1,
            class: "ui-bg__overlay",
            style: vue.normalizeStyle({ background: $props.overlay })
          },
          null,
          4
          /* STYLE */
        )) : vue.createCommentVNode("v-if", true),
        vue.renderSlot(_ctx.$slots, "default", {}, void 0, true)
      ],
      4
      /* STYLE */
    );
  }
  const __easycom_0$1 = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-ca99dec7"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-bg-image/z-bg-image.vue"]]);
  const _imports_0 = "/static/background.png";
  const _sfc_main$7 = {
    __name: "bg-image",
    setup(__props, { expose: __expose }) {
      __expose();
      const top = vue.ref(0);
      vue.onMounted(() => {
        const info = uni.getSystemInfoSync();
        top.value = info.statusBarHeight || 0;
      });
      function goBack() {
        uni.navigateBack();
      }
      const __returned__ = { top, goBack, onMounted: vue.onMounted, ref: vue.ref, UiBgImage: __easycom_0$1 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  };
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_bg_image = resolveEasycom(vue.resolveDynamicComponent("z-bg-image"), __easycom_0$1);
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: "page",
        style: vue.normalizeStyle({ paddingTop: `${$setup.top}px` })
      },
      [
        vue.createVNode(_component_z_bg_image, {
          image: "/static/background.png",
          background: "transparent",
          fit: "cover",
          opacity: 1,
          overlay: "linear-gradient(to bottom, rgba(0,0,0,.35), rgba(0,0,0,.10))"
        }),
        vue.createElementVNode(
          "image",
          {
            class: "back-icon",
            src: _imports_0,
            style: vue.normalizeStyle({ top: `${$setup.top}px` }),
            onClick: $setup.goBack
          },
          null,
          4
          /* STYLE */
        ),
        vue.createElementVNode("view", { class: "header" }, [
          vue.createElementVNode("text", { class: "title" }, "Background Image"),
          vue.createElementVNode("text", { class: "sub" }, "Vue3 版组件演示（/static/banner1.png）")
        ]),
        vue.createElementVNode("view", { class: "card glass" }, [
          vue.createElementVNode("text", { class: "card-title" }, "方式 1：直接铺满")
        ]),
        vue.createElementVNode("view", { class: "card glass" }, [
          vue.createElementVNode("text", { class: "card-title" }, "方式 2：叠加渐变背景"),
          vue.createElementVNode("text", { class: "card-sub" }, "组件 background 可直接传渐变（无图也能用）"),
          vue.createVNode(_component_z_bg_image, {
            position: "absolute",
            background: "linear-gradient(to top right, rgba(238,163,175,.85), rgba(149,214,240,.85))",
            zIndex: 0
          })
        ]),
        vue.createElementVNode("view", { class: "card soft" }, [
          vue.createElementVNode("text", {
            class: "card-title",
            style: { "color": "red" }
          }, "方式 3：模糊背景（H5）"),
          vue.createElementVNode("text", { class: "card-sub" }, "blur=10 仅 #ifndef APP-NVUE 生效"),
          vue.createVNode(_component_z_bg_image, {
            position: "absolute",
            image: "/static/banner1.png",
            fit: "cover",
            blur: 10,
            zIndex: 0,
            opacity: 0.95
          })
        ]),
        vue.createElementVNode("view", { style: { "height": "300rpx" } })
      ],
      4
      /* STYLE */
    );
  }
  const PagesShowcaseBgImage = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-ddcef38f"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/bg-image.vue"]]);
  const _sfc_main$6 = {};
  function _sfc_render$5(_ctx, _cache) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createVNode(_component_z_title, {
        title: "Title",
        desc: "用于页面分组标题、列表块标题、详情块标题。",
        padding: ["28rpx", "32rpx"],
        marginTop: 28
      }),
      vue.createElementVNode("view", null, [
        vue.createVNode(_component_z_title, {
          title: "装饰标记",
          line: "",
          padding: ["24rpx", "24rpx"],
          marginTop: 24
        }),
        vue.createVNode(_component_z_title, {
          title: "标记样式可调",
          line: "",
          lineWidth: "12rpx",
          lineHeight: "40rpx",
          lineColor: "linear-gradient(180deg,#FFB703,#FF416C)",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }),
        vue.createVNode(_component_z_title, {
          title: "标题 + 描述",
          desc: "我是描述文本（支持省略、颜色、字号）。",
          line: "",
          lineColor: "#FF416C",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }),
        vue.createVNode(_component_z_title, {
          title: "带背景",
          desc: "背景、圆角、内边距都可控。",
          bg: "#FFFFFF",
          radius: "20rpx",
          line: "",
          divider: "",
          dividerInset: "24rpx",
          padding: ["26rpx", "26rpx"],
          marginTop: 18
        }),
        vue.createVNode(_component_z_title, {
          title: "插槽：右侧图标",
          desc: "你要的 #right 插槽。",
          line: "",
          divider: "",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }, {
          right: vue.withCtx(() => [
            vue.createElementVNode("image", {
              class: "vip",
              src: _imports_0$3,
              mode: "aspectFit"
            })
          ]),
          _: 1
          /* STABLE */
        }),
        vue.createVNode(_component_z_title, {
          title: "插槽：左侧图标",
          desc: "",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }, {
          left: vue.withCtx(() => [
            vue.createElementVNode("image", {
              class: "vip",
              src: _imports_0$3,
              mode: "aspectFit"
            })
          ]),
          _: 1
          /* STABLE */
        }),
        vue.createVNode(_component_z_title, {
          title: "插槽：右侧旁边",
          desc: "",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }, {
          after: vue.withCtx(() => [
            vue.createElementVNode("image", {
              class: "vip",
              src: _imports_0$3,
              mode: "aspectFit"
            })
          ]),
          _: 1
          /* STABLE */
        }),
        vue.createVNode(_component_z_title, {
          title: "全部",
          desc: "",
          line: "",
          size: 42,
          lineColor: "linear-gradient(180deg,#06B6D4,#A78BFA)",
          padding: ["24rpx", "24rpx"],
          marginTop: 18
        }, {
          left: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "badge" }, "NEW")
          ]),
          after: vue.withCtx(() => [
            vue.createElementVNode("view", { class: "tag" }, "Beta")
          ]),
          right: vue.withCtx(() => [
            vue.createElementVNode("text", { class: "link" }, "更多")
          ]),
          _: 1
          /* STABLE */
        })
      ])
    ]);
  }
  const PagesShowcaseTitle = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-9d6e4a10"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/title.vue"]]);
  function onColor(bg) {
    if (bg.includes("rgba") || bg.includes("linear-gradient"))
      return "#FFFFFF";
    const hex = bg.replace("#", "").toUpperCase();
    if (hex.length !== 6)
      return "#FFFFFF";
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const y = (r * 299 + g * 587 + b * 114) / 1e3;
    return y >= 160 ? "#101418" : "#FFFFFF";
  }
  const ZhimoColors = [
    {
      groupId: "brand",
      groupName: "品牌色系",
      swatches: [
        { label: "Zhimo Blue", value: "#465CFF", on: onColor("#465CFF"), note: "默认主色" },
        { label: "Blue Light", value: "#8F9BFF", on: onColor("#8F9BFF") },
        { label: "Blue Dark", value: "#2B3FFF", on: onColor("#2B3FFF") },
        { label: "Indigo", value: "#3D5AFE", on: onColor("#3D5AFE") },
        { label: "Violet", value: "#8A3FFC", on: onColor("#8A3FFC") },
        { label: "Grape", value: "#5B2EFF", on: onColor("#5B2EFF") },
        { label: "Pink", value: "#FF3D8D", on: onColor("#FF3D8D") },
        { label: "Orange", value: "#FF7A00", on: onColor("#FF7A00") },
        { label: "Teal", value: "#12B5A6", on: onColor("#12B5A6") },
        { label: "Cyan", value: "#00D4FF", on: onColor("#00D4FF") },
        { label: "Lime", value: "#8BD300", on: onColor("#8BD300") },
        { label: "Brown", value: "#8B5E34", on: onColor("#8B5E34") }
      ]
    },
    {
      groupId: "status",
      groupName: "状态色",
      swatches: [
        { label: "Success", value: "#09BE4F", on: onColor("#09BE4F") },
        { label: "Warning", value: "#FFB703", on: onColor("#FFB703") },
        { label: "Danger", value: "#FF2B2B", on: onColor("#FF2B2B") },
        { label: "Info", value: "#00B8D9", on: onColor("#00B8D9") }
      ]
    },
    {
      groupId: "neutral",
      groupName: "中性色阶",
      swatches: [
        { label: "N0", value: "#FFFFFF", on: onColor("#FFFFFF") },
        { label: "N50", value: "#FAFBFC", on: onColor("#FAFBFC") },
        { label: "N100", value: "#F4F6F8", on: onColor("#F4F6F8") },
        { label: "N200", value: "#E8EDF2", on: onColor("#E8EDF2") },
        { label: "N300", value: "#D9E0E7", on: onColor("#D9E0E7") },
        { label: "N400", value: "#B8C4D0", on: onColor("#B8C4D0") },
        { label: "N500", value: "#8A99A8", on: onColor("#8A99A8") },
        { label: "N600", value: "#5D6B78", on: onColor("#5D6B78") },
        { label: "N700", value: "#3D4852", on: onColor("#3D4852") },
        { label: "N800", value: "#232B33", on: onColor("#232B33") },
        { label: "N900", value: "#101418", on: onColor("#101418") }
      ]
    },
    {
      groupId: "surface",
      groupName: "背景与容器",
      swatches: [
        { label: "Surface", value: "#FAFBFC", on: onColor("#FAFBFC") },
        { label: "Surface 2", value: "#F4F6F8", on: onColor("#F4F6F8") },
        { label: "Elevated", value: "#FFFFFF", on: onColor("#FFFFFF") },
        { label: "Primary 6%", value: "rgba(70, 92, 255, .06)", on: "#101418" },
        { label: "Danger 6%", value: "rgba(255, 43, 43, .06)", on: "#101418" },
        { label: "Warning 10%", value: "rgba(255, 183, 3, .10)", on: "#101418" },
        { label: "Success 6%", value: "rgba(9, 190, 79, .06)", on: "#101418" }
      ]
    },
    {
      groupId: "border",
      groupName: "边界与分割",
      swatches: [
        { label: "Border", value: "rgba(16,20,24,.08)", on: "#FFFFFF" },
        { label: "Border Strong", value: "rgba(16,20,24,.16)", on: "#FFFFFF" },
        { label: "Divider", value: "rgba(16,20,24,.06)", on: "#FFFFFF" },
        { label: "Outline", value: "#E8EDF2", on: onColor("#E8EDF2") }
      ]
    },
    {
      groupId: "overlay",
      groupName: "遮罩透明度",
      swatches: [
        { label: "Mask 10%", value: "rgba(0,0,0,.10)", on: "#FFFFFF" },
        { label: "Mask 20%", value: "rgba(0,0,0,.20)", on: "#FFFFFF" },
        { label: "Mask 40%", value: "rgba(0,0,0,.40)", on: "#FFFFFF" },
        { label: "Mask 60%", value: "rgba(0,0,0,.60)", on: "#FFFFFF" }
      ]
    },
    {
      groupId: "gradients",
      groupName: "渐变方案",
      swatches: [
        { label: "Blue → Violet", value: "#465CFF / #8A3FFC", on: "#FFFFFF", gradient: "linear-gradient(90deg, #465CFF 0%, #8A3FFC 100%)" },
        { label: "Pink → Orange", value: "#FF3D8D / #FF7A00", on: "#FFFFFF", gradient: "linear-gradient(90deg, #FF3D8D 0%, #FF7A00 100%)" },
        { label: "Teal → Cyan", value: "#12B5A6 / #00D4FF", on: "#FFFFFF", gradient: "linear-gradient(90deg, #12B5A6 0%, #00D4FF 100%)" },
        { label: "Danger Soft", value: "#FF8A8A / #FF2B2B", on: "#FFFFFF", gradient: "linear-gradient(90deg, #FF8A8A 0%, #FF2B2B 100%)" },
        { label: "Lime → Green", value: "#8BD300 / #09BE4F", on: "#101418", gradient: "linear-gradient(90deg, #8BD300 0%, #09BE4F 100%)" },
        { label: "Amber → Orange", value: "#FFB703 / #FF7A00", on: "#101418", gradient: "linear-gradient(90deg, #FFB703 0%, #FF7A00 100%)" }
      ]
    }
  ];
  const _sfc_main$5 = /* @__PURE__ */ vue.defineComponent({
    __name: "color",
    setup(__props, { expose: __expose }) {
      __expose();
      const groups = vue.computed(() => ZhimoColors);
      function displayValue(c) {
        return c.gradient && c.gradient.length > 0 ? c.gradient : c.value;
      }
      function cardStyle(c) {
        if (c.gradient && c.gradient.length > 0) {
          return { background: c.gradient };
        }
        return { backgroundColor: c.value };
      }
      function copyColor(c) {
        const v = displayValue(c);
        uni.setClipboardData({
          data: v,
          success: () => uni.showToast({ title: "已复制", icon: "none" })
        });
      }
      const __returned__ = { groups, displayValue, cardStyle, copyColor };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    return vue.openBlock(), vue.createElementBlock("scroll-view", {
      "scroll-y": "",
      class: "page"
    }, [
      vue.createElementVNode("view", { class: "head" }, [
        vue.createVNode(_component_z_title, {
          title: "颜色",
          desc: "点击色卡可复制颜色值"
        })
      ]),
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($setup.groups, (g) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            key: g.groupId,
            class: "group"
          }, [
            vue.createVNode(_component_z_title, {
              title: g.groupName,
              line: "",
              lineColor: "var(--zm-primary, #465CFF)",
              size: 28
            }, null, 8, ["title"]),
            vue.createElementVNode("view", { class: "grid" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList(g.swatches, (c) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: g.groupId + "-" + c.label,
                    class: "card",
                    style: vue.normalizeStyle($setup.cardStyle(c)),
                    onClick: ($event) => $setup.copyColor(c)
                  }, [
                    vue.createElementVNode("view", { class: "card__top" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          class: "card__name",
                          style: vue.normalizeStyle({ color: c.on })
                        },
                        vue.toDisplayString(c.label),
                        5
                        /* TEXT, STYLE */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "card__bottom" }, [
                      vue.createElementVNode(
                        "text",
                        {
                          class: "card__val",
                          style: vue.normalizeStyle({ color: c.on })
                        },
                        vue.toDisplayString($setup.displayValue(c)),
                        5
                        /* TEXT, STYLE */
                      )
                    ])
                  ], 12, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ]);
        }),
        128
        /* KEYED_FRAGMENT */
      )),
      vue.createElementVNode("view", { style: { "height": "48rpx" } })
    ]);
  }
  const PagesDefaultColor = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-be3b9639"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/default/color.vue"]]);
  const _sfc_main$4 = /* @__PURE__ */ vue.defineComponent({
    __name: "ui-number",
    props: {
      value: { type: [Number, String], required: true },
      size: { type: [Number, String], required: false, default: 28 },
      color: { type: String, required: false, default: "#222" },
      weight: { type: [Number, String], required: false, default: 600 },
      font: { type: String, required: false, default: "system" },
      family: { type: String, required: false, default: "" },
      tracking: { type: [Number, String], required: false, default: 0 }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      function toRpx(val) {
        const n = typeof val === "number" ? val : Number(val);
        return Number.isFinite(n) ? `${n}rpx` : "";
      }
      const text = vue.computed(() => String(props.value ?? ""));
      const fontClass = vue.computed(() => {
        return `ui-number--${props.font}`;
      });
      const styleObj = vue.computed(() => {
        const style = {
          fontSize: toRpx(props.size) || "28rpx",
          color: props.color,
          fontWeight: String(props.weight),
          letterSpacing: toRpx(props.tracking) || "0rpx",
          fontVariantNumeric: "tabular-nums lining-nums"
        };
        if (props.family && props.family.length > 0) {
          style.fontFamily = props.family;
        }
        return style;
      });
      const __returned__ = { props, toRpx, text, fontClass, styleObj };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "text",
      {
        class: vue.normalizeClass(["ui-number", $setup.fontClass]),
        style: vue.normalizeStyle($setup.styleObj)
      },
      vue.toDisplayString($setup.text),
      7
      /* TEXT, CLASS, STYLE */
    );
  }
  const __easycom_0 = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-d0a0687a"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/ui-number/ui-number.vue"]]);
  const price = "¥ 128,888.00";
  const timer = "09:18:45";
  const big = "1,234,567";
  const rate = "98.6%";
  const report = "2026.01";
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "number",
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = { price, timer, big, rate, report };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_ui_number = resolveEasycom(vue.resolveDynamicComponent("ui-number"), __easycom_0);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("view", { class: "title" }, "Number（数字字体）"),
        vue.createElementVNode("view", { class: "desc" }, [
          vue.createTextVNode(" 用 "),
          vue.createElementVNode("text", { class: "code" }, "ui-number"),
          vue.createTextVNode(" 让数字更耐看，内置几套“常见数字字体栈”。 你也可以传 "),
          vue.createElementVNode("text", { class: "code" }, "family"),
          vue.createTextVNode(" 指定自定义字体。 ")
        ])
      ]),
      vue.createElementVNode("view", { class: "grid" }, [
        vue.createElementVNode("view", { class: "card" }, [
          vue.createElementVNode("view", { class: "label" }, "system（默认）"),
          vue.createVNode(_component_ui_number, {
            value: $setup.price,
            size: 44,
            font: "system"
          }),
          vue.createElementVNode("view", { class: "sub" }, "适合大多数场景")
        ]),
        vue.createElementVNode("view", { class: "card" }, [
          vue.createElementVNode("view", { class: "label" }, "mono（等宽对齐）"),
          vue.createVNode(_component_ui_number, {
            value: $setup.timer,
            size: 44,
            font: "mono"
          }),
          vue.createElementVNode("view", { class: "sub" }, "计时/金额/对齐最舒服")
        ]),
        vue.createElementVNode("view", { class: "card" }, [
          vue.createElementVNode("view", { class: "label" }, "condensed（紧凑看板）"),
          vue.createVNode(_component_ui_number, {
            value: $setup.big,
            size: 48,
            font: "condensed"
          }),
          vue.createElementVNode("view", { class: "sub" }, "仪表盘/统计卡片")
        ]),
        vue.createElementVNode("view", { class: "card" }, [
          vue.createElementVNode("view", { class: "label" }, "rounded（圆润 UI）"),
          vue.createVNode(_component_ui_number, {
            value: $setup.rate,
            size: 44,
            font: "rounded"
          }),
          vue.createElementVNode("view", { class: "sub" }, "更亲和的数字风格")
        ]),
        vue.createElementVNode("view", { class: "card" }, [
          vue.createElementVNode("view", { class: "label" }, "serif（报告风）"),
          vue.createVNode(_component_ui_number, {
            value: $setup.report,
            size: 44,
            font: "serif"
          }),
          vue.createElementVNode("view", { class: "sub" }, "报表/内容型页面")
        ])
      ]),
      vue.createElementVNode("view", { class: "card wide" }, [
        vue.createElementVNode("view", { class: "label" }, "用法示例"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_ui_number, {
            value: 123456789088e-2,
            size: 40,
            font: "mono",
            tracking: 1
          })
        ]),
        vue.createElementVNode("view", { class: "codebox" }, [
          vue.createElementVNode("text", { class: "code" }, '<ui-number :value="1234567890.88" :size="40" font="mono" :tracking="1" />')
        ])
      ])
    ]);
  }
  const PagesDefaultNumber = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-2eb27416"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/default/number.vue"]]);
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "z-button",
    props: {
      text: { type: String, required: false, default: "" },
      type: { type: String, required: false, default: "default" },
      size: { type: String, required: false, default: "md" },
      plain: { type: Boolean, required: false, default: false },
      round: { type: Boolean, required: false, default: false },
      block: { type: Boolean, required: false, default: false },
      width: { type: [String, Boolean], required: false, default: false },
      height: { type: String, required: false, default: "" },
      radius: { type: String, required: false, default: "" },
      margin: { type: [String, Array], required: false, default: () => [] },
      background: { type: String, required: false, default: "" },
      color: { type: String, required: false, default: "" },
      borderColor: { type: String, required: false, default: "" },
      disabled: { type: Boolean, required: false, default: false },
      disabledBackground: { type: String, required: false, default: "" },
      disabledColor: { type: String, required: false, default: "" },
      loading: { type: Boolean, required: false, default: false },
      loadingText: { type: String, required: false, default: "" },
      loadingColor: { type: String, required: false, default: "" },
      loadingSize: { type: String, required: false, default: "26rpx" }
    },
    emits: ["click", "update:loading"],
    setup(__props, { expose: __expose, emit: __emit }) {
      const props = __props;
      const emit = __emit;
      const localLoading = vue.ref(false);
      vue.watch(
        () => props.loading,
        (v) => {
          localLoading.value = v;
        },
        { immediate: true }
      );
      const isLoading = vue.computed(() => !!localLoading.value);
      const PALETTE = {
        default: { bg: "#ffffff", fg: "#1f2937", bd: "#d1d5db" },
        primary: { bg: "#3b82f6", fg: "#ffffff", bd: "#3b82f6" },
        success: { bg: "#22c55e", fg: "#ffffff", bd: "#22c55e" },
        warning: { bg: "#f59e0b", fg: "#111827", bd: "#f59e0b" },
        danger: { bg: "#ef4444", fg: "#ffffff", bd: "#ef4444" },
        info: { bg: "#06b6d4", fg: "#ffffff", bd: "#06b6d4" },
        dark: { bg: "#111827", fg: "#ffffff", bd: "#111827" },
        light: { bg: "#f3f4f6", fg: "#111827", bd: "#e5e7eb" },
        gray: { bg: "#6b7280", fg: "#ffffff", bd: "#6b7280" },
        purple: { bg: "#8b5cf6", fg: "#ffffff", bd: "#8b5cf6" },
        pink: { bg: "#ec4899", fg: "#ffffff", bd: "#ec4899" },
        teal: { bg: "#14b8a6", fg: "#ffffff", bd: "#14b8a6" },
        cyan: { bg: "#22d3ee", fg: "#0f172a", bd: "#22d3ee" },
        orange: { bg: "#fb923c", fg: "#111827", bd: "#fb923c" },
        indigo: { bg: "#6366f1", fg: "#ffffff", bd: "#6366f1" },
        black: { bg: "#000000", fg: "#ffffff", bd: "#000000" },
        yellow: { bg: "#fde047", fg: "#111827", bd: "#fde047" },
        link: { bg: "transparent", fg: "#3b82f6", bd: "transparent" }
      };
      function normalize4(v) {
        const arr = Array.isArray(v) ? v : [v];
        const a0 = arr[0] ?? "0";
        const a1 = arr[1] ?? a0;
        const a2 = arr[2] ?? a0;
        const a3 = arr[3] ?? a1;
        return [a0, a1, a2, a3];
      }
      const margin4 = vue.computed(() => normalize4(props.margin));
      const base = vue.computed(() => PALETTE[props.type] ?? PALETTE.default);
      const bgColor = vue.computed(() => {
        if (props.disabled)
          return props.disabledBackground || "#e5e7eb";
        if (props.background)
          return props.background;
        if (props.plain)
          return "transparent";
        return base.value.bg;
      });
      const bdColor = vue.computed(() => {
        if (props.borderColor)
          return props.borderColor;
        if (props.plain)
          return base.value.bg === "transparent" ? base.value.fg : base.value.bg;
        return base.value.bd;
      });
      const textColor = vue.computed(() => {
        if (props.disabled)
          return props.disabledColor || "#9ca3af";
        if (props.color)
          return props.color;
        if (props.plain)
          return base.value.bg === "transparent" ? base.value.fg : base.value.bg;
        return base.value.fg;
      });
      const radius = vue.computed(() => {
        if (props.round)
          return "9999rpx";
        if (props.radius)
          return props.radius;
        return "14rpx";
      });
      const height = vue.computed(() => {
        if (props.height)
          return props.height;
        if (props.size === "xs")
          return "56rpx";
        if (props.size === "sm")
          return "72rpx";
        if (props.size === "lg")
          return "96rpx";
        return "84rpx";
      });
      const paddingX = vue.computed(() => {
        if (props.size === "xs")
          return "18rpx";
        if (props.size === "sm")
          return "22rpx";
        if (props.size === "lg")
          return "30rpx";
        return "26rpx";
      });
      const fontSize = vue.computed(() => {
        if (props.size === "xs")
          return "24rpx";
        if (props.size === "sm")
          return "26rpx";
        if (props.size === "lg")
          return "30rpx";
        return "28rpx";
      });
      const width = vue.computed(() => {
        if (props.block)
          return "100%";
        if (props.width === true)
          return "100%";
        if (typeof props.width === "string" && props.width.length > 0)
          return props.width;
        return "auto";
      });
      const styleObj = vue.computed(() => ({
        width: width.value,
        height: height.value,
        paddingLeft: paddingX.value,
        paddingRight: paddingX.value,
        marginTop: margin4.value[0],
        marginRight: margin4.value[1],
        marginBottom: margin4.value[2],
        marginLeft: margin4.value[3],
        borderRadius: radius.value,
        background: bgColor.value,
        borderColor: bdColor.value,
        opacity: props.disabled && !props.disabledBackground ? 0.55 : 1
      }));
      const cls = vue.computed(() => [
        props.type === "link" ? "z-btn--link" : "",
        props.plain ? "z-btn--plain" : "",
        props.block ? "z-btn--block" : "",
        props.disabled ? "z-btn--disabled" : "",
        isLoading.value ? "z-btn--loading" : ""
      ]);
      const displayText = vue.computed(() => {
        if (isLoading.value && props.loadingText)
          return props.loadingText;
        if (props.text)
          return props.text;
        return "";
      });
      const spinnerStyle = vue.computed(() => {
        const c = props.loadingColor || textColor.value;
        return {
          width: props.loadingSize,
          height: props.loadingSize,
          borderTopColor: c,
          borderRightColor: c
        };
      });
      function onTap(ev) {
        if (props.disabled || isLoading.value)
          return;
        emit("click", ev);
      }
      function setLoading(v) {
        localLoading.value = !!v;
        emit("update:loading", !!v);
      }
      __expose({ setLoading });
      const __returned__ = { props, emit, localLoading, isLoading, PALETTE, normalize4, margin4, base, bgColor, bdColor, textColor, radius, height, paddingX, fontSize, width, styleObj, cls, displayText, spinnerStyle, onTap, setLoading };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["z-btn", $setup.cls]),
        style: vue.normalizeStyle($setup.styleObj),
        onClick: $setup.onTap
      },
      [
        vue.createElementVNode("view", { class: "z-btn__inner" }, [
          $setup.isLoading ? (vue.openBlock(), vue.createElementBlock(
            "view",
            {
              key: 0,
              class: "z-btn__spinner",
              style: vue.normalizeStyle($setup.spinnerStyle),
              "aria-hidden": "true"
            },
            null,
            4
            /* STYLE */
          )) : vue.createCommentVNode("v-if", true),
          $setup.displayText ? (vue.openBlock(), vue.createElementBlock(
            "text",
            {
              key: 1,
              class: "z-btn__text",
              style: vue.normalizeStyle({ color: $setup.textColor, fontSize: $setup.fontSize })
            },
            vue.toDisplayString($setup.displayText),
            5
            /* TEXT, STYLE */
          )) : vue.renderSlot(_ctx.$slots, "default", { key: 2 }, void 0, true)
        ])
      ],
      6
      /* CLASS, STYLE */
    );
  }
  const __easycom_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-c80036ed"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/uni_modules/zhimo-ui/components/z-button/z-button.vue"]]);
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "button",
    setup(__props, { expose: __expose }) {
      __expose();
      const loadingA = vue.ref(false);
      const loadingB = vue.ref(false);
      const btnRef = vue.ref(null);
      function toast(msg) {
        uni.showToast({ title: msg, icon: "none" });
      }
      function startLoadingA() {
        loadingA.value = true;
        setTimeout(() => loadingA.value = false, 1e3);
      }
      function startLoadingB() {
        loadingB.value = true;
        setTimeout(() => loadingB.value = false, 1200);
      }
      function methodLoading() {
        const inst = btnRef.value;
        if (!(inst == null ? void 0 : inst.setLoading))
          return;
        inst.setLoading(true);
        setTimeout(() => inst.setLoading(false), 900);
      }
      const __returned__ = { loadingA, loadingB, btnRef, toast, startLoadingA, startLoadingB, methodLoading };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    const _component_z_title = resolveEasycom(vue.resolveDynamicComponent("z-title"), __easycom_0$8);
    const _component_z_button = resolveEasycom(vue.resolveDynamicComponent("z-button"), __easycom_1);
    return vue.openBlock(), vue.createElementBlock("view", { class: "page" }, [
      vue.createVNode(_component_z_title, {
        title: "z-button",
        desc: "Vue3 版本：支持禁用 / 加载 / 多色主题"
      }),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec__t" }, "基础"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            text: "默认",
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.toast("默认"))
          }),
          vue.createVNode(_component_z_button, {
            type: "primary",
            text: "Primary",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.toast("Primary"))
          }),
          vue.createVNode(_component_z_button, {
            type: "success",
            text: "Success",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.toast("Success"))
          })
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "warning",
            text: "Warning",
            onClick: _cache[3] || (_cache[3] = ($event) => $setup.toast("Warning"))
          }),
          vue.createVNode(_component_z_button, {
            type: "danger",
            text: "Danger",
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.toast("Danger"))
          }),
          vue.createVNode(_component_z_button, {
            type: "info",
            text: "Info",
            onClick: _cache[5] || (_cache[5] = ($event) => $setup.toast("Info"))
          })
        ])
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec__t" }, "更多颜色"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "purple",
            text: "Purple"
          }),
          vue.createVNode(_component_z_button, {
            type: "pink",
            text: "Pink"
          }),
          vue.createVNode(_component_z_button, {
            type: "teal",
            text: "Teal"
          })
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "cyan",
            text: "Cyan"
          }),
          vue.createVNode(_component_z_button, {
            type: "orange",
            text: "Orange"
          }),
          vue.createVNode(_component_z_button, {
            type: "indigo",
            text: "Indigo"
          })
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "dark",
            text: "Dark"
          }),
          vue.createVNode(_component_z_button, {
            type: "gray",
            text: "Gray"
          }),
          vue.createVNode(_component_z_button, {
            type: "yellow",
            text: "Yellow"
          })
        ]),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "black",
            text: "Black"
          }),
          vue.createVNode(_component_z_button, {
            type: "light",
            text: "Light"
          }),
          vue.createVNode(_component_z_button, {
            type: "link",
            text: "Link",
            onClick: _cache[6] || (_cache[6] = ($event) => $setup.toast("Link"))
          })
        ])
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec__t" }, "禁用"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            disabled: "",
            text: "禁用按钮"
          }),
          vue.createVNode(_component_z_button, {
            disabled: "",
            type: "primary",
            text: "禁用 Primary"
          }),
          vue.createVNode(_component_z_button, {
            disabled: "",
            plain: "",
            type: "danger",
            text: "禁用 Plain"
          })
        ])
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec__t" }, "加载（prop 控制）"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(_component_z_button, {
            type: "primary",
            loading: $setup.loadingA,
            "loading-text": "加载中…",
            disabled: $setup.loadingA,
            text: "点击加载 1s",
            onClick: $setup.startLoadingA
          }, null, 8, ["loading", "disabled"]),
          vue.createVNode(_component_z_button, {
            type: "success",
            plain: "",
            loading: $setup.loadingB,
            "loading-text": "提交中…",
            disabled: $setup.loadingB,
            text: "点击提交 1.2s",
            onClick: $setup.startLoadingB
          }, null, 8, ["loading", "disabled"])
        ])
      ]),
      vue.createElementVNode("view", { class: "sec" }, [
        vue.createElementVNode("text", { class: "sec__t" }, "加载（方法控制）"),
        vue.createElementVNode("view", { class: "row" }, [
          vue.createVNode(
            _component_z_button,
            {
              ref: "btnRef",
              type: "warning",
              text: "调用 setLoading()",
              onClick: $setup.methodLoading
            },
            null,
            512
            /* NEED_PATCH */
          ),
          vue.createVNode(_component_z_button, {
            type: "default",
            plain: "",
            text: "说明：ref.value.setLoading(true/false)"
          })
        ])
      ])
    ]);
  }
  const PagesShowcaseButton = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-908951b2"], ["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/pages/showcase/button.vue"]]);
  __definePage("pages/index", PagesIndex);
  __definePage("pages/showcase/layout", PagesShowcaseLayout);
  __definePage("pages/showcase/gird", PagesShowcaseGird);
  __definePage("pages/showcase/panel", PagesShowcasePanel);
  __definePage("pages/showcase/order_panels", PagesShowcaseOrderPanels);
  __definePage("pages/showcase/list", PagesShowcaseList);
  __definePage("pages/showcase/card", PagesShowcaseCard);
  __definePage("pages/showcase/hscroll", PagesShowcaseHscroll);
  __definePage("pages/showcase/dragdeck", PagesShowcaseDragdeck);
  __definePage("pages/showcase/banner-curve", PagesShowcaseBannerCurve);
  __definePage("pages/showcase/spacer", PagesShowcaseSpacer);
  __definePage("pages/showcase/bg-image", PagesShowcaseBgImage);
  __definePage("pages/showcase/title", PagesShowcaseTitle);
  __definePage("pages/default/color", PagesDefaultColor);
  __definePage("pages/default/number", PagesDefaultNumber);
  __definePage("pages/showcase/button", PagesShowcaseButton);
  const _sfc_main = {
    onLaunch: function() {
      formatAppLog("log", "at App.vue:4", "App Launch");
    },
    onShow: function() {
      formatAppLog("log", "at App.vue:7", "App Show");
    },
    onHide: function() {
      formatAppLog("log", "at App.vue:10", "App Hide");
    }
  };
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "C:/Users/111/Documents/HBuilderProjects/织梦UI/App.vue"]]);
  function createApp() {
    const app = vue.createVueApp(App);
    return {
      app
    };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
