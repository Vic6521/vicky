import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// GitHub Pages 项目地址是 /vicky/。本地开发仍走站点根路径。
const base = process.env.GITHUB_PAGES === '1' ? '/vicky/' : '/'

export default defineConfig({
  base,
  // 只有 / 一条路由。关掉 SPA fallback，否则 /lingshu/ 会吃到柜体首页。
  appType: 'mpa',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // 监听所有网卡，方便手机等同一局域网设备用 IP:端口 访问
  server: { host: true, port: 5178 },
  preview: { host: true, port: 4178 },
})
