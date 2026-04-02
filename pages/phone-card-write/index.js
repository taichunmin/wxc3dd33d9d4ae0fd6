(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [40], {
    505: function(e, t, c) {},
    552: function(e, t, c) {
      c.r(t);
      var n = c(12),
        a = c(16),
        s = c(102),
        r = c(35),
        i = c(11),
        o = c(14),
        j = c(7),
        u = c(8),
        l = c(33),
        b = c(0),
        d = c(3),
        f = (c(505), c(34)),
        m = c(47),
        O = c(28),
        h = c(2),
        p = c.n(h),
        g = c(88),
        x = c(29),
        C = c(100),
        w = c(75),
        N = c(1),
        I = function() {
          var e = p.a.getRealtimeLogManager(),
            t = Object(l.useAtom)(f.b),
            c = Object(u.a)(t, 1)[0],
            n = Object(O.c)((function(e) {
              return e.card
            })),
            I = Object(b.useState)({
              progress: 0,
              title: "",
              tips: ""
            }),
            v = Object(u.a)(I, 2),
            k = v[0],
            F = v[1],
            L = Object(b.useState)(""),
            M = Object(u.a)(L, 2),
            y = M[0],
            S = M[1],
            T = Object(b.useState)(1),
            H = Object(u.a)(T, 2),
            U = H[0],
            D = H[1],
            A = function(e) {
              F(Object(j.a)(Object(j.a)({}, k), {}, {
                progress: 0,
                title: "",
                tips: ""
              })), p.a.showModal({
                title: "错误",
                content: e,
                confirmText: "重试",
                success: function(e) {
                  e.confirm ? J() : e.cancel && S("")
                }
              })
            },
            B = function() {
              var t = Object(o.a)(Object(i.a)().m((function t() {
                var a;
                return Object(i.a)().w((function(t) {
                  for (;;) switch (t.n) {
                    case 0:
                      return p.a.showLoading({
                        title: "写卡中..."
                      }), F(Object(j.a)(Object(j.a)({}, k), {}, {
                        progress: 1,
                        title: "IC卡写卡号中",
                        tips: "写卡期间请勿移动卡片"
                      })), t.n = 1, Object(g.a)(c, n.IC.source, "normal", !0, (function(e) {
                        F(Object(j.a)(Object(j.a)({}, k), {}, {
                          progress: e,
                          title: "IC卡写卡号中",
                          tips: "写卡期间请勿移动卡片"
                        }))
                      })).then((function(t) {
                        return e.info(n.IC.H, t), {
                          status: !0,
                          error: ""
                        }
                      })).catch((function(t) {
                        return e.error("写卡失败：".concat(n.IC.H), t), {
                          status: !1,
                          error: t
                        }
                      }));
                    case 1:
                      if ((a = t.v).status) {
                        t.n = 2;
                        break
                      }
                      return p.a.hideLoading(), F(Object(j.a)(Object(j.a)({}, k), {}, {
                        progress: 0,
                        title: "",
                        tips: ""
                      })), p.a.showModal({
                        title: "错误",
                        content: a.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? B() : e.cancel && S("")
                        }
                      }), t.a(2);
                    case 2:
                      F(Object(j.a)(Object(j.a)({}, k), {}, {
                        progress: 0,
                        title: "",
                        tips: ""
                      })), p.a.hideLoading(), p.a.showModal({
                        title: "提示",
                        content: "卡号写入成功",
                        confirmText: "下一步",
                        success: function(e) {
                          e.confirm && D(2)
                        }
                      });
                    case 3:
                      return t.a(2)
                  }
                }), t)
              })));
              return function() {
                return t.apply(this, arguments)
              }
            }(),
            J = function() {
              var t = Object(o.a)(Object(i.a)().m((function t() {
                var a;
                return Object(i.a)().w((function(t) {
                  for (;;) switch (t.n) {
                    case 0:
                      return p.a.showLoading({
                        title: "卡号验证"
                      }), t.n = 1, Object(C.a)(c).then((function(e) {
                        return {
                          status: !0,
                          number: e.number,
                          error: ""
                        }
                      })).catch((function(t) {
                        return e.error("读卡号失败：".concat(n.IC.H), t), {
                          status: !1,
                          number: "",
                          error: t
                        }
                      }));
                    case 1:
                      if (a = t.v, p.a.hideLoading(), a.status) {
                        t.n = 2;
                        break
                      }
                      return p.a.showModal({
                        title: "错误",
                        content: a.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? J() : e.cancel && S("")
                        }
                      }), t.a(2);
                    case 2:
                      if (a.number.toUpperCase() === n.IC.H.toUpperCase()) {
                        t.n = 3;
                        break
                      }
                      return p.a.showModal({
                        title: "错误",
                        content: "卡号不一致，请检查手机手环NFC模拟是否操作正确",
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? J() : e.cancel && S("")
                        }
                      }), t.a(2);
                    case 3:
                      p.a.showLoading({
                        title: "写卡中..."
                      }), F(Object(j.a)(Object(j.a)({}, k), {}, {
                        progress: 1,
                        title: "IC卡写卡中",
                        tips: "写卡期间请勿移动卡片"
                      })), Object(g.a)(c, n.IC.source, "fast", !1, (function(e) {
                        F(Object(j.a)(Object(j.a)({}, k), {}, {
                          progress: e,
                          title: "IC卡写卡中",
                          tips: "写卡期间请勿移动卡片"
                        }))
                      })).then((function(t) {
                        p.a.hideLoading();
                        var c = Object(w.b)(t);
                        if (!c.success) return Object(x.a)("写卡失败"), e.error("写卡失败：".concat(n.IC.H), c.message), void A(c.message);
                        Object(x.a)("写卡成功"), p.a.showModal({
                          title: "提示",
                          content: c.message,
                          showCancel: !1,
                          success: function(e) {
                            e.confirm && (S(""), D(1), p.a.navigateBack({
                              delta: 1
                            }))
                          }
                        })
                      })).catch((function(t) {
                        p.a.hideLoading(), Object(x.a)("写卡失败"), e.error("写卡失败：".concat(n.IC.H), t), A(t)
                      }));
                    case 4:
                      return t.a(2)
                  }
                }), t)
              })));
              return function() {
                return t.apply(this, arguments)
              }
            }();
          return Object(b.useEffect)((function() {
            y.length > 0 && F({
              title: "",
              tips: "",
              progress: 0
            })
          }), [y]), Object(h.useDidShow)((function() {
            p.a.setKeepScreenOn({
              keepScreenOn: !0
            })
          })), Object(N.jsxs)(d.j, {
            className: "device-info",
            children: [Object(N.jsx)(m.a, {}), 2 === U && Object(N.jsxs)(N.Fragment, {
              children: [Object(N.jsxs)(d.j, {
                className: "state-info",
                children: [Object(N.jsxs)(s.a, {
                  className: "state-swiper",
                  autoplay: 3e3,
                  children: [Object(N.jsx)(s.a.Item, {
                    children: Object(N.jsx)(r.a, {
                      className: "image",
                      mode: "widthFix",
                      src: "https://nfctools.nfcreader.net/nice-content/2023100205535325.jpg"
                    })
                  }), Object(N.jsx)(s.a.Item, {
                    children: Object(N.jsx)(r.a, {
                      className: "image",
                      mode: "widthFix",
                      src: "https://nfctools.nfcreader.net/nice-content/2023100205535446.jpg"
                    })
                  })]
                }), Object(N.jsx)(d.j, {
                  className: "nice-h3 nice-text-center nice-mt-4",
                  children: "第二步：写入手机手环NFC"
                }), Object(N.jsx)(d.j, {
                  className: "nice-text-muted nice-mt-3",
                  children: "完成第1步以后，将手机手环NFC放在设备感应区，点击写入按钮，等待提示写卡完成。如果提示“识别到卡号错误，请重新操作”，代表手机/手环NFC模拟步骤操作错误，请注意使用模拟实体卡功能（非自定义白卡/创建空白卡）。"
                })]
              }), Object(N.jsx)(d.j, {
                className: "device-info-action nice-text-center nice-mt-auto",
                children: Object(N.jsxs)(a.b, {
                  loading: k.progress > 0,
                  disabled: k.progress > 0,
                  className: "nice-btn nice-btn-primary",
                  color: "primary",
                  shape: "round",
                  block: !0,
                  onClick: function() {
                    J()
                  },
                  children: [k.progress > 0 ? "".concat(k.progress, "%") : "", "写入手机/手环"]
                })
              })]
            }), 1 === U && Object(N.jsxs)(N.Fragment, {
              children: [Object(N.jsxs)(d.j, {
                className: "state-info",
                children: [Object(N.jsx)(r.a, {
                  className: "image",
                  mode: "widthFix",
                  src: "https://nfctools.nfcreader.net/nice-content/check.png"
                }), Object(N.jsx)(d.j, {
                  className: "nice-h3 nice-text-center nice-mt-4",
                  children: "第一步：制作转接卡（中介卡）"
                }), Object(N.jsx)(d.j, {
                  className: "nice-text-muted nice-mt-3",
                  children: "使用IC复制空卡（UID/CUID卡），放在设备感应区域，点击按钮，写入卡号。写入完成以后，打开手机/手环的模拟实体卡功能，模拟写好的空白卡。"
                })]
              }), Object(N.jsxs)(d.j, {
                className: "device-info-action nice-text-center nice-mt-auto",
                children: [Object(N.jsx)(a.b, {
                  loading: k.progress > 0,
                  disabled: k.progress > 0,
                  className: "nice-btn nice-btn-primary",
                  color: "primary",
                  shape: "round",
                  block: !0,
                  onClick: function() {
                    B()
                  },
                  children: "写入卡号"
                }), Object(N.jsx)(d.j, {
                  className: "nice-text-muted nice-mt-3",
                  onClick: function() {
                    D(2)
                  },
                  children: "已完成，跳过当前步骤"
                })]
              })]
            })]
          })
        };
      Page(Object(n.createPageConfig)(I, "pages/phone-card-write/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "写手机手环NFC",
        enableShareAppMessage: !1
      } || {})), t.default = I
    }
  },
  [
    [552, 0, 1, 2, 3]
  ]
]);