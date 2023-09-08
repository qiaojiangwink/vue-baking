import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
//引入wangEditor
import wangEditor from "wangeditor";
//给Vue添加一个全局属性，之后可以通过this.$wangEditor访问到此属性
Vue.prototype.wangEditor =wangEditor;

import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css'
Vue.use(ElementUI);

Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
