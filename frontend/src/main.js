
import { createApp } from 'vue'
import './style.css' //import './style.css': carga los estilos globales
import App from './App.vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import router from './routes'
import { useAuthStore } from './stores/auth';

const pinia = createPinia(); //crea la instancia de Pinia.
pinia.use(piniaPluginPersistedstate); //registra el plugin de persistencia.
const app = createApp(App) //crea la aplicación Vue usando App.vue como componente principal.


  app.use(pinia) //habilita Pinia 

  const authStore = useAuthStore();
  authStore.sesion_verificada = false;

  app.use(router) //habilita Vue Router
  app.mount('#app') //monta la aplicación dentro del elemento HTML con identificador app.

