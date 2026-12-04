import { createApp } from 'vue'
import App from './App.vue'
import { pt, en } from './content/pt'

const app = createApp(App, { initialLang: 'pt', data: pt })
app.mount('#app')
