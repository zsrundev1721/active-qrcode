import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import './plugins/element.js'
import './assets/css/global.css'
import VueParticlesBg from "particles-bg-vue";//登录背景
import VueQriously from 'vue-qriously'
Vue.use(VueQriously)
Vue.use(VueParticlesBg);

new Vue({
	router,
	store,
	render: h => h(App)
}).$mount('#app')