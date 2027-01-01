import { federation } from '@module-federation/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), federation({
    name: "shell",
    remotes: {
      hr: {
        type: "module",
        name: "hr",
        entry: "http://localhost:5001/remoteEntry.js",
      },
      student: {
        type: "module",
        name: "student",
        entry: "http://localhost:5002/remoteEntry.js",
      },
      finance: {
        type: "module",
        name: "finance",
        entry: "http://localhost:5003/remoteEntry.js",
      },
      inventory: {
        type: "module",
        name: "inventory",
        entry: "http://localhost:5004/remoteEntry.js",
      },
    },
    shared: ["react", "react-dom"],
    dts: false,
  })],
  server: {
    port: 5000,
    strictPort: true,
  },
  preview: {
    port: 5000,
    strictPort: true,
  },
  build: {
    target: "esnext",
  }
})
