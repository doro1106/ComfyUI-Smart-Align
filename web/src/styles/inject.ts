import cssText from "./smart-align.css?inline"

export function injectSmartAlignStyles(): void {
  const id = "smart-align-styles"
  if (document.getElementById(id)) {
    return
  }

  const style = document.createElement("style")
  style.id = id
  style.textContent = cssText
  document.head.appendChild(style)
}
