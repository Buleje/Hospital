// FILE: src/app/layout/AfPageLayout.js
// (helper simple, por si lo necesitas luego)
export function mountPage(html, containerId = 'app-main') {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = html;
}
