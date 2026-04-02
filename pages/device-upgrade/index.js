(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [28], {
    545: function(e, t, n) {
      n.r(t);
      var c = n(12),
        a = n(16),
        s = n(188),
        i = n(18),
        o = Object(i.a)("setting-o"),
        r = n(11),
        l = n(14),
        u = n(8);
      var f = n(3),
        j = n(2),
        b = n.n(j),
        d = n(33),
        h = n(0),
        p = n(34),
        g = n(58),
        m = n(13),
        O = n(47),
        x = n(67),
        v = n(21),
        w = {
          length: 0,
          offset: 0,
          block: 0,
          send: 0
        },
        N = function(e, t, n) {
          return w.length = t.length, w.offset = 0, w.block = 0, new Promise((function(c, a) {
            var s = function(e, n) {
                if (e >= n) c(!0);
                else {
                  for (var a = w.offset + 58; a / 4 % 1 != 0;) a -= 1;
                  a > n && (a = n);
                  var s = t.slice(e, a);
                  i(s)
                }
              },
              i = function(t) {
                n((w.offset / w.length * 100).toFixed(2));
                var c = w.offset.toString(16).padStart(8, "0");
                w.block = t.length;
                var s = new ArrayBuffer(t.length + 6),
                  i = new DataView(s);
                i.setUint8(0, 144), i.setUint8(1, parseInt("0x" + c.slice(6, 8))), i.setUint8(2, parseInt("0x" + c.slice(4, 6))), i.setUint8(3, parseInt("0x" + c.slice(2, 4))), i.setUint8(4, parseInt("0x" + c.slice(0, 2))), i.setUint8(5, t.length);
                for (var o = 0; o < t.length; o++) i.setUint8(o + 6, t[o]);
                var r = b.a.getApp().messageID;
                b.a.getApp().messageID = r < 253 ? r + 1 : 1, Object(m.g)(e, b.a.getApp().messageID, s).then((function() {})).catch((function(e) {
                  a("数据发送失败")
                }))
              };
            0 === w.offset && s(w.offset, w.length), b.a.getApp().BLECallback = function(e) {
              var t = Object(m.b)(Object(m.a)(e)),
                n = t.number,
                c = t.data,
                i = b.a.getApp().messageID;
              if (c && n === i) {
                var o, r = parseInt(c[1]);
                0 === r ? (w.offset += w.block, s(w.offset, w.length)) : a(null !== (o = v.a[r]) && void 0 !== o ? o : "未知错误")
              } else a("命令ID冲突")
            }
          }))
        },
        A = n(129),
        C = n(177),
        k = function(e, t, n) {
          return new Promise((function(c, a) {
            var s = new ArrayBuffer(7),
              i = new DataView(s);
            i.setUint8(0, 145), i.setUint8(1, Number("0x" + t.slice(6, 8))), i.setUint8(2, Number("0x" + t.slice(4, 6))), i.setUint8(3, Number("0x" + t.slice(2, 4))), i.setUint8(4, Number("0x" + t.slice(0, 2))), i.setUint8(5, Number("0x" + n.slice(2, 4))), i.setUint8(6, Number("0x" + n.slice(0, 2)));
            var o = b.a.getApp().messageID;
            b.a.getApp().messageID = o < 253 ? o + 1 : 1, Object(m.g)(e, b.a.getApp().messageID, s).catch((function() {
              a("数据发送失败")
            })), b.a.getApp().BLECallback = function(e) {
              var t = Object(m.b)(Object(m.a)(e)),
                n = t.number,
                s = t.data,
                i = b.a.getApp().messageID;
              if (s && n === i) {
                var o, r = parseInt(s[1]);
                0 === r ? c("固件升级成功，设备将自动关机，请重新开机之后连接设备") : a(null !== (o = v.a[r]) && void 0 !== o ? o : "未知错误")
              } else a(!1)
            }
          }))
        },
        I = n(1),
        S = function(e) {
          ! function(e) {
            if (null == e) throw new TypeError("Cannot destructure " + e)
          }(e);
          var t = Object(d.useAtom)(p.b),
            n = Object(u.a)(t, 1)[0],
            c = Object(h.useState)({
              sn: "",
              version: ""
            }),
            i = Object(u.a)(c, 2),
            v = i[0],
            w = i[1],
            S = Object(h.useState)({
              crc: "",
              version: "",
              file: ""
            }),
            U = Object(u.a)(S, 2),
            y = U[0],
            D = U[1],
            M = Object(h.useState)(0),
            F = Object(u.a)(M, 2),
            L = F[0],
            P = F[1],
            T = function() {
              var e = Object(l.a)(Object(r.a)().m((function e(t) {
                var n;
                return Object(r.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return b.a.showLoading({
                        title: "下载固件..."
                      }), n = "", e.n = 1, b.a.downloadFile({
                        url: t,
                        success: function(e) {
                          b.a.hideLoading(), 200 === e.statusCode ? n = e.tempFilePath : b.a.showModal({
                            title: "错误",
                            content: "固件下载失败",
                            showCancel: !1
                          })
                        },
                        fail: function(e) {
                          return b.a.hideLoading(), b.a.showModal({
                            title: "错误",
                            content: "固件下载失败",
                            showCancel: !1
                          }), !1
                        }
                      });
                    case 1:
                      return e.a(2, n)
                  }
                }), e)
              })));
              return function(t) {
                return e.apply(this, arguments)
              }
            }(),
            B = function() {
              var e = Object(l.a)(Object(r.a)().m((function e() {
                var t, c, a, s;
                return Object(r.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return e.n = 1, T(y.file);
                    case 1:
                      if (0 !== (t = e.v).length) {
                        e.n = 2;
                        break
                      }
                      return e.a(2);
                    case 2:
                      b.a.showLoading({
                        title: "固件读取..."
                      }), c = b.a.getFileSystemManager();
                      try {
                        a = c.readFileSync(t, void 0, 0), s = Object(m.a)(a), b.a.hideLoading(), N(n, s, (function(e) {
                          P(e < 1 ? 1 : e)
                        })).then((function() {
                          k(n, s.length.toString(16).padStart(8, "0"), y.crc).then((function(e) {
                            b.a.showModal({
                              title: "成功",
                              content: e,
                              showCancel: !1
                            }), P(0)
                          })).catch((function(e) {
                            P(0), b.a.showModal({
                              title: "失败",
                              content: e,
                              showCancel: !1
                            })
                          }))
                        })).catch((function(e) {
                          b.a.showModal({
                            title: "错误",
                            content: e,
                            showCancel: !1
                          })
                        }))
                      } catch (e) {
                        b.a.hideLoading(), b.a.showModal({
                          title: "错误",
                          content: "固件读取失败",
                          showCancel: !1
                        })
                      }
                    case 3:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }();
          return Object(h.useEffect)((function() {
            n.connected ? Object(C.a)(n).then((function(e) {
              w(e)
            })).catch() : b.a.showModal({
              title: "提示",
              content: "请先连接设备",
              showCancel: !1,
              success: function(e) {
                e.confirm && b.a.switchTab({
                  url: "/pages/index/index"
                })
              }
            })
          }), [n]), Object(h.useEffect)((function() {
            n.localName && D({
              crc: b.a.getApp().devices[n.localName].crc,
              file: b.a.getApp().devices[n.localName].firmware,
              version: b.a.getApp().devices[n.localName].version
            })
          }), [n]), Object(j.useDidShow)((function() {
            b.a.setKeepScreenOn({
              keepScreenOn: !0
            })
          })), Object(I.jsx)(I.Fragment, {
            children: Object(I.jsxs)(f.j, {
              className: "",
              children: [Object(I.jsx)(O.a, {}), Object(I.jsx)(x.a, {}), Object(I.jsx)(g.a, {
                initialized: function(e) {
                  e.token.length
                },
                children: Object(I.jsxs)(f.j, {
                  className: "state-info nice-text-center",
                  children: [Object(I.jsx)(o, {
                    style: {
                      color: "#07c160"
                    },
                    size: "100"
                  }), Object(I.jsx)(f.j, {
                    className: "nice-h3 nice-mt-2",
                    children: "固件升级"
                  }), Object(I.jsx)(f.j, {
                    className: "state-info-card nice-mt-3",
                    children: Object(I.jsxs)(f.j, {
                      children: ["最新版本：", y.version]
                    })
                  }), Object(I.jsxs)(f.j, {
                    className: "state-info-card nice-mt-3",
                    children: [Object(I.jsxs)(f.j, {
                      children: ["SN：", v.sn]
                    }), Object(I.jsxs)(f.j, {
                      children: ["当前版本：", v.version]
                    })]
                  }), L > 0 && Object(I.jsxs)(f.j, {
                    className: "nice-mt-5",
                    children: [Object(I.jsx)(s.a, {
                      animated: !0,
                      label: "".concat(L, "%"),
                      percent: L
                    }), Object(I.jsx)(f.j, {
                      className: "nice-text-muted nice-mt-3",
                      children: "升级中，请保持手机屏幕常亮"
                    })]
                  }), "NFC Tool Max" === n.localName && Object(I.jsx)(I.Fragment, {
                    children: Object(A.a)(y.version.slice(0, -2), v.version.slice(0, -2)) > 0 && n.connected && Object(I.jsx)(f.j, {
                      className: "state-info-action nice-mt-5 nice-pt-5",
                      children: Object(I.jsx)(a.b, {
                        loading: L > 0,
                        disabled: L > 0,
                        className: "nice-btn nice-btn-primary",
                        color: "primary",
                        shape: "round",
                        block: !0,
                        onClick: function() {
                          B()
                        },
                        children: L > 0 ? "升级中" : "开始升级"
                      })
                    })
                  }), "NFC Tool Max" !== n.localName && Object(I.jsx)(I.Fragment, {
                    children: Object(A.a)(y.version, v.version) > 0 && n.connected && Object(I.jsx)(f.j, {
                      className: "state-info-action nice-mt-5 nice-pt-5",
                      children: Object(I.jsx)(a.b, {
                        loading: L > 0,
                        disabled: L > 0,
                        className: "nice-btn nice-btn-primary",
                        color: "primary",
                        shape: "round",
                        block: !0,
                        onClick: function() {
                          B()
                        },
                        children: L > 0 ? "升级中" : "开始升级"
                      })
                    })
                  })]
                })
              })]
            })
          })
        };
      S.defaultProps = {};
      var U = S;
      Page(Object(c.createPageConfig)(U, "pages/device-upgrade/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "固件升级",
        enableShareAppMessage: !1
      } || {})), t.default = U
    }
  },
  [
    [545, 0, 1, 2, 3]
  ]
]);