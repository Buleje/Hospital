export function Button({ label = "", variant = "default" } = {}) {
  const btn = document.createElement("button");
  btn.className = "af-btn" + (variant === "primary" ? " af-btn--primary" : "");
  btn.textContent = label;
  return btn;
}
