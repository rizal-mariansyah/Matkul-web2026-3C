import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

const toko = createApp(App);

toko.use(createPinia());
toko.use(router);

toko.mount("#app");
