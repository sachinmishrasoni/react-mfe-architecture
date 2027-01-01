import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { federation } from '@module-federation/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), federation({
    name: 'inventory',
    filename: 'remoteEntry.js',
    exposes: {
      "./App": "./src/App.tsx",
    },
    shared: ['react', 'react-dom'],
  })],
  server: {
    port: 5004,
    strictPort: true,
  },
  preview: {
    port: 5004,
    strictPort: true,
  },
  build: {
    target: "esnext",
  }
})
