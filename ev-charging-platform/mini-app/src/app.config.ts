export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/charge/charge'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#000000',
    navigationBarTitleText: 'EV Charge',
    navigationBarTextStyle: 'white'
  },
  tabBar: {
    color: "#999999",
    selectedColor: "#00ff00",
    backgroundColor: "#000000",
    list: [{
      pagePath: "pages/index/index",
      text: "Find Pile"
    }, {
      pagePath: "pages/charge/charge",
      text: "Charging"
    }]
  }
})
