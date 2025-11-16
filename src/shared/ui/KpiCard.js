export function KpiCard({ label = "", value = "0", hint = "" } = {}) {
  const box = document.createElement("div");
  box.className = "kpi";
  const s = document.createElement("small");
  s.textContent = label;
  const v = document.createElement("span");
  v.textContent = value;
  if (hint) v.title = hint;
  box.appendChild(s);
  box.appendChild(v);
  return box;
}
