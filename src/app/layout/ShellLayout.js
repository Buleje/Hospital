// FILE: src/app/layout/ShellLayout.js
export function renderShell(root) {
  if (!root) return;

  root.innerHTML = `
    <div class="app-shell">
      <header class="app-header"> 
        <div class="app-header__brand">
          <span class="app-header__logo">AF</span>
          <span class="app-header__title">Plataforma Forestal · Finanzas</span>
        </div>
      </header>

      <div class="app-body">
<nav class="af-sidebar__nav">
  <a href="#/finanzas/cuenta-terceros" class="af-sidebar__link">
    Cuenta de terceros
  </a>
  <a href="#/finanzas/punto-venta" class="af-sidebar__link">
    Punto de venta
  </a>
</nav>

        </aside>

        <main id="app-main" class="app-main"></main>
      </div>
    </div>
  `;
}
