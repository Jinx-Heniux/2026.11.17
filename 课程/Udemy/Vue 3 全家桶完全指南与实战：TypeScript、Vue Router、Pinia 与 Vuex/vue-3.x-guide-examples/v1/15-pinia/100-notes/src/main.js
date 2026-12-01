import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";

import "./assets/main.css";
import themePlugin from "./stores/themePlugin";
import logPlugin from "./stores/logPlugin";

const app = createApp(App);

// 加载 pinia (vite 自动的)
// app.use(createPinia());

// 使用 plugin
const pinia = createPinia();
pinia.use(themePlugin);
pinia.use(logPlugin);
app.use(pinia);

app.mount("#app");
