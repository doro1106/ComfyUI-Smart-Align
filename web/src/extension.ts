// @ts-expect-error ComfyUI provides this runtime module and Vite externalizes it.
import { app } from "../../scripts/app.js"
import { mountSmartAlignApp } from "./main"
import { initAdapter, getAdapter, refreshAdapter } from "./services/adapter.service"
import { CommandService } from "./services/command.service"
import { registerGraphEvents } from "./services/events.service"
import { spacingForAction } from "./services/spacing.service"
import { registerSmartAlignSettings } from "./settings/registerSettings"
import { usePanelStore } from "./stores/panel.store"

function commandService() {
  return new CommandService(getAdapter())
}

function dispatchPanelCommand(command: string): void {
  window.dispatchEvent(new CustomEvent(command))
}

function togglePanel(): void {
  refreshAdapter(app)
  const panel = usePanelStore()
  if (panel.holdMode && panel.holdOpenSuppressed) {
    return
  }
  dispatchPanelCommand(panel.holdMode ? "smart-align:open-panel" : "smart-align:toggle-panel")
}

function openPanel(): void {
  refreshAdapter(app)
  const panel = usePanelStore()
  if (panel.holdMode && panel.holdOpenSuppressed) {
    return
  }
  dispatchPanelCommand("smart-align:open-panel")
}

function closePanel(): void {
  dispatchPanelCommand("smart-align:close-panel")
}

function executeHoveredAction(): void {
  const panel = usePanelStore()
  if (!panel.hoveredAction) {
    return
  }
  const adapter = refreshAdapter(app)
  const context = adapter.getActiveGraphContext()
  const selected = adapter.getSelectedItems(context)
  commandService().execute(panel.hoveredAction, {
    reverse: panel.isAltPressed,
    spacing: spacingForAction(panel.hoveredAction, selected, panel)
  })
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  const tagName = target.tagName.toLowerCase()
  return (
    tagName === "input" ||
    tagName === "textarea" ||
    tagName === "select" ||
    target.isContentEditable ||
    Boolean(target.closest("[contenteditable='true']"))
  )
}

let fallbackKeybindingRegistered = false

function registerFallbackKeybinding(): void {
  if (fallbackKeybindingRegistered) {
    return
  }

  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "`" || event.repeat || event.defaultPrevented || isEditableTarget(event.target)) {
        return
      }

      event.preventDefault()
      event.stopImmediatePropagation()
      const panel = usePanelStore()
      if (panel.holdMode) {
        openPanel()
        return
      }
      togglePanel()
    },
    true
  )
  window.addEventListener(
    "keyup",
    (event) => {
      if (event.key !== "`" || event.defaultPrevented || isEditableTarget(event.target)) {
        return
      }

      const panel = usePanelStore()
      if (!panel.holdMode) {
        return
      }

      event.preventDefault()
      event.stopImmediatePropagation()
      executeHoveredAction()
      closePanel()
      panel.clearHoldOpenSuppression()
    },
    true
  )
  fallbackKeybindingRegistered = true
}

function runSetupStep(name: string, step: () => void): void {
  try {
    step()
  } catch (error) {
    console.error(`[SmartAlign] ${name} failed`, error)
  }
}

app.registerExtension({
  name: "ComfyUI.SmartAlign",

  async setup() {
    runSetupStep("adapter initialization", () => initAdapter(app))
    runSetupStep("Vue app mount", () => mountSmartAlignApp())
    runSetupStep("settings registration", () => registerSmartAlignSettings(app))
    runSetupStep("graph event registration", () => registerGraphEvents(app))
    runSetupStep("fallback keybinding registration", registerFallbackKeybinding)
    console.log("[SmartAlign] extension loaded")
  },

  commands: [
    {
      id: "smart-align.toggle-panel",
      label: "Smart Align: Toggle Panel",
      function: togglePanel
    },
    {
      id: "smart-align.close-panel",
      label: "Smart Align: Close Panel",
      function: () => dispatchPanelCommand("smart-align:close-panel")
    },
    {
      id: "smart-align.undo",
      label: "Smart Align: Undo Last Operation",
      function: () => commandService().undo()
    }
  ],

  keybindings: [
    {
      combo: { key: "`" },
      commandId: "smart-align.toggle-panel"
    }
  ]
})
