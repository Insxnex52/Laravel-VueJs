import './assets/main.css';
import 'vue-toast-notification/dist/theme-default.css';
import '@formkit/themes/genesis';
import { plugin, defaultConfig } from '@formkit/vue';
import config from './formkit.config.ts';
import { createApp } from 'vue';
import { createPinia} from 'pinia';
import PiniaPluginPersistedstate from 'pinia-plugin-persistedstate';
import App from './App.vue';
import router from './router';
import ToastPlugin from 'vue-toast-notification';

const app = createApp(App);
const pinia = createPinia();
pinia.use(PiniaPluginPersistedstate);
app.use(pinia);
app.use(router);
app.use(plugin, defaultConfig(config()));
app.use(ToastPlugin);

app.mount('#app');
