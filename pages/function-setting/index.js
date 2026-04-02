(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [30], {
    533: function(e, t, c) {},
    557: function(e, t, c) {
      c.r(t);
      var a = c(12),
        n = c(30),
        s = c(59),
        i = c(8),
        o = (c(533), c(3)),
        j = c(2),
        g = c.n(j),
        O = c(0),
        r = c(58),
        b = c(1),
        S = function() {
          var e = Object(O.useState)(g.a.getStorageSync("sak88") || !1),
            t = Object(i.a)(e, 2),
            c = t[0],
            a = t[1],
            j = Object(O.useState)(g.a.getStorageSync("ENCRYPTED_ZERO_SECTORS") || !1),
            S = Object(i.a)(j, 2),
            u = S[0],
            f = S[1],
            d = Object(O.useState)(g.a.getStorageSync("WRITE_CARD_TIPS") || "yes"),
            E = Object(i.a)(d, 2),
            h = E[0],
            l = E[1],
            x = Object(O.useState)(g.a.getStorageSync("POWER_DISPLAY") || "no"),
            _ = Object(i.a)(x, 2),
            y = _[0],
            I = _[1],
            k = Object(O.useState)(g.a.getStorageSync("NON_FULL_KEY_READ") || !1),
            C = Object(i.a)(k, 2),
            R = C[0],
            p = C[1],
            A = Object(O.useState)(g.a.getStorageSync("HID_ENABLE") || !1),
            D = Object(i.a)(A, 2),
            P = D[0],
            N = D[1];
          return Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "sak88",
              data: c
            })
          }), [c]), Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "NON_FULL_KEY_READ",
              data: R
            })
          }), [R]), Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "ENCRYPTED_ZERO_SECTORS",
              data: u
            })
          }), [u]), Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "WRITE_CARD_TIPS",
              data: h
            })
          }), [h]), Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "POWER_DISPLAY",
              data: y
            })
          }), [y]), Object(O.useEffect)((function() {
            g.a.setStorage({
              key: "HID_ENABLE",
              data: P
            })
          }), [P]), Object(b.jsx)(o.j, {
            className: "device-info",
            children: Object(b.jsx)(r.a, {
              initialized: function() {},
              children: Object(b.jsxs)(o.j, {
                className: "nice-p-4",
                children: [Object(b.jsx)(n.d, {
                  align: "center",
                  title: "SAK88 卡",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: c,
                    onChange: function(e) {
                      a(!!e)
                    }
                  })
                }), Object(b.jsx)(n.d, {
                  align: "center",
                  title: "自动加密0扇区",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: u,
                    onChange: function(e) {
                      f(!!e)
                    }
                  })
                }), Object(b.jsx)(n.d, {
                  align: "center",
                  title: "非完整密钥读卡",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: R,
                    onChange: function(e) {
                      p(!!e)
                    }
                  })
                }), Object(b.jsx)(n.d, {
                  align: "center",
                  title: "写卡提示",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: "yes" === h,
                    onChange: function(e) {
                      l(e ? "yes" : "no")
                    }
                  })
                }), Object(b.jsx)(n.d, {
                  align: "center",
                  title: "电量显示",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: "yes" === y,
                    onChange: function(e) {
                      I(e ? "yes" : "no")
                    }
                  })
                }), Object(b.jsx)(n.d, {
                  align: "center",
                  title: "HID ProxCardII",
                  rightIcon: Object(b.jsx)(s.a, {
                    size: "18",
                    checked: P,
                    onChange: function(e) {
                      N(!!e)
                    }
                  })
                })]
              })
            })
          })
        };
      S.enableShareAppMessage = !0, Page(Object(a.createPageConfig)(S, "pages/function-setting/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "功能设置",
        enableShareAppMessage: !0
      } || {})), t.default = S
    }
  },
  [
    [557, 0, 1, 2, 3]
  ]
]);