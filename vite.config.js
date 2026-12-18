import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createFeed } from './server/spotify.js'
function spotify(server) {
  const env = loadEnv(server.config.mode, process.cwd(), 'SPOTIFY_')
  server.middlewares.use('/api/spotify', createFeed(env.SPOTIFY_REFRESH_TOKEN))
}
export default defineConfig({
  server: { host: '0.0.0.0' },
  plugins: [{ name: 'spotify', configureServer: spotify, configurePreviewServer: spotify }, react(), tailwindcss()],
})
