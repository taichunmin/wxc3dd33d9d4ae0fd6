(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [14], {
    512: function(e, t, a) {},
    555: function(e, t, a) {
      a.r(t);
      var n = a(12),
        c = a(8),
        s = a(2),
        i = a.n(s),
        r = a(67),
        o = a(3),
        l = a(58),
        j = a(17),
        d = a(0),
        u = a(41),
        h = (a(512), a(1)),
        f = function() {
          var e = Object(s.useRouter)().params,
            t = Object(d.useState)(!0),
            a = Object(c.a)(t, 2),
            n = a[0],
            f = a[1],
            m = Object(d.useState)({
              different: 0,
              card1: {
                name: "",
                source: []
              },
              card2: {
                name: "",
                source: []
              }
            }),
            b = Object(c.a)(m, 2),
            O = b[0],
            x = b[1],
            g = function(e) {
              return "IC" === e.type ? e.data.source : e.data.IC.source
            };
          return Object(h.jsxs)(o.j, {
            className: "",
            children: [Object(h.jsx)(r.a, {}), Object(h.jsx)(l.a, {
              initialized: function(t) {
                t.token.length > 0 && Object(j.r)(e.id).then((function(t) {
                  var a = t.status,
                    n = t.message,
                    c = t.data;
                  200 === a ? Object(j.r)(e.diff).then((function(e) {
                    var t = e.status,
                      a = e.message,
                      n = e.data;
                    if (200 === t) {
                      var s = g(c).filter((function(e) {
                          return e.length > 0
                        })),
                        r = g(n).filter((function(e) {
                          return e.length > 0
                        }));
                      if (s.length !== r.length)
                        if (s.length > r.length)
                          for (var o = 0; o < s.length - r.length; o++) r.push(["-", "-", "-", "-", "-", "-", "-", "", "-", "-", "-", "-", "-", "-", "-", "-"]);
                        else
                          for (var l = 0; l < r.length - s.length; l++) s.push(["-", "-", "-", "-", "-", "-", "-", "", "-", "-", "-", "-", "-", "-", "-", "-"]);
                      var j = 0;
                      s.map((function(e, t) {
                        void 0 !== r[t] && e.join("") !== r[t].join("") && (j += 1)
                      })), x({
                        different: j,
                        card1: {
                          name: c.name,
                          source: s
                        },
                        card2: {
                          name: n.name,
                          source: r
                        }
                      }), f(!1)
                    } else i.a.showToast({
                      title: a,
                      icon: "none",
                      duration: 2e3
                    }).then(), setTimeout((function() {
                      i.a.navigateBack({
                        delta: 1
                      })
                    }), 1500)
                  })).catch((function() {
                    i.a.showToast({
                      title: "网络错误，请稍后再试！",
                      icon: "none",
                      duration: 2e3
                    }).then(), setTimeout((function() {
                      i.a.navigateBack({
                        delta: 1
                      })
                    }), 1500), f(!1)
                  })) : (i.a.showToast({
                    title: n,
                    icon: "none",
                    duration: 2e3
                  }).then(), setTimeout((function() {
                    i.a.navigateBack({
                      delta: 1
                    })
                  }), 1500))
                })).catch((function() {
                  i.a.showToast({
                    title: "网络错误，请稍后再试！",
                    icon: "none",
                    duration: 2e3
                  }).then(), setTimeout((function() {
                    i.a.navigateBack({
                      delta: 1
                    })
                  }), 1500), f(!1)
                }))
              },
              children: Object(h.jsx)(u.a, {
                loading: n,
                children: Object(h.jsxs)(o.j, {
                  className: "card-data-info nice-p-3",
                  children: [Object(h.jsxs)(o.j, {
                    className: "info-title nice-justify-between nice-flex-center",
                    children: [Object(h.jsxs)(o.j, {
                      className: "nice-me-3 nice-mb-1",
                      style: {
                        color: "#ffa600"
                      },
                      children: ["数据1：", O.card1.name]
                    }), Object(h.jsxs)(o.j, {
                      className: "nice-me-3",
                      children: ["数据2：", O.card2.name]
                    })]
                  }), Object(h.jsx)(o.j, {
                    className: "info-content nice-mt-2 nice-mb-2",
                    children: Object(h.jsxs)(o.j, {
                      className: "block-number",
                      children: ["存在不同的区块数量：", Object(h.jsx)(o.h, {
                        children: O.different
                      })]
                    })
                  }), Object(h.jsx)(o.j, {
                    className: "card-data-vs",
                    children: O.card1.source.map((function(e, t) {
                      var a = e.map((function(e) {
                          return e.slice(-2).toUpperCase()
                        })),
                        n = O.card2.source[t].map((function(e) {
                          return e.slice(-2).toUpperCase()
                        }));
                      return Object(h.jsxs)(o.j, {
                        className: "data-item",
                        children: [Object(h.jsxs)(o.j, {
                          className: "data-title",
                          children: ["扇区： ", Math.floor(t / 4), " ｜ 块： ", t, " ", a.join("") === n.join("") && Object(h.jsx)(o.h, {
                            children: "相同"
                          })]
                        }), Object(h.jsxs)(o.j, {
                          className: "data-hex",
                          children: [Object(h.jsx)(o.j, {
                            className: "data-number",
                            style: {
                              color: "#ffa600"
                            },
                            children: "1:"
                          }), a.map((function(e, t) {
                            return void 0 !== n[t] && n[t] === e ? Object(h.jsx)(o.j, {
                              children: e
                            }) : Object(h.jsx)(o.j, {
                              style: {
                                color: "#e82626"
                              },
                              children: e
                            })
                          }))]
                        }), Object(h.jsxs)(o.j, {
                          className: "data-hex",
                          children: [Object(h.jsx)(o.j, {
                            className: "data-number",
                            children: "2:"
                          }), n.map((function(e, t) {
                            return void 0 !== a[t] && a[t] === e ? Object(h.jsx)(o.j, {
                              children: e
                            }) : Object(h.jsx)(o.j, {
                              style: {
                                color: "#e82626"
                              },
                              children: e
                            })
                          }))]
                        })]
                      })
                    }))
                  })]
                })
              })
            })]
          })
        };
      f.defaultProps = {};
      var m = f;
      Page(Object(n.createPageConfig)(m, "pages/card-diff/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "数据对比",
        enableShareAppMessage: !1
      } || {})), t.default = m
    }
  },
  [
    [555, 0, 1, 2, 3]
  ]
]);