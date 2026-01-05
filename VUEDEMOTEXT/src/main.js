import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
<<<<<<< HEAD
import { createPinia } from 'pinia'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const pinia = createPinia();
const app = createApp(App);
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
app.use(pinia);
app.use(ElementPlus);
app.use(router).mount('#app');
=======

createApp(App).use(router).mount('#app')
>>>>>>> d1207ddc5ab454818868300b22843c914d91be65
