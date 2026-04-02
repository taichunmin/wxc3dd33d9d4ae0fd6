(wx.webpackJsonp = wx.webpackJsonp || []).push([
  [7], {
    535: function(t, e) {
      Component({
        data: {
          title: "用户隐私保护提示",
          desc1: "感谢您使用NFC Tools，您使用本小程序前应当阅井同意",
          urlTitle: "《用户隐私保护指引》",
          desc2: "当您点击同意并开始时用产品服务时，即表示你已理解并同息该条款内容，该条款将对您产生法律约束力。如您拒绝，将无法进入小程序。",
          innerShow: !1,
          height: 0
        },
        lifetimes: {
          attached: function() {
            var t = this;
            wx.getPrivacySetting ? wx.getPrivacySetting({
              success: function(e) {
                e.needAuthorization ? t.popUp() : t.triggerEvent("agree")
              },
              fail: function() {},
              complete: function() {}
            }) : this.triggerEvent("agree")
          }
        },
        methods: {
          handleDisagree: function(t) {
            wx.exitMiniProgram(), this.triggerEvent("disagree"), this.disPopUp()
          },
          handleAgree: function(t) {
            this.triggerEvent("agree"), this.disPopUp()
          },
          popUp: function() {
            this.setData({
              innerShow: !0
            })
          },
          disPopUp: function() {
            this.setData({
              innerShow: !1
            })
          },
          openPrivacyContract: function() {
            wx.openPrivacyContract({
              success: function(t) {},
              fail: function(t) {}
            })
          }
        }
      })
    }
  },
  [
    [535, 0]
  ]
]);