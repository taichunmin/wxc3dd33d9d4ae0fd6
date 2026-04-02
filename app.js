require("./runtime"), require("./common"), require("./vendors"), require("./taro"), (wx.webpackJsonp = wx.webpackJsonp || []).push([
  [4], {
    339: function(e, n, t) {},
    340: function(e, n, t) {},
    341: function(e, n, t) {},
    342: function(e, n, t) {},
    343: function(e, n, t) {},
    344: function(e, n, t) {},
    345: function(e, n, t) {},
    346: function(e, n, t) {},
    347: function(e, n, t) {},
    348: function(e, n, t) {},
    349: function(e, n, t) {},
    350: function(e, n, t) {},
    351: function(e, n, t) {},
    352: function(e, n, t) {},
    353: function(e, n, t) {},
    354: function(e, n, t) {},
    355: function(e, n, t) {},
    356: function(e, n, t) {},
    357: function(e, n, t) {},
    358: function(e, n, t) {},
    359: function(e, n, t) {},
    360: function(e, n, t) {},
    361: function(e, n, t) {},
    362: function(e, n, t) {},
    363: function(e, n, t) {},
    364: function(e, n, t) {},
    365: function(e, n, t) {},
    366: function(e, n, t) {},
    367: function(e, n, t) {},
    368: function(e, n, t) {},
    369: function(e, n, t) {},
    370: function(e, n, t) {},
    538: function(e, n, t) {
      t.r(n), t(325);
      var a = t(12),
        c = t(266),
        i = t(2),
        o = t.n(i),
        s = t(11),
        r = t(14),
        u = t(7),
        f = t(8),
        d = t(33),
        p = t(0),
        l = t(28),
        g = t(34),
        h = t(40),
        b = t(120),
        x = t(17),
        v = t(86),
        j = t(175),
        O = function(e) {
          return {
            type: j.a,
            payload: e
          }
        },
        m = (t(339), t(340), t(341), t(342), t(343), t(344), t(345), t(346), t(347), t(348), t(349), t(350), t(351), t(352), t(353), t(354), t(355), t(356), t(357), t(358), t(359), t(360), t(361), t(362), t(363), t(364), t(365), t(366), t(367), t(368), t(369), t(370), t(13)),
        w = t(129),
        C = function() {
          var e = Object(r.a)(Object(s.a)().m((function e(n, t) {
            var a, c = arguments;
            return Object(s.a)().w((function(e) {
              for (;;) switch (e.p = e.n) {
                case 0:
                  return a = c.length > 2 && void 0 !== c[2] ? c[2] : "", e.p = 1, e.n = 2, o.a.setBLEMTU({
                    deviceId: n,
                    mtu: t
                  });
                case 2:
                  if ("error" !== a) {
                    e.n = 3;
                    break
                  }
                  return e.a(2, t);
                case 3:
                  return e.a(2, C(n, t + 20, "success"));
                case 4:
                  e.n = 8;
                  break;
                case 5:
                  if (e.p = 5, e.v, "success" !== a) {
                    e.n = 6;
                    break
                  }
                  return e.a(2, t - 20);
                case 6:
                  if (!(t <= 20)) {
                    e.n = 7;
                    break
                  }
                  return e.a(2, 20);
                case 7:
                  return e.a(2, C(n, t - 20, "error"));
                case 8:
                  return e.a(2)
              }
            }), e, null, [
              [1, 5]
            ])
          })));
          return function(n, t) {
            return e.apply(this, arguments)
          }
        }(),
        I = C,
        y = t(177),
        B = t(1),
        A = {
          user: {
            UID: 0
          }
        };

      function L(e) {
        var n = Object(l.b)(),
          t = Object(d.useAtom)(g.b),
          a = Object(f.a)(t, 2),
          c = a[0],
          b = a[1];
        A.user = Object(l.c)((function(e) {
          return e.user.userInfo
        }));
        var j = function e(n) {
            var t = o.a.getCurrentPages();
            n.deviceId === c.deviceId && (n.connected || (o.a.offBLEConnectionStateChange(e), o.a.offBLECharacteristicValueChange(C), o.a.closeBluetoothAdapter(), b(Object(u.a)(Object(u.a)({}, g.a), {}, {
              closed: !0
            })), "pages/search-device/index" !== t[t.length - 1].route && o.a.showModal({
              title: "连接断开",
              content: "读卡器已断开连接",
              showCancel: !1,
              success: function(e) {
                e.confirm && o.a.switchTab({
                  url: "/pages/index/index"
                })
              }
            })))
          },
          C = function(e) {
            if (e.characteristicId === c.notifyUuid) {
              o.a.getLogManager().info("<- " + Object(m.a)(e.value).join(" "));
              var n = Object(m.c)(e.value),
                t = {
                  "0x05": 1,
                  "0x11": 1,
                  "0x06": 2,
                  "0x07": 2,
                  "0x08": 2,
                  "0x09": 2,
                  "0x0b": 2,
                  "0x21": 1,
                  "0x25": 1,
                  "0x30": 1,
                  "0x22": 1,
                  "0x20": 2,
                  "0x32": 1,
                  "0x34": 1,
                  "0x35": 1,
                  "0x36": 1,
                  "0x37": 1
                },
                a = !!n && Object(m.b)(Object(m.a)(n)),
                i = null == a ? void 0 : a.data;
              if (i && void 0 !== t[i[0]] && "0x11" === i[t[i[0]]]) return Object(m.e)(a.number, "检测不到卡片，请重新摆放后再试"), void o.a.showModal({
                title: "错误",
                content: "检测不到卡片，请重新摆放后再试",
                showCancel: !1,
                success: function(e) {
                  e.confirm && o.a.switchTab({
                    url: "/pages/index/index"
                  })
                }
              });
              if (a)
                if (Object(m.d)(a.number, a.data)) return;
              "function" == typeof o.a.getApp().BLECallback && n && o.a.getApp().BLECallback(n)
            }
          };
        return Object(p.useEffect)((function() {
          c.init && c.connected && c.notifyUuid.length > 0 && !c.notifyListen && (Object(m.f)("BLE reconnect"), o.a.notifyBLECharacteristicValueChange({
            state: !0,
            deviceId: c.deviceId,
            serviceId: c.serviceUuid,
            characteristicId: c.notifyUuid,
            success: function() {
              var e = Object(r.a)(Object(s.a)().m((function e(n) {
                return Object(s.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (0 !== n.errCode) {
                        e.n = 6;
                        break
                      }
                      return e.n = 1, new Promise((function(e) {
                        return setTimeout(e, 500)
                      }));
                    case 1:
                      if ("ios" !== o.a.getDeviceInfo().platform) {
                        e.n = 3;
                        break
                      }
                      return e.n = 2, o.a.getBLEMTU({
                        deviceId: c.deviceId,
                        writeType: "write",
                        success: function(e) {
                          o.a.getApp().BLEMTU = e.mtu
                        }
                      });
                    case 2:
                      e.n = 5;
                      break;
                    case 3:
                      return e.n = 4, I(c.deviceId, 240);
                    case 4:
                      o.a.getApp().BLEMTU = e.v;
                    case 5:
                      b((function(e) {
                        return Object(u.a)(Object(u.a)({}, e), {}, {
                          notifyListen: !0
                        })
                      })), o.a.onBLECharacteristicValueChange(C), e.n = 7;
                      break;
                    case 6:
                      o.a.showToast({
                        title: "通知注册异常",
                        icon: "none",
                        duration: 2e3
                      });
                    case 7:
                    case 8:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(n) {
                return e.apply(this, arguments)
              }
            }(),
            fail: function(e) {
              o.a.showToast({
                title: "通知注册异常",
                icon: "none",
                duration: 2e3
              })
            }
          }).catch((function(e) {
            o.a.showToast({
              title: "通知注册异常",
              icon: "none",
              duration: 2e3
            })
          })))
        }), [c]), Object(p.useEffect)((function() {
          c.deviceId.length > 0 && !c.listen && (b((function(e) {
            return Object(u.a)(Object(u.a)({}, e), {}, {
              listen: !0
            })
          })), o.a.onBLEConnectionStateChange(j))
        }), [c]), Object(p.useEffect)((function() {
          c.listen && c.notifyListen && !c.checked && Object(y.a)(c).then((function(e) {
            if (0 === e.sn.length) return o.a.closeBLEConnection({
              deviceId: c.deviceId
            }), void o.a.showModal({
              title: "错误",
              content: "设备信息获取失败",
              showCancel: !1
            });
            Object(x.q)(e.sn, c.localName).then((function(n) {
              var t = n.status,
                a = n.message;
              200 === t && b((function(e) {
                return Object(u.a)(Object(u.a)({}, e), {}, {
                  checked: !0
                })
              })), 200 !== t && (o.a.closeBLEConnection({
                deviceId: c.deviceId
              }), o.a.showModal({
                title: "错误",
                content: a,
                confirmText: "复制ID",
                success: function(n) {
                  n.confirm && o.a.setClipboardData({
                    data: e.sn
                  })
                }
              }))
            }))
          })).catch()
        }), [c]), Object(p.useEffect)((function() {
          o.a.getApp().devices = [], o.a.getApp().debugLogs = "", o.a.getApp().BLEMTU = 20, o.a.getApp().Timer = 0, Object(m.f)("App init"),
            function e() {
              Object(x.s)().then((function(n) {
                var t = n.status,
                  a = n.data;
                200 === t ? a.map((function(e) {
                  h.a.push(e.name), o.a.getApp().devices[e.name] = e, h.b[e.name] = e.gif, h.c[e.name] = e.image, e.sniff && h.e.push(e.name), e.key_cache && h.d.push(e.name)
                })) : o.a.showModal({
                  title: "错误",
                  content: "设备加载失败，请重试！",
                  showCancel: !1,
                  success: function(n) {
                    n.confirm && e()
                  }
                })
              })).catch((function(n) {
                o.a.showModal({
                  title: "错误",
                  content: "设备加载失败，请重试！",
                  showCancel: !1,
                  success: function(n) {
                    n.confirm && e()
                  }
                })
              }))
            }()
        }), []), Object(i.useLaunch)((function() {
          o.a.login({
            success: function(e) {
              e.code && Object(x.H)({
                code: e.code
              }).then((function(e) {
                var t = e.status,
                  a = e.userInfo,
                  c = e.init;
                200 === t && n(Object(v.a)(a)), n(O(c))
              }))
            }
          }).then((function() {})).catch((function() {}))
        })), Object(i.useError)((function(e) {})), Object(w.a)(o.a.getAppBaseInfo().SDKVersion, "2.29.2") < 0 && o.a.showModal({
          title: "微信版本太低",
          content: "请升级，否则可能无法正常使用小程序",
          success: function(e) {
            e.confirm && Object(w.a)(o.a.getAppBaseInfo().SDKVersion, "2.12.0") >= 0 && o.a.updateWeChatApp({})
          }
        }), e.children
      }
      var k = console.error;
      console.error = function() {
        var e, n, t = A.user;
        k.apply(void 0, arguments), (e = console).log.apply(e, ["App error UID:".concat(t.UID)].concat(Array.prototype.slice.call(arguments))), (n = o.a.getLogManager()).debug.apply(n, ["App error UID:".concat(t.UID)].concat(Array.prototype.slice.call(arguments)))
      };
      var E = function(e) {
          return Object(p.useEffect)((function() {
            var e = o.a.getUpdateManager();
            e.onCheckForUpdate((function(e) {})), e.onUpdateReady((function() {
              o.a.showModal({
                title: "更新提示",
                content: "新版本已经准备好，请重启应用！",
                showCancel: !1,
                success: function(n) {
                  n.confirm && e.applyUpdate()
                }
              }).then()
            })), e.onUpdateFailed((function() {}))
          }), []), Object(B.jsx)(l.a, {
            store: b.a,
            children: Object(B.jsx)(L, Object(u.a)({}, e))
          })
        },
        U = t(85),
        T = {
          pages: ["pages/index/index", "pages/user/index", "pages/holder/index", "pages/card/index", "pages/card-write/index", "pages/phone-card-write/index", "pages/card-data-edit/index", "pages/index-step-1/index", "pages/index-step-3/index", "pages/share-card/index", "pages/search-device/index", "pages/device-upgrade/index", "pages/card-select/index", "pages/card-diff/index", "pages/webview/index", "pages/card-mima-list/index", "pages/card-qa-list/index", "pages/function-setting/index", "pages/data-sniffing/index"],
          window: {
            backgroundTextStyle: "light",
            navigationBarBackgroundColor: "#fff",
            navigationBarTitleText: "WeChat",
            navigationBarTextStyle: "black"
          },
          __usePrivacyCheck__: !0,
          permission: {},
          requiredPrivateInfos: [],
          tabBar: {
            color: "#9CA2B5",
            selectedColor: "#000",
            borderStyle: "white",
            backgroundColor: "#fff",
            list: [{
              selectedIconPath: "./assets/images/home2.png",
              iconPath: "./assets/images/home1.png",
              pagePath: "pages/index/index",
              text: "首页"
            }, {
              selectedIconPath: "./assets/images/holder2.png",
              iconPath: "./assets/images/holder1.png",
              pagePath: "pages/holder/index",
              text: "卡包"
            }, {
              selectedIconPath: "./assets/images/user2.png",
              iconPath: "./assets/images/user1.png",
              pagePath: "pages/user/index",
              text: "我的"
            }]
          }
        };
      a.window.__taroAppConfig = T, App(Object(c.a)(E, p, U.a, T)), Object(i.initPxTransform)({
        designWidth: 750,
        deviceRatio: {
          640: 1.17,
          750: 1,
          828: .905
        },
        baseFontSize: 20,
        unitPrecision: void 0,
        targetUnit: void 0
      })
    }
  },
  [
    [538, 0, 1, 2, 3]
  ]
]);