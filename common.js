require("./@babel/runtime/helpers/Arrayincludes"), (wx.webpackJsonp = wx.webpackJsonp || []).push([
  [3], {
    100: function(e, n, t) {
      var r = t(2),
        a = t.n(r),
        c = t(13),
        i = t(21);
      n.a = function(e) {
        return new Promise((function(n, t) {
          (function() {
            var n = new ArrayBuffer(1),
              r = new DataView(n);
            r.setUint8(0, 17);
            var i = a.a.getApp().messageID;
            a.a.getApp().messageID = i < 253 ? i + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, n).catch((function(e) {
              t(e)
            }))
          })(), a.a.getApp().BLECallback = function(e) {
            var r = Object(c.b)(Object(c.a)(e)),
              o = r.number,
              u = r.data,
              s = a.a.getApp().messageID;
            if (u && o === s) {
              var f = parseInt(u[1]);
              if (0 === f) {
                var l = {
                  type: parseInt(u[2]),
                  number: u.slice(3, 7).reverse().map((function(e) {
                    return e.slice(-2)
                  })).join(""),
                  sak: u[7],
                  isUid: 1 === parseInt(u[8])
                };
                n(l)
              } else t(i.a[f])
            } else t("命令ID冲突")
          }
        }))
      }
    },
    101: function(e, n, t) {
      n.a = {
        1: "125kHz",
        2: "250kHz",
        3: "375kHz",
        4: "500kHz"
      }
    },
    103: function(e, n, t) {
      t.d(n, "a", (function() {
        return a
      }));
      var r = t(13),
        a = function(e, n, t, a) {
          var c = new ArrayBuffer(8),
            i = new DataView(c);
          i.setUint8(0, "keyA" === t ? 6 : 9), i.setUint8(1, n);
          for (var o = 0; o < a.length; o++) i.setUint8(2 + o, a[o]);
          return Object(r.i)(e, c, {
            opName: "block_key_valid_".concat(n, "_").concat(t),
            timeout: 12e3
          }).then((function(e) {
            return 0 === parseInt(e[2])
          }))
        }
    },
    114: function(e, n, t) {
      var r = t(3),
        a = t(1),
        c = function(e) {
          var n = e.name,
            t = e.number,
            c = e.title,
            i = e.tips,
            o = e.progress,
            u = e.kHz,
            s = e.type,
            f = e.time,
            l = e.children,
            d = e.hidType,
            p = e.card_code,
            b = e.facility_code;
          return Object(a.jsxs)(r.j, {
            className: "card-info-content nice-flex-fill nice-mt-2",
            children: [Object(a.jsxs)(r.j, {
              className: "card-poster",
              children: [Object(a.jsx)(r.j, {
                className: "card-poster-loading",
                style: {
                  width: "".concat(o, "%")
                }
              }), Object(a.jsx)(r.j, {
                className: "card-poster-name",
                children: Object(a.jsx)(r.j, {
                  children: n
                })
              }), Object(a.jsxs)(r.j, {
                className: "card-poster-info",
                children: [s.length > 0 && Object(a.jsxs)(r.j, {
                  children: ["类型：", s]
                }), u.length > 0 && Object(a.jsxs)(r.j, {
                  children: ["频率：", u]
                }), !s && d && Object(a.jsxs)(r.j, {
                  children: ["类型：", d]
                }), p && Object(a.jsxs)(r.j, {
                  children: ["格式卡号：", p]
                }), b && Object(a.jsxs)(r.j, {
                  children: ["机械代码：", b]
                }), t.length > 0 && Object(a.jsxs)(r.j, {
                  style: {
                    textTransform: "uppercase"
                  },
                  children: ["卡号：", t]
                })]
              }), o > 0 && Object(a.jsxs)(r.j, {
                className: "card-poster-number font-number",
                children: [o, "%"]
              })]
            }), l, Object(a.jsxs)(r.j, {
              className: "nice-text-center nice-mt-5",
              children: [Object(a.jsx)(r.j, {
                className: "nice-h3",
                children: c
              }), Object(a.jsx)(r.j, {
                className: "nice-text-muted nice-text-center nice-mt-2",
                children: i
              }), f.length > 0 && Object(a.jsx)(r.j, {
                className: "nice-text-muted nice-text-center nice-mt-2",
                children: f
              })]
            })]
          })
        };
      c.defaultProps = {
        name: "未命名卡",
        progress: 0,
        type: "",
        kHz: "",
        time: "",
        hidType: "",
        card_code: "",
        facility_code: "",
        children: Object(a.jsx)(a.Fragment, {})
      }, n.a = c
    },
    120: function(e, n, t) {
      var r = t(271),
        a = Object(r.a)();
      n.a = a
    },
    126: function(e, n, t) {
      var r = t(16),
        a = t(30),
        c = t(38),
        i = t(36),
        o = t(27),
        u = t(8),
        s = t(0),
        f = t(3),
        l = t(1),
        d = function(e) {
          var n = e.show,
            t = e.onClose,
            d = e.onConfirm,
            p = Object(s.useState)(!1),
            b = Object(u.a)(p, 2),
            j = b[0],
            m = b[1];
          return Object(s.useEffect)((function() {
            m(n)
          }), [n]), Object(l.jsxs)(o.a, {
            style: {
              zIndex: 9999999
            },
            className: "add-card-popup",
            placement: "bottom",
            open: j,
            rounded: !0,
            onClose: function() {
              m(!1), t()
            },
            children: [Object(l.jsx)(o.a.Close, {}), Object(l.jsx)(o.a.Backdrop, {
              closeable: !1
            }), Object(l.jsxs)(f.j, {
              catchMove: !0,
              children: [Object(l.jsx)(f.j, {
                className: "popup-title nice-h3",
                children: "卡片名称"
              }), Object(l.jsx)(f.j, {
                className: "popup-content",
                children: Object(l.jsxs)(i.a, {
                  onSubmit: function(e) {
                    d(e.detail.value), m(!1), t()
                  },
                  children: [Object(l.jsxs)(f.j, {
                    className: "nice-my-4",
                    children: [Object(l.jsx)(f.j, {
                      style: {
                        height: "50px"
                      }
                    }), Object(l.jsx)(a.d.Group, {
                      inset: !0,
                      children: Object(l.jsxs)(i.a.Item, {
                        name: "name",
                        rules: [{
                          required: !0,
                          message: "请填写卡片名称"
                        }],
                        children: [Object(l.jsx)(i.a.Label, {
                          children: "名称"
                        }), Object(l.jsx)(i.a.Control, {
                          children: Object(l.jsx)(c.a, {
                            placeholder: "卡片名称"
                          })
                        })]
                      })
                    })]
                  }), Object(l.jsx)(f.j, {
                    className: "row gx-2",
                    children: Object(l.jsx)(r.b, {
                      className: "nice-btn nice-btn-primary",
                      color: "primary",
                      shape: "round",
                      block: !0,
                      formType: "submit",
                      children: "保存"
                    })
                  })]
                })
              })]
            })]
          })
        };
      d.defaultProps = {
        open: !1,
        onClose: function() {},
        onConfirm: function(e) {}
      }, n.a = d
    },
    127: function(e, n, t) {
      n.a = function(e, n, t) {
        if ("normal" === t) return n;
        for (var r, a = "0xff0xff0xff0xff0xff0xff", c = -1, i = n; i < e.length; i++) {
          if (((i + 1) / 4 - 1) % 1 == 0) {
            var o = e[i].slice(0, 6).join(""),
              u = e[i].slice(10, 16).join("");
            if (o !== a || u !== a) {
              c = i;
              break
            }
          } else if ("0x000x000x000x000x000x000x000x000x000x000x000x000x000x000x000x00" !== e[i].join("")) {
            c = i;
            break
          }
        }
        return r = c < 0 ? e.length + 1 : c, r
      }
    },
    128: function(e, n, t) {
      n.a = {
        1: "HID 26bit",
        2: "HID 27bit",
        3: "HID 28bit",
        4: "HID 29bit",
        5: "HID 30bit",
        6: "HID 31bit",
        7: "HID 32bit",
        8: "HID 33bit",
        9: "HID 34bit",
        10: "HID 35bit",
        11: "HID 36bit",
        12: "HID 37bit"
      }
    },
    129: function(e, n, t) {
      n.a = function(e, n) {
        e = e.split("."), n = n.split(".");
        for (var t = Math.max(e.length, n.length); e.length < t;) e.push("0");
        for (; n.length < t;) n.push("0");
        for (var r = 0; r < t; r++) {
          var a = parseInt(e[r]),
            c = parseInt(n[r]);
          if (a > c) return 1;
          if (a < c) return -1
        }
        return 0
      }
    },
    13: function(e, n, t) {
      t.d(n, "c", (function() {
        return f
      })), t.d(n, "a", (function() {
        return l
      })), t.d(n, "b", (function() {
        return d
      })), t.d(n, "g", (function() {
        return p
      })), t.d(n, "h", (function() {
        return b
      })), t.d(n, "d", (function() {
        return g
      })), t.d(n, "e", (function() {
        return h
      })), t.d(n, "f", (function() {
        return v
      })), t.d(n, "j", (function() {
        return y
      })), t.d(n, "i", (function() {
        return _
      }));
      var r = t(7),
        a = t(15),
        c = t(2),
        i = t.n(c),
        o = t(25),
        u = function e(n, t, r) {
          var a = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
            c = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
          return new Promise((function(o, u) {
            var s = i.a.getApp().BLEMTU,
              f = t.byteLength,
              l = a || o,
              d = c || u,
              p = r + s;
            p > f && (p = f), f >= p ? i.a.writeBLECharacteristicValue({
              deviceId: n.deviceId,
              serviceId: n.serviceUuid,
              characteristicId: n.writeUuid,
              value: t.slice(r, p),
              success: function() {
                p !== f ? e(n, t, p, l, d).then() : l(!0)
              },
              fail: function(e) {
                d(e)
              }
            }).catch((function(e) {})) : l(!0)
          }))
        },
        s = {
          dataLength: 0,
          data: []
        },
        f = function(e) {
          var n, t = l(e);
          return 255 === parseInt(t[0]) && 254 === parseInt(t[t.length - 1]) && parseInt(t[1]) + 5 === t.length ? e : 255 === parseInt(t[0]) && 0 === s.dataLength ? (s.dataLength = parseInt(t[1]) + 5, s.data = t, !1) : ((n = s.data).push.apply(n, Object(a.a)(t)), s.dataLength === s.data.length && (s.dataLength = 0, new Uint8Array(s.data).buffer))
        },
        l = function(e) {
          return Array.prototype.map.call(new Uint8Array(e), (function(e) {
            return "0x".concat(("00" + e.toString(16)).slice(-2))
          }))
        },
        d = function(e) {
          if (255 !== parseInt(e[0]) || 254 !== parseInt(e[e.length - 1])) return !1;
          var n = e[1],
            t = e[2],
            r = e[e.length - 2],
            a = e.slice(3, parseInt(n) + 3),
            c = new Uint8Array(1);
          return c[0] = 0, a.map((function(e) {
            c[0] += parseInt(e)
          })), c[0] === parseInt(r) && {
            number: parseInt(t),
            data: a
          }
        },
        p = function(e, n, t) {
          var r = new ArrayBuffer(t.byteLength + 5),
            a = new DataView(r),
            c = new Uint8Array(t).buffer,
            o = new DataView(c),
            s = 0;
          a.setUint8(0, 255), a.setUint8(1, t.byteLength), a.setUint8(2, n);
          for (var f = 0; f < t.byteLength; f++) s += o.getUint8(f), a.setUint8(3 + f, o.getUint8(f));
          return a.setUint8(3 + t.byteLength, s), a.setUint8(4 + t.byteLength, 254), i.a.getLogManager().info("->" + l(r).join(" ")), u(e, r, 0)
        },
        b = function(e, n, t) {
          var r = function(e, n) {
              for (var t = e.toString(16); t.length < n;) t = "0" + t;
              return t
            }(t.byteLength, 4),
            a = new ArrayBuffer(t.byteLength + 6),
            c = new DataView(a),
            o = new Uint8Array(t).buffer,
            s = new DataView(o),
            f = 0;
          c.setUint8(0, 253), c.setUint8(1, Number("0x" + r.slice(0, 2))), c.setUint8(2, Number("0x" + r.slice(-2))), c.setUint8(3, n);
          for (var d = 0; d < t.byteLength; d++) f += s.getUint8(d), c.setUint8(4 + d, s.getUint8(d));
          return c.setUint8(4 + t.byteLength, f), c.setUint8(5 + t.byteLength, 254), i.a.getLogManager().info("->" + l(a).join(" ")), u(e, a, 0)
        },
        j = function() {
          var e = i.a.getApp();
          return e.pendingRequests instanceof Map || (e.pendingRequests = new Map), e.pendingRequests
        },
        m = function(e) {
          var n = j(),
            t = n.get(e);
          null != t && t.timer && clearTimeout(t.timer), n.delete(e)
        },
        g = function(e, n) {
          var t, r = j(),
            a = r.get(e);
          if (!a) return Object(o.c)("ble_packet_without_pending_request", {
            messageID: e,
            pendingCount: r.size,
            packetHead: null == n || null === (t = n.slice) || void 0 === t ? void 0 : t.call(n, 0, 4)
          }), !1;
          var c = function(n) {
            m(e), Object(o.c)("ble_request_rejected_in_dispatch", {
              messageID: e,
              opName: a.opName,
              ageMs: Date.now() - a.createdAt,
              reason: n
            }), a.reject(n)
          };
          try {
            a.onPacket(n, {
              messageID: e,
              resolve: function(n) {
                m(e), Object(o.b)("ble_request_resolved", {
                  messageID: e,
                  opName: a.opName,
                  ageMs: Date.now() - a.createdAt
                }), a.resolve(n)
              },
              reject: c
            })
          } catch (e) {
            c(e)
          }
          return !0
        },
        h = function(e, n) {
          var t = j().get(e);
          return !!t && (m(e), Object(o.c)("ble_request_rejected", {
            messageID: e,
            opName: t.opName,
            ageMs: Date.now() - t.createdAt,
            reason: n
          }), t.reject(n), !0)
        },
        v = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "BLE request reset",
            n = i.a.getApp(),
            t = j();
          t.forEach((function(n, r) {
            null != n && n.timer && clearTimeout(n.timer), n.reject(e), t.delete(r)
          })), n.messageID = 1, Object(o.b)("ble_request_state_reset", {
            reason: e,
            pendingCount: t.size
          })
        },
        y = function(e, n, t) {
          var r, a = function() {
              var e, n = i.a.getApp(),
                t = null !== (e = n.messageID) && void 0 !== e ? e : 0,
                r = t >= 253 ? 1 : t + 1;
              return n.messageID = r, r
            }(),
            c = function(e, n) {
              var t, r, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                c = j(),
                i = null !== (t = a.timeout) && void 0 !== t ? t : 15e3,
                u = null !== (r = a.opName) && void 0 !== r ? r : "BLE request ".concat(e);
              return new Promise((function(t, r) {
                m(e);
                var a = setTimeout((function() {
                  m(e), Object(o.c)("ble_request_timeout", {
                    messageID: e,
                    opName: u,
                    timeout: i
                  }), r("".concat(u, " 超时"))
                }), i);
                c.set(e, {
                  opName: u,
                  createdAt: Date.now(),
                  timer: a,
                  resolve: t,
                  reject: r,
                  onPacket: n
                }), Object(o.b)("ble_request_registered", {
                  messageID: e,
                  opName: u,
                  timeout: i,
                  pendingCount: c.size
                })
              }))
            }(a, t.onPacket, t);
          return Object(o.b)("ble_request_send", {
            messageID: a,
            opName: null !== (r = t.opName) && void 0 !== r ? r : "BLE request ".concat(a),
            payloadLength: n.byteLength
          }), p(e, a, n).catch((function(e) {
            var n;
            Object(o.a)("ble_request_send_failed", {
              messageID: a,
              opName: null !== (n = t.opName) && void 0 !== n ? n : "BLE request ".concat(a),
              error: e
            }), h(a, e)
          })), c
        },
        _ = function(e, n) {
          var t = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          return y(e, n, Object(r.a)(Object(r.a)({}, t), {}, {
            onPacket: function(e, n) {
              (0, n.resolve)(e)
            }
          }))
        }
    },
    130: function(e, n, t) {
      t.d(n, "a", (function() {
        return i
      }));
      var r = t(2),
        a = t.n(r),
        c = t(13),
        i = function(e, n, t, r) {
          return new Promise((function(i, o) {
            var u = new ArrayBuffer(9),
              s = new DataView(u);
            s.setUint8(0, 10), s.setUint8(1, n), s.setUint8(2, "keyA" === t ? 0 : 1);
            for (var f = 0; f < r.length; f++) s.setUint8(3 + f, r[f]);
            var l = a.a.getApp().messageID;
            a.a.getApp().messageID = l < 253 ? l + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, u).catch((function(e) {
              o(e)
            })), a.a.getApp().BLECallback = function(e) {
              var n = Object(c.b)(Object(c.a)(e)),
                t = n.number,
                r = n.data,
                u = a.a.getApp().messageID;
              r && t === u ? i(!0) : o(!1)
            }
          }))
        }
    },
    141: function(e, n, t) {
      t.d(n, "a", (function() {
        return o
      })), t.d(n, "b", (function() {
        return s
      }));
      var r = t(7),
        a = t(65),
        c = t(2),
        i = t.n(c),
        o = {
          H: "",
          D: "",
          type: "",
          source: []
        },
        u = {
          name: "",
          type: "",
          IC: {
            H: "",
            type: "",
            source: []
          },
          ID: o,
          HID: {
            id: 0,
            cardType: 0,
            card_code: 0,
            facility_code: 0
          }
        };

      function s() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : u,
          n = arguments.length > 1 ? arguments[1] : void 0;
        switch (n.type) {
          case a.c:
            return Object(r.a)(Object(r.a)({}, e), {}, {
              type: n.card_type
            });
          case a.f:
            return Object(r.a)(Object(r.a)({}, e), {}, {
              ID: n.ID
            });
          case a.e:
            var t = i.a.getStorageSync("ENCRYPTED_ZERO_SECTORS") || !1;
            if (t) {
              var c, o, s = 0,
                f = 5,
                l = 10,
                d = 15,
                p = ["0x53", "0x61", "0x5D", "0xE5", "0x57", "0x4A"],
                b = n.IC.source[3].slice(s, f + 1).every((function(e) {
                  return 255 === parseInt(e)
                })),
                j = n.IC.source[3].slice(l, d + 1).every((function(e) {
                  return 255 === parseInt(e)
                }));
              b && j && ((c = n.IC.source[3]).splice.apply(c, [s, f - s + 1].concat(p)), (o = n.IC.source[3]).splice.apply(o, [l, d - l + 1].concat(p)))
            }
            return Object(r.a)(Object(r.a)({}, e), {}, {
              IC: n.IC
            });
          case a.d:
            return Object(r.a)(Object(r.a)({}, e), {}, {
              HID: n.HID
            });
          case a.a:
            return Object(r.a)(Object(r.a)({}, e), {}, {
              name: n.name
            });
          case a.b:
            return Object(r.a)(Object(r.a)({}, e), u);
          default:
            return e
        }
      }
    },
    143: function(e, n, t) {
      t.d(n, "a", (function() {
        return o
      })), t.d(n, "b", (function() {
        return u
      }));
      var r = t(11),
        a = t(14),
        c = t(2),
        i = t.n(c),
        o = function() {
          var e = Object(a.a)(Object(r.a)().m((function e() {
            return Object(r.a)().w((function(e) {
              for (;;) switch (e.n) {
                case 0:
                  return e.n = 1, i.a.getSystemInfo().then((function(e) {
                    var n = e.locationEnabled,
                      t = e.locationAuthorized,
                      r = e.bluetoothEnabled;
                    return n && t ? !!r || (i.a.showModal({
                      title: "蓝牙",
                      content: "请打开手机的蓝牙，并且允许微信使用蓝牙功能。"
                    }), !1) : (i.a.showModal({
                      title: "需要开启位置服务",
                      content: "由于系统限制，使用蓝牙功能需开启手机的位置服务。\n\n本小程序不会获取、存储或上传您的地理位置信息。"
                    }), !1)
                  }));
                case 1:
                  if (e.v) {
                    e.n = 2;
                    break
                  }
                  return e.a(2, !1);
                case 2:
                  return e.n = 3, new Promise((function(e) {
                    i.a.getSetting({
                      success: function(n) {
                        n.authSetting["scope.bluetooth"] ? e(!0) : e(!1)
                      },
                      fail: function() {
                        e(!1)
                      }
                    }).catch((function(n) {
                      e(!1)
                    }))
                  }));
                case 3:
                  if (!e.v) {
                    e.n = 4;
                    break
                  }
                  return e.a(2, u());
                case 4:
                  return e.n = 5, new Promise((function(e) {
                    i.a.authorize({
                      scope: "scope.bluetooth",
                      success: function() {
                        e(!0)
                      },
                      fail: function() {
                        e(!1)
                      }
                    }).catch((function(n) {
                      e(!1)
                    }))
                  }));
                case 5:
                  if (!e.v) {
                    e.n = 6;
                    break
                  }
                  return e.a(2, u());
                case 6:
                  return e.n = 7, new Promise((function(e) {
                    i.a.showModal({
                      title: "蓝牙授权失败",
                      content: "请授予此应用蓝牙使用权限",
                      success: function(n) {
                        n.confirm ? i.a.openSetting({
                          success: function(n) {
                            n.authSetting["scope.bluetooth"] ? e(!0) : (i.a.showToast({
                              title: "请勾选允许使用蓝牙",
                              icon: "none",
                              duration: 2e3
                            }), e(!1))
                          },
                          fail: function() {
                            e(!1), i.a.showToast({
                              title: "蓝牙授权失败",
                              icon: "none",
                              duration: 2e3
                            })
                          }
                        }).catch((function(n) {
                          e(!1)
                        })) : e(!1)
                      }
                    })
                  }));
                case 7:
                  if (!e.v) {
                    e.n = 8;
                    break
                  }
                  return e.a(2, u());
                case 8:
                  return e.a(2, !1)
              }
            }), e)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }(),
        u = function() {
          var e = Object(a.a)(Object(r.a)().m((function e() {
            return Object(r.a)().w((function(e) {
              for (;;) switch (e.n) {
                case 0:
                  return e.n = 1, new Promise((function(e) {
                    i.a.openBluetoothAdapter({
                      success: function() {
                        e({
                          init: !0,
                          status: !0,
                          error: 0
                        })
                      },
                      fail: function(n) {
                        e({
                          init: !0,
                          status: !1,
                          error: null != n && n.errCode ? null == n ? void 0 : n.errCode : -2
                        })
                      }
                    }).catch((function(e) {}))
                  }));
                case 1:
                  return e.a(2, e.v)
              }
            }), e)
          })));
          return function() {
            return e.apply(this, arguments)
          }
        }()
    },
    17: function(e, n, t) {
      t.d(n, "H", (function() {
        return O
      })), t.d(n, "a", (function() {
        return x
      })), t.d(n, "b", (function() {
        return I
      })), t.d(n, "p", (function() {
        return k
      })), t.d(n, "F", (function() {
        return w
      })), t.d(n, "v", (function() {
        return A
      })), t.d(n, "r", (function() {
        return D
      })), t.d(n, "G", (function() {
        return N
      })), t.d(n, "n", (function() {
        return C
      })), t.d(n, "l", (function() {
        return E
      })), t.d(n, "d", (function() {
        return S
      })), t.d(n, "e", (function() {
        return U
      })), t.d(n, "f", (function() {
        return L
      })), t.d(n, "g", (function() {
        return T
      })), t.d(n, "k", (function() {
        return P
      })), t.d(n, "h", (function() {
        return M
      })), t.d(n, "t", (function() {
        return B
      })), t.d(n, "m", (function() {
        return H
      })), t.d(n, "i", (function() {
        return R
      })), t.d(n, "j", (function() {
        return q
      })), t.d(n, "z", (function() {
        return z
      })), t.d(n, "c", (function() {
        return K
      })), t.d(n, "x", (function() {
        return V
      })), t.d(n, "D", (function() {
        return G
      })), t.d(n, "y", (function() {
        return F
      })), t.d(n, "s", (function() {
        return J
      })), t.d(n, "q", (function() {
        return X
      })), t.d(n, "u", (function() {
        return Q
      })), t.d(n, "B", (function() {
        return Y
      })), t.d(n, "C", (function() {
        return W
      })), t.d(n, "o", (function() {
        return Z
      })), t.d(n, "w", (function() {
        return $
      })), t.d(n, "E", (function() {
        return te
      })), t.d(n, "A", (function() {
        return ae
      }));
      var r = t(11),
        a = t(14),
        c = t(7),
        i = t(2),
        o = t.n(i),
        u = t(19),
        s = t(20),
        f = t(176),
        l = [function(e) {
          var n = e.requestParams,
            t = n.method,
            r = n.data,
            a = n.url;
          return o.a.getRealtimeLogManager().info("http ".concat(t || "GET", " --\x3e ").concat(a, " data: "), r), e.proceed(n).then((function(e) {
            return o.a.getRealtimeLogManager().info("http <-- ".concat(a, " result:"), e), e.data
          }))
        }, o.a.interceptors.logInterceptor],
        d = t(120);
      l.forEach((function(e) {
        return o.a.addInterceptor(e)
      }));
      var p = new(Object(s.a)((function e() {
          Object(u.a)(this, e)
        }), [{
          key: "baseOptions",
          value: function(e) {
            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "GET",
              t = e.url,
              r = e.data,
              a = Object(f.a)(),
              c = "application/json",
              i = {
                url: a + t,
                data: r,
                method: n,
                timeout: 15e4,
                header: {
                  "content-type": c = e.contentType || c,
                  NICETHEME: d.a.getState().user.token
                }
              };
            return o.a.request(i)
          }
        }, {
          key: "get",
          value: function(e) {
            var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
              t = {
                url: e,
                data: n
              };
            return this.baseOptions(t)
          }
        }, {
          key: "post",
          value: function(e, n, t) {
            var r = {
              url: e,
              data: n,
              contentType: t
            };
            return this.baseOptions(r, "POST")
          }
        }])),
        b = function(e) {
          if ("number" == typeof e) return e;
          if ("string" != typeof e) return Number(e || 0);
          var n = e.trim();
          return "" === n ? 0 : /^0x/i.test(n) || /[a-f]/i.test(n) ? parseInt(n, 16) : Number(n)
        },
        j = function(e) {
          return Array.isArray(e) ? e.map((function(e) {
            return "0x".concat(Number(e).toString(16).padStart(2, "0"))
          })) : []
        },
        m = function(e) {
          return Array.isArray(null == e ? void 0 : e.rawKeys) && e.rawKeys.every((function(e) {
            return Array.isArray(e)
          })) ? e.rawKeys.map(j) : Array.isArray(null == e ? void 0 : e.keys) ? e.keys.map((function(e) {
            return function(e) {
              return Array.isArray(e) && e.every((function(e) {
                return "string" == typeof e && /^0x[0-9a-f]{2}$/i.test(e)
              }))
            }(e) ? e : Array.isArray(e) ? j(e) : function(e) {
              var n = String(e).trim();
              return ((n.startsWith("0x") ? n.slice(2) : n).match(/.{1,2}/g) || []).map((function(e) {
                return "0x".concat(e.toLowerCase())
              }))
            }(e)
          })) : []
        },
        g = function(e) {
          return Object(c.a)(Object(c.a)({}, e), {}, {
            keys: m(e)
          })
        },
        h = function(e) {
          var n = g(e),
            t = String((null == n ? void 0 : n.message) || "").trim();
          if (400 === n.status) {
            if ("Card is compatible type" === t) return Object(c.a)(Object(c.a)({}, n), {}, {
              status: 201
            });
            if ("Card is Gen3 type" === t) return Object(c.a)(Object(c.a)({}, n), {}, {
              status: 202
            })
          }
          return n
        },
        v = function(e, n) {
          return p.post(e, n, "").then(g)
        },
        y = function(e, n) {
          return n.map((function(n) {
            return b(e[n])
          }))
        },
        _ = function(e, n, t) {
          return Array.from({
            length: t - n + 1
          }, (function(t, r) {
            return "".concat(e).concat(n + r)
          }))
        };

      function O(e) {
        return p.post("/login", e, "")
      }

      function x(e) {
        return p.post("/add-card", e, "")
      }

      function I(e) {
        return p.post("/add-keys", e, "")
      }

      function k(e) {
        var n = e.id;
        return p.post("/delete-keys", {
          id: n
        }, "")
      }

      function w(e) {
        return p.post("/update-card", e, "")
      }

      function A(e) {
        return p.post("/get-my-cards", e, "")
      }

      function D(e) {
        return p.post("/get-card", {
          id: Number(e)
        }, "")
      }

      function N(e) {
        return p.post("/update-card-name", e, "")
      }

      function C(e, n) {
        return p.post("/delete-card", {
          id: Number(e),
          ids: n
        }, "")
      }

      function E(e) {
        return v("/recovery/pang", function(e) {
          var n, t, r;
          return {
            uid: b(e.uid),
            nt: b(e.nt),
            ks_list_1: y(e, _("ks_list_", 0, 7)),
            nr1: b(null !== (n = e.nr1) && void 0 !== n ? n : e.nr_1),
            ks_list_2: y(e, _("ks_list_2", 0, 7)),
            nr2: b(null !== (t = e.nr2) && void 0 !== t ? t : e.nr_2),
            ks_list_3: y(e, _("ks_list_3", 0, 7)),
            nr3: b(null !== (r = e.nr3) && void 0 !== r ? r : e.nr_3)
          }
        }(e))
      }

      function S(e) {
        return v("/recovery/fm11rf08s", function(e) {
          var n, t, r, a;
          return {
            auth_uid: b(null !== (n = e.auth_uid) && void 0 !== n ? n : e.authuid),
            nt: b(null !== (t = e.nt) && void 0 !== t ? t : e.Nt),
            nt_enc: b(null !== (r = e.nt_enc) && void 0 !== r ? r : e.Nt_enc),
            nt_par_enc: b(null !== (a = e.nt_par_enc) && void 0 !== a ? a : e.Nt_par_enc)
          }
        }(e))
      }

      function U(e) {
        return v("/recovery/fm11rf08s2nt", function(e) {
          var n, t, r, a, c, i, o;
          return {
            auth_uid: b(null !== (n = e.auth_uid) && void 0 !== n ? n : e.authuid),
            nt: b(null !== (t = e.nt) && void 0 !== t ? t : e.Nt),
            nt_enc: b(null !== (r = e.nt_enc) && void 0 !== r ? r : e.Nt_enc),
            nt_par_enc: b(null !== (a = e.nt_par_enc) && void 0 !== a ? a : e.Nt_par_enc),
            nt2: b(null !== (c = e.nt2) && void 0 !== c ? c : e.Nt2),
            nt_enc2: b(null !== (i = e.nt_enc2) && void 0 !== i ? i : e.Nt_enc2),
            nt_par_enc2: b(null !== (o = e.nt_par_enc2) && void 0 !== o ? o : e.Nt_par_enc2)
          }
        }(e))
      }

      function L(e) {
        return v("/recovery/fm11rf08s2nt2", function(e) {
          var n, t, r, a, c, i, o;
          return {
            auth_uid: b(null !== (n = e.auth_uid) && void 0 !== n ? n : e.authuid),
            key_a_nt: b(null !== (t = e.key_a_nt) && void 0 !== t ? t : e.KeyA_Nt),
            key_a_nt_enc: b(null !== (r = e.key_a_nt_enc) && void 0 !== r ? r : e.KeyA_Nt_enc),
            key_a_nt_par_enc: b(null !== (a = e.key_a_nt_par_enc) && void 0 !== a ? a : e.KeyA_Nt_par_enc),
            key_b_nt: b(null !== (c = e.key_b_nt) && void 0 !== c ? c : e.KeyB_Nt),
            key_b_nt_enc: b(null !== (i = e.key_b_nt_enc) && void 0 !== i ? i : e.KeyB_Nt_enc),
            key_b_nt_par_enc: b(null !== (o = e.key_b_nt_par_enc) && void 0 !== o ? o : e.KeyB_Nt_par_enc)
          }
        }(e))
      }

      function T(e) {
        return v("/recovery/fm11rf08s2nt3", function(e) {
          var n, t, r, a, c, i, o, u;
          return {
            auth_uid: b(null !== (n = e.auth_uid) && void 0 !== n ? n : e.authuid),
            key1_nt: b(null !== (t = e.key1_nt) && void 0 !== t ? t : e.Key1_Nt),
            key1_nt_enc: b(null !== (r = e.key1_nt_enc) && void 0 !== r ? r : e.Key1_Nt_enc),
            key1_nt_par_enc: b(null !== (a = e.key1_nt_par_enc) && void 0 !== a ? a : e.Key1_Nt_par_enc),
            key1_known: b(null !== (c = e.key1_known) && void 0 !== c ? c : e.Key1_known),
            key2_nt: b(null !== (i = e.key2_nt) && void 0 !== i ? i : e.Key2_Nt),
            key2_nt_enc: b(null !== (o = e.key2_nt_enc) && void 0 !== o ? o : e.Key2_Nt_enc),
            key2_nt_par_enc: b(null !== (u = e.key2_nt_par_enc) && void 0 !== u ? u : e.Key2_Nt_par_enc)
          }
        }(e))
      }

      function P(e) {
        return p.post("/recovery/mfoc", function(e) {
          return {
            uid: b(e.uid),
            d_Nt: y(e, _("d_Nt_", 0, 14)),
            d_nt_last: y(e, _("d_NtLast_", 0, 14)),
            r_nt: y(e, _("r_Nt_", 0, 4)),
            n_rx: y(e, _("r_Rx_", 0, 4)),
            n_rx_par: y(e, _("r_RxPar_", 0, 4))
          }
        }(e), "").then(h)
      }

      function M(e) {
        return p.post("/hardnested", e, "")
      }

      function B(e) {
        return p.post("/get-hardnested-key", e, "")
      }

      function H(e) {
        return v("/recovery/staticnest", function(e) {
          return {
            uid: b(e.uid),
            enc1_bytes: y(e, ["enc1_bytes_0", "enc1_bytes_1"]),
            ks1_bytes: y(e, ["ks1_bytes_0", "ks1_bytes_1"])
          }
        }(e))
      }

      function R(e) {
        return v("/recovery/mfkey32", function(e) {
          return {
            uid: b(e.uid),
            nt: b(e.nt),
            nr1: b(e.nr1),
            ar1: b(e.ar1),
            nr2: b(e.nr2),
            ar2: b(e.ar2)
          }
        }(e))
      }

      function q(e) {
        return v("/recovery/mfkey32v2", function(e) {
          return {
            uid: b(e.uid),
            nt1: b(e.nt1),
            nr1: b(e.nr1),
            ar1: b(e.ar1),
            nt2: b(e.nt2),
            nr2: b(e.nr2),
            ar2: b(e.ar2)
          }
        }(e))
      }

      function z(e) {
        return p.post("/ic-card-analysis", {
          data: e
        }, "")
      }

      function K(e) {
        return p.post("/create-card-share", e, "")
      }

      function V(e) {
        return p.post("/get-share-card-info", {
          uuid: e
        }, "")
      }

      function G(e) {
        return p.post("/share-copy", {
          uuid: e
        }, "")
      }

      function F(e) {
        return p.post("/get-user-history-keys", {
          uid: e
        }, "")
      }

      function J() {
        return p.get("/get-devices")
      }

      function X(e, n) {
        return p.post("/device-check", {
          sn: e,
          name: n
        }, "")
      }

      function Q(e) {
        var n = e.type,
          t = e.page,
          r = e.size;
        return p.post("/get-key-bank", {
          type: n,
          page: t,
          size: r
        }, "")
      }

      function Y(e) {
        var n = e.id,
          t = e.key;
        return p.post("/save-key", {
          id: n,
          key: t
        }, "")
      }

      function W(e) {
        var n = e.keys;
        return p.post("/save-keys", {
          keys: n
        }, "")
      }

      function Z(e) {
        var n = e.id;
        return p.post("/delete-key", {
          id: n
        }, "")
      }

      function $() {
        return p.post("/get-qa-list", {}, "")
      }
      var ee = "https://nfctoolsapp.nfcreader.net/keygen",
        ne = "7a422ed2462aaabd3bda83cebe62f5602f83e8fca3cda089407db9aa5000c8d6";

      function te(e) {
        return re.apply(this, arguments)
      }

      function re() {
        return (re = Object(a.a)(Object(r.a)().m((function e(n) {
          var t, a;
          return Object(r.a)().w((function(e) {
            for (;;) switch (e.n) {
              case 0:
                return e.n = 1, o.a.request({
                  url: "".concat(ee, "/submit"),
                  method: "POST",
                  header: {
                    "Content-Type": "application/json",
                    Authorization: ne
                  },
                  data: {
                    uid: n
                  }
                });
              case 1:
                if (t = e.v, 0 === (a = t).errcode) {
                  e.n = 2;
                  break
                }
                throw new Error(a.errmsg || "未知错误");
              case 2:
                return e.a(2, String(a.payload))
            }
          }), e)
        })))).apply(this, arguments)
      }

      function ae(e) {
        return ce.apply(this, arguments)
      }

      function ce() {
        return (ce = Object(a.a)(Object(r.a)().m((function e(n) {
          var t, a, c, i, u;
          return Object(r.a)().w((function(e) {
            for (;;) switch (e.n) {
              case 0:
                return e.n = 1, o.a.request({
                  url: "".concat(ee, "/query?id=").concat(n),
                  method: "GET",
                  header: {
                    "Content-Type": "application/json",
                    Authorization: ne
                  }
                });
              case 1:
                if (t = e.v, 0 === (a = t).errcode) {
                  e.n = 2;
                  break
                }
                throw new Error(a.errmsg || "未知错误");
              case 2:
                if ("completed" !== (c = a.payload).status) {
                  e.n = 3;
                  break
                }
                return i = c.result, u = i.map((function(e) {
                  return (e.match(/.{1,2}/g) || []).map((function(e) {
                    return "0x".concat(e.toLowerCase())
                  }))
                })), e.a(2, u);
              case 3:
                if ("failed" !== c.status) {
                  e.n = 4;
                  break
                }
                throw new Error(c.result);
              case 4:
                return e.a(2, null)
            }
          }), e)
        })))).apply(this, arguments)
      }
    },
    175: function(e, n, t) {
      t.d(n, "a", (function() {
        return r
      }));
      var r = "SET_CONFIG"
    },
    176: function(e, n, t) {
      n.a = function() {
        return "https://nfctools.nfcreader.net/nice-json/mini-program/v1", "https://nfctools.nfcreader.net/nice-json/mini-program/v1"
      }
    },
    177: function(e, n, t) {
      var r = t(2),
        a = t.n(r),
        c = t(13);
      n.a = function(e) {
        return new Promise((function(n, t) {
          var r = new ArrayBuffer(1);
          new DataView(r).setUint8(0, 1);
          var i = a.a.getApp().messageID;
          a.a.getApp().messageID = i < 253 ? i + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, r).catch((function(e) {
            t(e)
          })), a.a.getApp().BLECallback = function(e) {
            var r = Object(c.b)(Object(c.a)(e)),
              i = a.a.getApp().messageID;
            if (r && r.number === i) {
              var o = r.data.slice(4, 16).map((function(e) {
                  return e.slice(-2)
                })).join(""),
                u = r.data.slice(1, 4).map((function(e) {
                  return parseInt("0x" + e.slice(-2))
                })).join(".");
              n({
                sn: o,
                version: u
              })
            } else t(!1)
          }
        }))
      }
    },
    184: function(e, n, t) {
      var r = t(61),
        a = t(2),
        c = t.n(a),
        i = t(17),
        o = function(e) {
          var n, t = new Map,
            a = Object(r.a)(e);
          try {
            for (a.s(); !(n = a.n()).done;) {
              var c = n.value;
              t.set(JSON.stringify(c), c)
            }
          } catch (e) {
            a.e(e)
          } finally {
            a.f()
          }
          return Array.from(t.values())
        },
        u = ["0xff0xff0xff0xff0xff0xff"];
      n.a = function(e) {
        var n = [];
        e.map((function(e, t) {
          (t + 1) % 4 == 0 && Array.isArray(e) && 16 === e.length && (u.includes(e.slice(0, 6).join("").toLowerCase()) || n.push(e.slice(0, 6)), u.includes(e.slice(-6).join("").toLowerCase()) || n.push(e.slice(-6)))
        })), Object(i.C)({
          keys: o(n)
        }).then((function(e) {
          var n = e.status,
            t = e.total;
          200 === n && t > 100 && c.a.showModal({
            title: "提示",
            content: "密码卡密钥已超100组，请及时清理！",
            confirmText: "确定",
            showCancel: !1
          })
        }))
      }
    },
    21: function(e, n, t) {
      n.a = {
        0: "成功",
        1: "错误 Code:1",
        2: "指令长度错误 Code:2",
        3: "指令CRC校验错误 Code:3",
        4: "固件升级地址错误 Code:4",
        5: "固件升级扇区擦除失败 Code:5",
        6: "固件升级写入失败 Code:6",
        7: "IC寻卡失败 Code:7",
        8: "密钥认证失败 Code:8",
        9: "IC读卡失败 Code:9",
        10: "IC写卡失败 Code:10",
        11: "写UID卡失败 Code:11",
        12: "写GTU卡失败 Code:12",
        13: "写IC卡控制段错误 Code:13",
        14: "写IC卡厂商数据段错误 Code:14",
        15: "参数超出范围 Code:15",
        16: "采集随机数失败 Code:16",
        17: "检测不到卡片，请重新摆放后再试"
      }
    },
    25: function(e, n, t) {
      t.d(n, "b", (function() {
        return l
      })), t.d(n, "c", (function() {
        return d
      })), t.d(n, "a", (function() {
        return p
      })), t.d(n, "d", (function() {
        return b
      }));
      var r = t(5),
        a = t(2),
        c = t.n(a),
        i = function(e) {
          return e.length <= 400 ? e : "".concat(e.slice(0, 400), "...(").concat(e.length, " chars)")
        },
        o = function e(n) {
          var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
          if (null == n) return n;
          if (t >= 3) {
            if (Array.isArray(n)) return "[Array(".concat(n.length, ")]");
            if ("object" === Object(r.a)(n)) return "[Object]"
          }
          if ("string" == typeof n) return i(n);
          if ("number" == typeof n || "boolean" == typeof n) return n;
          if ("bigint" == typeof n) return n.toString();
          if (n instanceof Error) return {
            name: n.name,
            message: n.message,
            stack: i(n.stack || "")
          };
          if (Array.isArray(n)) return n.slice(0, 20).map((function(n) {
            return e(n, t + 1)
          }));
          if ("object" === Object(r.a)(n)) {
            var a = {};
            return Object.keys(n).slice(0, 20).forEach((function(r) {
              a[r] = e(n[r], t + 1)
            })), a
          }
          return String(n)
        },
        u = function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          try {
            return JSON.stringify(o(e))
          } catch (e) {
            return JSON.stringify({
              message: "decode log stringify failed",
              error: o(e)
            })
          }
        },
        s = function(e, n, t) {
          if (e) {
            var r = "error" === n ? e.error || e.warn || e.info || e.debug : "warn" === n ? e.warn || e.info || e.debug : e.info || e.debug || e.log;
            if ("function" == typeof r) try {
              r.call(e, t)
            } catch (e) {}
          }
        },
        f = function(e, n) {
          var t, r, a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            i = "[Decode][".concat(n, "] ").concat(u(a));
          s(null === (t = c.a.getLogManager) || void 0 === t ? void 0 : t.call(c.a), e, i), s(null === (r = c.a.getRealtimeLogManager) || void 0 === r ? void 0 : r.call(c.a), e, i)
        },
        l = function(e) {
          var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          f("info", e, n)
        },
        d = function(e) {
          var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          f("warn", e, n)
        },
        p = function(e) {
          var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          f("error", e, n)
        },
        b = function(e) {
          return Array.isArray(e) ? e.join(" ") : String(e)
        }
    },
    254: function(e, n, t) {},
    26: function(e, n, t) {
      t.d(n, "c", (function() {
        return a
      })), t.d(n, "e", (function() {
        return c
      })), t.d(n, "f", (function() {
        return i
      })), t.d(n, "d", (function() {
        return o
      })), t.d(n, "a", (function() {
        return u
      })), t.d(n, "b", (function() {
        return s
      }));
      var r = t(65),
        a = function(e) {
          return {
            type: r.c,
            card_type: e
          }
        },
        c = function(e) {
          return {
            type: r.e,
            IC: e
          }
        },
        i = function(e) {
          return {
            type: r.f,
            ID: e
          }
        },
        o = function(e) {
          return {
            type: r.d,
            HID: e
          }
        },
        u = function(e) {
          return {
            type: r.a,
            name: e
          }
        },
        s = function() {
          return {
            type: r.b
          }
        }
    },
    271: function(e, n, t) {
      (function(e) {
        t.d(n, "a", (function() {
          return f
        }));
        var r = t(5),
          a = t(132),
          c = t(272),
          i = t(301),
          o = "object" === (void 0 === e ? "undefined" : Object(r.a)(e)) && e.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? e.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__({}) : a.c,
          u = [c.a],
          s = o(a.a.apply(void 0, u));

        function f() {
          return Object(a.d)(i.a, s)
        }
      }).call(this, t(12).window)
    },
    282: function(e, n, t) {
      e.exports = t.p + "assets/解码成功.mp3"
    },
    283: function(e, n, t) {
      e.exports = t.p + "assets/解码失败.mp3"
    },
    284: function(e, n, t) {
      e.exports = t.p + "assets/写卡成功.mp3"
    },
    285: function(e, n, t) {
      e.exports = t.p + "assets/写卡失败.mp3"
    },
    29: function(e, n, t) {
      var r = t(2),
        a = t.n(r),
        c = t(282),
        i = t.n(c),
        o = t(283),
        u = t.n(o),
        s = t(284),
        f = t.n(s),
        l = t(285),
        d = t.n(l);
      n.a = function(e) {
        if (!!a.a.getStorageSync("voice")) {
          var n = {
            "解码成功": i.a,
            "解码失败": u.a,
            "写卡成功": f.a,
            "写卡失败": d.a
          };
          if (void 0 !== n[e]) {
            var t = a.a.createInnerAudioContext();
            t.autoplay = !0, t.src = n[e], t.onPlay((function() {})), t.onError((function(e) {}))
          }
        }
      }
    },
    301: function(e, n, t) {
      var r = t(132),
        a = t(141),
        c = t(7),
        i = t(83),
        o = {
          show_user_login_box: !1,
          msg: "登录后才可操作",
          token: "",
          userInfo: {
            UID: "",
            nickname: "",
            avatar: "",
            token: ""
          },
          back: !0
        };
      var u = t(175),
        s = {
          app_model: "",
          app_type: "default",
          app_name: "",
          links: {
            help: "",
            user_agreement: "",
            disclaimer: "",
            about: "",
            ask: "",
            announcement: !1
          }
        };
      n.a = Object(r.b)({
        user: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : o,
            n = arguments.length > 1 ? arguments[1] : void 0;
          switch (n.type) {
            case i.d:
              return Object(c.a)(Object(c.a)({}, e), {}, {
                show_user_login_box: !e.token,
                msg: n.msg,
                back: n.back
              });
            case i.c:
              return Object(c.a)(Object(c.a)({}, e), {}, {
                show_user_login_box: !1,
                msg: "登录后才可操作"
              });
            case i.a:
              return Object(c.a)(Object(c.a)({}, e), {}, {
                show_user_login_box: !1,
                token: n.userInfo.token,
                userInfo: Object(c.a)(Object(c.a)({}, e.userInfo), n.userInfo)
              });
            case i.b:
              return Object(c.a)(Object(c.a)({}, e), {}, {
                userInfo: Object(c.a)(Object(c.a)({}, e.userInfo), n.userInfo)
              });
            default:
              return e
          }
        },
        card: a.b,
        config: function() {
          var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : s,
            n = arguments.length > 1 ? arguments[1] : void 0;
          switch (n.type) {
            case u.a:
              return Object(c.a)(Object(c.a)({}, e), n.payload);
            default:
              return e
          }
        }
      })
    },
    31: function(e, n, t) {
      n.a = ["M1卡", "CUID卡", "UID卡", "FUID卡"]
    },
    34: function(e, n, t) {
      t.d(n, "a", (function() {
        return c
      })), t.d(n, "b", (function() {
        return i
      }));
      var r = t(7),
        a = t(33),
        c = {
          name: "",
          localName: "",
          deviceId: "",
          RSSI: 0,
          advertisData: [],
          connectable: !1,
          connected: !1,
          listen: !1,
          init: !1,
          serviceUuid: "",
          writeUuid: "",
          notifyUuid: "",
          notifyListen: !1,
          checked: !1,
          search: !1,
          closed: !1
        },
        i = Object(a.atom)(Object(r.a)({}, c))
    },
    40: function(e, n, t) {
      t.d(n, "a", (function() {
        return a
      })), t.d(n, "b", (function() {
        return c
      })), t.d(n, "c", (function() {
        return i
      })), t.d(n, "e", (function() {
        return o
      })), t.d(n, "d", (function() {
        return u
      }));
      var r = {
          set: function(e, n, t) {
            return e[n] = t, !0
          }
        },
        a = new Proxy([], r),
        c = new Proxy({}, r),
        i = new Proxy({}, r),
        o = new Proxy([], r),
        u = new Proxy([], r)
    },
    41: function(e, n, t) {
      var r = t(64),
        a = (t(0), t(3)),
        c = t(1);
      n.a = function(e) {
        var n = e.loading,
          t = e.children;
        return n ? Object(c.jsx)(a.j, {
          className: "nice-text-center nice-mt-5",
          children: Object(c.jsx)(r.a, {})
        }) : Object(c.jsx)(c.Fragment, {
          children: t
        })
      }
    },
    47: function(e, n, t) {
      var r = t(46),
        a = t(281),
        c = t(8),
        i = t(3),
        o = t(2),
        u = t.n(o),
        s = t(33),
        f = t(0),
        l = (t(254), t(34)),
        d = t(1),
        p = function() {
          var e = Object(s.useAtom)(l.b),
            n = Object(c.a)(e, 1)[0],
            t = Object(f.useState)(!!u.a.getStorageSync("voice")),
            o = Object(c.a)(t, 2),
            p = o[0],
            b = o[1];
          return Object(d.jsx)(d.Fragment, {
            children: Object(d.jsxs)(i.j, {
              className: "state-bar nice-px-4 nice-py-3",
              onClick: function() {
                n.connected || u.a.navigateTo({
                  url: "/pages/search-device/index"
                })
              },
              children: [Object(d.jsxs)(i.j, {
                className: "state-content",
                children: [Object(d.jsx)(i.j, {
                  className: n.connected ? "state-color success" : "state-color error"
                }), Object(d.jsx)(i.j, {
                  className: "state-text",
                  children: n.connected ? "读卡器已连接" : "读卡器未连接"
                })]
              }), n.connected && Object(d.jsx)(a.a, {
                onClick: function() {
                  u.a.setStorage({
                    key: "voice",
                    data: !p
                  }), u.a.showToast({
                    title: p ? "已关闭语音提示" : "已开启语音提示",
                    icon: "none",
                    duration: 2e3
                  }), b(!p)
                },
                style: {
                  color: p ? "#0038ff" : "#858a99"
                },
                size: 28
              }), !n.connected && Object(d.jsx)(r.a, {
                size: "14",
                style: {
                  color: "#858a99"
                }
              })]
            })
          })
        };
      p.defaultProps = {}, n.a = p
    },
    499: function(e, n, t) {},
    56: function(e, n, t) {
      t.d(n, "d", (function() {
        return o
      })), t.d(n, "a", (function() {
        return u
      })), t.d(n, "b", (function() {
        return s
      })), t.d(n, "c", (function() {
        return f
      }));
      var r = t(2),
        a = t.n(r),
        c = t(13),
        i = t(21),
        o = function(e) {
          return new Promise((function(n, t) {
            var r = new ArrayBuffer(1);
            new DataView(r).setUint8(0, 52);
            var o = a.a.getApp().messageID;
            a.a.getApp().messageID = o < 253 ? o + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, r).catch((function(e) {
              t(e)
            })), a.a.getApp().BLECallback = function(e) {
              var r = Object(c.b)(Object(c.a)(e)),
                o = r.number,
                u = r.data,
                s = a.a.getApp().messageID;
              if (u && o === s) {
                var f, l = parseInt(u[1]);
                0 === l ? n({
                  UID: u.slice(2, 6).map((function(e) {
                    return e.slice(-2)
                  })).join(""),
                  SAK: u[6].slice(-2),
                  ATQA: u.slice(7, 9).map((function(e) {
                    return e.slice(-2)
                  })).join("")
                }) : t(null !== (f = i.a[l]) && void 0 !== f ? f : "未知错误")
              } else t(!1)
            }
          }))
        },
        u = function(e, n) {
          return new Promise((function(t, r) {
            var o = new ArrayBuffer(8),
              u = new DataView(o);
            u.setUint8(0, 53);
            for (var s = Array.from(n.UID, (function(e, t) {
                return t % 2 == 0 ? parseInt(n.UID.slice(t, t + 2), 16) : null
              })).filter((function(e) {
                return null !== e
              })), f = 0; f < s.length; f++) u.setUint8(1 + f, s[f]);
            u.setUint8(5, parseInt(n.SAK));
            for (var l = Array.from(n.ATQA, (function(e, t) {
                return t % 2 == 0 ? parseInt(n.ATQA.slice(t, t + 2), 16) : null
              })).filter((function(e) {
                return null !== e
              })), d = 0; d < l.length; d++) u.setUint8(6 + d, l[d]);
            var p = a.a.getApp().messageID;
            a.a.getApp().messageID = p < 253 ? p + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, o).catch((function(e) {
              r(e)
            })), a.a.getApp().BLECallback = function(e) {
              var n = Object(c.b)(Object(c.a)(e)),
                o = n.number,
                u = n.data,
                s = a.a.getApp().messageID;
              if (u && o === s) {
                var f, l = parseInt(u[1]);
                0 === l ? t(!0) : r(null !== (f = i.a[l]) && void 0 !== f ? f : "未知错误")
              } else r(!1)
            }
          }))
        },
        s = function(e) {
          return new Promise((function(n, t) {
            var r = new ArrayBuffer(1);
            new DataView(r).setUint8(0, 54);
            var o = a.a.getApp().messageID;
            a.a.getApp().messageID = o < 253 ? o + 1 : 1, Object(c.g)(e, a.a.getApp().messageID, r).catch((function(e) {
              t(e)
            }));
            var u = {
              v1: [],
              v2: []
            };
            a.a.getApp().BLECallback = function(e) {
              var r = Object(c.b)(Object(c.a)(e)),
                o = r.number,
                s = r.data,
                f = a.a.getApp().messageID;
              if (s && o === f) {
                var l, d = parseInt(s[1]);
                if (0 === d) switch (parseInt(s[2])) {
                  case 0:
                    n(u);
                    break;
                  case 1:
                    u.v1.push({
                      block: parseInt(s[3]),
                      key: parseInt(s[4]),
                      uid: "0x" + s.slice(5, 9).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nt: "0x" + s.slice(9, 13).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nr1: "0x" + s.slice(13, 17).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      ar1: "0x" + s.slice(17, 21).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nr2: "0x" + s.slice(21, 25).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      ar2: "0x" + s.slice(25, 29).map((function(e) {
                        return e.slice(-2)
                      })).join("")
                    });
                    break;
                  case 2:
                    u.v2.push({
                      block: parseInt(s[3]),
                      key: parseInt(s[4]),
                      uid: "0x" + s.slice(5, 9).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nt1: "0x" + s.slice(9, 13).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nr1: "0x" + s.slice(13, 17).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      ar1: "0x" + s.slice(17, 21).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nt2: "0x" + s.slice(21, 25).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      nr2: "0x" + s.slice(25, 29).map((function(e) {
                        return e.slice(-2)
                      })).join(""),
                      ar2: "0x" + s.slice(29, 33).map((function(e) {
                        return e.slice(-2)
                      })).join("")
                    })
                } else t(null !== (l = i.a[d]) && void 0 !== l ? l : "未知错误")
              } else t(!1)
            }
          }))
        },
        f = function(e) {
          for (var n = "", t = 0; t < e.length; t += 2) n = e.substring(t, t + 2) + n;
          return n
        }
    },
    58: function(e, n, t) {
      var r = t(0),
        a = t(28),
        c = t(41),
        i = t(3),
        o = t(1),
        u = function(e) {
          var n = e.children,
            t = e.initialized,
            u = Object(a.c)((function(e) {
              return e.config
            })),
            s = Object(a.c)((function(e) {
              return e.user.userInfo
            }));
          return Object(r.useEffect)((function() {
            u.app_type.length > 0 && t(s)
          }), [u, s]), Object(o.jsxs)(c.a, {
            loading: 0 === u.app_type.length,
            children: [s.token.length > 0 && n, 0 === s.token.length && Object(o.jsxs)(i.j, {
              className: "empty-custom empty-comment",
              children: [Object(o.jsx)(i.j, {
                className: "empty-icon"
              }), Object(o.jsx)(i.j, {
                className: "empty-title",
                children: "请先登录"
              })]
            })]
          })
        };
      u.defaultProps = {}, n.a = u
    },
    65: function(e, n, t) {
      t.d(n, "c", (function() {
        return r
      })), t.d(n, "f", (function() {
        return a
      })), t.d(n, "e", (function() {
        return c
      })), t.d(n, "d", (function() {
        return i
      })), t.d(n, "a", (function() {
        return o
      })), t.d(n, "b", (function() {
        return u
      }));
      var r = "SET_CARD_TYPE",
        a = "SET_ID_CARD",
        c = "SET_IC_CARD",
        i = "SET_HID_CARD",
        o = "SET_CARD_NAME",
        u = "SET_CARD_RESET"
    },
    67: function(e, n, t) {
      var r = t(38),
        a = t(36),
        c = t(30),
        i = t(16),
        o = t(187),
        u = t(7),
        s = t(27),
        f = t(8),
        l = t(0),
        d = t(3),
        p = (t(499), t(2)),
        b = t.n(p),
        j = t(176),
        m = t(120),
        g = t(86),
        h = t(28),
        v = t(1),
        y = function() {
          var e = Object(h.b)(),
            n = Object(l.useState)(""),
            t = Object(f.a)(n, 2),
            p = t[0],
            y = t[1],
            _ = Object(h.c)((function(e) {
              return e.user
            }));
          return Object(v.jsxs)(s.a, {
            style: {
              zIndex: 9999999
            },
            className: "add-card-popup",
            placement: "bottom",
            open: _.show_user_login_box,
            rounded: !0,
            onClose: function() {
              e(Object(g.b)())
            },
            children: [Object(v.jsx)(s.a.Close, {}), Object(v.jsxs)(d.j, {
              catchMove: !0,
              children: [Object(v.jsx)(d.j, {
                className: "popup-title nice-h3",
                children: "注册账号"
              }), Object(v.jsx)(d.j, {
                className: "popup-content",
                children: Object(v.jsxs)(a.a, {
                  onSubmit: function(n) {
                    0 !== p.length ? (b.a.showLoading({
                      title: "正在注册",
                      mask: !0
                    }).then(), b.a.login({
                      success: function(t) {
                        t.code && b.a.uploadFile({
                          url: Object(j.a)() + "/signup",
                          filePath: p,
                          name: "file",
                          header: {
                            "content-type": "multipart/form-data",
                            NICETHEME: m.a.getState().user.token
                          },
                          formData: Object(u.a)(Object(u.a)({}, n.detail.value), {}, {
                            code: t.code
                          }),
                          success: function(n) {
                            var t = JSON.parse(n.data),
                              r = t.status,
                              a = t.userInfo,
                              c = t.message;
                            200 === r ? e(Object(g.a)(a)) : b.a.showToast({
                              title: c,
                              icon: "none",
                              duration: 2e3
                            }).then(), b.a.hideLoading()
                          },
                          fail: function() {
                            b.a.showToast({
                              title: "网络错误，请稍后再试！",
                              icon: "none",
                              duration: 2e3
                            }).then(), b.a.hideLoading()
                          }
                        })
                      }
                    }).catch((function() {
                      b.a.showToast({
                        title: "用户code拉取失败",
                        icon: "none",
                        duration: 2e3
                      }).then(), b.a.hideLoading()
                    }))) : b.a.showToast({
                      title: "请选择头像",
                      icon: "none",
                      duration: 2e3
                    }).then()
                  },
                  children: [Object(v.jsxs)(d.j, {
                    className: "nice-my-4",
                    children: [Object(v.jsx)(c.d.Group, {
                      inset: !0,
                      children: Object(v.jsxs)(d.j, {
                        className: "nice-d-flex nice-flex-center nice-justify-between nice-p-2 nice-bg-light nice-rounded",
                        children: [Object(v.jsx)(d.j, {
                          children: "头像"
                        }), Object(v.jsxs)(i.b, {
                          className: "upload-avatar-button nice-btn nice-btn-light",
                          color: "default",
                          size: "small",
                          shape: "round",
                          openType: "chooseAvatar",
                          onChooseAvatar: function(e) {
                            y(e.detail.avatarUrl)
                          },
                          children: [Object(v.jsx)(o.a, {
                            src: p,
                            size: "small",
                            className: "user-avatar"
                          }), Object(v.jsx)(d.j, {
                            className: "icon-border"
                          })]
                        })]
                      })
                    }), Object(v.jsx)(c.d.Group, {
                      inset: !0,
                      className: "nice-mt-3",
                      children: Object(v.jsxs)(a.a.Item, {
                        className: "edit-nickname",
                        name: "nickname",
                        rules: [{
                          required: !0,
                          message: "请填写昵称"
                        }],
                        children: [Object(v.jsx)(a.a.Label, {
                          children: "昵称"
                        }), Object(v.jsx)(a.a.Control, {
                          children: Object(v.jsx)(r.a, {
                            type: "nickname",
                            placeholder: "昵称"
                          })
                        })]
                      })
                    })]
                  }), Object(v.jsx)(d.j, {
                    className: "row gx-2",
                    children: Object(v.jsx)(i.b, {
                      className: "nice-btn nice-btn-primary",
                      color: "primary",
                      shape: "round",
                      block: !0,
                      formType: "submit",
                      children: "注册"
                    })
                  })]
                })
              })]
            })]
          })
        };
      y.defaultProps = {}, n.a = y
    },
    75: function(e, n, t) {
      t.d(n, "a", (function() {
        return a
      })), t.d(n, "b", (function() {
        return c
      }));
      var r = function(e) {
          var n = e.match(/\u7b2c(.+)\u5757\u5199\u5165\u5931\u8d25/);
          return n ? n[1].split("、").map((function(e) {
            return parseInt(e, 10)
          })).filter((function(e) {
            return !Number.isNaN(e)
          })) : []
        },
        a = function(e, n) {
          var t = function(e) {
              for (var n = new Set, t = 0; t < e.length; t++) Array.isArray(e[t]) && e[t].length > 0 && n.add(Math.floor(t / 4));
              return Array.from(n).sort((function(e, n) {
                return e - n
              }))
            }(e),
            a = r(n),
            c = a.filter((function(e) {
              return 0 !== Math.floor(e / 4)
            })).map((function(e) {
              return Math.floor(e / 4)
            })),
            i = Array.from(new Set(a.map((function(e) {
              return Math.floor(e / 4)
            })))).sort((function(e, n) {
              return e - n
            })),
            o = t.filter((function(e) {
              return !c.includes(e)
            })).length;
          return 0 === i.length ? "格式化复制卡成功" : a.length > 0 && a.every((function(e) {
            return 0 === Math.floor(e / 4)
          })) ? "格式化普通卡成功" : "成功".concat(o, "个扇区，失败扇区").concat(i.join("、"))
        },
        c = function(e) {
          var n = r(e);
          return 0 === n.length ? {
            success: !0,
            isOrdinaryCard: !1,
            message: "写入复制卡成功"
          } : n.every((function(e) {
            return 0 === Math.floor(e / 4)
          })) ? {
            success: !0,
            isOrdinaryCard: !0,
            message: "写入普通卡成功"
          } : {
            success: !1,
            isOrdinaryCard: !1,
            message: e
          }
        }
    },
    83: function(e, n, t) {
      t.d(n, "d", (function() {
        return r
      })), t.d(n, "c", (function() {
        return a
      })), t.d(n, "a", (function() {
        return c
      })), t.d(n, "b", (function() {
        return i
      }));
      var r = "USER_LOGIN",
        a = "USER_CANCEL_LOGIN",
        c = "SET_USER_INFO",
        i = "SET_USER_PROFILE"
    },
    86: function(e, n, t) {
      t.d(n, "c", (function() {
        return a
      })), t.d(n, "b", (function() {
        return c
      })), t.d(n, "a", (function() {
        return i
      }));
      var r = t(83),
        a = function(e, n) {
          return {
            type: r.d,
            msg: e,
            back: n
          }
        },
        c = function() {
          return {
            type: r.c
          }
        },
        i = function(e) {
          return {
            type: r.a,
            userInfo: e
          }
        }
    },
    88: function(e, n, t) {
      var r = t(2),
        a = t.n(r),
        c = t(13),
        i = t(21),
        o = t(127);
      n.a = function(e, n, t, r, u) {
        var s = a.a.getStorageSync("sak88") || !1;
        return s || (n = n.slice(0, 64)), new Promise((function(s, f) {
          var l = [],
            d = 0,
            p = "keyA",
            b = null,
            j = !1,
            m = function() {
              b && (clearTimeout(b), b = null)
            },
            g = function(e) {
              j || (j = !0, m(), s(e))
            },
            h = function(e) {
              j || (j = !0, m(), f(e))
            },
            v = function() {
              m(), b = setTimeout((function() {
                h("写卡超时，请重试")
              }), 12e3)
            },
            y = function() {
              j || (d = Object(o.a)(n, d, t), void 0 !== n[d] && n[d].length > 0 ? (u(Math.round((d + 1) / n.length * 100)), _(d, n[d], p)) : (u(100), 0 === l.length ? g("写卡成功") : g("第" + l.join("、") + "块写入失败")))
            },
            _ = function n(t, r) {
              var i = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyA";
              if (!j) {
                var o = new ArrayBuffer(19),
                  u = new DataView(o);
                u.setUint8(0, 8), u.setUint8(1, t), u.setUint8(2, "keyA" === i ? 0 : 1);
                for (var s = 0; s < r.length; s++) u.setUint8(s + 3, r[s]);
                var f = a.a.getApp().messageID;
                a.a.getApp().messageID = f < 253 ? f + 1 : 1, v(), Object(c.g)(e, a.a.getApp().messageID, o).catch((function(e) {
                  m(), a.a.showModal({
                    title: "错误",
                    content: "写卡命令发送失败",
                    cancelText: "重试",
                    success: function(e) {
                      e.confirm ? n(t, r, i) : e.cancel && h("写卡命令发送失败")
                    },
                    fail: function() {
                      h("写卡命令发送失败")
                    }
                  })
                }))
              }
            };
          y(), a.a.getApp().BLECallback = function(e) {
            if (!j) {
              m();
              var n = Object(c.b)(Object(c.a)(e)),
                t = n.number,
                o = n.data,
                u = a.a.getApp().messageID;
              if (o && t === u) {
                var s = parseInt(o[1]),
                  f = parseInt(o[2]);
                if (7 === f) {
                  var b;
                  h(null !== (b = i.a[f]) && void 0 !== b ? b : "未知错误")
                } else {
                  if (0 !== f && "keyA" === p && 0 !== s) return p = "keyB", void y();
                  p = "keyA", 0 === f || l.includes(s) || l.push(s), r && 0 === s ? 0 === f ? g("写卡成功") : h("写卡失败") : (d = s + 1, y())
                }
              } else h("命令ID冲突")
            }
          }
        }))
      }
    },
    98: function(e, n, t) {
      var r = t(13),
        a = t(2),
        c = t.n(a);
      n.a = function(e) {
        return new Promise((function(n, t) {
          var a = new ArrayBuffer(1);
          new DataView(a).setUint8(0, 2);
          var i = c.a.getApp().messageID;
          c.a.getApp().messageID = i < 253 ? i + 1 : 1, Object(r.g)(e, c.a.getApp().messageID, a).catch((function(e) {
            t(e)
          })), c.a.getApp().BLECallback = function(e) {
            var a = Object(r.b)(Object(r.a)(e)),
              i = c.a.getApp().messageID;
            a && a.number === i ? n(a.data) : t(!1)
          }
        }))
      }
    }
  }
]);