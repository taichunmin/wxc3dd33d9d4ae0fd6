(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [38], {
    280: function(e, t, c) {
      e.exports = c.p + "assets/images/ble.png"
    },
    465: function(e, t, c) {},
    548: function(e, t, c) {
      c.r(t);
      var n = c(12),
        a = c(27),
        i = c(90),
        s = c(35),
        o = c(16),
        r = c(142),
        j = c(11),
        u = c(7),
        l = c(14),
        d = c(8),
        b = c(33),
        O = c(0),
        f = c(3),
        h = c(280),
        p = c.n(h),
        m = (c(254), c(2)),
        x = c.n(m),
        v = c(34),
        g = c(47),
        N = c(41),
        y = c(143),
        S = c(40),
        D = c(28),
        w = c(179),
        k = (c(465), c(29)),
        I = c(13),
        C = c(21),
        B = function(e) {
          return new Promise((function(t, c) {
            (function() {
              var t = new ArrayBuffer(1),
                n = new DataView(t);
              n.setUint8(0, 38);
              var a = x.a.getApp().messageID;
              x.a.getApp().messageID = a < 253 ? a + 1 : 1, Object(I.g)(e, x.a.getApp().messageID, t).catch((function(e) {
                c(e)
              }))
            })(), x.a.getApp().BLECallback = function(e) {
              var n = Object(I.b)(Object(I.a)(e)),
                a = n.number,
                i = n.data,
                s = x.a.getApp().messageID;
              if (i && a === s) {
                var o = parseInt(i[1]);
                if (0 === o) {
                  var r = (i[2] << 32 | i[3] << 24 | i[4] << 16 | i[5] << 8 | i[6]) >>> 0,
                    j = parseInt(i[7]),
                    u = (i[8] << 24 | i[9] << 16 | i[10] << 8 | i[11]) >>> 0,
                    l = (i[12] << 24 | i[13] << 16 | i[14] << 8 | i[15]) >>> 0;
                  t({
                    id: r,
                    card_type: j,
                    card_code: u,
                    facility_code: l
                  })
                } else c(C.a[o] || "未知错误 Code:".concat(o))
              } else c("命令ID冲突")
            }
          }))
        },
        A = c(98),
        E = c(26),
        T = c(1),
        F = function() {
          var e = Object(b.useAtom)(v.b),
            t = Object(d.a)(e, 2),
            c = t[0],
            n = t[1],
            a = Object(O.useState)(!1),
            i = Object(d.a)(a, 2),
            r = i[0],
            h = i[1],
            p = Object(O.useState)(100),
            N = Object(d.a)(p, 2),
            y = N[0],
            I = N[1],
            C = Object(O.useState)(x.a.getStorageSync("POWER_DISPLAY") || "no"),
            F = Object(d.a)(C, 2),
            L = F[0],
            P = F[1],
            U = Object(O.useState)(x.a.getStorageSync("HID_ENABLE") || !1),
            H = Object(d.a)(U, 2),
            _ = H[0],
            z = H[1],
            M = Object(O.useState)(!1),
            J = Object(d.a)(M, 2),
            R = J[0],
            W = J[1],
            Y = Object(D.b)();
          Object(m.useDidShow)((function() {
            P(x.a.getStorageSync("POWER_DISPLAY") || "no"), z(x.a.getStorageSync("HID_ENABLE") || !1)
          }));
          var K = function() {
              x.a.closeBLEConnection({
                deviceId: c.deviceId,
                success: function(e) {
                  0 !== e.errCode && x.a.showToast({
                    title: "断开失败",
                    icon: "none",
                    duration: 2e3
                  })
                }
              })
            },
            V = function() {
              var e = Object(l.a)(Object(j.a)().m((function e() {
                var t;
                return Object(j.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if ("pages/index/index" === (t = x.a.getCurrentPages())[t.length - 1].route) {
                        e.n = 1;
                        break
                      }
                      return e.a(2);
                    case 1:
                      return e.n = 2, Object(A.a)(c).then((function(e) {
                        I(parseInt(e[1]))
                      }));
                    case 2:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }();
          return Object(O.useEffect)((function() {
            0 !== c.serviceUuid.length && 0 !== c.notifyUuid.length && 0 !== c.writeUuid.length || (h(!0), x.a.getBLEDeviceServices({
              deviceId: c.deviceId,
              success: function(e) {
                if (0 !== e.errCode) return K(), void x.a.showToast({
                  title: "设备状态异常",
                  icon: "none",
                  duration: 2e3
                });
                var t = e.services.find((function(e) {
                  return e.uuid.toUpperCase().includes("FFE0")
                }));
                if (!t) return K(), void x.a.showToast({
                  title: "未找到BLE服务",
                  icon: "none",
                  duration: 2e3
                });
                x.a.getBLEDeviceCharacteristics({
                  deviceId: c.deviceId,
                  serviceId: t.uuid,
                  success: function(e) {
                    if (0 !== e.errCode) return K(), void x.a.showToast({
                      title: "设备状态异常",
                      icon: "none",
                      duration: 2e3
                    });
                    var c = "",
                      a = "";
                    e.characteristics.forEach((function(e) {
                      e.properties.write && (c = e.uuid), (e.properties.notify || e.properties.indicate) && (a = e.uuid)
                    })), n((function(e) {
                      return Object(u.a)(Object(u.a)({}, e), {}, {
                        serviceUuid: t.uuid,
                        writeUuid: c,
                        notifyUuid: a,
                        closed: !1
                      })
                    })), h(!1)
                  },
                  fail: function(e) {
                    K()
                  }
                })
              },
              fail: function(e) {
                K()
              }
            }).catch((function(e) {
              K()
            })))
          }), []), Object(O.useEffect)((function() {
            c.checked && V()
          }), [c]), Object(T.jsxs)(f.j, {
            className: "device-info",
            children: [Object(T.jsx)(g.a, {}), Object(T.jsxs)(f.j, {
              className: "device-info-content nice-text-center nice-flex-fill",
              children: [Object(T.jsx)(f.j, {
                className: "device-image",
                children: Object(T.jsx)(s.a, {
                  mode: "aspectFit",
                  className: "image",
                  src: S.c[c.localName]
                })
              }), Object(T.jsxs)(f.j, {
                className: "nice-text-center nice-mt-2",
                children: [Object(T.jsx)(f.j, {
                  className: "nice-h3",
                  children: c.localName
                }), "yes" === L && Object(T.jsxs)(f.j, {
                  className: "device-electricity nice-text-muted nice-text-xs mt-2",
                  children: [Object(T.jsx)(f.j, {
                    className: "electricity-icon",
                    children: Object(T.jsx)(f.j, {
                      className: "electricity-num",
                      style: {
                        width: "".concat(y, "%")
                      }
                    })
                  }), "电量:", y, "%"]
                }), Object(T.jsxs)(f.j, {
                  className: "nice-text-center nice-mt-3",
                  onClick: function() {
                    K()
                  },
                  children: [Object(T.jsx)(w.a, {
                    style: {
                      color: "#ff1c37"
                    },
                    size: "16"
                  }), " ", Object(T.jsx)(f.h, {
                    className: "nice-text-muted",
                    children: "点击断开蓝牙连接"
                  })]
                })]
              })]
            }), Object(T.jsxs)(f.j, {
              className: "device-info-action nice-text-center nice-mt-2",
              children: [Object(T.jsx)(o.b, {
                loading: r || !c.checked,
                disabled: r || !c.checked || R,
                className: "nice-btn nice-btn-primary",
                block: !0,
                color: "primary",
                shape: "round",
                onClick: function() {
                  x.a.navigateTo({
                    url: "/pages/index-step-1/index"
                  })
                },
                children: _ ? "读取IC/ID卡" : "开始读卡"
              }), _ && Object(T.jsx)(o.b, {
                loading: R,
                disabled: R || r || !c.checked,
                className: "nice-btn nice-btn-secondary",
                style: {
                  marginTop: "40rpx"
                },
                block: !0,
                variant: "outlined",
                shape: "round",
                onClick: function e() {
                  W(!0), B(c).then((function(e) {
                    Object(k.a)("解码成功"), Y(Object(E.c)("HID")), Y(Object(E.d)(e)), W(!1), x.a.navigateTo({
                      url: "/pages/index-step-3/index"
                    })
                  })).catch((function(t) {
                    Object(k.a)("解码失败"), W(!1), x.a.showModal({
                      title: "错误",
                      content: null != t ? t : "HID卡读取失败，请确保卡片贴于读卡器",
                      confirmText: "重试",
                      success: function(t) {
                        t.confirm && e()
                      }
                    })
                  }))
                },
                children: "读取HID卡"
              })]
            })]
          })
        },
        L = function() {
          var e = Object(b.useAtom)(v.b),
            t = Object(d.a)(e, 2),
            c = t[0],
            n = t[1],
            h = Object(D.c)((function(e) {
              return e.config
            })),
            w = Object(O.useState)(!1),
            k = Object(d.a)(w, 2),
            I = k[0],
            C = k[1],
            B = Object(O.useState)({
              init: !1,
              status: !1,
              error: -2
            }),
            A = Object(d.a)(B, 2),
            E = A[0],
            L = A[1],
            P = Object(O.useState)(!1),
            U = Object(d.a)(P, 2),
            H = U[0],
            _ = U[1],
            z = Object(O.useState)(!1),
            M = Object(d.a)(z, 2),
            J = M[0],
            R = M[1],
            W = Object(O.useState)(!0),
            Y = Object(d.a)(W, 2),
            K = Y[0],
            V = Y[1],
            q = Object(O.useState)({
              open: !1,
              content: "",
              date: ""
            }),
            G = Object(d.a)(q, 2),
            Q = G[0],
            X = G[1],
            Z = {
              "-1": "已连接",
              0: "蓝牙正常，请重启小程序",
              1e4: "未初始化蓝牙适配器",
              10001: "当前蓝牙适配器不可用，请确保已经打开蓝牙",
              10002: "没有找到指定设备",
              10003: "连接失败",
              10004: "没有找到指定服务",
              10005: "没有找到指定特征",
              10006: "当前连接已断开",
              10007: "当前特征不支持此操作",
              10008: "系统蓝牙异常",
              10009: "系统版本低于 4.3 不支持 BLE",
              10012: "连接超时",
              10013: "连接 deviceId 为空或者是格式不正确"
            },
            $ = function() {
              var e = Object(l.a)(Object(j.a)().m((function e() {
                var t;
                return Object(j.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return e.n = 1, Object(y.a)();
                    case 1:
                      if (t = e.v, V(!1), !1 !== t) {
                        e.n = 2;
                        break
                      }
                      return C(!1), e.a(2);
                    case 2:
                      if (C(!0), L(Object(u.a)(Object(u.a)({}, E), t)), t.status) {
                        e.n = 3;
                        break
                      }
                      return e.a(2);
                    case 3:
                      H || (_(!0), x.a.onBluetoothAdapterStateChange(ee)), n((function(e) {
                        return Object(u.a)(Object(u.a)({}, e), {}, {
                          init: !0,
                          search: !0,
                          closed: !1
                        })
                      })), x.a.startBluetoothDevicesDiscovery({
                        allowDuplicatesKey: !0,
                        interval: 500,
                        services: [],
                        success: function(e) {
                          0 === e.errCode ? x.a.onBluetoothDeviceFound(je) : L({
                            init: !0,
                            status: !1,
                            error: e.errCode
                          })
                        }
                      });
                    case 4:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            ee = function(e) {
              e.available ? L({
                init: !0,
                status: !0,
                error: 0
              }) : L({
                init: !0,
                status: !1,
                error: 10001
              })
            };
          Object(m.useDidShow)((function() {
            J && !c.connected && $()
          })), Object(m.useDidHide)((function() {
            _(!1), n((function(e) {
              return Object(u.a)(Object(u.a)({}, e), {}, {
                search: !1
              })
            })), x.a.offBluetoothAdapterStateChange(ee), x.a.stopBluetoothDevicesDiscovery(), x.a.offBluetoothDeviceFound(je), c.connected || x.a.closeBluetoothAdapter()
          })), Object(O.useEffect)((function() {
            J && !c.connected && $()
          }), [J]);
          var te = Object(O.useState)(!1),
            ce = Object(d.a)(te, 2),
            ne = ce[0],
            ae = ce[1],
            ie = Object(O.useState)(!1),
            se = Object(d.a)(ie, 2),
            oe = se[0],
            re = se[1],
            je = function e() {
              x.a.getBluetoothDevices({
                success: function(t) {
                  var c = t.devices.find((function(e) {
                    return S.a.includes(e.localName)
                  }));
                  void 0 !== c && (n((function(e) {
                    return Object(u.a)(Object(u.a)({}, e), {}, {
                      deviceId: c.deviceId,
                      localName: c.localName
                    })
                  })), x.a.stopBluetoothDevicesDiscovery(), x.a.offBluetoothDeviceFound(e), ae(!0))
                },
                fail: function(e) {
                  x.a.showToast({
                    title: "设备获取失败",
                    icon: "none",
                    duration: 2e3
                  })
                }
              }).catch((function(e) {}))
            };
          return Object(O.useEffect)((function() {
            if (h.links.announcement && h.links.announcement.content.length > 0) {
              var e = x.a.getStorageSync("announcement-date");
              e ? new Date(h.links.announcement.date) > new Date(e) && X({
                open: !0,
                content: h.links.announcement.content,
                date: h.links.announcement.date
              }) : X({
                open: !0,
                content: h.links.announcement.content,
                date: h.links.announcement.date
              })
            }
          }), [h]), Object(T.jsxs)(T.Fragment, {
            children: [Object(T.jsx)("privacy-popup", {
              onAgree: function() {
                R(!0)
              }
            }), Object(T.jsxs)(N.a, {
              loading: K,
              children: [Object(T.jsxs)(i.a, {
                open: Q.open,
                children: [Object(T.jsx)(i.a.Header, {
                  children: "公告"
                }), Object(T.jsx)(i.a.Content, {
                  children: Q.content
                }), Object(T.jsx)(i.a.Actions, {
                  children: Object(T.jsx)(o.b, {
                    onClick: function() {
                      x.a.setStorage({
                        key: "announcement-date",
                        data: Q.date
                      }), X(Object(u.a)(Object(u.a)({}, Q), {}, {
                        open: !1
                      }))
                    },
                    children: "确认"
                  })
                })]
              }), c.connected && Object(T.jsx)(F, {}), !c.connected && Object(T.jsxs)(f.j, {
                className: "",
                children: [Object(T.jsx)(g.a, {}), I && !E.status && Object(T.jsx)((function() {
                  return Object(T.jsx)(T.Fragment, {
                    children: Object(T.jsxs)(f.j, {
                      className: "state-info nice-text-center",
                      children: [Object(T.jsx)(r.a, {
                        style: {
                          color: "#ff1c37"
                        },
                        size: "100"
                      }), Object(T.jsx)(f.j, {
                        className: "nice-h3 nice-mt-2",
                        children: "蓝牙模块初始化失败"
                      }), Object(T.jsxs)(f.j, {
                        className: "state-info-card nice-mt-3",
                        children: [Object(T.jsxs)(f.j, {
                          children: ["错误代码：", E.error]
                        }), Object(T.jsxs)(f.j, {
                          children: ["错误提示：", Z[E.error] ? Z[E.error] : "未知错误"]
                        })]
                      })]
                    })
                  })
                }), {}), !I && Object(T.jsx)((function() {
                  return Object(T.jsx)(T.Fragment, {
                    children: Object(T.jsxs)(f.j, {
                      className: "state-info nice-text-center",
                      children: [Object(T.jsx)(r.a, {
                        style: {
                          color: "#ff1c37"
                        },
                        size: "100"
                      }), Object(T.jsx)(f.j, {
                        className: "nice-h3 nice-mt-2",
                        children: "蓝牙授权失败"
                      }), Object(T.jsx)(f.j, {
                        className: "nice-mt-3",
                        children: Object(T.jsx)(f.j, {
                          children: "需要授予蓝牙使用权限才能连接读卡器"
                        })
                      }), Object(T.jsx)(f.j, {
                        className: "state-info-action",
                        children: Object(T.jsx)(o.b, {
                          className: "nice-btn nice-btn-primary",
                          color: "primary",
                          shape: "round",
                          block: !0,
                          onClick: function() {
                            $()
                          },
                          children: "重新授权"
                        })
                      })]
                    })
                  })
                }), {}), I && E.status && Object(T.jsx)((function() {
                  return Object(T.jsxs)(T.Fragment, {
                    children: [Object(T.jsxs)(f.j, {
                      className: "search-loading",
                      onClick: function() {
                        $()
                      },
                      children: [Object(T.jsx)(f.j, {
                        className: "loading-image",
                        children: Object(T.jsx)(s.a, {
                          mode: "aspectFit",
                          className: "loading-logo",
                          src: p.a
                        })
                      }), Object(T.jsx)(f.j, {
                        className: "loading-text",
                        children: c.closed ? "已断开" : "扫描中..."
                      })]
                    }), Object(T.jsxs)(f.j, {
                      className: "search-tips",
                      children: [Object(T.jsx)(f.j, {
                        className: "text",
                        children: "1、请确保手机已打开“蓝牙”和“位置信息”或“定位服务”；"
                      }), Object(T.jsx)(f.j, {
                        className: "text",
                        children: "2、请确保微信取得了蓝牙和定位权限；"
                      }), Object(T.jsx)(f.j, {
                        className: "text",
                        children: "3、请确保设备已经开机、电量正常（无电请链接USB充电）；"
                      })]
                    })]
                  })
                }), {})]
              }), Object(T.jsxs)(a.a, {
                open: ne,
                rounded: !0,
                placement: "bottom",
                onClose: function() {
                  ae(!1)
                },
                children: [Object(T.jsx)(a.a.Close, {}), Object(T.jsxs)(f.j, {
                  className: "search-popup nice-text-center",
                  children: [Object(T.jsx)(f.j, {
                    className: "popup-title nice-h3 nice-mb-4",
                    children: "连接设备"
                  }), Object(T.jsx)(f.j, {
                    className: "popup-device",
                    children: Object(T.jsx)(s.a, {
                      mode: "aspectFit",
                      className: "device-image",
                      src: S.b[c.localName]
                    })
                  }), Object(T.jsx)(f.j, {
                    className: "popup-name nice-text-muted nice-mt-4",
                    children: c.localName
                  }), Object(T.jsx)(f.j, {
                    className: "popup-action nice-mt-5",
                    children: Object(T.jsx)(o.b, {
                      loading: oe,
                      disabled: oe,
                      className: "nice-btn nice-btn-primary",
                      color: "primary",
                      shape: "round",
                      block: !0,
                      onClick: function() {
                        oe || (re(!0), x.a.createBLEConnection({
                          deviceId: c.deviceId,
                          success: function() {
                            var e = Object(l.a)(Object(j.a)().m((function e(t) {
                              return Object(j.a)().w((function(e) {
                                for (;;) switch (e.n) {
                                  case 0:
                                    0 === t.errCode ? (n((function(e) {
                                      return Object(u.a)(Object(u.a)({}, e), {}, {
                                        init: !0,
                                        connected: !0
                                      })
                                    })), ae(!1), re(!1)) : x.a.showToast({
                                      title: "连接失败",
                                      icon: "none",
                                      duration: 2e3
                                    }), ae(!1), re(!1);
                                  case 1:
                                    return e.a(2)
                                }
                              }), e)
                            })));
                            return function(t) {
                              return e.apply(this, arguments)
                            }
                          }(),
                          fail: function(e) {
                            re(!1), x.a.showToast({
                              title: "连接失败",
                              icon: "none",
                              duration: 2e3
                            })
                          }
                        }).catch((function(e) {})))
                      },
                      children: "连接"
                    })
                  })]
                })]
              })]
            })]
          })
        };
      L.enableShareAppMessage = !0, Page(Object(n.createPageConfig)(L, "pages/index/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "首页",
        enableShareAppMessage: !0,
        usingComponents: {
          "privacy-popup": "../../components/privacyPopup/privacyPopup"
        }
      } || {})), t.default = L
    }
  },
  [
    [548, 0, 1, 2, 3]
  ]
]);