import { createApp } from "vue"
import { createPinia } from "pinia"
import App from "./App.vue"
import { injectSmartAlignStyles } from "./styles/inject"

let mounted = false

export function mountSmartAlignApp(): void {
  if (mounted) {
    return
  }

  injectSmartAlignStyles()

  let root = document.getElementById("smart-align-root")
  if (!root) {
    root = document.createElement("div")
    root.id = "smart-align-root"
    root.className = "smart-align-root"
    document.body.appendChild(root)
  }

  const vueApp = createApp(App)
  vueApp.use(createPinia())
  vueApp.mount(root)
  mounted = true
}
