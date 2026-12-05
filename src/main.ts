import { createApp } from 'vue'
import App from './App.vue'
import './styles/base.css'

// English is the default language; the header toggle switches to Portuguese.
const app = createApp(App, { initialLang: 'en' })
app.mount('#app')
