import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Хост превью передаётся только через окружение запуска, а не хранится в файле.
function allowedHosts() {
  const host = process.env.PREVIEW_HOST
  return host ? host.split(',').map((h) => h.trim()).filter(Boolean) : ['localhost', '127.0.0.1']
}

export default defineConfig({
  // На GitHub Pages проект живёт в подпапке /MONOFORM/. Локально — корень.
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  server: { host: '0.0.0.0', port: 3000, allowedHosts: allowedHosts() },
  preview: { host: '0.0.0.0', port: 3000, allowedHosts: allowedHosts() },
})
