(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [26], {
    534: function(e, c, t) {},
    558: function(e, c, t) {
      t.r(c);
      var n = t(12),
        a = t(90),
        s = t(186),
        i = t(27),
        o = t(16),
        l = t(35),
        r = t(11),
        j = t(14),
        b = t(7),
        d = t(15),
        u = t(61),
        h = t(8),
        O = (t(534), t(3)),
        f = t(2),
        m = t.n(f),
        x = t(33),
        p = t(0),
        v = t(34),
        g = t(41),
        y = t(47),
        k = t(40),
        N = t(56),
        w = t(17),
        S = t(1),
        T = function() {
          var e = Object(x.useAtom)(v.b),
            c = Object(h.a)(e, 1)[0],
            t = Object(f.useRouter)().params,
            n = t.uid,
            T = Object(p.useState)(!0),
            C = Object(h.a)(T, 2),
            A = C[0],
            U = C[1],
            D = Object(p.useState)(!1),
            I = Object(h.a)(D, 2),
            M = I[0],
            F = I[1],
            K = Object(p.useState)(!1),
            E = Object(h.a)(K, 2),
            B = E[0],
            J = E[1],
            Q = Object(p.useState)(!1),
            Y = Object(h.a)(Q, 2),
            P = Y[0],
            z = Y[1],
            L = Object(p.useState)(!1),
            R = Object(h.a)(L, 2),
            $ = R[0],
            _ = R[1],
            q = Object(p.useState)(!1),
            G = Object(h.a)(q, 2),
            H = G[0],
            V = G[1],
            W = Object(p.useState)(!0),
            X = Object(h.a)(W, 2),
            Z = X[0],
            ee = X[1],
            ce = Object(p.useState)(!1),
            te = Object(h.a)(ce, 2),
            ne = (te[0], te[1], Object(p.useState)({
              ATQA: "",
              SAK: "",
              UID: "",
              sniff: {
                v1: [],
                v2: []
              },
              keys: []
            })),
            ae = Object(h.a)(ne, 2),
            se = ae[0],
            ie = ae[1],
            oe = function() {
              U(!0), Object(N.a)(c, {
                ATQA: se.ATQA,
                SAK: se.SAK,
                UID: se.UID
              }).then((function() {
                F(!0), U(!1)
              })).catch((function(e) {
                m.a.showToast({
                  title: "模拟失败：" + e,
                  icon: "none",
                  duration: 2e3
                }), U(!1)
              }))
            },
            le = function(e) {
              var c, t = new Map,
                n = Object(u.a)(e);
              try {
                for (n.s(); !(c = n.n()).done;) {
                  var a = c.value;
                  t.set(JSON.stringify(a), a)
                }
              } catch (e) {
                n.e(e)
              } finally {
                n.f()
              }
              return Array.from(t.values())
            },
            re = function(e) {
              return /^0+$/.test(e)
            },
            je = function() {
              var e = Object(j.a)(Object(r.a)().m((function e() {
                var c, t, n, a, s, i, o, l, j, u, h;
                return Object(r.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      V(!0), c = se.sniff, t = c.v1, n = c.v2, a = se.keys, s = [], i = 0;
                    case 1:
                      if (!(i < t.length)) {
                        e.n = 4;
                        break
                      }
                      return e.n = 2, Object(w.i)(t[i]).then((function(e) {
                        var c = e.status,
                          t = e.keys,
                          n = e.message;
                        return 200 === c ? t : (m.a.showToast({
                          title: n || "解密失败",
                          icon: "none",
                          duration: 2e3
                        }), !1)
                      })).catch((function(e) {
                        return m.a.showToast({
                          title: "mfkey32请求失败" + e,
                          icon: "none",
                          duration: 2e3
                        }), !1
                      }));
                    case 2:
                      (o = e.v) && s.push.apply(s, Object(d.a)(o));
                    case 3:
                      i++, e.n = 1;
                      break;
                    case 4:
                      l = 0;
                    case 5:
                      if (!(l < n.length)) {
                        e.n = 8;
                        break
                      }
                      return e.n = 6, Object(w.j)(n[l]).then((function(e) {
                        var c = e.status,
                          t = e.keys,
                          n = e.message;
                        return 200 === c ? t : (m.a.showToast({
                          title: n || "解密失败",
                          icon: "none",
                          duration: 2e3
                        }), !1)
                      })).catch((function(e) {
                        return m.a.showToast({
                          title: "mfkey32v2请求失败" + e,
                          icon: "none",
                          duration: 2e3
                        }), !1
                      }));
                    case 6:
                      (j = e.v) && s.push.apply(s, Object(d.a)(j));
                    case 7:
                      l++, e.n = 5;
                      break;
                    case 8:
                      a.push.apply(a, s), u = m.a.getStorageSync("IC-FOUND-KEYS-".concat(Object(N.c)(se.UID))) || [], h = le([].concat(Object(d.a)(a), Object(d.a)(u))), ie(Object(b.a)(Object(b.a)({}, se), {}, {
                        keys: h
                      })), m.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(Object(N.c)(se.UID)),
                        data: h
                      }).catch((function(e) {})), Object(w.b)({
                        card_id: Object(N.c)(se.UID),
                        keys: h
                      }), _(!0), z(!1), V(!1);
                    case 9:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }();
          return Object(p.useEffect)((function() {
            try {
              var e = m.a.getStorageSync(n) || !1;
              if (e) {
                var c = Object(b.a)({}, e);
                ie(Object(b.a)(Object(b.a)({}, se), c)),
                  function(e) {
                    var c = e.toUpperCase();
                    return "20" === c || "00" === c
                  }(c.SAK) ? m.a.showModal({
                    title: "特殊卡提示",
                    content: "当前卡片为特殊卡，可能无法侦测，请咨询售后",
                    confirmText: "继续侦测",
                    cancelText: "返回",
                    success: function(e) {
                      e.confirm ? U(!1) : m.a.switchTab({
                        url: "/pages/index/index"
                      })
                    }
                  }) : U(!1)
              } else m.a.showModal({
                title: "错误",
                content: "卡片数据不存在",
                showCancel: !1,
                success: function() {
                  m.a.switchTab({
                    url: "/pages/index/index"
                  })
                }
              })
            } catch (e) {
              m.a.showModal({
                title: "错误",
                content: "卡数据异常" + e,
                showCancel: !1,
                success: function() {
                  m.a.switchTab({
                    url: "/pages/index/index"
                  })
                }
              })
            }
          }), []), Object(p.useEffect)((function() {
            c.connected ? k.e.includes(c.localName) || m.a.showModal({
              title: "错误",
              content: "请连接".concat(k.e.join("/"), "设备"),
              showCancel: !1,
              success: function(e) {
                e.confirm && m.a.switchTab({
                  url: "/pages/index/index"
                })
              }
            }) : m.a.showModal({
              title: "错误",
              content: "请先连接设备",
              showCancel: !1,
              success: function(e) {
                e.confirm && m.a.switchTab({
                  url: "/pages/index/index"
                })
              }
            })
          }), [c]), Object(p.useEffect)((function() {
            Z || ee(!0)
          }), [Z]), Object(S.jsxs)(S.Fragment, {
            children: [B || H || M && Object(S.jsx)(O.e, {
              show: Z,
              overlay: !1,
              onBeforeLeave: function() {
                B || H || M ? (m.a.showToast({
                  title: "任务进行中...",
                  icon: "none"
                }), ee(!1)) : m.a.navigateBack({
                  delta: 1
                })
              }
            }), Object(S.jsxs)(O.j, {
              className: "device-info",
              children: [Object(S.jsx)(y.a, {}), Object(S.jsxs)(O.j, {
                className: "device-info-content nice-text-center nice-flex-fill",
                children: [Object(S.jsx)(O.j, {
                  className: "device-image",
                  children: Object(S.jsx)(l.a, {
                    mode: "aspectFit",
                    className: "image",
                    src: "https://nfctools.nfcreader.net/nice-content/phone2.png"
                  })
                }), Object(S.jsxs)(O.j, {
                  className: "nice-text-center nice-mt-5",
                  children: [!M && !A && Object(S.jsxs)(S.Fragment, {
                    children: [Object(S.jsx)(O.j, {
                      className: "nice-h3",
                      children: "准备就绪"
                    }), re(se.UID) ? Object(S.jsx)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-2",
                      style: {
                        color: "#ff976a"
                      },
                      children: "卡号异常，请移动卡片后重新读取"
                    }) : Object(S.jsx)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-2",
                      children: "初始侦测数据读取成功，请移开卡，点击「开始侦测」"
                    })]
                  }), A && Object(S.jsxs)(S.Fragment, {
                    children: [Object(S.jsx)(O.j, {
                      className: "nice-h3",
                      children: "模拟卡片..."
                    }), Object(S.jsx)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-2",
                      children: "卡片模拟中，请稍等！"
                    })]
                  }), M && Object(S.jsxs)(S.Fragment, {
                    children: [Object(S.jsx)(O.j, {
                      className: "nice-h3",
                      children: "侦测密钥进行中..."
                    }), Object(S.jsx)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-2",
                      style: {
                        padding: "55px 33px"
                      },
                      children: "请将设备侦测感应区贴近门禁电梯刷卡器。设备绿色指示灯闪烁，放置10秒左右移走，建议尝试2-3次，提高侦测准确率。"
                    }), Object(S.jsx)(g.a, {
                      loading: !0
                    })]
                  })]
                })]
              }), Object(S.jsxs)(O.j, {
                className: "device-info-action nice-text-center nice-mt-auto",
                children: [M && Object(S.jsx)(O.j, {
                  children: Object(S.jsx)(o.b, {
                    className: "nice-btn nice-btn-light",
                    loading: B,
                    block: !0,
                    color: "default",
                    shape: "round",
                    onClick: function() {
                      J(!0), Object(N.b)(c).then((function(e) {
                        var c = se.sniff,
                          t = c.v1,
                          n = c.v2;
                        t.push.apply(t, Object(d.a)(e.v1)), n.push.apply(n, Object(d.a)(e.v2)), ie(Object(b.a)(Object(b.a)({}, se), {}, {
                          sniff: {
                            v1: le(t),
                            v2: le(n)
                          }
                        })), F(!1), z(!0), J(!1)
                      })).catch((function(e) {
                        m.a.showToast({
                          title: "停止侦测失败：" + e,
                          icon: "none",
                          duration: 2e3
                        }), J(!1)
                      }))
                    },
                    children: "停止侦测"
                  })
                }), !M && Object(S.jsx)(O.j, {
                  className: "nice-mt-3",
                  children: Object(S.jsx)(o.b, {
                    className: "nice-btn nice-btn-primary",
                    loading: A,
                    disabled: A || re(se.UID),
                    block: !0,
                    color: "primary",
                    shape: "round",
                    onClick: oe,
                    children: "开始侦测"
                  })
                })]
              }), Object(S.jsx)(i.a, {
                open: P,
                rounded: !0,
                placement: "bottom",
                children: Object(S.jsx)(O.j, {
                  catchMove: !0,
                  children: Object(S.jsxs)(O.j, {
                    className: "nice-p-4",
                    children: [Object(S.jsxs)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-2 nice-mb-5",
                      children: ["侦测到 ", se.sniff.v1.length + se.sniff.v2.length, " 组有效数据"]
                    }), Object(S.jsx)(O.j, {
                      children: Object(S.jsx)(o.b, {
                        disabled: H,
                        className: "nice-btn nice-btn-light",
                        block: !0,
                        color: "default",
                        shape: "round",
                        onClick: function() {
                          z(!1)
                        },
                        children: "取消操作"
                      })
                    }), Object(S.jsx)(O.j, {
                      className: "nice-mt-3",
                      children: Object(S.jsx)(o.b, {
                        disabled: H,
                        className: "nice-btn nice-btn-light",
                        block: !0,
                        color: "default",
                        shape: "round",
                        onClick: function() {
                          z(!1), oe()
                        },
                        children: "再次侦测"
                      })
                    }), Object(S.jsx)(O.j, {
                      className: "nice-mt-3",
                      children: Object(S.jsx)(o.b, {
                        className: "nice-btn nice-btn-primary",
                        disabled: se.sniff.v1.length + se.sniff.v2.length === 0 || H,
                        loading: H,
                        block: !0,
                        color: "primary",
                        shape: "round",
                        onClick: je,
                        children: "上传分析"
                      })
                    }), Object(S.jsx)(O.j, {
                      className: "popup-pb"
                    })]
                  })
                })
              }), Object(S.jsxs)(a.a, {
                open: $,
                children: [Object(S.jsxs)(a.a.Content, {
                  children: [Object(S.jsx)(O.j, {
                    children: Object(S.jsx)(s.a, {
                      size: "60",
                      style: {
                        color: "#07c160"
                      }
                    })
                  }), Object(S.jsx)(O.j, {
                    className: "nice-h2 nice-mt-3",
                    children: "分析完成"
                  }), Object(S.jsxs)(O.j, {
                    className: "device-electricity nice-text-muted nice-mt-2",
                    children: ["计算出 ", se.keys.length, " 个密钥"]
                  }), se.keys.map((function(e, c) {
                    return Object(S.jsx)(O.j, {
                      className: "device-electricity nice-text-muted nice-mt-1 nice-mb-1",
                      children: e.map((function(e) {
                        return e.replace("0x", "").padStart(2, "0")
                      })).join(" ").toUpperCase()
                    }, c)
                  }))]
                }), Object(S.jsxs)(a.a.Actions, {
                  children: [Object(S.jsx)(o.b, {
                    onClick: function() {
                      _(!1)
                    },
                    children: "返回"
                  }), Object(S.jsx)(o.b, {
                    onClick: function() {
                      m.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(Object(N.c)(se.UID)),
                        data: se.keys
                      }).then((function() {
                        m.a.redirectTo({
                          url: "/pages/index-step-1/index"
                        })
                      })).catch((function(e) {
                        m.a.showModal({
                          title: "错误",
                          content: "跳转失败" + e,
                          showCancel: !1,
                          success: function() {}
                        })
                      }))
                    },
                    children: "尝试读卡"
                  })]
                })]
              })]
            })]
          })
        };
      Page(Object(n.createPageConfig)(T, "pages/data-sniffing/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "开始侦测",
        enableShareAppMessage: !1
      } || {})), c.default = T
    }
  },
  [
    [558, 0, 1, 2, 3]
  ]
]);