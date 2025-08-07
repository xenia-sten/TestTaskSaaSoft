import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPersistedState from 'pinia-plugin-persistedstate';
import App from "./App.vue";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const app = createApp(App);

const pinia = createPinia();
pinia.use(piniaPersistedState);

app.use(pinia);
app.mount("#app");
