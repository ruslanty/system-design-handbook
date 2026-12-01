import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({ base: '/system-design-handbook/', plugins: [vue(), tailwindcss()] })
