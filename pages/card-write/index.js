require("../../@babel/runtime/helpers/Arrayincludes"), (wx.webpackJsonp = wx.webpackJsonp || []).push([
  [22], {
    503: function(e, t, n) {},
    544: function(e, t, n) {
      n.r(t);
      var a = n(12),
        c = n(16),
        s = n(30),
        i = n(59),
        r = n(11),
        o = n(14),
        u = n(7),
        f = n(8),
        b = n(33),
        l = n(0),
        p = n(3),
        j = (n(503), n(34)),
        g = n(47),
        O = n(114),
        d = n(28),
        h = n(101),
        I = n(128),
        m = n(98),
        D = n(2),
        w = n.n(D),
        v = n(13),
        C = n(21),
        U = function(e, t, n) {
          return new Promise((function(a, c) {
            (function() {
              var a = new ArrayBuffer(6),
                s = new DataView(a);
              s.setUint8(0, 12);
              for (var i = 0; i < t.length; i++) s.setUint8(1 + i, t[i]);
              var r = w.a.getApp().messageID;
              w.a.getApp().messageID = r < 253 ? r + 1 : 1, n(10), Object(v.g)(e, w.a.getApp().messageID, a).then((function() {
                n(50)
              })).catch((function(e) {
                c("写卡命令发送失败")
              }))
            })(), w.a.getApp().BLECallback = function(e) {
              var t = Object(v.b)(Object(v.a)(e)),
                s = t.number,
                i = t.data,
                r = w.a.getApp().messageID;
              if (i && s === r) {
                n(100);
                var o = parseInt(i[1]);
                0 === o ? a("写卡成功") : c(C.a[o])
              } else c("命令ID冲突")
            }
          }))
        },
        k = n(88),
        y = function(e, t) {
          return new Promise((function(n, a) {
            (function() {
              var n = new ArrayBuffer(8),
                c = new DataView(n);
              c.setUint8(0, 39), c.setUint8(1, 0), c.setUint8(2, t >> 40 & 255), c.setUint8(3, t >> 32 & 255), c.setUint8(4, t >> 24 & 255), c.setUint8(5, t >> 16 & 255), c.setUint8(6, t >> 8 & 255), c.setUint8(7, 255 & t);
              var s = w.a.getApp().messageID;
              w.a.getApp().messageID = s < 253 ? s + 1 : 1, Object(v.g)(e, w.a.getApp().messageID, n).catch((function(e) {
                a(e)
              }))
            })(), w.a.getApp().BLECallback = function(e) {
              var t = Object(v.b)(Object(v.a)(e)),
                c = t.number,
                s = t.data,
                i = w.a.getApp().messageID;
              if (s && c === i) {
                var r = parseInt(s[1]);
                0 === r ? n() : a(C.a[r] || "写卡失败 Code:".concat(r))
              } else a("命令ID冲突")
            }
          }))
        },
        x = n(127),
        A = function(e, t, n, a, c) {
          return new Promise((function(s, i) {
            var r = [],
              o = 0,
              u = null,
              f = !1,
              b = function() {
                u && (clearTimeout(u), u = null)
              },
              l = function(e) {
                f || (f = !0, b(), s(e))
              },
              p = function(e) {
                f || (f = !0, b(), i(e))
              },
              j = function() {
                f || (o = Object(x.a)(t, o, n), void 0 !== t[o] && t[o].length > 0 ? (c(Math.round((o + 1) / t.length * 100)), g(o, t[o])) : (c(100), 0 === r.length ? l("写卡成功") : l("第" + r.join("、") + "块写入失败")))
              },
              g = function t(n, a) {
                if (!f) {
                  var c = new ArrayBuffer(18),
                    s = new DataView(c);
                  s.setUint8(0, 22), s.setUint8(1, n);
                  for (var i = 0; i < a.length; i++) s.setUint8(i + 2, a[i]);
                  var r = w.a.getApp().messageID;
                  w.a.getApp().messageID = r < 253 ? r + 1 : 1, b(), u = setTimeout((function() {
                    p("写卡超时，请重试")
                  }), 12e3), Object(v.g)(e, w.a.getApp().messageID, c).catch((function(e) {
                    b(), w.a.showModal({
                      title: "错误",
                      content: "写卡命令发送失败",
                      cancelText: "重试",
                      success: function(e) {
                        e.confirm ? t(n, a) : e.cancel && p("写卡命令发送失败")
                      },
                      fail: function() {
                        p("写卡命令发送失败")
                      }
                    })
                  }))
                }
              };
            j(), w.a.getApp().BLECallback = function(e) {
              if (!f) {
                b();
                var t = Object(v.b)(Object(v.a)(e)),
                  n = t.number,
                  c = t.data,
                  s = w.a.getApp().messageID;
                if (c && n === s) {
                  var i, u = parseInt(c[1]),
                    g = parseInt(c[2]);
                  7 === g ? p(null !== (i = C.a[g]) && void 0 !== i ? i : "未知错误") : (0 === g || r.includes(u) || r.push(u), a && 0 === u ? 0 === g ? l("写卡成功") : p("写卡失败") : (o = u + 1, j()))
                } else p("命令ID冲突")
              }
            }
          }))
        },
        T = function(e, t, n, a, c) {
          return new Promise((function(s, i) {
            var r = [],
              o = 0,
              u = null,
              f = !1,
              b = function() {
                u && (clearTimeout(u), u = null)
              },
              l = function(e) {
                f || (f = !0, b(), s(e))
              },
              p = function(e) {
                f || (f = !0, b(), i(e))
              },
              j = function() {
                f || (o = Object(x.a)(t, o, n), void 0 !== t[o] && t[o].length > 0 ? (c(Math.round((o + 1) / t.length * 100)), g(o, t[o])) : (c(100), 0 === r.length ? l("写卡成功") : l("第" + r.join("、") + "块写入失败")))
              },
              g = function t(n, a) {
                if (!f) {
                  var c = new ArrayBuffer(19),
                    s = new DataView(c);
                  s.setUint8(0, 24), s.setUint8(1, n), s.setUint8(2, 0);
                  for (var i = 0; i < a.length; i++) s.setUint8(i + 3, a[i]);
                  var r = w.a.getApp().messageID;
                  w.a.getApp().messageID = r < 253 ? r + 1 : 1, b(), u = setTimeout((function() {
                    p("写卡超时，请重试")
                  }), 12e3), Object(v.g)(e, w.a.getApp().messageID, c).catch((function(e) {
                    b(), w.a.showModal({
                      title: "错误",
                      content: "写卡命令发送失败",
                      cancelText: "重试",
                      success: function(e) {
                        e.confirm ? t(n, a) : e.cancel && p("写卡命令发送失败")
                      },
                      fail: function() {
                        p("写卡命令发送失败")
                      }
                    })
                  }))
                }
              };
            j(), w.a.getApp().BLECallback = function(e) {
              if (!f) {
                b();
                var t = Object(v.b)(Object(v.a)(e)),
                  n = t.number,
                  c = t.data,
                  s = w.a.getApp().messageID;
                if (c && n === s) {
                  var i, u = parseInt(c[1]),
                    g = parseInt(c[2]);
                  7 === g ? p(null !== (i = C.a[g]) && void 0 !== i ? i : "未知错误") : (0 === g || r.includes(u) || r.push(u), a && 0 === u ? 0 === g ? l("写卡成功") : p("写卡失败") : (o = u + 1, j()))
                } else p("命令ID冲突")
              }
            }
          }))
        },
        M = function(e) {
          return new Promise((function(t, n) {
            var a = new ArrayBuffer(1);
            new DataView(a).setUint8(0, 23);
            var c = w.a.getApp().messageID;
            w.a.getApp().messageID = c < 253 ? c + 1 : 1, Object(v.g)(e, w.a.getApp().messageID, a).then((function() {})).catch((function(e) {
              n("封卡命令发送失败")
            })), w.a.getApp().BLECallback = function(e) {
              var a = Object(v.b)(Object(v.a)(e)),
                c = a.number,
                s = a.data,
                i = w.a.getApp().messageID;
              s && c === i ? 0 === parseInt(s[1]) ? t("封卡成功") : n("UFUID封卡失败") : n("命令ID冲突")
            }
          }))
        },
        B = n(100),
        S = n(29),
        H = function(e) {
          return new Promise((function(t, n) {
            w.a.getApp().BLECallback = function(e) {
                var a = Object(v.b)(Object(v.a)(e)),
                  c = a.number,
                  s = a.data,
                  i = w.a.getApp().messageID;
                if (s && c === i) {
                  var r = parseInt(s[1]);
                  0 === r ? t(!0) : n(C.a[r])
                } else n(!1)
              },
              function() {
                var t = new ArrayBuffer(1),
                  a = new DataView(t);
                a.setUint8(0, 36);
                var c = w.a.getApp().messageID;
                w.a.getApp().messageID = c < 253 ? c + 1 : 1, Object(v.g)(e, w.a.getApp().messageID, t).catch((function(e) {
                  n(e)
                }))
              }()
          }))
        },
        N = n(75),
        E = n(1),
        L = function() {
          var e, t, n, a = Object(b.useAtom)(j.b),
            v = Object(f.a)(a, 1)[0],
            C = Object(d.c)((function(e) {
              return e.card
            })),
            x = Object(l.useRef)(!1),
            L = Object(l.useState)(""),
            F = Object(f.a)(L, 2),
            R = F[0],
            P = F[1],
            _ = Object(l.useState)(!1),
            z = Object(f.a)(_, 2),
            G = z[0],
            V = z[1],
            K = Object(l.useState)("fast"),
            W = Object(f.a)(K, 2),
            J = W[0],
            q = W[1],
            Q = Object(l.useState)(!1),
            X = Object(f.a)(Q, 2),
            Y = X[0],
            Z = X[1],
            $ = Object(l.useState)(!1),
            ee = Object(f.a)($, 2),
            te = ee[0],
            ne = ee[1],
            ae = Object(l.useState)({
              progress: 0,
              title: "",
              tips: ""
            }),
            ce = Object(f.a)(ae, 2),
            se = ce[0],
            ie = ce[1],
            re = Object(l.useState)(!1),
            oe = Object(f.a)(re, 2),
            ue = oe[0],
            fe = oe[1],
            be = Object(l.useState)(""),
            le = Object(f.a)(be, 2),
            pe = le[0],
            je = le[1],
            ge = {
              ID: "ID卡",
              IC: "IC卡",
              IDIC: "双芯片卡",
              HID: "HID卡",
              UNKNOWN: "未检测到卡片",
              STATE_ERROR: "设备状态读取失败"
            },
            Oe = function(e) {
              return ge[e] || e
            },
            de = function(e) {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 0,
                title: "",
                tips: ""
              })), w.a.showModal({
                title: "错误",
                content: e + "\n写入失败，请检查卡类型或者移动卡位置重新尝试",
                confirmText: "重试",
                success: function(e) {
                  e.confirm ? Ue() : e.cancel && je("")
                }
              })
            },
            he = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "ID卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), U(v, C.ID.source, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "ID卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                Object(S.a)("写卡成功"), w.a.showModal({
                  title: "成功",
                  content: e,
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })
              })).catch((function(e) {
                Object(S.a)("写卡失败"), ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 0,
                  title: "",
                  tips: ""
                })), w.a.showModal({
                  title: "错误",
                  content: e + "\n写入失败，请检查卡类型或者移动卡位置重新尝试",
                  confirmText: "重试",
                  success: function(e) {
                    e.confirm ? Ue() : e.cancel && je("")
                  }
                })
              }))
            },
            Ie = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "IC卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), Object(k.a)(v, C.IC.source, J, Y, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "IC卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                var t = Object(N.b)(e);
                if (!t.success) return Object(S.a)("写卡失败"), void de(t.message);
                Object(S.a)("写卡成功"), G && H(v).then(), w.a.showModal({
                  title: "提示",
                  content: t.message,
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })
              })).catch((function(e) {
                Object(S.a)("写卡失败"), de(e)
              }))
            },
            me = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "UID卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), A(v, C.IC.source, J, Y, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "UID卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                var t = Object(N.b)(e);
                if (!t.success) return Object(S.a)("写卡失败"), void de(t.message);
                Object(S.a)("写卡成功"), w.a.showModal({
                  title: "成功",
                  content: t.message,
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })
              })).catch((function(e) {
                Object(S.a)("写卡失败"), de(e)
              }))
            },
            De = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "GTU卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), T(v, C.IC.source, J, Y, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "GTU卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                var t = Object(N.b)(e);
                if (!t.success) return Object(S.a)("写卡失败"), void de(t.message);
                Object(S.a)("写卡成功"), w.a.showModal({
                  title: "成功",
                  content: t.message,
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })
              })).catch((function(e) {
                Object(S.a)("写卡失败"), de(e)
              }))
            },
            we = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "UFUID卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), A(v, C.IC.source, J, Y, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "UFUID卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                var t = Object(N.b)(e);
                return t.success ? t.isOrdinaryCard ? (Object(S.a)("写卡成功"), void w.a.showModal({
                  title: "成功",
                  content: t.message,
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })) : (ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 100,
                  title: "UFUID封卡中",
                  tips: "写卡期间请勿移动卡片"
                })), void M(v).then((function(e) {
                  Object(S.a)("写卡成功"), w.a.showModal({
                    title: "成功",
                    content: e,
                    showCancel: !1,
                    success: function(e) {
                      e.confirm && (je(""), w.a.navigateBack({
                        delta: 1
                      }))
                    }
                  })
                })).catch((function(e) {
                  Object(S.a)("写卡失败"), ie(Object(u.a)(Object(u.a)({}, se), {}, {
                    progress: 0,
                    title: "",
                    tips: ""
                  })), w.a.showModal({
                    title: "错误",
                    content: e + "\n写入失败，请检查卡类型或者移动卡位置重新尝试",
                    showCancel: !1,
                    success: function(e) {
                      e.confirm && (je(""), w.a.navigateBack({
                        delta: 1
                      }))
                    }
                  })
                }))) : (Object(S.a)("写卡失败"), void de(t.message))
              })).catch((function(e) {
                Object(S.a)("写卡失败"), ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 0,
                  title: "",
                  tips: ""
                })), w.a.showModal({
                  title: "错误",
                  content: e,
                  confirmText: "重试",
                  success: function(e) {
                    e.confirm ? Ue() : e.cancel && je("")
                  }
                })
              }))
            },
            ve = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "HID卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), y(v, C.HID.id).then((function() {
                Object(S.a)("写卡成功"), w.a.showModal({
                  title: "成功",
                  content: "写卡成功",
                  showCancel: !1,
                  success: function(e) {
                    e.confirm && (je(""), w.a.navigateBack({
                      delta: 1
                    }))
                  }
                })
              })).catch((function(e) {
                Object(S.a)("写卡失败"), ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 0,
                  title: "",
                  tips: ""
                })), w.a.showModal({
                  title: "错误",
                  content: e + "\n写入失败，请检查卡类型或者移动卡位置重新尝试",
                  confirmText: "重试",
                  success: function(e) {
                    e.confirm ? Ue() : e.cancel && je("")
                  }
                })
              }))
            },
            Ce = function() {
              ie(Object(u.a)(Object(u.a)({}, se), {}, {
                progress: 1,
                title: "ID卡写卡中",
                tips: "写卡期间请勿移动卡片"
              })), U(v, C.ID.source, (function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: e,
                  title: "ID卡写卡中",
                  tips: "写卡期间请勿移动卡片"
                }))
              })).then((function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 100,
                  title: e,
                  tips: "写卡期间请勿移动卡片"
                })), "GTU" === R ? De() : "UFUID" === R ? we() : 2 === C.IC.type ? me() : Ie()
              })).catch((function(e) {
                ie(Object(u.a)(Object(u.a)({}, se), {}, {
                  progress: 0,
                  title: "",
                  tips: ""
                })), w.a.showModal({
                  title: "错误",
                  content: e,
                  confirmText: "重试",
                  success: function(e) {
                    e.confirm ? Ue() : e.cancel && je("")
                  }
                })
              }))
            },
            Ue = function() {
              var e = Object(o.a)(Object(r.a)().m((function e() {
                return Object(r.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      G && w.a.showLoading({
                        title: "等待写卡",
                        mask: !0
                      }), setTimeout(Object(o.a)(Object(r.a)().m((function e() {
                        var t, n, a, c, s, i;
                        return Object(r.a)().w((function(e) {
                          for (;;) switch (e.n) {
                            case 0:
                              if (!G) {
                                e.n = 2;
                                break
                              }
                              return e.n = 1, H(v);
                            case 1:
                              w.a.hideLoading();
                            case 2:
                              if ("ID" !== C.type) {
                                e.n = 3;
                                break
                              }
                              c = {
                                type: "ID",
                                icCard: -1,
                                idCard: -1,
                                reason: "force-by-target-id"
                              }, e.n = 7;
                              break;
                            case 3:
                              if ("HID" !== C.type) {
                                e.n = 4;
                                break
                              }
                              s = {
                                type: "HID",
                                icCard: -1,
                                idCard: -1,
                                reason: "force-by-target-hid"
                              }, e.n = 6;
                              break;
                            case 4:
                              return e.n = 5, Object(m.a)(v).then(function() {
                                var e = Object(o.a)(Object(r.a)().m((function e(t) {
                                  var n, a;
                                  return Object(r.a)().w((function(e) {
                                    for (;;) switch (e.n) {
                                      case 0:
                                        if (n = parseInt(t[4]), !(a = parseInt(t[5])) || !n) {
                                          e.n = 2;
                                          break
                                        }
                                        return e.n = 1, Object(B.a)(v).then((function(e) {
                                          x.current = e.isUid
                                        })).catch((function() {
                                          x.current = !1
                                        }));
                                      case 1:
                                        return e.a(2, {
                                          type: "IDIC",
                                          icCard: n,
                                          idCard: a,
                                          reason: "state-idic"
                                        });
                                      case 2:
                                        if (!n || a) {
                                          e.n = 4;
                                          break
                                        }
                                        return e.n = 3, Object(B.a)(v).then((function(e) {
                                          x.current = e.isUid
                                        })).catch((function() {
                                          x.current = !1
                                        }));
                                      case 3:
                                        return e.a(2, {
                                          type: "IC",
                                          icCard: n,
                                          idCard: a,
                                          reason: "state-ic"
                                        });
                                      case 4:
                                        if (n || !a) {
                                          e.n = 5;
                                          break
                                        }
                                        return e.a(2, {
                                          type: "ID",
                                          icCard: n,
                                          idCard: a,
                                          reason: "state-id"
                                        });
                                      case 5:
                                        return e.a(2, {
                                          type: "UNKNOWN",
                                          icCard: n,
                                          idCard: a,
                                          reason: "state-empty"
                                        });
                                      case 6:
                                        return e.a(2)
                                    }
                                  }), e)
                                })));
                                return function(t) {
                                  return e.apply(this, arguments)
                                }
                              }()).catch((function(e) {
                                return {
                                  type: "STATE_ERROR",
                                  icCard: -1,
                                  idCard: -1,
                                  reason: "state-fetch-failed"
                                }
                              }));
                            case 5:
                              s = e.v;
                            case 6:
                              c = s;
                            case 7:
                              if ((t = c.type) === C.type || "IDIC" === t || "HID" === t) {
                                e.n = 8;
                                break
                              }
                              return n = Oe(C.type), a = "UNKNOWN" === t ? "卡片类型不一致：期望".concat(n, "，当前未检测到卡片") : "STATE_ERROR" === t ? "卡片类型不一致：期望".concat(n, "，设备状态读取失败") : "卡片类型不一致：期望".concat(n, "，检测到").concat(Oe(t)), w.a.showModal({
                                title: "错误",
                                content: a,
                                confirmText: "重试",
                                success: function(e) {
                                  e.confirm ? Ue() : e.cancel && w.a.switchTab({
                                    url: "/pages/index/index"
                                  })
                                }
                              }), e.a(2);
                            case 8:
                              i = t, e.n = "ID" === i ? 9 : "IC" === i ? 10 : "IDIC" === i ? 12 : "HID" === i ? 17 : 18;
                              break;
                            case 9:
                              return he(), e.a(3, 19);
                            case 10:
                              if (!x.current) {
                                e.n = 11;
                                break
                              }
                              return "UFUID" === R ? we() : me(), e.a(3, 19);
                            case 11:
                              return "GTU" === R ? De() : "UFUID" === R ? we() : Ie(), e.a(3, 19);
                            case 12:
                              if ("ID" !== C.type) {
                                e.n = 13;
                                break
                              }
                              he(), e.n = 16;
                              break;
                            case 13:
                              if ("IC" !== C.type) {
                                e.n = 15;
                                break
                              }
                              if (!x.current) {
                                e.n = 14;
                                break
                              }
                              return me(), e.a(3, 19);
                            case 14:
                              "GTU" === R ? De() : "UFUID" === R ? we() : Ie(), e.n = 16;
                              break;
                            case 15:
                              Ce();
                            case 16:
                              return e.a(3, 19);
                            case 17:
                              return ve(), e.a(3, 19);
                            case 18:
                              return w.a.showModal({
                                title: "写卡失败",
                                content: "没有找到卡片",
                                confirmText: "确定",
                                showCancel: !1
                              }), e.a(3, 19);
                            case 19:
                              return e.a(2)
                          }
                        }), e)
                      }))), G ? 3e3 : 0);
                    case 1:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }();
          Object(l.useEffect)((function() {
            pe.length > 0 && ie({
              title: "",
              tips: "",
              progress: 0
            })
          }), [pe]), Object(D.useDidShow)((function() {
            w.a.setKeepScreenOn({
              keepScreenOn: !0
            })
          }));
          var ke = function() {
            return Object(E.jsxs)(p.j, {
              className: "nice-mt-5",
              children: [Object(E.jsx)(s.d, {
                align: "center",
                title: "极速写卡",
                rightIcon: Object(E.jsx)(i.a, {
                  size: "18",
                  checked: "fast" === J,
                  disabled: se.progress > 0,
                  onChange: function(e) {
                    q(e ? "fast" : "normal")
                  }
                })
              }), Object(E.jsx)(s.d, {
                align: "center",
                title: "卡号校验",
                rightIcon: Object(E.jsx)(i.a, {
                  size: "18",
                  checked: te,
                  disabled: se.progress > 0,
                  onChange: function(e) {
                    ne(e)
                  }
                })
              }), Object(E.jsx)(s.d, {
                align: "center",
                title: "写手机手环NFC",
                rightIcon: Object(E.jsx)(i.a, {
                  size: "18",
                  checked: Y,
                  disabled: se.progress > 0,
                  onChange: function(e) {
                    Z(!!e)
                  }
                })
              }), Object(E.jsx)(s.d, {
                align: "center",
                title: "延迟写卡",
                rightIcon: Object(E.jsx)(i.a, {
                  size: "18",
                  checked: G,
                  disabled: se.progress > 0,
                  onChange: function(e) {
                    V(!!e)
                  }
                })
              }), ue && Object(E.jsxs)(E.Fragment, {
                children: [Object(E.jsx)(s.d, {
                  align: "center",
                  title: "GTU写卡",
                  rightIcon: Object(E.jsx)(i.a, {
                    size: "18",
                    checked: "GTU" === R,
                    disabled: se.progress > 0,
                    onChange: function(e) {
                      P(e ? "GTU" : "")
                    }
                  })
                }), Object(E.jsx)(s.d, {
                  align: "center",
                  title: "UFUID卡锁卡",
                  rightIcon: Object(E.jsx)(i.a, {
                    size: "18",
                    checked: "UFUID" === R,
                    disabled: se.progress > 0,
                    onChange: function(e) {
                      P(e ? "UFUID" : "")
                    }
                  })
                })]
              }), Object(E.jsx)(p.j, {
                className: "device-info-action nice-text-center nice-mt-auto nice-text-primary",
                onClick: function() {
                  fe(!ue)
                },
                children: ue ? "隐藏" : "更多"
              })]
            })
          };
          return Object(E.jsxs)(p.j, {
            className: "device-info",
            children: [Object(E.jsx)(g.a, {}), "ID" === C.type && Object(E.jsx)(O.a, {
              name: C.name,
              type: "".concat(C.type, "卡"),
              kHz: h.a[C.ID.type],
              number: C.ID.D,
              progress: se.progress,
              title: se.title,
              tips: se.tips
            }), "IC" === C.type && Object(E.jsx)(O.a, {
              name: C.name,
              type: "".concat(C.type, "卡"),
              number: C.IC.H,
              progress: se.progress,
              title: se.title,
              tips: se.tips,
              children: Object(E.jsx)(ke, {})
            }), "IDIC" === C.type && Object(E.jsx)(O.a, {
              name: C.name,
              type: "双芯片卡",
              kHz: h.a[C.ID.type],
              number: "IC:".concat(C.IC.H, " ID:").concat(C.ID.D),
              progress: se.progress,
              title: se.title,
              tips: se.tips,
              children: Object(E.jsx)(ke, {})
            }), "HID" === C.type && Object(E.jsx)(O.a, {
              name: C.name,
              type: "HID卡",
              number: C.HID.id.toString(),
              progress: se.progress,
              title: se.title,
              tips: se.tips,
              hidType: "".concat(I.a[null === (e = C.HID) || void 0 === e ? void 0 : e.card_type] || "HID 卡"),
              card_code: null === (t = C.HID.card_code) || void 0 === t ? void 0 : t.toString(),
              facility_code: null === (n = C.HID.facility_code) || void 0 === n ? void 0 : n.toString()
            }), " ", Object(E.jsx)(p.j, {
              className: "device-info-action nice-text-center nice-mt-auto",
              children: Object(E.jsx)(c.b, {
                loading: se.progress > 0,
                disabled: se.progress > 0,
                className: "nice-btn nice-btn-primary",
                color: "primary",
                shape: "round",
                block: !0,
                onClick: Object(o.a)(Object(r.a)().m((function e() {
                  var t;
                  return Object(r.a)().w((function(e) {
                    for (;;) switch (e.n) {
                      case 0:
                        if (!Y) {
                          e.n = 1;
                          break
                        }
                        w.a.navigateTo({
                          url: "/pages/phone-card-write/index"
                        }), e.n = 7;
                        break;
                      case 1:
                        if ("IC" !== C.type || !te) {
                          e.n = 6;
                          break
                        }
                        return w.a.showLoading({
                          title: "读取卡号..."
                        }), e.n = 2, Object(B.a)(v).then((function(e) {
                          return e.number
                        })).catch((function(e) {
                          return !1
                        }));
                      case 2:
                        if (!(t = e.v)) {
                          e.n = 5;
                          break
                        }
                        if (t.toLowerCase() === C.IC.H.toLowerCase()) {
                          e.n = 4;
                          break
                        }
                        return e.n = 3, new Promise(function() {
                          var e = Object(o.a)(Object(r.a)().m((function e(t) {
                            return Object(r.a)().w((function(e) {
                              for (;;) switch (e.n) {
                                case 0:
                                  w.a.showModal({
                                    title: "注意",
                                    content: "卡号不一致，是否继续写入？",
                                    confirmText: "继续",
                                    success: function(e) {
                                      e.confirm && t(!0), e.cancel && t(!1)
                                    },
                                    fail: function() {
                                      t(!1)
                                    }
                                  });
                                case 1:
                                  return e.a(2)
                              }
                            }), e)
                          })));
                          return function(t) {
                            return e.apply(this, arguments)
                          }
                        }());
                      case 3:
                        if (e.v) {
                          e.n = 4;
                          break
                        }
                        return w.a.hideLoading(), e.a(2);
                      case 4:
                        e.n = 6;
                        break;
                      case 5:
                        return w.a.hideLoading(), w.a.showModal({
                          title: "错误",
                          content: "卡号读取失败！",
                          showCancel: !1
                        }), e.a(2);
                      case 6:
                        w.a.hideLoading(), "no" !== w.a.getStorageSync("WRITE_CARD_TIPS") && "IC" === C.type ? w.a.showModal({
                          title: "写卡提示",
                          content: "写入新卡之前，请确认读取的数据是否存在滚动码防复制系统，如何确认滚动码可以参考我的>问题帮助>滚动码对比分析，如未确认，复制之后可能会导致原卡失效。\r\n如需关闭当前提醒:我的>功能设置>写卡提示。",
                          confirmText: "确认写卡",
                          success: function(e) {
                            e.confirm && Ue()
                          }
                        }) : Ue();
                      case 7:
                        return e.a(2)
                    }
                  }), e)
                }))),
                children: Y ? "下一步" : "开始写卡"
              })
            })]
          })
        };
      Page(Object(a.createPageConfig)(L, "pages/card-write/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "写卡",
        enableShareAppMessage: !1
      } || {})), t.default = L
    }
  },
  [
    [544, 0, 1, 2, 3]
  ]
]);