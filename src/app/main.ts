import { createApp } from 'vue'
import { router } from './providers/router'
import App from './App.vue'
import './styles/reset.css'
import './styles/tokens.css'
import './styles/globals.css'

createApp(App).use(router).mount('#app')
