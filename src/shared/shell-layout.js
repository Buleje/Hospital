// src/shared/shell-layout.js
export function renderShellLayout(rootElement) {
  rootElement.innerHTML = `
    <div class="app-shell">
      <header class="app-header">
        <div class="app-header__left">
          <button id="appMenuToggle" class="app-header__menu-btn" aria-label="Abrir menú">
            ☰
          </button>
          <div class="app-header__brand">
            <div class="app-header__logo">HC</div>
            <div class="app-header__titles">
              <span class="app-header__title">Hospital Central</span>
              <span class="app-header__subtitle">Sistema de Gestión Clínica</span>
            </div>
          </div>
        </div>

        <div class="app-header__right">
          <div class="app-header__search">
            <input
              type="search"
              class="app-input app-input--sm"
              placeholder="Buscar paciente, historia clínica..."
            />
          </div>

          <button
            class="btn btn--danger btn--sm app-header__wipe-btn"
            type="button"
            data-action="wipe-data"
          >
            Eliminar datos
          </button>

          <div class="app-header__user">
            <div class="app-header__user-info">
              <span class="app-header__user-name">Dra. Admin</span>
              <span class="app-header__user-role">Coordinación General</span>
            </div>
            <div class="app-header__user-avatar">DA</div>
          </div>
        </div>
      </header>

      <div class="app-shell__body">
        <aside class="app-sidebar">
          <nav class="sidebar-nav">
            <div class="sidebar-nav__section">
              <span class="sidebar-nav__section-title">Panel</span>
              <button
                class="sidebar-nav__item sidebar-nav__item--active"
                type="button"
                data-nav="home"
              >
                <span class="sidebar-nav__dot"></span>
                Panel principal
              </button>
            </div>

            <div class="sidebar-nav__section">
              <span class="sidebar-nav__section-title">Asistencial</span>
              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="admissions"
              >
                Admisiones
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="patients"
              >
                Pacientes
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="appointments"
              >
                Citas médicas
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="emergency"
              >
                Emergencias
              </button>
            </div>

            <div class="sidebar-nav__section">
              <span class="sidebar-nav__section-title">Apoyo</span>
              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="lab"
              >
                Laboratorio
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="pharmacy"
              >
                Farmacia
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="pharmacyInventory"
              >
                Inventario farmacia
              </button>
            </div>

            <div class="sidebar-nav__section sidebar-nav__section--last">
              <span class="sidebar-nav__section-title">Administración</span>
              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="billing"
              >
                Facturación
              </button>

              <button
                class="sidebar-nav__item"
                type="button"
                data-nav="settings"
              >
                Configuración
              </button>
            </div>
          </nav>

          <footer class="sidebar-footer">
            <span class="sidebar-footer__label">Versión</span>
            <span class="sidebar-footer__value">v1.0.0</span>
          </footer>
        </aside>

        <main class="app-main" data-main-content></main>
      </div>
    </div>
  `;
}
