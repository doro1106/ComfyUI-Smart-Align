import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import path from "node:path"

export default defineConfig({
  plugins: [vue()],
  define: {
    "process.env.NODE_ENV": JSON.stringify("production")
  },
  build: {
    outDir: "../js",
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, "src/extension.ts"),
      name: "ComfyUISmartAlign",
      formats: ["es"],
      fileName: () => "smart-align.js"
    },
    rollupOptions: {
      external: ["../../scripts/app.js"],
      output: {
        globals: {}
      }
    }
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src")
    }
  },
  test: {
    environment: "node"
  }
})
