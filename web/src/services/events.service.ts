import { refreshAdapter } from "./adapter.service"
import { usePanelStore } from "@/stores/panel.store"

export function registerGraphEvents(app: any): void {
  const closeForGraphChange = () => {
    refreshAdapter(app)
    try {
      usePanelStore().closeAll()
    } catch {
      // Pinia may not be ready during early ComfyUI setup.
    }
  }

  app?.canvas?.addEventListener?.("subgraph-opened", closeForGraphChange)
  window.addEventListener("smart-align:graph-changed", closeForGraphChange)
}
