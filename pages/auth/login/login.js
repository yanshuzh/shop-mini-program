var api = require('../../../config/api.js');
var app = getApp();
Page({
  data: {
    username: '',
    password: '',
    code: '',
    loginErrorCount: 0
  },
  onLoad: function (options) {
    // 页面初始化 options为页面跳转所带来的参数
    // 页面渲染完成

  },
  onReady: function () {

  },
  onShow: function () {
    // 页面显示
  },
  onHide: function () {
    // 页面隐藏

  },
  onUnload: function () {
    // 页面关闭

  },
  startLogin: function () {
    var that = this;

    if (that.data.password.length < 1 || that.data.username.length < 1) {
      wx.showModal({
        title: '错误信息',
        content: '请输入用户名和密码',
        showCancel: false
      });
      return false;
    }

    wx.request({
      url: api.ApiRootUrl + 'auth/login',
      data: {
        username: that.data.username,
        password: that.data.password
      },
      method: 'POST',
      header: {
        'content-type': 'application/json'
      },
      success: function (res) {
        if(res.data.code == 200){
          that.setData({
            'loginErrorCount': 0
          });
          wx.setStorage({
            key:"token",
            data: res.data.data.token,
            success: function(){
              wx.switchTab({
                url: '/pages/ucenter/index/index'
              });
            }
          });
        }
      }
    });
  },
  bindUsernameInput: function (e) {

    this.setData({
      username: e.detail.value
    });
  },
  bindPasswordInput: function (e) {

    this.setData({
      password: e.detail.value
    });
  },
  bindCodeInput: function (e) {

    this.setData({
      code: e.detail.value
    });
  },
  clearInput: function (e) {
    switch (e.currentTarget.id) {
      case 'clear-username':
        this.setData({
          username: ''
        });
        break;
      case 'clear-password':
        this.setData({
          password: ''
        });
        break;
      case 'clear-code':
        this.setData({
          code: ''
        });
        break;
    }
  }
})
  weixinLogin: function () {
    var that = this;
    wx.login({
      success: function (res) {
        if (res.code) {
          wx.getUserProfile({
            desc: '用于完善会员资料',
            success: function (userRes) {
              wx.request({
                url: app.globalData.api.AuthLoginByWeixin,
                method: 'POST',
                data: {
                  code: res.code,
                  userInfo: userRes.userInfo
                },
                header: {
                  'content-type': 'application/json'
                },
                success: function (response) {
                  if (response.data.code === 200) {
                    wx.setStorage({
                      key: 'token',
                      data: response.data.data.token,
                      success: function () {
                        wx.switchTab({
                          url: '/pages/ucenter/index/index'
                        });
                      }
                    });
                  } else {
                    wx.showToast({
                      title: '登录失败，请重试',
                      icon: 'none'
                    });
                  }
                },
                fail: function () {
                  wx.showToast({
                    title: '网络错误，请重试',
                    icon: 'none'
                  });
                }
              });
            },
            fail: function () {
              wx.showToast({
                title: '获取用户信息失败',
                icon: 'none'
              });
            }
          });
        } else {
          wx.showToast({
            title: '登录失败，请重试',
            icon: 'none'
          });
        }
      },
      fail: function () {
        wx.showToast({
          title: '微信登录失败',
          icon: 'none'
        });
      }
    });
  }
