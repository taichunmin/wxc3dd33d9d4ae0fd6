(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [36], {
    508: function(e, t, c) {},
    549: function(e, t, c) {
      c.r(t);
      var n = c(12),
        r = c(16),
        i = c(188),
        a = c(186),
        s = c(11),
        o = c(14),
        l = c(6),
        j = c(5),
        f = c(3),
        u = c(10),
        b = c.n(u),
        d = c(0),
        x = c(4),
        O = ["className", "dashed", "hairline", "children"];

      function p(e, t) {
        var c = Object.keys(e);
        if (Object.getOwnPropertySymbols) {
          var n = Object.getOwnPropertySymbols(e);
          t && (n = n.filter((function(t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          }))), c.push.apply(c, n)
        }
        return c
      }

      function h(e) {
        for (var t = 1; t < arguments.length; t++) {
          var c = null != arguments[t] ? arguments[t] : {};
          t % 2 ? p(Object(c), !0).forEach((function(t) {
            v(e, t, c[t])
          })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(c)) : p(Object(c)).forEach((function(t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(c, t))
          }))
        }
        return e
      }

      function v(e, t, c) {
        return (t = function(e) {
          var t = function(e, t) {
            if ("object" !== Object(j.a)(e) || null === e) return e;
            var c = e[Symbol.toPrimitive];
            if (void 0 !== c) {
              var n = c.call(e, t || "default");
              if ("object" !== Object(j.a)(n)) return n;
              throw new TypeError("@@toPrimitive must return a primitive value.")
            }
            return ("string" === t ? String : Number)(e)
          }(e, "string");
          return "symbol" === Object(j.a)(t) ? t : String(t)
        }(t)) in e ? Object.defineProperty(e, t, {
          value: c,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : e[t] = c, e
      }

      function m(e, t) {
        if (null == e) return {};
        var c, n, r = function(e, t) {
          if (null == e) return {};
          var c, n, r = {},
            i = Object.keys(e);
          for (n = 0; n < i.length; n++) c = i[n], t.indexOf(c) >= 0 || (r[c] = e[c]);
          return r
        }(e, t);
        if (Object.getOwnPropertySymbols) {
          var i = Object.getOwnPropertySymbols(e);
          for (n = 0; n < i.length; n++) c = i[n], t.indexOf(c) >= 0 || Object.prototype.propertyIsEnumerable.call(e, c) && (r[c] = e[c])
        }
        return r
      }

      function y(e) {
        var t = e.className,
          c = e.dashed,
          n = void 0 !== c && c,
          r = e.hairline,
          i = void 0 === r || r,
          a = e.children,
          s = m(e, O),
          o = function(e) {
            if (void 0 === e) return {
              children: void 0
            };
            if (!d.isValidElement(e)) return {
              children: e
            };
            var t = e;
            return t.type !== y.Text ? {
              children: e
            } : {
              orientation: t.props.orientation,
              children: t
            }
          }(a),
          j = o.orientation,
          u = void 0 === j ? "center" : j,
          p = o.children;
        return d.createElement(f.j, h({
          className: b()(Object(x.a)("divider"), Object(l.a)(Object(l.a)(Object(l.a)(Object(l.a)(Object(l.a)({}, Object(x.a)("divider--hairline"), i && !n), Object(x.a)("divider--dashed"), n), Object(x.a)("divider--content-left"), p && "left" === u), Object(x.a)("divider--content-center"), p && "center" === u), Object(x.a)("divider--content-right"), p && "right" === u), t),
          children: p
        }, s))
      }! function(e) {
        e.Text = function(e) {
          return e.children
        }
      }(y || (y = {}));
      var I = y,
        g = c(185),
        w = c(8),
        D = c(33),
        C = (c(508), c(34)),
        S = c(47),
        T = c(28),
        k = c(2),
        H = c.n(k),
        N = c(26),
        P = c(17),
        A = c(126),
        _ = c(31),
        E = c(101),
        M = c(128),
        L = c(88),
        B = c(130),
        z = c(75),
        F = c(1),
        J = function() {
          var e = Object(T.b)(),
            t = Object(D.useAtom)(C.b),
            c = Object(w.a)(t, 1)[0],
            n = Object(T.c)((function(e) {
              return e.card
            })),
            l = Object(d.useState)(!1),
            j = Object(w.a)(l, 2),
            u = j[0],
            b = j[1],
            x = Object(d.useState)(!1),
            O = Object(w.a)(x, 2),
            p = O[0],
            h = O[1],
            v = Object(d.useState)(!0),
            m = Object(w.a)(v, 2),
            y = m[0],
            k = m[1],
            J = Object(d.useState)(0),
            K = Object(w.a)(J, 2),
            Q = K[0],
            V = K[1],
            q = function(e) {
              var t = e.label,
                c = e.value,
                n = e.uppercase,
                r = void 0 !== n && n;
              return Object(F.jsxs)(f.j, {
                onClick: function() {
                  return function(e) {
                    H.a.setClipboardData({
                      data: String(e),
                      success: function() {
                        H.a.showToast({
                          title: "复制成功",
                          icon: "success"
                        })
                      }
                    })
                  }(c)
                },
                style: {
                  display: "flex",
                  alignItems: "center"
                },
                children: [Object(F.jsxs)(f.j, {
                  style: r ? {
                    textTransform: "uppercase"
                  } : void 0,
                  children: [t, c]
                }), Object(F.jsx)(f.j, {
                  style: {
                    marginLeft: "4px",
                    display: "flex",
                    alignItems: "center"
                  },
                  children: Object(F.jsx)(g.a, {
                    size: "18"
                  })
                })]
              })
            },
            G = function() {
              return Object(F.jsxs)(f.j, {
                className: "device-info-card nice-mt-3",
                children: [Object(F.jsx)(f.j, {
                  children: "类型：ID 卡"
                }), Object(F.jsxs)(f.j, {
                  children: ["频率：", E.a[n.ID.type]]
                }), Object(F.jsx)(q, {
                  label: "卡号（16进制）：",
                  value: n.ID.H,
                  uppercase: !0
                }), Object(F.jsx)(q, {
                  label: "卡号（10进制）：",
                  value: n.ID.D
                })]
              })
            },
            R = function() {
              return Object(F.jsxs)(f.j, {
                className: "device-info-card nice-mt-3",
                children: [Object(F.jsxs)(f.j, {
                  children: ["类型：", _.a[n.IC.type]]
                }), Object(F.jsxs)(f.j, {
                  style: {
                    textTransform: "uppercase"
                  },
                  children: ["SAK：", n.IC.source[0][5].slice(-2).toString()]
                }), Object(F.jsxs)(f.j, {
                  style: {
                    textTransform: "uppercase"
                  },
                  children: ["ATQA：", n.IC.source[0].slice(6, 8).map((function(e) {
                    return e.slice(-2).toString()
                  }))]
                }), Object(F.jsx)(q, {
                  label: "卡号（16进制）：",
                  value: n.IC.H,
                  uppercase: !0
                })]
              })
            },
            U = function() {
              var e = Object(o.a)(Object(s.a)().m((function e() {
                var t, r, i, a;
                return Object(s.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      t = 63, "0x88" === n.IC.source[0][5] && (t = 67), r = 3;
                    case 1:
                      if (!(r <= t)) {
                        e.n = 5;
                        break
                      }
                      return e.n = 2, Object(B.a)(c, r, "keyA", ["0xff", "0xff", "0xff", "0xff", "0xff", "0xff"]);
                    case 2:
                      return i = e.v, e.n = 3, Object(B.a)(c, r, "keyB", ["0xff", "0xff", "0xff", "0xff", "0xff", "0xff"]);
                    case 3:
                      if (a = e.v, i && a) {
                        e.n = 4;
                        break
                      }
                      return H.a.showModal({
                        title: "提示",
                        content: "读卡器默认密码重置失败，请重新放置卡片后再写卡！",
                        showCancel: !1
                      }), e.a(3, 5);
                    case 4:
                      r += 4, e.n = 1;
                      break;
                    case 5:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }();
          return Object(d.useEffect)((function() {
            y || k(!0)
          }), [y]), Object(F.jsxs)(F.Fragment, {
            children: [!p && Object(F.jsx)(f.e, {
              show: y,
              overlay: !1,
              onBeforeLeave: function() {
                H.a.showActionSheet({
                  alertText: "是否需要保存数据再退出？",
                  itemList: ["保存", "退出"],
                  success: function(t) {
                    0 === t.tapIndex && (k(!1), b(!0)), 1 === t.tapIndex && (e(Object(N.b)()), H.a.navigateBack({
                      delta: 1
                    }))
                  },
                  fail: function() {
                    k(!1)
                  }
                }).catch((function(e) {}))
              }
            }), Object(F.jsx)(A.a, {
              show: u,
              onClose: function() {
                b(!1)
              },
              onConfirm: function(e) {
                var t = {
                  name: e.name,
                  type: n.type
                };
                "ID" === n.type ? t.card = n.ID : "IDIC" === n.type ? (t.id = n.ID, t.ic = n.IC) : "IC" === n.type ? t.card = n.IC : "HID" === n.type && (t.card = {
                  id: String(n.HID.id),
                  card_type: n.HID.card_type,
                  card_code: n.HID.card_code,
                  facility_code: n.HID.facility_code
                }), H.a.showLoading({
                  title: "保存中...",
                  mask: !0
                }).then(), Object(P.a)(t).then((function(e) {
                  var t = e.status,
                    c = e.message;
                  200 === t ? (b(!1), h(!0), H.a.showToast({
                    title: "保存成功",
                    icon: "success",
                    duration: 2e3
                  })) : H.a.showToast({
                    title: c,
                    icon: "none",
                    duration: 2e3
                  })
                })).catch((function() {
                  H.a.showToast({
                    title: "网络错误，请稍后再试！",
                    icon: "none",
                    duration: 2e3
                  })
                }))
              }
            }), Object(F.jsxs)(f.j, {
              className: "device-info",
              children: [Object(F.jsx)(S.a, {}), Object(F.jsxs)(f.j, {
                className: "device-info-content nice-text-center nice-flex-fill nice-px-4",
                children: [Object(F.jsx)(a.a, {
                  style: {
                    color: "#07c160"
                  },
                  size: "100"
                }), Object(F.jsx)(f.j, {
                  className: "nice-h3 nice-mt-2",
                  children: "读卡成功"
                }), "ID" === n.type && Object(F.jsx)(G, {}), "IDIC" === n.type && Object(F.jsx)((function() {
                  return Object(F.jsxs)(F.Fragment, {
                    children: [Object(F.jsx)(I, {
                      children: "双芯片卡"
                    }), Object(F.jsx)(G, {}), Object(F.jsx)(R, {})]
                  })
                }), {}), "IC" === n.type && Object(F.jsx)(R, {}), "HID" === n.type && n.HID && Object(F.jsx)((function() {
                  var e, t, c, r;
                  return Object(F.jsxs)(f.j, {
                    className: "device-info-card nice-mt-3",
                    children: [Object(F.jsxs)(f.j, {
                      children: ["类型：", M.a[null === (e = n.HID) || void 0 === e ? void 0 : e.card_type] || "HID 卡"]
                    }), Object(F.jsx)(q, {
                      label: "卡号：",
                      value: (null === (t = n.HID) || void 0 === t ? void 0 : t.id) || ""
                    }), Object(F.jsx)(q, {
                      label: "格式卡号：",
                      value: (null === (c = n.HID) || void 0 === c ? void 0 : c.card_code) || ""
                    }), Object(F.jsx)(q, {
                      label: "机械代码：",
                      value: (null === (r = n.HID) || void 0 === r ? void 0 : r.facility_code) || ""
                    })]
                  })
                }), {}), Q > 0 && Object(F.jsx)(f.j, {
                  className: "nice-mt-5",
                  children: Object(F.jsx)(i.a, {
                    animated: !0,
                    label: "格式化 ".concat(Q, "%"),
                    percent: Q
                  })
                })]
              }), Object(F.jsxs)(f.j, {
                className: "device-info-action nice-mt-auto nice-px-4",
                children: ["ID" !== n.type && "HID" !== n.type && 0 === Q && Object(F.jsx)(f.j, {
                  className: "device-info-action nice-mt-auto nice-text-primary nice-text-center",
                  onClick: function() {
                    H.a.showModal({
                      title: "确定要格式化？",
                      content: "格式化后卡片数据不可恢复！",
                      confirmText: "删除",
                      success: function(e) {
                        e.confirm && function e() {
                          for (var t = [], r = 0; r < n.IC.source.length; r++)
                            if (0 === r) t.push(n.IC.source[r]);
                            else if (n.IC.source[r].length > 0) {
                            ((r + 1) / 4 - 1) % 1 == 0 ? t.push(["0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0x07", "0x80", "0x69", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff"]) : t.push(["0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00"])
                          }
                          Object(L.a)(c, t, "normal", !1, (function(e) {
                            V(e)
                          })).then(function() {
                            var e = Object(o.a)(Object(s.a)().m((function e(t) {
                              return Object(s.a)().w((function(e) {
                                for (;;) switch (e.n) {
                                  case 0:
                                    return e.n = 1, U();
                                  case 1:
                                    H.a.showModal({
                                      title: "提示",
                                      content: Object(z.a)(n.IC.source, t),
                                      showCancel: !1
                                    }), V(0);
                                  case 2:
                                    return e.a(2)
                                }
                              }), e)
                            })));
                            return function(t) {
                              return e.apply(this, arguments)
                            }
                          }()).catch((function() {
                            V(0), H.a.showModal({
                              title: "错误",
                              content: "格式化失败",
                              confirmText: "重试",
                              success: function(t) {
                                t.confirm && e()
                              }
                            })
                          }))
                        }()
                      }
                    })
                  },
                  children: "格式化卡片"
                }), Object(F.jsxs)(f.j, {
                  className: "row",
                  children: [Object(F.jsx)(f.j, {
                    className: "col-6",
                    children: Object(F.jsx)(r.b, {
                      color: "default",
                      shape: "round",
                      block: !0,
                      onClick: function() {
                        b(!0)
                      },
                      children: "保存到卡包"
                    })
                  }), Object(F.jsx)(f.j, {
                    className: "col-6",
                    children: Object(F.jsx)(r.b, {
                      color: "primary",
                      shape: "round",
                      block: !0,
                      onClick: function() {
                        "IDIC" === n.type ? H.a.showActionSheet({
                          alertText: "选择写卡类型",
                          itemList: ["写ID卡", "写IC卡"],
                          success: function(t) {
                            0 === t.tapIndex && e(Object(N.c)("ID")), 1 === t.tapIndex && e(Object(N.c)("IC")), H.a.navigateTo({
                              url: "/pages/card-write/index"
                            })
                          },
                          fail: function() {}
                        }).catch((function(e) {})) : "HID" === n.type ? (e(Object(N.c)("HID")), H.a.navigateTo({
                          url: "/pages/card-write/index"
                        })) : H.a.navigateTo({
                          url: "/pages/card-write/index"
                        })
                      },
                      children: "前往写卡"
                    })
                  })]
                })]
              })]
            })]
          })
        };
      J.enableShareAppMessage = !0, Page(Object(n.createPageConfig)(J, "pages/index-step-3/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "首页",
        enableShareAppMessage: !0
      } || {})), t.default = J
    }
  },
  [
    [549, 0, 1, 2, 3]
  ]
]);