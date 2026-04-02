require("../../@babel/runtime/helpers/Objectvalues"), (wx.webpackJsonp = wx.webpackJsonp || []).push([
  [34], {
    507: function(e, t, n) {},
    539: function(e, t, n) {
      n.r(t);
      var a = n(12),
        r = n(35),
        c = n(183),
        s = n(6),
        i = n(61);

      function o(e) {
        var t = Object(e),
          n = [];
        for (var a in t) n.unshift(a);
        return function e() {
          for (; n.length;)
            if ((a = n.pop()) in t) return e.value = a, e.done = !1, e;
          return e.done = !0, e
        }
      }
      var u = n(11),
        l = n(14),
        k = n(7),
        d = n(15),
        f = n(8),
        y = (n(507), n(3)),
        _ = n(2),
        b = n.n(_),
        p = n(33),
        h = n(0),
        m = n(28),
        j = n(34),
        v = n(114),
        g = n(47),
        O = n(29),
        w = n(13),
        x = function(e, t, n, a, r) {
          var c = function(e, t) {
              for (var n = e.toString(16); n.length < t;) n = "0" + n;
              return n
            },
            s = new ArrayBuffer(7),
            i = new DataView(s);
          return i.setUint8(0, 65), i.setUint8(1, Number("0x" + c(t, 4).slice(0, 2))), i.setUint8(2, Number("0x" + c(t, 4).slice(2, 4))), i.setUint8(3, Number("0x" + c(n, 4).slice(0, 2))), i.setUint8(4, Number("0x" + c(n, 4).slice(2, 4))), i.setUint8(5, "keyA" === a ? 1 : 0), i.setUint8(6, r), Object(w.i)(e, s, {
            opName: "batch_find_".concat(r, "_").concat(a, "_").concat(t, "_").concat(n),
            timeout: 15e3
          }).then((function(e) {
            var t = e[1];
            if ("0x00" === t) return e.slice(2, 8);
            switch (t) {
              case "0x04":
                return Promise.reject("认证地址有误");
              case "0x02":
                return Promise.reject("认证长度有误");
              case "0x11":
                return Promise.reject("卡片缺失");
              default:
                return !1
            }
          }))
        },
        A = n(103),
        B = function(e, t, n, a, r) {
          return new Promise(function() {
            var a = Object(l.a)(Object(u.a)().m((function a(c, s) {
              var i, o, l, k, d, f, y, _;
              return Object(u.a)().w((function(a) {
                for (;;) switch (a.p = a.n) {
                  case 0:
                    i = [], o = {
                      keyA: 0,
                      keyB: 1
                    }, l = function(t, n) {
                      var a = new ArrayBuffer(3),
                        c = new DataView(a);
                      return c.setUint8(0, 7), c.setUint8(1, n), c.setUint8(2, t), r("使用 ".concat(0 === t ? "KEY A" : "KEY B", " 读取第 ").concat(n, " 块")), Object(w.i)(e, a, {
                        opName: "block_read_".concat(n, "_").concat(t),
                        timeout: 15e3
                      })
                    }, a.p = 1, k = t;
                  case 2:
                    if (!(k >= t - 3)) {
                      a.n = 5;
                      break
                    }
                    return a.n = 3, l(o[n], k);
                  case 3:
                    if (d = a.v, f = parseInt(d[2]), y = parseInt(d[1]), 0 === f && i.push(d), !(y <= t - 3)) {
                      a.n = 4;
                      break
                    }
                    return a.a(3, 5);
                  case 4:
                    k = y - 1, a.n = 2;
                    break;
                  case 5:
                    c(i), a.n = 7;
                    break;
                  case 6:
                    a.p = 6, _ = a.v, s(_);
                  case 7:
                    return a.a(2)
                }
              }), a, null, [
                [1, 6]
              ])
            })));
            return function(e, t) {
              return a.apply(this, arguments)
            }
          }())
        },
        T = n(21),
        I = n(25),
        N = function(e, t, n) {
          return new Promise((function(a, r) {
            var c = new ArrayBuffer(1);
            new DataView(c).setUint8(0, t);
            var s = b.a.getApp().messageID;
            b.a.getApp().messageID = s < 253 ? s + 1 : 1;
            var i = b.a.getApp().messageID;
            Object(I.b)("card_reader_start", {
              type: t,
              messageID: i,
              deviceId: null == e ? void 0 : e.deviceId,
              localName: null == e ? void 0 : e.localName
            }), Object(w.g)(e, i, c).catch((function(e) {
              Object(I.a)("card_reader_send_failed", {
                type: t,
                messageID: i,
                error: e
              }), r(e)
            }));
            var o = {
              type: 0,
              H: "",
              sak: "0x08",
              data: [],
              DecodeBlock: [],
              foundKeys: {},
              keyA: {},
              keyB: {}
            };
            b.a.getApp().BLECallback = function(e) {
              var c, s = Object(w.b)(Object(w.a)(e)),
                u = s.number,
                l = s.data;
              if (!l || u !== i) return Object(I.c)("card_reader_message_mismatch", {
                type: t,
                expectedMessageID: i,
                receivedMessageID: u,
                hasData: !!l
              }), void r(!1);
              if (11 === t) {
                if (17 === parseInt(l[0])) {
                  var k = parseInt(l[1]);
                  if (0 !== k) return Object(I.c)("card_reader_ic_header_failed", {
                    type: t,
                    messageID: i,
                    status: k,
                    error: T.a[k]
                  }), void r(T.a[k]);
                  o.type = parseInt(l[2]), o.sak = l[7], 1 === parseInt(l[8]) && (o.type = 2), o.H = l.slice(3, 7).reverse().map((function(e) {
                    return e.slice(-2)
                  })).join("");
                  var d = l.slice(9, 11).reverse().map((function(e) {
                    return e.slice(-2)
                  })).join("");
                  if ("4400" === d || "4800" === d) {
                    var f = l.slice(11, 14).reverse().map((function(e) {
                      return e.slice(-2)
                    })).join("");
                    o.H = f + o.H
                  }
                  Object(I.b)("card_reader_ic_header_received", {
                    type: t,
                    messageID: i,
                    uid: o.H,
                    sak: o.sak,
                    cardType: o.type
                  })
                } else {
                  var y = ((c = parseInt(l[1])) + 1) / 4 - 1;
                  if (0 === parseInt(l[2])) {
                    if (y % 1 == 0) {
                      var _ = {
                        sector: y,
                        block: c,
                        keyA: !1,
                        keyB: !1
                      };
                      switch (l[19]) {
                        case "0x00":
                          return o.DecodeBlock.push(_), o.data[c] = [], o.keyA[c] = !1, void(o.keyB[c] = !1);
                        case "0x01":
                          return _.keyA = !0, o.DecodeBlock.push(_), o.data[c] = [], o.foundKeys[c] = [l.slice(3, 9)], o.keyA[c] = l.slice(3, 9), void(o.keyB[c] = !1);
                        case "0x10":
                          return _.keyB = !0, o.DecodeBlock.push(_), o.data[c] = [], o.foundKeys[c] = [l.slice(13, 19)], o.keyA[c] = !1, void(o.keyB[c] = l.slice(13, 19));
                        case "0x11":
                          o.keyA[c] = l.slice(3, 9), o.keyB[c] = l.slice(13, 19)
                      }
                    }
                    o.data[c] = l.slice(3, 19)
                  } else y % 1 == 0 && (o.DecodeBlock.push({
                    sector: y,
                    block: c,
                    keyA: !1,
                    keyB: !1
                  }), o.keyA[c] = !1, o.keyB[c] = !1), o.data[c] = []
                }
                null == n || n(Math.round(o.data.length / 68 * 100)), 67 === c && ("0x88" !== o.sak && o.data[64].length + o.data[65].length + o.data[66].length + o.data[67].length === 0 && (delete o.keyA[67], delete o.keyB[67], o.data.splice(-4)), Object(I.b)("card_reader_ic_completed", {
                  type: t,
                  messageID: i,
                  uid: o.H,
                  blocks: o.data.length,
                  decodeBlocks: o.DecodeBlock.length
                }), a(o))
              } else {
                var b = parseInt(l[1]);
                if (0 !== b) return Object(I.c)("card_reader_id_failed", {
                  type: t,
                  messageID: i,
                  status: b,
                  error: T.a[b]
                }), void r(T.a[b]);
                o.type = parseInt(l[7]), o.data = l.slice(2, 7), o.H = o.data.reverse().map((function(e) {
                  return e.slice(-2)
                })).join(""), o.D = parseInt("0x".concat(o.H.slice(2, o.H.length))).toString().padStart(10, "0"), Object(I.b)("card_reader_id_completed", {
                  type: t,
                  messageID: i,
                  uid: o.H,
                  decimal: o.D,
                  cardType: o.type
                }), a(o)
              }
            }
          }))
        },
        K = n(40),
        C = function(e, t, n) {
          var a = new ArrayBuffer(3),
            r = new DataView(a);
          return r.setUint8(0, 55), r.setUint8(1, t), r.setUint8(2, "keyA" === n ? 0 : 1), Object(w.i)(e, a, {
            opName: "fm11rf08s_".concat(t, "_").concat(n),
            timeout: 12e3
          }).then((function(e) {
            return 0 === parseInt(e[1]) && {
              uid: e.slice(2, 6).map((function(e) {
                return e.slice(-2)
              })).join(""),
              nt: e.slice(6, 10).map((function(e) {
                return e.slice(-2)
              })).join(""),
              nt_enc: e.slice(10, 14).map((function(e) {
                return e.slice(-2)
              })).join(""),
              nt_par_enc: e.slice(14, 15).map((function(e) {
                return e.slice(-2)
              })).join("")
            }
          }))
        },
        D = {
          uid: "",
          nt: "",
          nr_1: "",
          ks_list_0: "",
          ks_list_1: "",
          ks_list_2: "",
          ks_list_3: "",
          ks_list_4: "",
          ks_list_5: "",
          ks_list_6: "",
          ks_list_7: "",
          nr_2: "",
          ks_list_20: "",
          ks_list_21: "",
          ks_list_22: "",
          ks_list_23: "",
          ks_list_24: "",
          ks_list_25: "",
          ks_list_26: "",
          ks_list_27: "",
          nr_3: "",
          ks_list_30: "",
          ks_list_31: "",
          ks_list_32: "",
          ks_list_33: "",
          ks_list_34: "",
          ks_list_35: "",
          ks_list_36: "",
          ks_list_37: ""
        },
        H = D,
        S = [];
      var E, U = function(e) {
          var t, n = parseInt(e[1]);
          if (0 !== n && void 0 === e[2]) return {
            success: !1,
            message: null !== (t = T.a[n]) && void 0 !== t ? t : "未知错误"
          };
          var a, r = parseInt(e[2]);
          if (0 !== n && S.push(null !== (a = T.a[n]) && void 0 !== a ? a : "未知错误"), 2 === r && 0 !== S.length) {
            S.unshift("全加密算法采集：");
            var c = S.join();
            return H = Object(k.a)(Object(k.a)({}, H), D), S.length = 0, {
              success: !1,
              message: c
            }
          }
          if (0 === r) H.uid = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), H.nt = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), H.nr_1 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join("")), H.ks_list_0 = parseInt(e.slice(15, 16)), H.ks_list_1 = parseInt(e.slice(16, 17)), H.ks_list_2 = parseInt(e.slice(17, 18)), H.ks_list_3 = parseInt(e.slice(18, 19)), H.ks_list_4 = parseInt(e.slice(19, 20)), H.ks_list_5 = parseInt(e.slice(20, 21)), H.ks_list_6 = parseInt(e.slice(21, 22)), H.ks_list_7 = parseInt(e.slice(22, 23));
          else if (1 === r) H.nr_2 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), H.ks_list_20 = parseInt(e.slice(7, 8)), H.ks_list_21 = parseInt(e.slice(8, 9)), H.ks_list_22 = parseInt(e.slice(9, 10)), H.ks_list_23 = parseInt(e.slice(10, 11)), H.ks_list_24 = parseInt(e.slice(11, 12)), H.ks_list_25 = parseInt(e.slice(12, 13)), H.ks_list_26 = parseInt(e.slice(13, 14)), H.ks_list_27 = parseInt(e.slice(14, 15));
          else if (2 === r) {
            H.nr_3 = parseInt("0x" + e.slice(3, 7).map((function(e) {
              return e.slice(-2)
            })).join("")), H.ks_list_30 = parseInt(e.slice(7, 8)), H.ks_list_31 = parseInt(e.slice(8, 9)), H.ks_list_32 = parseInt(e.slice(9, 10)), H.ks_list_33 = parseInt(e.slice(10, 11)), H.ks_list_34 = parseInt(e.slice(11, 12)), H.ks_list_35 = parseInt(e.slice(12, 13)), H.ks_list_36 = parseInt(e.slice(13, 14)), H.ks_list_37 = parseInt(e.slice(14, 15));
            var s = H;
            return H = Object(k.a)(Object(k.a)({}, H), D), S.length = 0, {
              success: !0,
              package_number: r,
              data: s
            }
          }
          return {
            success: !0,
            package_number: r
          }
        },
        M = function(e, t, n, a) {
          var r = new ArrayBuffer(3),
            c = new DataView(r);
          return c.setUint8(0, 34), c.setUint8(1, t), c.setUint8(2, {
            keyA: 0,
            keyB: 1
          } [n]), Object(w.j)(e, r, {
            opName: "full_decode_".concat(t, "_").concat(n),
            timeout: 2e4,
            onPacket: function(e, t) {
              var n = t.resolve,
                r = t.reject,
                c = U(e),
                s = c.success,
                i = c.package_number,
                o = c.message,
                u = c.data;
              s && a(Math.round((i + 1) / 3 * 100)), s && 2 === i ? n(u) : s || r(o)
            }
          })
        },
        L = n(98),
        P = {
          d_Nt_0: "",
          d_NtLast_0: "",
          d_Nt_1: "",
          d_NtLast_1: "",
          d_Nt_2: "",
          d_NtLast_2: "",
          d_Nt_3: "",
          d_NtLast_3: "",
          d_Nt_4: "",
          d_NtLast_4: "",
          d_Nt_5: "",
          d_NtLast_5: "",
          d_Nt_6: "",
          d_NtLast_6: "",
          d_Nt_7: "",
          d_NtLast_7: "",
          d_Nt_8: "",
          d_NtLast_8: "",
          d_Nt_9: "",
          d_NtLast_9: "",
          d_Nt_10: "",
          d_NtLast_10: "",
          d_Nt_11: "",
          d_NtLast_11: "",
          d_Nt_12: "",
          d_NtLast_12: "",
          d_Nt_13: "",
          d_NtLast_13: "",
          d_Nt_14: "",
          d_NtLast_14: "",
          r_Nt_0: "",
          r_Rx_0: "",
          r_RxPar_0: "",
          r_Nt_1: "",
          r_Rx_1: "",
          r_RxPar_1: "",
          r_Nt_2: "",
          r_Rx_2: "",
          r_RxPar_2: "",
          r_Nt_3: "",
          r_Rx_3: "",
          r_RxPar_3: "",
          r_Nt_4: "",
          r_Rx_4: "",
          r_RxPar_4: "",
          uid: ""
        },
        R = P,
        Y = [],
        F = function(e) {
          var t, n = parseInt(e[1]),
            a = parseInt(e[2]);
          if (0 !== n && Y.push(null !== (t = T.a[n]) && void 0 !== t ? t : "未知错误"), 8 === a && 0 !== Y.length) {
            Y.unshift("半加密算法采集：");
            var r = Y.join();
            return R = Object(k.a)(Object(k.a)({}, R), P), Y.length = 0, {
              success: !1,
              message: r
            }
          }
          if (1 === a) R.d_Nt_0 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_0 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_1 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_1 = parseInt("0x" + e.slice(15, 19).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_2 = parseInt("0x" + e.slice(19, 23).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_2 = parseInt("0x" + e.slice(23, 27).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_3 = parseInt("0x" + e.slice(27, 31).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_3 = parseInt("0x" + e.slice(31, 35).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_4 = parseInt("0x" + e.slice(35, 39).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_4 = parseInt("0x" + e.slice(39, 43).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (2 === a) R.d_Nt_5 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_5 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_6 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_6 = parseInt("0x" + e.slice(15, 19).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_7 = parseInt("0x" + e.slice(19, 23).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_7 = parseInt("0x" + e.slice(23, 27).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_8 = parseInt("0x" + e.slice(27, 31).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_8 = parseInt("0x" + e.slice(31, 35).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_9 = parseInt("0x" + e.slice(35, 39).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_9 = parseInt("0x" + e.slice(39, 43).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (3 === a) R.d_Nt_10 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_10 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_11 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_11 = parseInt("0x" + e.slice(15, 19).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_12 = parseInt("0x" + e.slice(19, 23).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_12 = parseInt("0x" + e.slice(23, 27).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_13 = parseInt("0x" + e.slice(27, 31).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_13 = parseInt("0x" + e.slice(31, 35).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_Nt_14 = parseInt("0x" + e.slice(35, 39).map((function(e) {
            return e.slice(-2)
          })).join("")), R.d_NtLast_14 = parseInt("0x" + e.slice(39, 43).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (4 === a) R.r_Nt_0 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_Rx_0 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_RxPar_0 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (5 === a) R.r_Nt_1 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_Rx_1 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_RxPar_1 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (6 === a) R.r_Nt_2 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_Rx_2 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_RxPar_2 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (7 === a) R.r_Nt_3 = parseInt("0x" + e.slice(3, 7).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_Rx_3 = parseInt("0x" + e.slice(7, 11).map((function(e) {
            return e.slice(-2)
          })).join("")), R.r_RxPar_3 = parseInt("0x" + e.slice(11, 15).map((function(e) {
            return e.slice(-2)
          })).join(""));
          else if (8 === a) {
            R.r_Nt_4 = parseInt("0x" + e.slice(3, 7).map((function(e) {
              return e.slice(-2)
            })).join("")), R.r_Rx_4 = parseInt("0x" + e.slice(7, 11).map((function(e) {
              return e.slice(-2)
            })).join("")), R.r_RxPar_4 = parseInt("0x" + e.slice(11, 15).map((function(e) {
              return e.slice(-2)
            })).join("")), R.uid = parseInt("0x" + e.slice(15, 19).map((function(e) {
              return e.slice(-2)
            })).join(""));
            var c = R;
            return R = Object(k.a)(Object(k.a)({}, R), P), Y.length = 0, {
              success: !0,
              package_number: a,
              data: c
            }
          }
          return {
            success: !0,
            package_number: a
          }
        },
        V = function(e, t, n, a, r, c) {
          var s = {
              keyA: 0,
              keyB: 1
            },
            i = new ArrayBuffer(5),
            o = new DataView(i);
          return o.setUint8(0, 48), o.setUint8(1, t), o.setUint8(2, n), o.setUint8(3, s[a]), o.setUint8(4, s[r]), Object(w.j)(e, i, {
            opName: "half_decode_".concat(n, "_").concat(a),
            timeout: 2e4,
            onPacket: function(e, t) {
              var n = t.resolve,
                a = t.reject,
                r = parseInt(e[1]);
              if (0 === r) {
                var s = F(e),
                  i = s.success,
                  o = s.package_number,
                  u = s.message,
                  l = s.data;
                i && c(Math.round(o / 8 * 100)), i && 8 === o ? n(l) : i || a(u)
              } else {
                var k;
                a(null !== (k = T.a[r]) && void 0 !== k ? k : "未知错误")
              }
            }
          })
        },
        q = function(e, t, n, a, r, c) {
          var s = {
              keyA: 0,
              keyB: 1
            },
            i = "",
            o = new ArrayBuffer(5),
            u = new DataView(o);
          return u.setUint8(0, 32), u.setUint8(1, t), u.setUint8(2, s[n]), u.setUint8(3, a), u.setUint8(4, s[r]), Object(w.j)(e, o, {
            opName: "hardnested_collection_".concat(a, "_").concat(r),
            timeout: 6e5,
            onPacket: function(e, t) {
              var n = t.resolve,
                a = t.reject,
                r = parseInt(e[1]),
                s = parseInt(e[2]);
              if (0 === s) {
                var o = e.slice(3, 7).map((function(e) {
                    return e.slice(-2)
                  })).join(""),
                  u = e[7].slice(-2);
                i += o + " 000000" + u + "\n", c(Math.round(r / 256 * 100)), 255 === r && n(i)
              } else {
                var l;
                a(null !== (l = T.a[s]) && void 0 !== l ? l : "未知错误")
              }
            }
          })
        },
        z = n(31),
        J = function(e, t, n) {
          return new Promise(function() {
            var a = Object(l.a)(Object(u.a)().m((function a(r, c) {
              var s, i, o, l, k, d, f, y;
              return Object(u.a)().w((function(a) {
                for (;;) switch (a.p = a.n) {
                  case 0:
                    s = [], i = function(a) {
                      var r = new ArrayBuffer(5),
                        c = new DataView(r);
                      return c.setUint8(0, 37), c.setUint8(1, t), c.setUint8(2, "keyA" === n ? 0 : 1), c.setUint8(3, a), Object(w.i)(e, r, {
                        opName: "is_bug_".concat(t, "_").concat(n, "_").concat(a),
                        timeout: 12e3
                      })
                    }, a.p = 1, o = 0, l = [5, 7, 9];
                  case 2:
                    if (!(o < l.length)) {
                      a.n = 5;
                      break
                    }
                    return k = l[o], a.n = 3, i(k);
                  case 3:
                    d = a.v, f = "0x" + d.slice(2, 6).map((function(e) {
                      return e.slice(-2)
                    })).join(""), s.push(f);
                  case 4:
                    o++, a.n = 2;
                    break;
                  case 5:
                    s[0] === s[1] && s[1] === s[2] ? r(!0) : r(!1), a.n = 7;
                    break;
                  case 6:
                    a.p = 6, y = a.v, c(y);
                  case 7:
                    return a.a(2)
                }
              }), a, null, [
                [1, 6]
              ])
            })));
            return function(e, t) {
              return a.apply(this, arguments)
            }
          }())
        },
        G = function(e, t) {
          return new Promise((function(n, a) {
            var r = function(e, t) {
                for (var n = e.toString(16); n.length < t;) n = "0" + n;
                return n
              }(t.length, 4),
              c = new ArrayBuffer(6 * t.length + 5),
              s = new DataView(c);
            s.setUint8(0, 64), s.setUint8(1, 0), s.setUint8(2, 1), s.setUint8(3, Number("0x" + r.slice(0, 2))), s.setUint8(4, Number("0x" + r.slice(-2)));
            for (var i = 0; i < t.length; i++)
              for (var o = t[i], u = 0; u < o.length; u++) s.setUint8(5 + (6 * i + u), Number(o[u]));
            var l = b.a.getApp().messageID;
            b.a.getApp().messageID = l < 253 ? l + 1 : 1;
            var k = b.a.getApp().messageID;
            Object(I.b)("key_cache_start", {
              messageID: k,
              keyCount: t.length,
              payloadLength: c.byteLength
            }), Object(w.h)(e, k, c).catch((function(e) {
              Object(I.a)("key_cache_send_failed", {
                messageID: k,
                keyCount: t.length,
                error: e
              }), a(e)
            })), b.a.getApp().BLECallback = function(e) {
              var r = Object(w.b)(Object(w.a)(e)),
                c = r.number,
                s = r.data,
                i = b.a.getApp().messageID;
              if (!s || c !== i) return Object(I.c)("key_cache_message_mismatch", {
                expectedMessageID: i,
                receivedMessageID: c,
                hasData: !!s,
                keyCount: t.length
              }), void a(!1);
              var o = parseInt(s[1]);
              0 !== o ? (Object(I.c)("key_cache_failed", {
                messageID: i,
                keyCount: t.length,
                status: o,
                error: T.a[o]
              }), a(T.a[o])) : (Object(I.b)("key_cache_completed", {
                messageID: i,
                keyCount: t.length
              }), n(!0))
            }
          }))
        },
        Q = function(e, t, n, a) {
          for (var r = {}, c = {
              keyA: !1,
              keyB: !1
            }, s = 0; s < t.length; s++) {
            var i = parseInt(t[s][2]),
              o = parseInt(t[s][1]);
            if (0 === i) {
              if (o === e) switch (t[s][19]) {
                case "0x00":
                  break;
                case "0x01":
                  c.keyA = !0;
                  break;
                case "0x10":
                  c.keyB = !0;
                  break;
                case "0x11":
                  c.keyA = !0, c.keyB = !0
              }
              r[o] = t[s].slice(3, 19)
            }
          }
          if (0 === Object.values(r).length) return !1;
          var u, l, k = {
            data: r,
            keyA: !0,
            keyB: !0
          };
          return c.keyA || (n ? e in r ? (u = r[e]).splice.apply(u, [0, 6].concat(Object(d.a)(n))) : r[e] = [].concat(Object(d.a)(n), ["0xff", "0x07", "0x80", "0x69", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff"]) : k.keyA = !1), c.keyB || (a ? e in r ? (l = r[e]).splice.apply(l, [10, 16].concat(Object(d.a)(a))) : r[e] = ["0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0x07", "0x80", "0x69"].concat(Object(d.a)(a)) : k.keyB = !1), k
        },
        W = n(56),
        X = function(e, t, n, a, r) {
          var c = {
              keyA: 0,
              keyB: 1
            },
            s = new ArrayBuffer(5),
            i = new DataView(s);
          i.setUint8(0, 50), i.setUint8(1, t), i.setUint8(2, n), i.setUint8(3, c[r]), i.setUint8(4, c[a]);
          var o = [],
            u = {
              uid: 0,
              enc1_bytes_0: 0,
              ks1_bytes_0: 0,
              enc1_bytes_1: 0,
              ks1_bytes_1: 0
            };
          return Object(w.j)(e, s, {
            opName: "staticnest_".concat(n, "_").concat(r),
            timeout: 2e4,
            onPacket: function(e, t) {
              var n = t.resolve,
                a = t.reject,
                r = parseInt(e[1]);
              if (0 !== r) return o.push(T.a[r]), void(2 === o.length && a("无漏洞卡信息采集：" + o.join(",")));
              9 === parseInt(e[2]) && (u.enc1_bytes_0 = parseInt("0x" + e.slice(3, 7).map((function(e) {
                return e.slice(-2)
              })).join("")), u.ks1_bytes_0 = parseInt("0x" + e.slice(7, 11).map((function(e) {
                return e.slice(-2)
              })).join("")), u.uid = parseInt("0x" + e.slice(11, 15).map((function(e) {
                return e.slice(-2)
              })).join(""))), 10 === parseInt(e[2]) && (u.enc1_bytes_1 = parseInt("0x" + e.slice(3, 7).map((function(e) {
                return e.slice(-2)
              })).join("")), u.ks1_bytes_1 = parseInt("0x" + e.slice(7, 11).map((function(e) {
                return e.slice(-2)
              })).join("")), o.length > 0 ? a("无漏洞卡信息采集：" + o.join(",")) : n(u))
            }
          })
        },
        Z = function(e, t, n, a, r) {
          var c = {
              keyA: 0,
              keyB: 1
            },
            s = new ArrayBuffer(5),
            i = new DataView(s);
          i.setUint8(0, 56), i.setUint8(1, t), i.setUint8(2, n), i.setUint8(3, c[r]), i.setUint8(4, c[a]);
          var o = [],
            u = {
              uid: 0,
              enc1_bytes_0: 0,
              ks1_bytes_0: 0,
              enc1_bytes_1: 0,
              ks1_bytes_1: 0
            };
          return Object(w.j)(e, s, {
            opName: "staticnest_v1_".concat(n, "_").concat(r),
            timeout: 2e4,
            onPacket: function(e, t) {
              var n = t.resolve,
                a = t.reject,
                r = parseInt(e[1]);
              if (0 !== r) return o.push(T.a[r]), void(2 === o.length && a("无漏洞卡信息采集：" + o.join(",")));
              9 === parseInt(e[2]) && (u.enc1_bytes_0 = parseInt("0x" + e.slice(3, 7).map((function(e) {
                return e.slice(-2)
              })).join("")), u.ks1_bytes_0 = parseInt("0x" + e.slice(7, 11).map((function(e) {
                return e.slice(-2)
              })).join("")), u.uid = parseInt("0x" + e.slice(11, 15).map((function(e) {
                return e.slice(-2)
              })).join(""))), 10 === parseInt(e[2]) && (u.enc1_bytes_1 = parseInt("0x" + e.slice(3, 7).map((function(e) {
                return e.slice(-2)
              })).join("")), u.ks1_bytes_1 = parseInt("0x" + e.slice(7, 11).map((function(e) {
                return e.slice(-2)
              })).join("")), o.length > 0 ? a("无漏洞卡信息采集：" + o.join(",")) : n(u))
            }
          })
        },
        $ = n(26),
        ee = n(17),
        te = n(1),
        ne = {
          is_bug: void 0,
          is_bug_ver: "v2",
          is_hardnested: !1,
          is_network: !1,
          network_tips: "",
          complete_tips: [],
          H: "",
          type: 0,
          data: [],
          sak: "",
          keyA: {},
          keyB: {},
          verified: {
            keyA: -1,
            keyB: -1
          },
          count: 0,
          temp_network_keys: [],
          network_next_block: "null",
          history: !1,
          pre_ver: !1,
          pang_loop: 0,
          retry: 0,
          decodeRunning: !1,
          decodePending: !1,
          decodeSession: 0,
          hardnestedPollTimer: 0,
          fm11rf08s: {
            keyA: {},
            keyB: {}
          }
        },
        ae = {
          H: "",
          D: "",
          type: 0,
          source: []
        },
        re = function() {
          var e = Object(p.useAtom)(j.b),
            t = Object(f.a)(e, 1)[0],
            n = Object(m.b)(),
            a = Object(h.useState)(b.a.getStorageSync("sak88") || !1),
            w = Object(f.a)(a, 2),
            T = w[0],
            D = w[1],
            H = Object(h.useState)(b.a.getStorageSync("NON_FULL_KEY_READ") || !1),
            S = Object(f.a)(H, 2),
            U = S[0],
            P = S[1],
            R = b.a.getLogManager(),
            Y = Object(h.useState)({
              show: !1,
              progress: 0,
              title: "",
              tips: "",
              type: "",
              number: "",
              time: ""
            }),
            F = Object(f.a)(Y, 2),
            re = F[0],
            ce = F[1],
            se = Object(h.useState)(!0),
            ie = Object(f.a)(se, 2),
            oe = ie[0],
            ue = ie[1],
            le = function() {
              var e, t = ne.data.filter((function(e) {
                return e.length > 0
              })).length;
              return {
                sessionId: ne.decodeSession,
                uid: ne.H,
                sak: ne.sak,
                cardType: ne.type,
                cardTypeName: null !== (e = z.a[ne.type]) && void 0 !== e ? e : "",
                decodedBlocks: t,
                totalBlocks: ne.data.length,
                remainingKeyA: Object.values(ne.keyA).filter((function(e) {
                  return !1 === e
                })).length,
                remainingKeyB: Object.values(ne.keyB).filter((function(e) {
                  return !1 === e
                })).length,
                history: ne.history,
                isHardnested: ne.is_hardnested,
                isNetwork: ne.is_network,
                isBug: ne.is_bug,
                isBugVer: ne.is_bug_ver,
                retry: ne.retry,
                verified: ne.verified
              }
            },
            ke = function(e) {
              return Array.isArray(e) ? {
                keyCount: e.length,
                firstKey: e.length > 0 ? Object(I.d)(e[0]) : ""
              } : {
                keyCount: 0
              }
            },
            de = function(e) {
              return Array.isArray(e) ? Object(d.a)(e) : e
            },
            fe = function(e) {
              var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              Object(I.b)(e, Object(k.a)(Object(k.a)({}, le()), t))
            },
            ye = function(e) {
              var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              Object(I.c)(e, Object(k.a)(Object(k.a)({}, le()), t))
            },
            _e = function(e) {
              var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              Object(I.a)(e, Object(k.a)(Object(k.a)({}, le()), t))
            },
            be = function e() {
              fe("id_card_read_start", {
                flow: E
              }), N(t, 4, null).then((function(e) {
                fe("id_card_read_success", {
                  uid: e.H,
                  decimal: e.D,
                  cardType: e.type,
                  flow: E
                });
                var t = {
                  H: e.H,
                  D: e.D,
                  type: e.type,
                  source: e.data
                };
                n(Object($.c)("ID")), n(Object($.f)(t)), b.a.redirectTo({
                  url: "/pages/index-step-3/index"
                })
              })).catch((function(t) {
                ye("id_card_read_failed", {
                  flow: E,
                  error: t
                }), Object(O.a)("解码失败"), b.a.showModal({
                  title: "错误",
                  content: null != t ? t : "ID卡读取失败",
                  confirmText: "重试",
                  success: function(t) {
                    t.confirm ? e() : t.cancel && b.a.switchTab({
                      url: "/pages/index/index"
                    })
                  }
                })
              }))
            },
            pe = function e() {
              fe("ic_card_read_start", {
                flow: E,
                deviceName: t.localName
              }), N(t, 11, (function(e) {
                ce({
                  show: !0,
                  progress: e,
                  title: "IC卡读取中...",
                  tips: "读卡期间，请勿移动卡片",
                  type: "",
                  number: ""
                })
              })).then((function(e) {
                var t, n, a, r;
                ne.H = e.H, ne.data = e.data, ne.type = e.type, ne.sak = e.sak, ne.keyA = e.keyA, ne.keyB = e.keyB, fe("ic_card_read_success", {
                  uid: e.H,
                  sak: e.sak,
                  cardType: e.type,
                  decodeBlocks: null !== (t = null === (n = e.DecodeBlock) || void 0 === n ? void 0 : n.length) && void 0 !== t ? t : 0,
                  decodedBlocks: null !== (a = null === (r = e.data) || void 0 === r ? void 0 : r.filter((function(e) {
                    return e.length > 0
                  })).length) && void 0 !== a ? a : 0
                }), Oe().then()
              })).catch((function(t) {
                ye("ic_card_read_failed", {
                  error: t,
                  flow: E
                }), Object(O.a)("解码失败"), b.a.showModal({
                  title: "错误",
                  content: null != t ? t : "IC卡读取失败",
                  confirmText: "重试",
                  success: function(t) {
                    t.confirm ? e() : t.cancel && b.a.switchTab({
                      url: "/pages/index/index"
                    })
                  }
                })
              }))
            },
            he = function e() {
              fe("idic_reader_start"), N(t, 4, null).then((function(e) {
                ae.H = e.H, ae.D = e.D, ae.type = e.type, ae.source = e.data, fe("idic_reader_id_success", {
                  uid: e.H,
                  decimal: e.D,
                  cardType: e.type
                }), ce({
                  show: !0,
                  progress: Ve(),
                  title: "IC卡读取中...",
                  tips: "读卡期间，请勿移动卡片",
                  type: "",
                  number: ""
                }), pe()
              })).catch((function(t) {
                ye("idic_reader_id_failed", {
                  error: t
                }), Object(O.a)("解码失败"), b.a.showModal({
                  title: "错误",
                  content: null != t ? t : "ID卡读取失败",
                  confirmText: "重试",
                  success: function(t) {
                    t.confirm ? e() : t.cancel && b.a.switchTab({
                      url: "/pages/index/index"
                    })
                  }
                })
              }))
            },
            me = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var n, a, r, c, s, i, l, d, f, y, _, p, h, m, j;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      n = Object.values(ne.keyA).filter((function(e) {
                        return !1 !== e
                      })).length, a = Object.values(ne.keyB).filter((function(e) {
                        return !1 !== e
                      })).length, r = {
                        block: -1,
                        type: "",
                        algorithm: "",
                        verified: {
                          type: "",
                          block: ""
                        }
                      }, void 0 !== ne.data[0][5] && ne.data[0][5] !== ne.sak && "0x88" === ne.data[0][5] && (ne.sak = "0x88", 64 === ne.data.length && (ne.data.push([], [], [], []), ne.keyA[67] = !1, ne.keyB[67] = !1)), 2 !== ne.type && T || 68 !== ne.data.length || (delete ne.keyA[67], delete ne.keyB[67], ne.data.splice(-4)), y = o(ne.keyA);
                    case 1:
                      if ((_ = y()).done) {
                        e.n = 4;
                        break
                      }
                      if (c = _.value, !1 !== ne.keyA[c]) {
                        e.n = 2;
                        break
                      }
                      return r.block = Number(c), r.type = "keyA", r.algorithm = n || a ? "mfoc" : "pang", e.a(3, 4);
                    case 2:
                      if (!1 !== ne.keyB[c]) {
                        e.n = 3;
                        break
                      }
                      return r.block = Number(c), r.type = "keyB", r.algorithm = n || a ? "mfoc" : "pang", e.a(3, 4);
                    case 3:
                      e.n = 1;
                      break;
                    case 4:
                      if (-1 !== r.block) {
                        e.n = 5;
                        break
                      }
                      return fe("decode_next_sector_done", {
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, "done");
                    case 5:
                      if (!U) {
                        e.n = 6;
                        break
                      }
                      return r.algorithm = "nonFullKeyRead", fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 6:
                      if (ne.history) {
                        e.n = 7;
                        break
                      }
                      return r.algorithm = "history", fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 7:
                      if (!ne.is_network) {
                        e.n = 8;
                        break
                      }
                      return r.algorithm = "network", fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 8:
                      return e.n = 9, C(t, r.block, r.type).then((function(e) {
                        return !1 !== e
                      })).catch((function(e) {
                        return b.a.showModal({
                          title: "错误",
                          content: null != e ? e : "三代卡采集失败",
                          confirmText: "重试",
                          success: function(e) {
                            e.confirm ? Oe() : e.cancel && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        }), !1
                      }));
                    case 9:
                      if (!e.v) {
                        e.n = 10;
                        break
                      }
                      return r.algorithm = "fm11rf08s", fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 10:
                      if (void 0 !== ne.is_bug || "pang" === r.algorithm) {
                        e.n = 11;
                        break
                      }
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "随机数采集",
                        type: null !== (s = z.a[ne.type]) && void 0 !== s ? s : "",
                        number: ne.H
                      })), e.n = 11, J(t, 3, "keyA").then((function(e) {
                        ne.is_bug = e, fe("decode_bug_check_completed", {
                          block: r.block,
                          keyType: r.type,
                          isBug: e
                        })
                      })).catch((function(e) {
                        ye("decode_bug_check_failed", {
                          block: r.block,
                          keyType: r.type,
                          error: e
                        }), b.a.showModal({
                          title: "错误",
                          content: null != e ? e : "随机数采集失败",
                          confirmText: "重试",
                          success: function(e) {
                            e.confirm ? Oe() : e.cancel && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        })
                      }));
                    case 11:
                      if ("pang" !== r.algorithm && !0 === ne.is_bug && ("v2" === ne.is_bug_ver ? r.algorithm = "staticnest" : "v1" === ne.is_bug_ver ? r.algorithm = "staticnest_v1" : r.algorithm = "staticnest"), "mfoc" === r.algorithm && ne.is_hardnested && (r.algorithm = "hardnested"), "pang" === r.algorithm) {
                        e.n = 29;
                        break
                      }
                      if (void 0 === ne.verified.keyA) {
                        e.n = 12;
                        break
                      }
                      return r.verified.type = "keyA", r.verified.block = ne.verified.keyA, fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        verified: r.verified,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 12:
                      if (void 0 === ne.verified.keyB) {
                        e.n = 13;
                        break
                      }
                      return r.verified.type = "keyB", r.verified.block = ne.verified.keyB, fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        verified: r.verified,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 13:
                      if (!n) {
                        e.n = 19;
                        break
                      }
                      ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "KEY A 验证中",
                        type: null !== (i = z.a[ne.type]) && void 0 !== i ? i : "",
                        number: ne.H
                      })), p = o(ne.keyA);
                    case 14:
                      if ((h = p()).done) {
                        e.n = 18;
                        break
                      }
                      if (l = h.value, !1 === ne.keyA[l]) {
                        e.n = 17;
                        break
                      }
                      if (!(Number(l) === r.block && n > 1)) {
                        e.n = 15;
                        break
                      }
                      return e.a(3, 14);
                    case 15:
                      return e.n = 16, Object(A.a)(t, Number(l), "keyA", ne.keyA[l]).then((function(e) {
                        return e
                      })).catch((function() {
                        return !1
                      }));
                    case 16:
                      if (!e.v) {
                        e.n = 17;
                        break
                      }
                      return ne.verified.keyA = Number(l), e.a(3, 18);
                    case 17:
                      e.n = 14;
                      break;
                    case 18:
                      e.n = 26;
                      break;
                    case 19:
                      if (!a) {
                        e.n = 25;
                        break
                      }
                      ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "KEY B 验证中",
                        type: null !== (d = z.a[ne.type]) && void 0 !== d ? d : "",
                        number: ne.H
                      })), m = o(ne.keyB);
                    case 20:
                      if ((j = m()).done) {
                        e.n = 24;
                        break
                      }
                      if (f = j.value, !1 === ne.keyB[f]) {
                        e.n = 23;
                        break
                      }
                      if (!(Number(f) === r.block && a > 1)) {
                        e.n = 21;
                        break
                      }
                      return e.a(3, 20);
                    case 21:
                      return e.n = 22, Object(A.a)(t, Number(f), "keyB", ne.keyB[f]).then((function(e) {
                        return e
                      })).catch((function() {
                        return !1
                      }));
                    case 22:
                      if (!e.v) {
                        e.n = 23;
                        break
                      }
                      return ne.verified.keyB = Number(f), e.a(3, 24);
                    case 23:
                      e.n = 20;
                      break;
                    case 24:
                      e.n = 26;
                      break;
                    case 25:
                      return ye("decode_next_sector_no_known_key", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm
                      }), b.a.showModal({
                        title: "错误",
                        content: "没有可用的KEY",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2, "error");
                    case 26:
                      if (void 0 === ne.verified.keyA) {
                        e.n = 27;
                        break
                      }
                      return r.verified.type = "keyA", r.verified.block = ne.verified.keyA, fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        verified: r.verified,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 27:
                      if (void 0 === ne.verified.keyB) {
                        e.n = 28;
                        break
                      }
                      return r.verified.type = "keyB", r.verified.block = ne.verified.keyB, fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        verified: r.verified,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r);
                    case 28:
                      return ye("decode_next_sector_verify_failed", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm
                      }), b.a.showModal({
                        title: "错误",
                        content: "已知KEY认证失败",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2, "error");
                    case 29:
                      return fe("decode_next_sector_selected", {
                        block: r.block,
                        keyType: r.type,
                        algorithm: r.algorithm,
                        verified: r.verified,
                        semiEncryptedKeyA: n,
                        semiEncryptedKeyB: a
                      }), e.a(2, r)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            je = function() {
              ne.hardnestedPollTimer && (clearTimeout(ne.hardnestedPollTimer), ne.hardnestedPollTimer = 0, fe("hardnested_poll_cancelled"))
            },
            ve = function(e, t, n) {
              return e === ne.decodeSession && (void 0 === t || void 0 === n || ne.H.length > 0 && t >= 0 && n.length > 0)
            },
            ge = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var t, n, a, r;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return e.n = 1, me();
                    case 1:
                      if (t = e.v, fe("decode_control_next", {
                          next: t
                        }), "error" !== t) {
                        e.n = 2;
                        break
                      }
                      return ye("decode_control_next_error"), e.a(2);
                    case 2:
                      if ("done" !== t) {
                        e.n = 3;
                        break
                      }
                      return fe("decode_control_done"), qe(ne.data), e.a(2);
                    case 3:
                      if ("nonFullKeyRead" !== t.algorithm) {
                        e.n = 5;
                        break
                      }
                      return e.n = 4, Pe(t.block, t.type);
                    case 4:
                      return e.a(2);
                    case 5:
                      if (R.info("Decode Control: ".concat(ne.H), t, ne), n = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                          return e
                        }))), a = t.block + t.type, fe("decode_control_dispatch", Object(k.a)({
                          algorithm: t.algorithm,
                          block: t.block,
                          keyType: t.type,
                          verified: t.verified
                        }, ke(n))), !(n.length > 0 && ne.pre_ver !== a)) {
                        e.n = 7;
                        break
                      }
                      return ne.pre_ver = a, fe("decode_control_pre_verification", Object(k.a)({
                        block: t.block,
                        keyType: t.type,
                        preVer: a
                      }, ke(n))), e.n = 6, Re(n, t.block, t.type);
                    case 6:
                      return e.a(2);
                    case 7:
                      r = t.algorithm, e.n = "pang" === r ? 8 : "mfoc" === r ? 10 : "staticnest" === r ? 12 : "staticnest_v1" === r ? 14 : "hardnested" === r ? 16 : "network" === r ? 18 : "history" === r ? 20 : "fm11rf08s" === r ? 22 : 24;
                      break;
                    case 8:
                      return e.n = 9, Ue(t.block, t.type);
                    case 9:
                      return e.a(3, 25);
                    case 10:
                      return e.n = 11, Me(t.block, t.type, t.verified);
                    case 11:
                      return e.a(3, 25);
                    case 12:
                      return e.n = 13, Ke(t.block, t.type, t.verified);
                    case 13:
                      return e.a(3, 25);
                    case 14:
                      return e.n = 15, Ne(t.block, t.type, t.verified);
                    case 15:
                      return e.a(3, 25);
                    case 16:
                      return e.n = 17, Be(t.block, t.type, t.verified);
                    case 17:
                      return e.a(3, 25);
                    case 18:
                      return e.n = 19, xe(t.block, t.type);
                    case 19:
                      return e.a(3, 25);
                    case 20:
                      return e.n = 21, we(t.block, t.type);
                    case 21:
                      return e.a(3, 25);
                    case 22:
                      return e.n = 23, Ce();
                    case 23:
                    case 24:
                      return e.a(3, 25);
                    case 25:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            Oe = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.p = e.n) {
                    case 0:
                      if (!ne.decodeRunning) {
                        e.n = 1;
                        break
                      }
                      return ne.decodePending = !0, ye("decode_control_reentry_blocked", {
                        decodePending: ne.decodePending
                      }), e.a(2);
                    case 1:
                      ne.decodeRunning = !0, fe("decode_control_start"), e.p = 2;
                    case 3:
                      return ne.decodePending = !1, e.n = 4, ge();
                    case 4:
                      if (ne.decodePending) {
                        e.n = 3;
                        break
                      }
                    case 5:
                      return e.p = 5, ne.decodeRunning = !1, fe("decode_control_end", {
                        decodePending: ne.decodePending
                      }), e.f(5);
                    case 6:
                      return e.a(2)
                  }
                }), e, null, [
                  [2, , 5, 6]
                ])
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            we = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(t, n) {
                var a, r, c;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (fe("history_decode_start", {
                          block: t,
                          keyType: n,
                          tempNetworkKeys: ne.temp_network_keys.length
                        }), !(ne.temp_network_keys.length > 0)) {
                        e.n = 1;
                        break
                      }
                      c = ne.temp_network_keys, e.n = 3;
                      break;
                    case 1:
                      return e.n = 2, Object(ee.y)(ne.H).then((function(e) {
                        var t = e.status,
                          n = e.keys,
                          a = e.message;
                        return 200 === t ? n : (b.a.showModal({
                          title: "错误",
                          content: a,
                          showCancel: !1
                        }), !1)
                      })).catch((function() {
                        return b.a.showModal({
                          title: "错误",
                          content: "网络错误，请稍后再试",
                          showCancel: !1
                        }), !1
                      }));
                    case 2:
                      c = e.v;
                    case 3:
                      if (a = c, r = b.a.getStorageSync("IC-FOUND-KEYS-".concat(ne.H)) || [], ne.temp_network_keys = Ae(a ? [].concat(Object(d.a)(a), Object(d.a)(r)) : r), 0 !== ne.temp_network_keys.length) {
                        e.n = 5;
                        break
                      }
                      return ne.history = !0, ne.network_next_block = "null", fe("history_decode_no_keys", {
                        block: t,
                        keyType: n
                      }), e.n = 4, Oe();
                    case 4:
                      return e.a(2);
                    case 5:
                      if ("null" !== ne.network_next_block) {
                        e.n = 6;
                        break
                      }
                      ne.network_next_block = t + n, e.n = 9;
                      break;
                    case 6:
                      if (t + n !== ne.network_next_block) {
                        e.n = 8;
                        break
                      }
                      return ne.history = !0, ne.network_next_block = "null", ne.temp_network_keys = [], fe("history_decode_no_increment", {
                        block: t,
                        keyType: n
                      }), e.n = 7, Oe();
                    case 7:
                      return e.a(2);
                    case 8:
                      ne.network_next_block = t + n;
                    case 9:
                      return fe("history_decode_keys_ready", Object(k.a)({
                        block: t,
                        keyType: n
                      }, ke(ne.temp_network_keys))), e.n = 10, Re(ne.temp_network_keys, t, n);
                    case 10:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n) {
                return e.apply(this, arguments)
              }
            }(),
            xe = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a) {
                var r, c, s;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (fe("network_decode_start", {
                          block: n,
                          keyType: a,
                          tempNetworkKeys: ne.temp_network_keys.length
                        }), 0 !== ne.temp_network_keys.length) {
                        e.n = 2;
                        break
                      }
                      return e.n = 1, new Promise((function(e) {
                        b.a.showModal({
                          title: "解码失败",
                          content: ne.network_tips,
                          success: function(t) {
                            t.confirm ? e(!0) : e(!1)
                          },
                          fail: function() {
                            e(!1)
                          }
                        })
                      }));
                    case 1:
                      if (e.v) {
                        e.n = 2;
                        break
                      }
                      return b.a.switchTab({
                        url: "/pages/index/index"
                      }), e.a(2);
                    case 2:
                      if (!(ne.temp_network_keys.length > 0)) {
                        e.n = 3;
                        break
                      }
                      s = ne.temp_network_keys, e.n = 5;
                      break;
                    case 3:
                      return e.n = 4, Object(l.a)(Object(u.a)().m((function e() {
                        var t, r, c, s;
                        return Object(u.a)().w((function(e) {
                          for (;;) switch (e.p = e.n) {
                            case 0:
                              return e.p = 0, b.a.showLoading({
                                title: "联网解码中...",
                                mask: !0
                              }), e.n = 1, Object(ee.E)(ne.H);
                            case 1:
                              t = e.v, fe("network_decode_task_submitted", {
                                block: n,
                                keyType: a,
                                taskId: t
                              }), r = null, c = 0;
                            case 2:
                              if (!(c < 60)) {
                                e.n = 6;
                                break
                              }
                              return e.n = 3, new Promise((function(e) {
                                return setTimeout(e, 1e3)
                              }));
                            case 3:
                              return e.n = 4, Object(ee.A)(t);
                            case 4:
                              if (null !== (r = e.v) && fe("network_decode_task_completed", Object(k.a)(Object(k.a)({
                                  block: n,
                                  keyType: a,
                                  taskId: t
                                }, ke(r)), {}, {
                                  attempts: c + 1
                                })), null === r) {
                                e.n = 5;
                                break
                              }
                              return e.a(3, 6);
                            case 5:
                              c++, e.n = 2;
                              break;
                            case 6:
                              if (b.a.hideLoading(), null !== r) {
                                e.n = 7;
                                break
                              }
                              return ye("network_decode_task_timeout", {
                                block: n,
                                keyType: a,
                                taskId: t
                              }), b.a.showModal({
                                title: "提示",
                                content: "解码超时，请稍后再试",
                                showCancel: !1
                              }), e.a(2, !1);
                            case 7:
                              return e.a(2, r);
                            case 8:
                              return e.p = 8, s = e.v, b.a.hideLoading(), ye("network_decode_task_failed", {
                                block: n,
                                keyType: a,
                                error: s
                              }), b.a.showModal({
                                title: "错误",
                                content: (null == s ? void 0 : s.message) || "网络错误，请稍后再试",
                                showCancel: !1
                              }), e.a(2, !1)
                          }
                        }), e, null, [
                          [0, 8]
                        ])
                      })))();
                    case 4:
                      s = e.v;
                    case 5:
                      if (r = s) {
                        e.n = 6;
                        break
                      }
                      return ye("network_decode_no_result", {
                        block: n,
                        keyType: a
                      }), e.a(2);
                    case 6:
                      if (c = [].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                          return e
                        })), ne.temp_network_keys = Ae([].concat(Object(d.a)(c), Object(d.a)(r))), "null" !== ne.network_next_block) {
                        e.n = 7;
                        break
                      }
                      ne.network_next_block = n + a, e.n = 9;
                      break;
                    case 7:
                      if (n + a !== ne.network_next_block) {
                        e.n = 8;
                        break
                      }
                      return K.e.includes(t.localName) ? b.a.showModal({
                        title: "提示",
                        content: "联网解码失败，可以尝试侦测解码。",
                        confirmText: "侦测解码",
                        success: function(e) {
                          e.confirm ? (b.a.showLoading({
                            title: "读卡中...",
                            mask: !0
                          }), Object(W.d)(t).then((function(e) {
                            var t = "IC-SNIFF-".concat(e.UID);
                            b.a.setStorage({
                              key: t,
                              data: Object(k.a)(Object(k.a)({}, e), {}, {
                                sniff: {
                                  v1: [],
                                  v2: []
                                },
                                keys: []
                              })
                            }).then((function() {
                              b.a.redirectTo({
                                url: "/pages/data-sniffing/index?uid=".concat(t)
                              })
                            })).catch((function(e) {
                              b.a.showToast({
                                title: "保存失败",
                                icon: "none",
                                duration: 2e3
                              })
                            })), b.a.hideLoading()
                          })).catch((function(e) {
                            b.a.showToast({
                              title: "读卡失败：" + e,
                              icon: "none",
                              duration: 2e3
                            }), b.a.hideLoading()
                          }))) : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }) : b.a.showModal({
                        title: "提示",
                        content: "联网解码失败，请尝试其他方法。",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 8:
                      ne.network_next_block = n + a;
                    case 9:
                      return fe("network_decode_keys_ready", Object(k.a)({
                        block: n,
                        keyType: a
                      }, ke(ne.temp_network_keys))), e.n = 10, Re(ne.temp_network_keys, n, a);
                    case 10:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n) {
                return e.apply(this, arguments)
              }
            }(),
            Ae = function(e) {
              var t, n = new Map,
                a = Object(i.a)(e);
              try {
                for (a.s(); !(t = a.n()).done;) {
                  var r = t.value;
                  n.set(JSON.stringify(r), r)
                }
              } catch (e) {
                a.e(e)
              } finally {
                a.f()
              }
              return Array.from(n.values())
            },
            Be = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var c;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return ne.count = 0, je(), c = {
                        sessionId: ne.decodeSession,
                        block: n,
                        type: a,
                        startedAt: Date.now(),
                        attempts: 0,
                        maxAttempts: 200,
                        deadline: Date.now() + 6e5
                      }, fe("hardnested_decode_start", {
                        block: n,
                        keyType: a,
                        verified: r,
                        pollContext: c
                      }), e.a(2, q(t, r.block, r.type, n, a, (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: "高难度特殊加密卡，耗时较久，请耐心等待 " + e + "%",
                          title: "兼容卡信息采集",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      })).then(function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(t) {
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                return fe("hardnested_collection_completed", {
                                  block: n,
                                  keyType: a,
                                  verified: r,
                                  lineCount: t.split("\n").filter(Boolean).length,
                                  sample: t.split("\n").filter(Boolean).slice(0, 3)
                                }), e.n = 1, Te(t, n, a, c);
                              case 1:
                                return e.a(2)
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).catch((function(e) {
                        R.debug(e), ye("hardnested_collection_failed", {
                          block: n,
                          keyType: a,
                          verified: r,
                          error: e
                        }), b.a.showModal({
                          title: "错误",
                          content: e || "未知错误",
                          confirmText: "重试",
                          success: function(e) {
                            e.confirm ? Be(n, a, r) : e.cancel && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        })
                      })))
                  }
                }), e)
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Te = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(t, n, a, r) {
                var c;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (c = {
                          keyA: "A",
                          keyB: "B"
                        }, ve(r.sessionId, n, a)) {
                        e.n = 1;
                        break
                      }
                      return ye("hardnested_query_skipped_inactive_session", {
                        block: n,
                        keyType: a,
                        pollContext: r
                      }), e.a(2);
                    case 1:
                      return fe("hardnested_query_start", {
                        block: n,
                        keyType: a,
                        collectedLines: t.split("\n").filter(Boolean).length,
                        pollContext: r
                      }), e.a(2, Object(ee.h)({
                        data: t,
                        id: ne.H,
                        key_type: c[a],
                        block: n.toString().padStart(3, "0")
                      }).then(function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(c) {
                          var s, i, o;
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                if (s = c.status, i = c.data, o = c.message, fe("hardnested_query_response", {
                                    block: n,
                                    keyType: a,
                                    status: s,
                                    message: o,
                                    responseData: i
                                  }), 200 !== s) {
                                  e.n = 2;
                                  break
                                }
                                return e.n = 1, Ie(i, n, a, r);
                              case 1:
                                e.n = 3;
                                break;
                              case 2:
                                b.a.showModal({
                                  title: "错误",
                                  content: o,
                                  confirmText: "重试",
                                  success: function() {
                                    var e = Object(l.a)(Object(u.a)().m((function e(c) {
                                      return Object(u.a)().w((function(e) {
                                        for (;;) switch (e.n) {
                                          case 0:
                                            if (!c.confirm) {
                                              e.n = 2;
                                              break
                                            }
                                            return e.n = 1, Te(t, n, a, r);
                                          case 1:
                                            e.n = 3;
                                            break;
                                          case 2:
                                            c.cancel && b.a.switchTab({
                                              url: "/pages/index/index"
                                            });
                                          case 3:
                                            return e.a(2)
                                        }
                                      }), e)
                                    })));
                                    return function(t) {
                                      return e.apply(this, arguments)
                                    }
                                  }()
                                });
                              case 3:
                                return e.a(2)
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).catch((function(e) {
                        ye("hardnested_query_failed", {
                          block: n,
                          keyType: a,
                          error: e,
                          pollContext: r
                        }), b.a.showModal({
                          title: "错误",
                          content: "网络错误，请稍后再试",
                          confirmText: "重试",
                          success: function() {
                            var e = Object(l.a)(Object(u.a)().m((function e(c) {
                              return Object(u.a)().w((function(e) {
                                for (;;) switch (e.n) {
                                  case 0:
                                    if (!c.confirm) {
                                      e.n = 2;
                                      break
                                    }
                                    return e.n = 1, Te(t, n, a, r);
                                  case 1:
                                    e.n = 3;
                                    break;
                                  case 2:
                                    c.cancel && b.a.switchTab({
                                      url: "/pages/index/index"
                                    });
                                  case 3:
                                    return e.a(2)
                                }
                              }), e)
                            })));
                            return function(t) {
                              return e.apply(this, arguments)
                            }
                          }()
                        })
                      })))
                  }
                }), e)
              })));
              return function(t, n, a, r) {
                return e.apply(this, arguments)
              }
            }(),
            Ie = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(t, n, a, r) {
                var c;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (ve(r.sessionId, n, a)) {
                        e.n = 1;
                        break
                      }
                      return je(), ye("hardnested_poll_skipped_inactive_session", {
                        block: n,
                        keyType: a,
                        pollContext: r
                      }), e.a(2);
                    case 1:
                      if (r.attempts = r.attempts + 1, ne.count = r.attempts, !(r.attempts > r.maxAttempts || Date.now() > r.deadline)) {
                        e.n = 2;
                        break
                      }
                      return je(), ye("hardnested_poll_timeout", {
                        block: n,
                        keyType: a,
                        pollContext: r,
                        requestData: t
                      }), b.a.showModal({
                        title: "提示",
                        content: "兼容卡计算超时，请重新尝试。",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 2:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "高难度特殊加密卡，耗时较久，请耐心等待 " + ne.count,
                        title: "兼容卡计算中",
                        type: null !== (c = z.a[ne.type]) && void 0 !== c ? c : "",
                        number: ne.H
                      })), e.a(2, Object(ee.t)({
                        id: t.id,
                        flag: t.flag,
                        uid: t.uid
                      }).then(function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(c) {
                          var s, i, o;
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                if (s = c.status, i = c.keys, o = c.message, fe("hardnested_poll_response", Object(k.a)({
                                    block: n,
                                    keyType: a,
                                    attempt: r.attempts,
                                    status: s,
                                    message: o,
                                    requestData: t
                                  }, ke(i))), 200 !== s) {
                                  e.n = 2;
                                  break
                                }
                                return je(), e.n = 1, Re(i, n, a);
                              case 1:
                                e.n = 3;
                                break;
                              case 2:
                                201 === s ? (je(), ne.hardnestedPollTimer = setTimeout((function() {
                                  Ie(t, n, a, r)
                                }), 3e3)) : b.a.showModal({
                                  title: "错误",
                                  content: o,
                                  confirmText: "重试",
                                  success: function() {
                                    var e = Object(l.a)(Object(u.a)().m((function e(c) {
                                      return Object(u.a)().w((function(e) {
                                        for (;;) switch (e.n) {
                                          case 0:
                                            if (!c.confirm) {
                                              e.n = 2;
                                              break
                                            }
                                            return e.n = 1, Ie(t, n, a, r);
                                          case 1:
                                            e.n = 3;
                                            break;
                                          case 2:
                                            c.cancel && b.a.switchTab({
                                              url: "/pages/index/index"
                                            });
                                          case 3:
                                            return e.a(2)
                                        }
                                      }), e)
                                    })));
                                    return function(t) {
                                      return e.apply(this, arguments)
                                    }
                                  }()
                                });
                              case 3:
                                return e.a(2)
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).catch((function(e) {
                        ye("hardnested_poll_failed", {
                          block: n,
                          keyType: a,
                          attempt: r.attempts,
                          error: e,
                          requestData: t
                        }), b.a.showModal({
                          title: "错误",
                          content: "网络错误，请重试",
                          confirmText: "重试",
                          success: function() {
                            var e = Object(l.a)(Object(u.a)().m((function e(c) {
                              return Object(u.a)().w((function(e) {
                                for (;;) switch (e.n) {
                                  case 0:
                                    if (!c.confirm) {
                                      e.n = 2;
                                      break
                                    }
                                    return e.n = 1, Ie(t, n, a, r);
                                  case 1:
                                    e.n = 3;
                                    break;
                                  case 2:
                                    c.cancel && b.a.switchTab({
                                      url: "/pages/index/index"
                                    });
                                  case 3:
                                    return e.a(2)
                                }
                              }), e)
                            })));
                            return function(t) {
                              return e.apply(this, arguments)
                            }
                          }()
                        })
                      })))
                  }
                }), e)
              })));
              return function(t, n, a, r) {
                return e.apply(this, arguments)
              }
            }(),
            Ne = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var c, s, i, o, l, d, f, y, _, p, h;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.p = e.n) {
                    case 0:
                      return fe("staticnest_v1_decode_start", {
                        block: n,
                        keyType: a,
                        verified: r
                      }), ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "无漏洞加密卡信息采集",
                        type: null !== (c = z.a[ne.type]) && void 0 !== c ? c : "",
                        number: ne.H
                      })), e.n = 1, Z(t, r.block, n, r.type, a).then((function(e) {
                        return {
                          status: !0,
                          data: e,
                          error: ""
                        }
                      })).catch((function(e) {
                        return {
                          status: !1,
                          data: {},
                          error: e
                        }
                      }));
                    case 1:
                      if ((i = e.v).status) {
                        e.n = 2;
                        break
                      }
                      return ye("staticnest_v1_collect_failed", {
                        block: n,
                        keyType: a,
                        verified: r,
                        error: i.error
                      }), b.a.showModal({
                        title: "错误",
                        content: i.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 2:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "无漏洞加密卡计算",
                        type: null !== (s = z.a[ne.type]) && void 0 !== s ? s : "",
                        number: ne.H
                      })), e.n = 3, Object(ee.m)(i.data).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t ? {
                          status: !0,
                          data: n,
                          error: "请求密钥失败"
                        } : {
                          status: !1,
                          data: [],
                          error: "请求密钥失败"
                        }
                      })).catch((function(e) {
                        return R.debug("staticnest算法异常:", e), {
                          status: !1,
                          data: [],
                          error: "网络请求失败"
                        }
                      }));
                    case 3:
                      if ((o = e.v).status) {
                        e.n = 4;
                        break
                      }
                      return ye("staticnest_v1_decode_failed", {
                        block: n,
                        keyType: a,
                        verified: r,
                        error: o.error
                      }), b.a.showModal({
                        title: "错误",
                        content: o.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      if (!(o.data.length > 4e3)) {
                        e.n = 16;
                        break
                      }
                      return fe("staticnest_v1_too_many_keys_try_network", {
                        block: n,
                        keyType: a,
                        keyCount: o.data.length
                      }), e.p = 5, ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "正在获取网络密钥...",
                        title: "联网解码",
                        type: null !== (l = z.a[ne.type]) && void 0 !== l ? l : "",
                        number: ne.H
                      })), e.n = 6, Object(ee.E)(ne.H);
                    case 6:
                      d = e.v, fe("staticnest_v1_network_task_submitted", {
                        block: n,
                        keyType: a,
                        taskId: d
                      }), f = [], y = 0;
                    case 7:
                      if (!(y < 30)) {
                        e.n = 11;
                        break
                      }
                      return e.n = 8, new Promise((function(e) {
                        return setTimeout(e, 2e3)
                      }));
                    case 8:
                      return e.n = 9, Object(ee.A)(d);
                    case 9:
                      if (null === (_ = e.v)) {
                        e.n = 10;
                        break
                      }
                      return f = _, e.a(3, 11);
                    case 10:
                      y++, e.n = 7;
                      break;
                    case 11:
                      if (!(f.length > 0)) {
                        e.n = 14;
                        break
                      }
                      return fe("staticnest_v1_network_keys_found", {
                        block: n,
                        keyType: a,
                        networkKeyCount: f.length
                      }), e.n = 12, Fe(f, n, a);
                    case 12:
                      if (!(p = e.v).status) {
                        e.n = 14;
                        break
                      }
                      return fe("staticnest_v1_network_key_hit", {
                        block: n,
                        keyType: a,
                        key: Object(I.d)(p.key)
                      }), e.n = 13, Re(f, n, a);
                    case 13:
                      return e.a(2);
                    case 14:
                      fe("staticnest_v1_network_key_miss_use_local", {
                        block: n,
                        keyType: a,
                        localKeyCount: o.data.length
                      }), e.n = 16;
                      break;
                    case 15:
                      e.p = 15, h = e.v, ye("staticnest_v1_network_keys_failed", {
                        block: n,
                        keyType: a,
                        error: h
                      });
                    case 16:
                      return e.n = 17, Re(o.data, n, a);
                    case 17:
                      return e.a(2)
                  }
                }), e, null, [
                  [5, 15]
                ])
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Ke = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var c, s, i, o, l, d, f, y, _, p, h;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.p = e.n) {
                    case 0:
                      return fe("staticnest_decode_start", {
                        block: n,
                        keyType: a,
                        verified: r
                      }), ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "无漏洞加密卡信息采集",
                        type: null !== (c = z.a[ne.type]) && void 0 !== c ? c : "",
                        number: ne.H
                      })), e.n = 1, X(t, r.block, n, r.type, a).then((function(e) {
                        return {
                          status: !0,
                          data: e,
                          error: ""
                        }
                      })).catch((function(e) {
                        return {
                          status: !1,
                          data: {},
                          error: e
                        }
                      }));
                    case 1:
                      if ((i = e.v).status) {
                        e.n = 2;
                        break
                      }
                      return ye("staticnest_collect_failed", {
                        block: n,
                        keyType: a,
                        verified: r,
                        error: i.error
                      }), b.a.showModal({
                        title: "错误",
                        content: i.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 2:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "无漏洞加密卡计算",
                        type: null !== (s = z.a[ne.type]) && void 0 !== s ? s : "",
                        number: ne.H
                      })), e.n = 3, Object(ee.m)(i.data).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t ? {
                          status: !0,
                          data: n,
                          error: "请求密钥失败"
                        } : {
                          status: !1,
                          data: [],
                          error: "请求密钥失败"
                        }
                      })).catch((function(e) {
                        return R.debug("staticnest算法异常:", e), {
                          status: !1,
                          data: [],
                          error: "网络请求失败"
                        }
                      }));
                    case 3:
                      if ((o = e.v).status) {
                        e.n = 4;
                        break
                      }
                      return ye("staticnest_decode_failed", {
                        block: n,
                        keyType: a,
                        verified: r,
                        error: o.error
                      }), b.a.showModal({
                        title: "错误",
                        content: o.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      if (0 !== o.data.length) {
                        e.n = 5;
                        break
                      }
                      return ne.is_bug_ver = "v1", fe("staticnest_switch_to_v1", {
                        block: n,
                        keyType: a
                      }), Oe(), e.a(2);
                    case 5:
                      if (!(o.data.length > 4e3)) {
                        e.n = 17;
                        break
                      }
                      return fe("staticnest_too_many_keys_try_network", {
                        block: n,
                        keyType: a,
                        keyCount: o.data.length
                      }), e.p = 6, ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "正在获取网络密钥...",
                        title: "联网解码",
                        type: null !== (l = z.a[ne.type]) && void 0 !== l ? l : "",
                        number: ne.H
                      })), e.n = 7, Object(ee.E)(ne.H);
                    case 7:
                      d = e.v, fe("staticnest_network_task_submitted", {
                        block: n,
                        keyType: a,
                        taskId: d
                      }), f = [], y = 0;
                    case 8:
                      if (!(y < 30)) {
                        e.n = 12;
                        break
                      }
                      return e.n = 9, new Promise((function(e) {
                        return setTimeout(e, 2e3)
                      }));
                    case 9:
                      return e.n = 10, Object(ee.A)(d);
                    case 10:
                      if (null === (_ = e.v)) {
                        e.n = 11;
                        break
                      }
                      return f = _, e.a(3, 12);
                    case 11:
                      y++, e.n = 8;
                      break;
                    case 12:
                      if (!(f.length > 0)) {
                        e.n = 15;
                        break
                      }
                      return fe("staticnest_network_keys_found", {
                        block: n,
                        keyType: a,
                        networkKeyCount: f.length
                      }), e.n = 13, Fe(f, n, a);
                    case 13:
                      if (!(p = e.v).status) {
                        e.n = 15;
                        break
                      }
                      return fe("staticnest_network_key_hit", {
                        block: n,
                        keyType: a,
                        key: Object(I.d)(p.key)
                      }), e.n = 14, Re(f, n, a);
                    case 14:
                      return e.a(2);
                    case 15:
                      fe("staticnest_network_key_miss_use_local", {
                        block: n,
                        keyType: a,
                        localKeyCount: o.data.length
                      }), e.n = 17;
                      break;
                    case 16:
                      e.p = 16, h = e.v, ye("staticnest_network_keys_failed", {
                        block: n,
                        keyType: a,
                        error: h
                      });
                    case 17:
                      return e.n = 18, Re(o.data, n, a);
                    case 18:
                      return e.a(2)
                  }
                }), e, null, [
                  [6, 16]
                ])
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Ce = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var n, a, r, c, s, i, l, d, f;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (fe("fm11rf08s_decode_start"), ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: "读卡期间，请勿移动卡片",
                          title: "三代卡信息采集",
                          type: null !== (n = z.a[ne.type]) && void 0 !== n ? n : "",
                          number: ne.H
                        })), 0 !== Object.keys(ne.fm11rf08s.keyA).length && 0 !== Object.keys(ne.fm11rf08s.keyB).length) {
                        e.n = 10;
                        break
                      }
                      i = o(ne.keyA);
                    case 1:
                      if ((l = i()).done) {
                        e.n = 5;
                        break
                      }
                      if (a = l.value, !1 === ne.keyA[a] || !1 === ne.keyB[a]) {
                        e.n = 2;
                        break
                      }
                      return e.a(3, 1);
                    case 2:
                      return e.n = 3, C(t, a, "keyA");
                    case 3:
                      if (!1 !== (r = e.v)) {
                        e.n = 4;
                        break
                      }
                      return b.a.showModal({
                        title: "提示",
                        content: "三代卡信息采集失败",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      ne.fm11rf08s.keyA[a] = r, e.n = 1;
                      break;
                    case 5:
                      d = o(ne.keyB);
                    case 6:
                      if ((f = d()).done) {
                        e.n = 10;
                        break
                      }
                      if (c = f.value, !1 === ne.keyB[c] || !1 === ne.keyA[c]) {
                        e.n = 7;
                        break
                      }
                      return e.a(3, 6);
                    case 7:
                      return e.n = 8, C(t, c, "keyB");
                    case 8:
                      if (!1 !== (s = e.v)) {
                        e.n = 9;
                        break
                      }
                      return b.a.showModal({
                        title: "提示",
                        content: "三代卡信息采集失败",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 9:
                      ne.fm11rf08s.keyB[c] = s, e.n = 6;
                      break;
                    case 10:
                      if (!(Object.values(ne.keyA).filter((function(e) {
                          return !1 === e
                        })).length > 1 && Object.values(ne.keyB).filter((function(e) {
                          return !1 === e
                        })).length > 1)) {
                        e.n = 11;
                        break
                      }
                      return e.n = 11, De();
                    case 11:
                      return e.n = 12, Se();
                    case 12:
                      return e.n = 13, He();
                    case 13:
                      return e.n = 14, Ee();
                    case 14:
                      if (!(Object.values(ne.keyA).filter((function(e) {
                          return !1 === e
                        })).length > 0 || Object.values(ne.keyB).filter((function(e) {
                          return !1 === e
                        })).length > 0)) {
                        e.n = 15;
                        break
                      }
                      return Object(O.a)("解码失败"), ye("fm11rf08s_decode_failed_remaining_blocks", {
                        remainingKeyA: Object.values(ne.keyA).filter((function(e) {
                          return !1 === e
                        })).length,
                        remainingKeyB: Object.values(ne.keyB).filter((function(e) {
                          return !1 === e
                        })).length
                      }), b.a.showModal({
                        title: "提示",
                        content: "解码失败，请尝试其他方法。",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 15:
                      pe();
                    case 16:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            De = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var t, n, a, r, c, i, l, f, y, _, p, h, m, j, v, g, O, w, x, A, B;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      t = {}, (n = function(e, n, a, r) {
                        var c = Object.keys(e),
                          i = Object.keys(a);
                        c.forEach((function(o) {
                          var u = [];
                          c.forEach((function(t) {
                            t !== o && u.push(Object(s.a)(Object(s.a)({}, "".concat(n, "-").concat(o), e[o]), "".concat(n, "-").concat(t), e[t]))
                          })), i.forEach((function(t) {
                            o !== t && u.push(Object(s.a)(Object(s.a)({}, "".concat(n, "-").concat(o), e[o]), "".concat(r, "-").concat(t), a[t]))
                          })), u.length > 0 && (t["".concat(n, "-").concat(o)] = u)
                        }))
                      })(ne.fm11rf08s.keyA, "keyA", ne.fm11rf08s.keyB, "keyB"), n(ne.fm11rf08s.keyA, "keyA", ne.fm11rf08s.keyA, "keyA"), n(ne.fm11rf08s.keyB, "keyB", ne.fm11rf08s.keyB, "keyB"), a = 1, j = o(t);
                    case 1:
                      if ((v = j()).done) {
                        e.n = 19;
                        break
                      }
                      r = v.value, g = o(t[r]);
                    case 2:
                      if ((O = g()).done) {
                        e.n = 17;
                        break
                      }
                      if (c = O.value, ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: "请勿移动卡片，正在进行第 ".concat(a, " 次解密"),
                          title: "三代卡解密卡计算 - 算法一",
                          type: null !== (i = z.a[ne.type]) && void 0 !== i ? i : "",
                          number: ne.H
                        })), "keyA" !== (l = r.split("-"))[0]) {
                        e.n = 4;
                        break
                      }
                      if (!1 === ne.keyA[l[1]]) {
                        e.n = 3;
                        break
                      }
                      return e.a(3, 2);
                    case 3:
                      e.n = 5;
                      break;
                    case 4:
                      if (!1 === ne.keyB[l[1]]) {
                        e.n = 5;
                        break
                      }
                      return e.a(3, 2);
                    case 5:
                      return f = Object.values(t[r][c]), e.n = 6, Object(ee.e)({
                        authuid: f[0].uid,
                        Nt: f[0].nt,
                        Nt_enc: f[0].nt_enc,
                        Nt_par_enc: f[0].nt_par_enc,
                        Nt2: f[1].nt,
                        Nt_enc2: f[1].nt_enc,
                        Nt_par_enc2: f[1].nt_par_enc
                      }).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t && n
                      })).catch((function(e) {
                        return !1
                      }));
                    case 6:
                      if (y = e.v, a++, !y) {
                        e.n = 16;
                        break
                      }
                      return e.n = 7, Fe(y, l[1], l[0]);
                    case 7:
                      if (!(_ = e.v).status) {
                        e.n = 15;
                        break
                      }
                      "keyA" === l[0] ? ne.keyA[l[1]] = de(_.key) : ne.keyB[l[1]] = de(_.key), w = o(ne.keyA);
                    case 8:
                      if ((x = w()).done) {
                        e.n = 11;
                        break
                      }
                      if (p = x.value, !1 !== ne.keyA[p]) {
                        e.n = 10;
                        break
                      }
                      return e.n = 9, Fe([_.key], Number(p), "keyA");
                    case 9:
                      e.v.status && (ne.keyA[p] = de(_.key));
                    case 10:
                      e.n = 8;
                      break;
                    case 11:
                      A = o(ne.keyB);
                    case 12:
                      if ((B = A()).done) {
                        e.n = 15;
                        break
                      }
                      if (h = B.value, !1 !== ne.keyB[h]) {
                        e.n = 14;
                        break
                      }
                      return e.n = 13, Fe([_.key], Number(h), "keyB");
                    case 13:
                      e.v.status && (ne.keyB[h] = de(_.key));
                    case 14:
                      e.n = 12;
                      break;
                    case 15:
                      if (0 !== Object.values(ne.keyA).filter((function(e) {
                          return !1 === e
                        })).length || 0 !== Object.values(ne.keyB).filter((function(e) {
                          return !1 === e
                        })).length) {
                        e.n = 16;
                        break
                      }
                      return e.a(3, 17);
                    case 16:
                      e.n = 2;
                      break;
                    case 17:
                      if (0 !== Object.values(ne.keyA).filter((function(e) {
                          return !1 === e
                        })).length || 0 !== Object.values(ne.keyB).filter((function(e) {
                          return !1 === e
                        })).length) {
                        e.n = 18;
                        break
                      }
                      return e.a(3, 19);
                    case 18:
                      e.n = 1;
                      break;
                    case 19:
                      (m = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                        return e
                      })))).length > 0 && b.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(ne.H),
                        data: m
                      });
                    case 20:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            He = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var t, n, a, r, c, s, i, l, f, y, _, p, h, m, j, v, g;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      t = 1, p = o(ne.keyA);
                    case 1:
                      if ((h = p()).done) {
                        e.n = 16;
                        break
                      }
                      if (n = h.value, !1 === ne.keyA[n]) {
                        e.n = 2;
                        break
                      }
                      return e.a(3, 1);
                    case 2:
                      if (void 0 !== ne.fm11rf08s.keyB[n]) {
                        e.n = 3;
                        break
                      }
                      return e.a(3, 1);
                    case 3:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "请勿移动卡片，正在进行第 ".concat(t, " 次计算"),
                        title: "三代卡解密卡计算 - 算法三",
                        type: null !== (a = z.a[ne.type]) && void 0 !== a ? a : "",
                        number: ne.H
                      })), e.n = 4, Object(ee.f)({
                        authuid: ne.fm11rf08s.keyA[n].uid,
                        KeyA_Nt: ne.fm11rf08s.keyA[n].nt,
                        KeyA_Nt_enc: ne.fm11rf08s.keyA[n].nt_enc,
                        KeyA_Nt_par_enc: ne.fm11rf08s.keyA[n].nt_par_enc,
                        KeyB_Nt: ne.fm11rf08s.keyB[n].nt,
                        KeyB_Nt_enc: ne.fm11rf08s.keyB[n].nt_enc,
                        KeyB_Nt_par_enc: ne.fm11rf08s.keyB[n].nt_par_enc
                      }).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t && n
                      })).catch((function(e) {
                        return !1
                      }));
                    case 4:
                      if (r = e.v, t++, r) {
                        e.n = 5;
                        break
                      }
                      return e.a(3, 1);
                    case 5:
                      return e.n = 6, Fe(r, Number(n), "keyA");
                    case 6:
                      if (!(c = e.v).status) {
                        e.n = 10;
                        break
                      }
                      ne.keyA[n] = de(c.key), m = o(ne.keyA);
                    case 7:
                      if ((j = m()).done) {
                        e.n = 10;
                        break
                      }
                      if (s = j.value, !1 !== ne.keyA[s]) {
                        e.n = 9;
                        break
                      }
                      return e.n = 8, Fe([c.key], Number(s), "keyA");
                    case 8:
                      (i = e.v).status && (ne.keyA[s] = de(i.key));
                    case 9:
                      e.n = 7;
                      break;
                    case 10:
                      return e.n = 11, Fe(r.reverse(), Number(n), "keyB");
                    case 11:
                      if (!(l = e.v).status) {
                        e.n = 15;
                        break
                      }
                      ne.keyB[n] = de(l.key), v = o(ne.keyB);
                    case 12:
                      if ((g = v()).done) {
                        e.n = 15;
                        break
                      }
                      if (f = g.value, !1 !== ne.keyB[f]) {
                        e.n = 14;
                        break
                      }
                      return e.n = 13, Fe([l.key], Number(f), "keyB");
                    case 13:
                      (y = e.v).status && (ne.keyB[f] = de(y.key));
                    case 14:
                      e.n = 12;
                      break;
                    case 15:
                      (_ = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                        return e
                      })))).length > 0 && b.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(ne.H),
                        data: _
                      }), e.n = 1;
                      break;
                    case 16:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            Se = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var t, n, a, r, c, s, i, l, f, y, _, p, h, m, j, v, g, O, w, x, A, B;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      t = 1, g = o(ne.keyA);
                    case 1:
                      if ((O = g()).done) {
                        e.n = 14;
                        break
                      }
                      if (n = O.value, r = ne.keyA[n], c = ne.keyB[n], !(Array.isArray(r) && Array.isArray(c) || !1 === r && !1 === c)) {
                        e.n = 2;
                        break
                      }
                      return e.a(3, 1);
                    case 2:
                      return s = {
                        authuid: ne.fm11rf08s.keyA[n].uid,
                        Key1_Nt: "",
                        Key1_Nt_enc: "",
                        Key1_Nt_par_enc: "",
                        Key1_known: "",
                        Key2_Nt: "",
                        Key2_Nt_enc: "",
                        Key2_Nt_par_enc: ""
                      }, l = (i = !1 === r) ? ne.fm11rf08s.keyB[n] : ne.fm11rf08s.keyA[n], f = i ? ne.fm11rf08s.keyA[n] : ne.fm11rf08s.keyB[n], s.Key1_Nt = l.nt, s.Key1_Nt_enc = l.nt_enc, s.Key1_Nt_par_enc = l.nt_par_enc, s.Key1_known = (i ? c : r).map((function(e) {
                        return e.slice(-2)
                      })).join(""), s.Key2_Nt = f.nt, s.Key2_Nt_enc = f.nt_enc, s.Key2_Nt_par_enc = f.nt_par_enc, ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "请勿移动卡片，正在进行第 ".concat(t, " 次计算"),
                        title: "三代卡解密卡计算 - 算法二",
                        type: null !== (a = z.a[ne.type]) && void 0 !== a ? a : "",
                        number: ne.H
                      })), e.n = 3, Object(ee.g)(s).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t && n
                      })).catch((function(e) {
                        return !1
                      }));
                    case 3:
                      if (y = e.v, t++, y) {
                        e.n = 4;
                        break
                      }
                      return e.a(3, 1);
                    case 4:
                      return e.n = 5, Fe(y, Number(n), i ? "keyA" : "keyB");
                    case 5:
                      if (!(_ = e.v).status) {
                        e.n = 13;
                        break
                      }
                      i ? ne.keyB[n] = de(_.key) : ne.keyA[n] = de(_.key), w = o(ne.keyA);
                    case 6:
                      if ((x = w()).done) {
                        e.n = 9;
                        break
                      }
                      if (p = x.value, !1 !== ne.keyA[p]) {
                        e.n = 8;
                        break
                      }
                      return e.n = 7, Fe([_.key], Number(p), "keyA");
                    case 7:
                      (h = e.v).status && (ne.keyA[p] = de(h.key));
                    case 8:
                      e.n = 6;
                      break;
                    case 9:
                      A = o(ne.keyB);
                    case 10:
                      if ((B = A()).done) {
                        e.n = 13;
                        break
                      }
                      if (m = B.value, !1 !== ne.keyB[m]) {
                        e.n = 12;
                        break
                      }
                      return e.n = 11, Fe([_.key], Number(m), "keyB");
                    case 11:
                      (j = e.v).status && (ne.keyB[m] = de(j.key));
                    case 12:
                      e.n = 10;
                      break;
                    case 13:
                      (v = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                        return e
                      })))).length > 0 && b.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(ne.H),
                        data: v
                      }), e.n = 1;
                      break;
                    case 14:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            Ee = function() {
              var e = Object(l.a)(Object(u.a)().m((function e() {
                var t, n, a, r, c, s, i, l, f, y, _, p, h, m, j, v, g, w, x, A, B, T, I, N, K, C, D, H, S;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      t = 1, w = o(ne.keyA);
                    case 1:
                      if ((x = w()).done) {
                        e.n = 14;
                        break
                      }
                      if (n = x.value, !1 === ne.keyA[n]) {
                        e.n = 2;
                        break
                      }
                      return e.a(3, 1);
                    case 2:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "请勿移动卡片，正在进行第 ".concat(t, " 次计算"),
                        title: "三代卡解密卡计算 - 算法四",
                        type: null !== (a = z.a[ne.type]) && void 0 !== a ? a : "",
                        number: ne.H
                      })), e.n = 3, Object(ee.d)({
                        authuid: ne.fm11rf08s.keyA[n].uid,
                        Nt: ne.fm11rf08s.keyA[n].nt,
                        Nt_enc: ne.fm11rf08s.keyA[n].nt_enc,
                        Nt_par_enc: ne.fm11rf08s.keyA[n].nt_par_enc
                      }).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t && n
                      })).catch((function(e) {
                        return !1
                      }));
                    case 3:
                      if (r = e.v, t++, r) {
                        e.n = 4;
                        break
                      }
                      return Object(O.a)("解码失败"), b.a.showModal({
                        title: "提示",
                        content: "解码失败，请尝试其他方法。",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      return e.n = 5, Fe(r, Number(n), "keyA");
                    case 5:
                      if (!(c = e.v).status) {
                        e.n = 13;
                        break
                      }
                      ne.keyA[n] = de(c.key), A = o(ne.keyA);
                    case 6:
                      if ((B = A()).done) {
                        e.n = 9;
                        break
                      }
                      if (s = B.value, !1 !== ne.keyA[s]) {
                        e.n = 8;
                        break
                      }
                      return e.n = 7, Fe([c.key], Number(s), "keyA");
                    case 7:
                      (i = e.v).status && (ne.keyA[s] = de(i.key));
                    case 8:
                      e.n = 6;
                      break;
                    case 9:
                      T = o(ne.keyB);
                    case 10:
                      if ((I = T()).done) {
                        e.n = 13;
                        break
                      }
                      if (l = I.value, !1 !== ne.keyB[l]) {
                        e.n = 12;
                        break
                      }
                      return e.n = 11, Fe([c.key], Number(l), "keyB");
                    case 11:
                      (f = e.v).status && (ne.keyB[l] = de(f.key));
                    case 12:
                      e.n = 10;
                      break;
                    case 13:
                      e.n = 1;
                      break;
                    case 14:
                      N = o(ne.keyB);
                    case 15:
                      if ((K = N()).done) {
                        e.n = 28;
                        break
                      }
                      if (y = K.value, !1 === ne.keyB[y]) {
                        e.n = 16;
                        break
                      }
                      return e.a(3, 15);
                    case 16:
                      return e.n = 17, Object(ee.d)({
                        authuid: ne.fm11rf08s.keyB[y].uid,
                        Nt: ne.fm11rf08s.keyB[y].nt,
                        Nt_enc: ne.fm11rf08s.keyB[y].nt_enc,
                        Nt_par_enc: ne.fm11rf08s.keyB[y].nt_par_enc
                      }).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t && n
                      })).catch((function(e) {
                        return !1
                      }));
                    case 17:
                      if (_ = e.v) {
                        e.n = 18;
                        break
                      }
                      return Object(O.a)("解码失败"), b.a.showModal({
                        title: "提示",
                        content: "解码失败，请尝试其他方法。",
                        showCancel: !1,
                        success: function(e) {
                          e.confirm && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 18:
                      return e.n = 19, Fe(_, Number(y), "keyB");
                    case 19:
                      if (!(p = e.v).status) {
                        e.n = 27;
                        break
                      }
                      ne.keyB[y] = de(p.key), C = o(ne.keyA);
                    case 20:
                      if ((D = C()).done) {
                        e.n = 23;
                        break
                      }
                      if (h = D.value, !1 !== ne.keyA[h]) {
                        e.n = 22;
                        break
                      }
                      return e.n = 21, Fe([p.key], Number(h), "keyA");
                    case 21:
                      (m = e.v).status && (ne.keyA[h] = de(m.key));
                    case 22:
                      e.n = 20;
                      break;
                    case 23:
                      H = o(ne.keyB);
                    case 24:
                      if ((S = H()).done) {
                        e.n = 27;
                        break
                      }
                      if (j = S.value, !1 !== ne.keyB[j]) {
                        e.n = 26;
                        break
                      }
                      return e.n = 25, Fe([p.key], Number(j), "keyB");
                    case 25:
                      (v = e.v).status && (ne.keyB[j] = de(v.key));
                    case 26:
                      e.n = 24;
                      break;
                    case 27:
                      e.n = 15;
                      break;
                    case 28:
                      (g = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                        return e
                      })))).length > 0 && b.a.setStorage({
                        key: "IC-FOUND-KEYS-".concat(ne.H),
                        data: g
                      });
                    case 29:
                      return e.a(2)
                  }
                }), e)
              })));
              return function() {
                return e.apply(this, arguments)
              }
            }(),
            Ue = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a) {
                var r, c, s;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return fe("pang_decode_start", {
                        block: n,
                        keyType: a
                      }), e.n = 1, M(t, n, a, (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: "读卡期间，请勿移动卡片" + e,
                          title: "全加密卡信息采集",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      })).then((function(e) {
                        return {
                          status: !0,
                          error: "",
                          data: e
                        }
                      })).catch((function() {
                        return {
                          status: !1,
                          error: "",
                          data: []
                        }
                      }));
                    case 1:
                      if ((c = e.v).status) {
                        e.n = 2;
                        break
                      }
                      return ye("pang_collect_failed_fallback_network", {
                        block: n,
                        keyType: a
                      }), ne.network_tips = "当前卡为国产全加密卡，是否尝试联网计算密码？", ne.is_network = !0, Oe(), e.a(2);
                    case 2:
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "读卡期间，请勿移动卡片",
                        title: "采集完成，开始解密...",
                        type: null !== (r = z.a[ne.type]) && void 0 !== r ? r : "",
                        number: ne.H
                      })), e.n = 3, Object(ee.l)(c.data).then((function(e) {
                        var t = e.status,
                          n = e.keys;
                        return 200 === t ? {
                          status: !0,
                          data: n,
                          error: ""
                        } : (R.debug("pang算法异常:", "无key返回"), {
                          status: !0,
                          error: "pang算法异常",
                          data: []
                        })
                      })).catch((function(e) {
                        return R.debug("pang算法异常:", e), {
                          status: !1,
                          error: "pang算法异常",
                          data: []
                        }
                      }));
                    case 3:
                      if (!(s = e.v).status || 0 !== s.data.length) {
                        e.n = 4;
                        break
                      }
                      return ye("pang_decode_no_keys", {
                        block: n,
                        keyType: a,
                        pangLoop: ne.pang_loop
                      }), ne.pang_loop < 5 ? (ne.pang_loop = ne.pang_loop + 1, Oe()) : b.a.showModal({
                        title: "解密失败",
                        content: "采集失败，请重新摆放卡片后再试！",
                        showCancel: !1,
                        success: function(e) {
                          (e.confirm || e.cancel) && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      if (s.status) {
                        e.n = 5;
                        break
                      }
                      return ye("pang_decode_failed", {
                        block: n,
                        keyType: a,
                        error: s.error
                      }), b.a.showModal({
                        title: "错误",
                        content: s.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 5:
                      return ne.pang_loop = 0, e.n = 6, Re(s.data, n, a);
                    case 6:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n) {
                return e.apply(this, arguments)
              }
            }(),
            Me = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var c, s;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return fe("mfoc_decode_start", {
                        block: n,
                        keyType: a,
                        verified: r
                      }), e.n = 1, V(t, r.block, n, a, r.type, function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(t) {
                          var n;
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                ce(Object(k.a)(Object(k.a)({}, re), {}, {
                                  show: !0,
                                  progress: Ve(),
                                  tips: "读卡期间，请勿移动卡片" + t,
                                  title: "半加密卡信息采集",
                                  type: null !== (n = z.a[ne.type]) && void 0 !== n ? n : "",
                                  number: ne.H
                                }));
                              case 1:
                                return e.a(2)
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).then(function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(t) {
                          var n;
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                                  show: !0,
                                  progress: Ve(),
                                  tips: "读卡期间，请勿移动卡片",
                                  title: "采集完成，开始解密...",
                                  type: null !== (n = z.a[ne.type]) && void 0 !== n ? n : "",
                                  number: ne.H
                                })), e.a(2, {
                                  status: !0,
                                  data: t,
                                  error: ""
                                })
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).catch((function(e) {
                        return R.debug(e), {
                          status: !1,
                          error: null != e ? e : "采集命令发送失败",
                          data: {}
                        }
                      }));
                    case 1:
                      if ((c = e.v).status || "0x88" !== ne.data[0][5] || 68 !== ne.data.length || ne.keyA[67] || ne.keyB[67]) {
                        e.n = 2;
                        break
                      }
                      return ne.data.splice(-4), delete ne.keyA[67], delete ne.keyB[67], qe(ne.data), e.a(2);
                    case 2:
                      if (c.status) {
                        e.n = 4;
                        break
                      }
                      if (ye("mfoc_collect_failed", {
                          block: n,
                          keyType: a,
                          verified: r,
                          retry: ne.retry,
                          error: c.error
                        }), !(ne.retry < 10)) {
                        e.n = 3;
                        break
                      }
                      return ne.retry = ne.retry + 1, Oe(), e.a(2);
                    case 3:
                      return b.a.showModal({
                        title: "错误",
                        content: "请重新摆放卡片后再点击重试！",
                        confirmText: "重试",
                        showCancel: !1,
                        success: function() {
                          b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      return e.n = 5, Object(ee.k)(c.data).then(function() {
                        var e = Object(l.a)(Object(u.a)().m((function e(t) {
                          return Object(u.a)().w((function(e) {
                            for (;;) switch (e.n) {
                              case 0:
                                return e.a(2, {
                                  status: !0,
                                  data: t,
                                  error: ""
                                })
                            }
                          }), e)
                        })));
                        return function(t) {
                          return e.apply(this, arguments)
                        }
                      }()).catch((function(e) {
                        return R.debug(e), {
                          status: !1,
                          error: "解码异常",
                          data: {}
                        }
                      }));
                    case 5:
                      if ((s = e.v).status) {
                        e.n = 6;
                        break
                      }
                      return ye("mfoc_decode_failed", {
                        block: n,
                        keyType: a,
                        verified: r,
                        error: s.error
                      }), b.a.showModal({
                        title: "错误",
                        content: s.error,
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 6:
                      if (200 !== s.data.status) {
                        e.n = 8;
                        break
                      }
                      return fe("mfoc_decode_success", Object(k.a)({
                        block: n,
                        keyType: a,
                        verified: r
                      }, ke(s.data.keys))), e.n = 7, Re(s.data.keys, n, a);
                    case 7:
                      e.n = 9;
                      break;
                    case 8:
                      201 === s.data.status ? (ne.is_hardnested = !0, fe("mfoc_decode_switch_hardnested", {
                        block: n,
                        keyType: a,
                        verified: r
                      }), Oe()) : 202 === s.data.status ? (ne.network_tips = "当前卡为新版加密卡（3代无漏洞卡），是否尝试联网计算密码？", ne.is_network = !0, fe("mfoc_decode_switch_network", {
                        block: n,
                        keyType: a,
                        verified: r
                      }), Oe()) : (ye("mfoc_decode_unexpected_status", {
                        block: n,
                        keyType: a,
                        verified: r,
                        status: s.data.status
                      }), b.a.showModal({
                        title: "错误",
                        content: "mfoc算法异常",
                        confirmText: "重试",
                        success: function(e) {
                          e.confirm ? Oe() : e.cancel && b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }));
                    case 9:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Le = function() {
              for (var e = [], t = 0; t < ne.data.length; t++) ne.data[t].length > 0 && e.push(t);
              return e
            },
            Pe = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a) {
                var r, c, s, i, o, l, f, y, _, p;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (fe("non_full_key_reader_start", {
                          block: n,
                          keyType: a,
                          tempNetworkKeys: ne.temp_network_keys.length
                        }), !(ne.temp_network_keys.length > 0)) {
                        e.n = 1;
                        break
                      }
                      p = ne.temp_network_keys, e.n = 3;
                      break;
                    case 1:
                      return e.n = 2, Object(ee.y)(ne.H).then((function(e) {
                        var t = e.status,
                          r = e.keys,
                          c = e.message;
                        return 200 === t ? r : (ye("non_full_key_reader_history_failed", {
                          block: n,
                          keyType: a,
                          status: t,
                          message: c
                        }), b.a.showModal({
                          title: "错误",
                          content: c,
                          showCancel: !1
                        }), !1)
                      })).catch((function(e) {
                        return ye("non_full_key_reader_history_error", {
                          block: n,
                          keyType: a,
                          error: e
                        }), b.a.showModal({
                          title: "错误",
                          content: "网络错误，请稍后再试",
                          showCancel: !1
                        }), !1
                      }));
                    case 2:
                      p = e.v;
                    case 3:
                      if (r = p, c = b.a.getStorageSync("IC-FOUND-KEYS-".concat(ne.H)) || [], s = [].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                          return e
                        })), ne.temp_network_keys = Ae(r ? [].concat(Object(d.a)(r), Object(d.a)(c), Object(d.a)(s)) : [].concat(Object(d.a)(c), Object(d.a)(s))), fe("non_full_key_reader_keys_ready", Object(k.a)({
                          block: n,
                          keyType: a,
                          remoteKeyCount: Array.isArray(r) ? r.length : 0,
                          localKeyCount: c.length,
                          foundKeyCount: s.length
                        }, ke(ne.temp_network_keys))), 0 !== ne.temp_network_keys.length) {
                        e.n = 4;
                        break
                      }
                      return ye("non_full_key_reader_no_keys", {
                        block: n,
                        keyType: a
                      }), b.a.showModal({
                        title: "错误",
                        content: "没有可用的KEY",
                        showCancel: !1,
                        success: function() {
                          b.a.switchTab({
                            url: "/pages/index/index"
                          })
                        }
                      }), e.a(2);
                    case 4:
                      return e.n = 5, Fe(ne.temp_network_keys, n, a);
                    case 5:
                      if ((i = e.v).status ? fe("non_full_key_reader_key_hit", {
                          block: n,
                          keyType: a,
                          key: Object(I.d)(i.key)
                        }) : (i.key = ["0xff", "0xff", "0xff", "0xff", "0xff", "0xff"], ne.complete_tips.push("".concat(n, "块").concat(a)), ye("non_full_key_reader_key_miss", {
                          block: n,
                          keyType: a,
                          fallbackKey: Object(I.d)(i.key)
                        })), ne.keyA[n] || "keyA" !== a ? ne.keyB[n] || "keyB" !== a || (ne.keyB[n] = de(i.key)) : ne.keyA[n] = de(i.key), o = [], l = [], !ne.keyA[n]) {
                        e.n = 7;
                        break
                      }
                      return e.n = 6, B(t, n, "keyA", Le(), (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: e,
                          title: "非完整KEY读卡...",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      }));
                    case 6:
                      o = e.v;
                    case 7:
                      if (!ne.keyB[n]) {
                        e.n = 9;
                        break
                      }
                      return e.n = 8, B(t, n, "keyB", Le(), (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: e,
                          title: "非完整KEY读卡...",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      }));
                    case 8:
                      l = e.v;
                    case 9:
                      if (fe("non_full_key_reader_block_read", {
                          block: n,
                          keyType: a,
                          rawARecords: o.length,
                          rawBRecords: l.length,
                          hasKeyA: Boolean(ne.keyA[n]),
                          hasKeyB: Boolean(ne.keyB[n])
                        }), !(f = Q(n, [].concat(Object(d.a)(o), Object(d.a)(l)), ne.keyA[n], ne.keyB[n])) && ne.keyA[n] && ne.keyB[n] && ((f = {
                          data: {}
                        }).data[n] = ["0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff", "0x07", "0x80", "0x69", "0xff", "0xff", "0xff", "0xff", "0xff", "0xff"], ye("non_full_key_reader_sector_parse_default_fill", {
                          block: n,
                          keyType: a
                        })), f)
                        for (fe("non_full_key_reader_sector_parse_success", {
                            block: n,
                            keyType: a,
                            parsedBlocks: Object.keys(f.data || {}).length
                          }), y = n; y >= n - 3; y--) _ = ["0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00"], 0 === ne.data[y].length && (void 0 !== f.data[y] ? ne.data[y] = f.data[y] : (ne.complete_tips.push("".concat(y.toString(), "块")), ne.data[y] = _, ye("non_full_key_reader_block_default_fill", {
                          block: n,
                          fillBlock: y,
                          keyType: a
                        }))), n === y && void 0 !== f.data[y] && (ne.keyA[n] ? ne.keyB[n] || (ne.keyB[n] = f.data[y].slice(13, 19)) : ne.keyA[n] = f.data[y].slice(3, 9));
                      else ye("non_full_key_reader_sector_parse_failed", {
                        block: n,
                        keyType: a
                      });
                      Oe();
                    case 10:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n) {
                return e.apply(this, arguments)
              }
            }(),
            Re = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var c, s, i, o, l, f, y;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return fe("decrypt_verification_start", Object(k.a)({
                        block: a,
                        keyType: r
                      }, ke(n))), e.n = 1, Fe(n, a, r);
                    case 1:
                      if ((c = e.v).status) {
                        e.n = 2;
                        break
                      }
                      return ye("decrypt_verification_key_miss", Object(k.a)({
                        block: a,
                        keyType: r
                      }, ke(n))), Oe(), e.a(2);
                    case 2:
                      if (fe("decrypt_verification_key_hit", {
                          block: a,
                          keyType: r,
                          key: Object(I.d)(c.key)
                        }), "keyA" === r ? ne.keyA[a] = de(c.key) : ne.keyB[a] = de(c.key), s = [], i = [], !ne.keyA[a]) {
                        e.n = 4;
                        break
                      }
                      return e.n = 3, B(t, a, "keyA", Le(), (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: e,
                          title: "采集完成，开始解密...",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      }));
                    case 3:
                      s = e.v;
                    case 4:
                      if (!ne.keyB[a]) {
                        e.n = 6;
                        break
                      }
                      return e.n = 5, B(t, a, "keyB", Le(), (function(e) {
                        var t;
                        ce(Object(k.a)(Object(k.a)({}, re), {}, {
                          show: !0,
                          progress: Ve(),
                          tips: e,
                          title: "采集完成，开始解密...",
                          type: null !== (t = z.a[ne.type]) && void 0 !== t ? t : "",
                          number: ne.H
                        }))
                      }));
                    case 5:
                      i = e.v;
                    case 6:
                      if (fe("decrypt_verification_block_read", {
                          block: a,
                          keyType: r,
                          rawARecords: s.length,
                          rawBRecords: i.length,
                          hasKeyA: Boolean(ne.keyA[a]),
                          hasKeyB: Boolean(ne.keyB[a])
                        }), (o = Q(a, [].concat(Object(d.a)(s), Object(d.a)(i)), ne.keyA[a], ne.keyB[a])) && o.keyA && o.keyB) {
                        for (l in fe("decrypt_verification_sector_parse_success", {
                            block: a,
                            keyType: r,
                            parsedBlocks: Object.keys(o.data || {}).length,
                            keyA: Boolean(o.keyA),
                            keyB: Boolean(o.keyB)
                          }), o.data) ne.data[l] = o.data[l];
                        (f = Ae([].concat(Object(d.a)(Object.values(ne.keyA)), Object(d.a)(Object.values(ne.keyB))).filter((function(e) {
                          return e
                        })))).length > 0 && (b.a.setStorage({
                          key: "IC-FOUND-KEYS-".concat(ne.H),
                          data: f
                        }), fe("decrypt_verification_cache_saved", {
                          block: a,
                          keyType: r,
                          cacheKeyCount: f.length
                        })), Oe()
                      } else if (ne.keyA[a] && ne.keyB[a])
                        if (o) {
                          for (ye("decrypt_verification_sector_parse_partial", {
                              block: a,
                              keyType: r,
                              parsedBlocks: Object.keys(o.data || {}).length,
                              keyA: Boolean(o.keyA),
                              keyB: Boolean(o.keyB)
                            }), y = a; y > a - 4; y--) y in o.data ? ne.data[y] = o.data[y] : ne.data[y] = y === a ? [].concat(Object(d.a)(ne.keyA[a]), ["0xff", "0x07", "0x80", "0x69"], Object(d.a)(ne.keyB[a])) : ["0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00", "0x00"];
                          Oe()
                        } else _e("decrypt_verification_sector_parse_failed", {
                          block: a,
                          keyType: r,
                          keyA: Object(I.d)(ne.keyA[a]),
                          keyB: Object(I.d)(ne.keyB[a])
                        }), Object(O.a)("解码失败"), b.a.showModal({
                          title: "读取失败",
                          content: "采集失败，请重新摆放卡片后再试！ 0x03",
                          showCancel: !1,
                          success: function(e) {
                            e.confirm && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        });
                      else ye("decrypt_verification_missing_sector_key", {
                        block: a,
                        keyType: r,
                        hasKeyA: Boolean(ne.keyA[a]),
                        hasKeyB: Boolean(ne.keyB[a])
                      }), Oe();
                    case 7:
                      return e.a(2)
                  }
                }), e)
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Ye = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r, c) {
                var s, i, o, l, d, f, y;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      return i = n.length >= 500 ? 500 : n.length, o = Math.ceil((c - n.length) / c * 100), l = {
                        status: !1,
                        key: []
                      }, fe("batch_find_start", {
                        block: a,
                        keyType: r,
                        totalKeys: c,
                        currentKeys: n.length,
                        batchSize: i,
                        progress: o
                      }), ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "块 ".concat(a, " ").concat("keyA" === r ? "KEY A" : "KEY B", " 密钥缓存 ").concat(o, "%"),
                        title: U ? "非完整KEY读卡" : "采集完成，开始解密...",
                        type: null !== (s = z.a[ne.type]) && void 0 !== s ? s : "",
                        number: ne.H,
                        time: "预计2秒"
                      })), e.n = 1, G(t, n.slice(0, i)).catch((function(e) {
                        return ye("batch_find_key_cache_failed", {
                          block: a,
                          keyType: r,
                          batchSize: i,
                          error: e
                        }), b.a.showModal({
                          title: "key缓存异常",
                          content: e,
                          showCancel: !1,
                          success: function(e) {
                            e.confirm && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        }), !1
                      }));
                    case 1:
                      if (!e.v) {
                        e.n = 6;
                        break
                      }
                      return ce(Object(k.a)(Object(k.a)({}, re), {}, {
                        show: !0,
                        progress: Ve(),
                        tips: "块 ".concat(a, " ").concat("keyA" === r ? "KEY A" : "KEY B", " 批量验证 ").concat(o, "%"),
                        title: U ? "非完整KEY读卡" : "采集完成，开始解密...",
                        type: null !== (d = z.a[ne.type]) && void 0 !== d ? d : "",
                        number: ne.H,
                        time: "预计10秒"
                      })), e.n = 2, x(t, 1, i, r, a).catch((function(e) {
                        return ye("batch_find_execute_failed", {
                          block: a,
                          keyType: r,
                          batchSize: i,
                          error: e
                        }), b.a.showModal({
                          title: "错误",
                          content: e,
                          showCancel: !1,
                          success: function(e) {
                            e.confirm && b.a.switchTab({
                              url: "/pages/index/index"
                            })
                          }
                        }), !1
                      }));
                    case 2:
                      if (!(f = e.v)) {
                        e.n = 4;
                        break
                      }
                      return e.n = 3, Object(A.a)(t, a, r, f).then((function(e) {
                        return e
                      })).catch((function(e) {
                        return R.debug("块验证异常：", e), ye("batch_find_validate_failed", {
                          block: a,
                          keyType: r,
                          key: Object(I.d)(f),
                          error: e
                        }), !1
                      }));
                    case 3:
                      e.v && (l.status = !0, l.key = f, fe("batch_find_hit", {
                        block: a,
                        keyType: r,
                        key: Object(I.d)(f),
                        progress: o
                      })), e.n = 6;
                      break;
                    case 4:
                      if (!((y = n.slice(i)).length > 0)) {
                        e.n = 6;
                        break
                      }
                      return fe("batch_find_continue", {
                        block: a,
                        keyType: r,
                        remainingKeys: y.length
                      }), e.n = 5, Ye(y, a, r, c);
                    case 5:
                      return e.a(2, e.v);
                    case 6:
                      return l.status || ye("batch_find_miss", {
                        block: a,
                        keyType: r,
                        totalKeys: c
                      }), e.a(2, l)
                  }
                }), e)
              })));
              return function(t, n, a, r) {
                return e.apply(this, arguments)
              }
            }(),
            Fe = function() {
              var e = Object(l.a)(Object(u.a)().m((function e(n, a, r) {
                var s, i, o, l;
                return Object(u.a)().w((function(e) {
                  for (;;) switch (e.n) {
                    case 0:
                      if (s = {
                          status: !1,
                          key: []
                        }, !(n.length > 50 && K.d.includes(t.localName))) {
                        e.n = 2;
                        break
                      }
                      return fe("key_find_batch_mode", {
                        block: a,
                        keyType: r,
                        totalKeys: n.length,
                        deviceName: t.localName
                      }), e.n = 1, Ye(n, a, r, n.length);
                    case 1:
                      return e.a(2, e.v);
                    case 2:
                      i = n.length, fe("key_find_start", {
                        block: a,
                        keyType: r,
                        totalKeys: i,
                        deviceName: t.localName
                      }), o = Object(u.a)().m((function e(c) {
                        var o, l, d, f;
                        return Object(u.a)().w((function(e) {
                          for (;;) switch (e.n) {
                            case 0:
                              return d = "", (l = (i - (c + 1)) / 3 / 60) > 60 ? d = "第3代无漏洞卡解码中，此过程耗时较长，请您耐心等待或采用侦测读卡解码，速度更快。" : (f = Number(l.toFixed(0)), d = f > 0 ? "预计耗时".concat(f, "分钟") : ""), ce(Object(k.a)(Object(k.a)({}, re), {}, {
                                show: !0,
                                progress: Ve(),
                                tips: "块 ".concat(a, " ").concat("keyA" === r ? "KEY A" : "KEY B", " 验证 ").concat(c + 1, " / ").concat(i),
                                title: U ? "非完整KEY读卡" : "采集完成，开始解密...",
                                type: null !== (o = z.a[ne.type]) && void 0 !== o ? o : "",
                                number: ne.H,
                                time: d
                              })), e.n = 1, Object(A.a)(t, a, r, n[c]).then((function(e) {
                                return e
                              })).catch((function(e) {
                                return R.debug("块验证异常：", e), ye("key_find_validate_failed", {
                                  block: a,
                                  keyType: r,
                                  index: c,
                                  key: Object(I.d)(n[c]),
                                  error: e
                                }), !1
                              }));
                            case 1:
                              if (!e.v) {
                                e.n = 2;
                                break
                              }
                              return s.status = !0, s.key = n[c], fe("key_find_hit", {
                                block: a,
                                keyType: r,
                                index: c,
                                totalKeys: i,
                                key: Object(I.d)(n[c])
                              }), e.a(2, 1);
                            case 2:
                              return e.a(2)
                          }
                        }), e)
                      })), l = 0;
                    case 3:
                      if (!(l < n.length)) {
                        e.n = 6;
                        break
                      }
                      return e.d(Object(c.a)(o(l)), 4);
                    case 4:
                      if (!e.v) {
                        e.n = 5;
                        break
                      }
                      return e.a(3, 6);
                    case 5:
                      l++, e.n = 3;
                      break;
                    case 6:
                      return s.status || ye("key_find_miss", {
                        block: a,
                        keyType: r,
                        totalKeys: i
                      }), e.a(2, s)
                  }
                }), e)
              })));
              return function(t, n, a) {
                return e.apply(this, arguments)
              }
            }(),
            Ve = function() {
              return Math.round(ne.data.filter((function(e) {
                return e.length > 0
              })).length / ne.data.length * 100)
            },
            qe = function(e) {
              var t = e.filter((function(e) {
                return e.length > 0
              })).length;
              fe("decode_complete", {
                decodedBlocks: t,
                totalBlocks: e.length,
                nonFullKeyRead: U,
                completeTipsCount: ne.complete_tips.length
              }), Object(O.a)("解码成功"), "IDIC" === E ? (n(Object($.c)("IDIC")), n(Object($.f)(ae)), n(Object($.e)({
                H: ne.H,
                type: ne.type,
                source: Object(d.a)(e)
              }))) : "IC" === E && (n(Object($.c)("IC")), n(Object($.e)({
                H: ne.H,
                type: ne.type,
                source: Object(d.a)(e)
              })));
              for (var a = [], r = 0; r < e.length; r++) {
                if (((r + 1) / 4 - 1) % 1 == 0 && e[r].length > 0) {
                  var c = ne.data[r].slice(0, 6),
                    s = ne.data[r].slice(10, 16);
                  a.push(c, s)
                }
              }
              if (U && ne.complete_tips.length > 0) return ye("decode_complete_partial_fill", {
                completeTips: ne.complete_tips,
                keyCount: a.length
              }), b.a.setStorage({
                key: "NON_FULL_KEY_READ",
                data: !1
              }), void b.a.showModal({
                title: "非完整KEY读卡成功",
                content: "第".concat(ne.complete_tips.join("、"), "使用默认数据填充"),
                showCancel: !1,
                success: function() {
                  Object(ee.b)({
                    card_id: ne.H,
                    keys: a
                  }).then((function() {
                    fe("decode_complete_keys_uploaded", {
                      keyCount: a.length,
                      partialFill: !0
                    }), b.a.removeStorage({
                      key: "IC-FOUND-KEYS-".concat(ne.H)
                    }), b.a.removeStorage({
                      key: "IC-SNIFF-".concat(Object(W.c)(ne.H))
                    }), b.a.redirectTo({
                      url: "/pages/index-step-3/index"
                    })
                  })).catch((function() {
                    ye("decode_complete_keys_upload_failed", {
                      keyCount: a.length,
                      partialFill: !0
                    }), b.a.redirectTo({
                      url: "/pages/index-step-3/index"
                    })
                  }))
                }
              });
              Object(ee.b)({
                card_id: ne.H,
                keys: a
              }).then((function() {
                fe("decode_complete_keys_uploaded", {
                  keyCount: a.length,
                  partialFill: !1
                }), b.a.removeStorage({
                  key: "IC-FOUND-KEYS-".concat(ne.H)
                }), b.a.removeStorage({
                  key: "IC-SNIFF-".concat(Object(W.c)(ne.H))
                }), b.a.redirectTo({
                  url: "/pages/index-step-3/index"
                })
              })).catch((function() {
                ye("decode_complete_keys_upload_failed", {
                  keyCount: a.length,
                  partialFill: !1
                }), b.a.redirectTo({
                  url: "/pages/index-step-3/index"
                })
              }))
            },
            ze = function() {
              var e = ne.decodeSession,
                t = {
                  uid: ne.H,
                  decodedBlocks: Array.isArray(ne.data) ? ne.data.filter((function(e) {
                    return e.length > 0
                  })).length : 0,
                  totalBlocks: Array.isArray(ne.data) ? ne.data.length : 0,
                  isHardnested: ne.is_hardnested,
                  isNetwork: ne.is_network,
                  history: ne.history,
                  retry: ne.retry
                };
              ne.is_bug = void 0, ne.is_bug_ver = "v2", ne.is_hardnested = !1, ne.is_network = !1, ne.network_tips = "", ne.H = "", ne.type = 0, ne.data = [], ne.sak = "", ne.keyA = {}, ne.keyB = {}, ne.verified = {
                keyA: void 0,
                keyB: void 0
              }, ne.count = 0, ne.temp_network_keys = [], ne.network_next_block = "null", ne.history = !1, ne.pre_ver = !1, ne.pang_loop = 0, ne.complete_tips = [], ne.retry = 0, ne.decodeRunning = !1, ne.decodePending = !1, ne.decodeSession = ne.decodeSession + 1, ne.hardnestedPollTimer && (clearTimeout(ne.hardnestedPollTimer), ne.hardnestedPollTimer = 0), ne.fm11rf08s = {
                keyA: {},
                keyB: {}
              }, fe("decode_state_reset", {
                previousSessionId: e,
                nextSessionId: ne.decodeSession,
                previousSummary: t
              })
            };
          return Object(_.useDidShow)((function() {
            b.a.setKeepScreenOn({
              keepScreenOn: !0
            }), D(b.a.getStorageSync("sak88") || !1), P(b.a.getStorageSync("NON_FULL_KEY_READ") || !1)
          })), Object(h.useEffect)((function() {
            return setTimeout((function() {
                ! function e() {
                  var n = b.a.getCurrentPages();
                  "pages/index-step-1/index" === n[n.length - 1].route ? (ze(), Object(L.a)(t).then((function(t) {
                    var n = parseInt(t[4]),
                      a = parseInt(t[5]);
                    fe("find_card_state_received", {
                      icCard: n,
                      idCard: a,
                      rawState: t
                    }), a && n ? (fe("find_card_detected", {
                      flow: "IDIC"
                    }), E = "IDIC", he()) : n && !a ? (fe("find_card_detected", {
                      flow: "IC"
                    }), ce({
                      show: !0,
                      progress: 0,
                      title: "IC卡读取中...",
                      tips: "读卡期间，请勿移动卡片",
                      type: "",
                      number: ""
                    }), E = "IC", pe()) : !n && a ? (fe("find_card_detected", {
                      flow: "ID"
                    }), be()) : setTimeout((function() {
                      e()
                    }), 1e3)
                  })).catch((function(t) {
                    ye("find_card_state_failed", {
                      error: t
                    }), b.a.showModal({
                      title: "错误",
                      content: "设备状态获取失败",
                      success: function(t) {
                        t.confirm ? e() : t.cancel && b.a.switchTab({
                          url: "/pages/index/index"
                        })
                      }
                    })
                  }))) : fe("find_card_skip_inactive_page", {
                    currentRoute: n[n.length - 1].route
                  })
                }()
              }), 200),
              function() {
                ze()
              }
          }), []), Object(h.useEffect)((function() {
            oe || ue(!0)
          }), [oe]), Object(te.jsxs)(te.Fragment, {
            children: [re.show && Object(te.jsx)(y.e, {
              show: oe,
              overlay: !1,
              onBeforeLeave: function() {
                re.show ? (b.a.showToast({
                  title: "任务进行中...",
                  icon: "none"
                }), ue(!1)) : b.a.navigateBack({
                  delta: 1
                })
              }
            }), Object(te.jsxs)(y.j, {
              className: "device-info",
              children: [Object(te.jsx)(g.a, {}), re.show && Object(te.jsx)(v.a, {
                number: re.number,
                progress: re.progress,
                title: re.title,
                tips: re.tips,
                type: re.type,
                time: re.time
              }), !re.show && Object(te.jsxs)(y.j, {
                className: "device-info-content nice-text-center",
                children: [Object(te.jsx)(y.j, {
                  className: "device-image",
                  children: Object(te.jsx)(r.a, {
                    mode: "aspectFit",
                    className: "image",
                    src: K.c[t.localName]
                  })
                }), Object(te.jsxs)(y.j, {
                  className: "nice-text-center nice-mt-5",
                  children: [Object(te.jsx)(y.j, {
                    className: "nice-h3",
                    children: "准备读卡"
                  }), Object(te.jsx)(y.j, {
                    className: "nice-text-muted nice-text-center nice-mt-2",
                    children: "请确保卡片或钥匙扣稳定贴于读卡器"
                  })]
                })]
              }), Object(te.jsx)(y.j, {
                className: "device-info-action nice-mt-auto nice-text-primary nice-text-center",
                onClick: function() {
                  b.a.navigateTo({
                    url: "/pages/card-qa-list/index"
                  })
                },
                children: "遇到问题？"
              })]
            })]
          })
        };
      re.defaultProps = {};
      var ce = re;
      ce.enableShareAppMessage = !0, Page(Object(a.createPageConfig)(ce, "pages/index-step-1/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "首页",
        enableShareAppMessage: !0
      } || {})), t.default = ce
    }
  },
  [
    [539, 0, 1, 2, 3]
  ]
]);