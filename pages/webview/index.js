(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [48], {
    556: function(e, a, t) {
      t.r(a);
      var r = t(12),
        n = t(3),
        o = t(2),
        s = t(1),
        c = function() {
          var e = Object(o.useRouter)().params.url;
          return Object(s.jsx)(n.k, {
            src: decodeURIComponent(e)
          })
        };
      c.defaultProps = {};
      var p = c;
      Page(Object(r.createPageConfig)(p, "pages/webview/index", {
        root: {
          cn: []
        }
      }, {
        navigationBarTitleText: "NFC Tools",
        enableShareAppMessage: !1
      } || {})), a.default = p
    }
  },
  [
    [556, 0, 1, 2]
  ]
]);