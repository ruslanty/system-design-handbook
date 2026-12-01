import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import { messages, isLocale, readSetting } from './content'
import './style.css'
const saved = readSetting('locale')
const i18n = createI18n({ legacy: false, locale: isLocale(saved) ? saved : 'en', fallbackLocale: 'en', messages })
createApp(App).use(i18n).mount('#app')
