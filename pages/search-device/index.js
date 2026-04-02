(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [42], {
    510: function(e, c, n) {},
    546: function(e, c, n) {
      n.r(c);
      var t = n(12),
        a = n(16),
        i = n(18),
        s = Object(i.a)("exchange"),
        o = Object(i.a)("passed"),
        r = Object(i.a)("coupon-o"),
        u = n(7),
        l = n(15),
        d = n(11),
        j = n(14),
        b = n(8),
        f = n(33),
        O = n(0),
        h = n(3),
        v = (n(510), n(2)),
        m = n.n(v),
        x = n(34),
        p = n(41),
        g = n(143),
        w = n(40),
        N = n(1),
        D = function() {
          var e = Object(f.useAtom)(x.b),
            c = Object(b.a)(e, 2),
            n = c[0],
            t = c[1],
            i = Object(O.useState)([]),
            D = Object(b.a)(i, 2),
            I = D[0],
            y = D[1],
            B = Object(O.useState)(!0),
            C = Object(b.a)(B, 2),
            S = C[0],
            T = C[1],
            k = function() {
              var e = Object(j.a)(Object(d.a)().m((function e() {
                var c;
                return Object(d.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return e.n = 1, Object(g.a)();
                    case 1:
                      if (c = e.v, T(!1), !1 !== c) {
                        e.n = 2;
                        break
                      }
                      return e.a(2);
                    case 2:
                      m.a.startBluetoothDevicesDiscovery({
                        allowDuplicatesKey: !0,
                        interval: 500,
                        services: [],
                        success: function(e) {
                          0 === e.errCode && m.a.onBluetoothDeviceFound(F)
                        }
                      });
                    case 3:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            A = [],
            F = function() {
              m.a.getBluetoothDevices({
                success: function(e) {
                  e.devices.filter((function(e) {
                    w.a.includes(e.localName) && A.push(e)
                  })), y(Object(l.a)(new Map(A.map((function(e) {
                    return [e.localName, e]
                  }))).values())), T(!1)
                },
                fail: function(e) {
                  T(!1), m.a.showToast({
                    title: "设备获取失败",
                    icon: "none",
                    duration: 2e3
                  })
                }
              }).catch((function(e) {}))
            },
            M = function(e) {
              return n.deviceId === e && n.connected
            };
          Object(v.useDidShow)((function() {
            k()
          })), Object(v.useDidHide)((function() {
            m.a.stopBluetoothDevicesDiscovery(), m.a.offBluetoothDeviceFound(F), n.connected || m.a.closeBluetoothAdapter()
          }));
          var z = function(e) {
            var c = e.deviceItem,
              i = c.localName,
              l = c.deviceId,
              d = Object(O.useState)(!1),
              j = Object(b.a)(d, 2),
              f = j[0],
              v = j[1],
              x = function() {
                t((function(e) {
                  return Object(u.a)(Object(u.a)({}, e), {}, {
                    deviceId: l,
                    localName: i
                  })
                })), m.a.createBLEConnection({
                  deviceId: c.deviceId,
                  success: function(e) {
                    0 === e.errCode ? (t((function(e) {
                      return Object(u.a)(Object(u.a)({}, e), {}, {
                        init: !0,
                        connected: !0
                      })
                    })), v(!1)) : m.a.showToast({
                      title: "连接失败",
                      icon: "none",
                      duration: 2e3
                    }), v(!1)
                  },
                  fail: function(e) {
                    v(!1), m.a.showToast({
                      title: "连接失败",
                      icon: "none",
                      duration: 2e3
                    })
                  }
                }).catch((function(e) {
                  v(!1)
                }))
              };
            return Object(N.jsxs)(h.j, {
              className: "item",
              children: [Object(N.jsxs)(h.j, {
                className: "nice-d-flex nice-flex-center nice-flex-fill nice-me-4",
                children: [Object(N.jsx)(h.j, {
                  className: "device-icon nice-me-3",
                  children: Object(N.jsx)(r, {
                    size: "24"
                  })
                }), Object(N.jsx)(h.j, {
                  className: "device-name",
                  children: i
                })]
              }), Object(N.jsxs)(a.b, {
                loading: f,
                disabled: f,
                className: "nice-btn nice-btn-primary",
                color: "primary",
                size: "mini",
                shape: "round",
                onClick: function() {
                  M(l) || (v(!0), n.connected ? m.a.closeBLEConnection({
                    deviceId: n.deviceId,
                    success: function(e) {
                      0 !== e.errCode ? (m.a.showToast({
                        title: "断开失败",
                        icon: "none",
                        duration: 2e3
                      }), v(!1)) : Object(g.b)().finally((function() {
                        x()
                      }))
                    },
                    fail: function(e) {
                      v(!1)
                    }
                  }) : x())
                },
                children: [M(l) && Object(N.jsxs)(N.Fragment, {
                  children: [Object(N.jsx)(o, {}), "已连接"]
                }), !M(l) && Object(N.jsxs)(N.Fragment, {
                  children: [Object(N.jsx)(s, {}), "连接"]
                })]
              })]
            })
          };
          return Object(N.jsx)(p.a, {
            loading: S,
            children: Object(N.jsxs)(h.j, {
              className: "",
              children: [Object(N.jsxs)(h.j, {
                className: "nearby-device-number nice-text-muted nice-p-3",
                children: ["附近的设备", Object(N.jsx)(h.h, {
                  className: "nice-text-danger nice-mx-1",
                  children: I.length
                }), "台"]
              }), Object(N.jsx)(h.j, {
                className: "nearby-device-list nice-px-3 nice-pb-3",
                children: I.map((function(e) {
                  return Object(N.jsx)(z, {
                    deviceItem: e
                  }, e.deviceId)
                }))
              })]
            })
          })
        };
      D.enableShareAppMessage = !0, Page(Object(t.createPageConfig)(D, "pages/search-device/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "首页",
        enableShareAppMessage: !0
      } || {})), c.default = D
    }
  },
  [
    [546, 0, 1, 2, 3]
  ]
]);