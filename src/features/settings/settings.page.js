// src/features/settings/settings.page.js

const SETTINGS_KEY = "hospitalSystemSettings";

export function renderSettingsPage(container) {
  container.innerHTML = `
    <section class="page page--settings">
      <header class="page-header">
        <div>
          <h1 class="page-title">Configuración del sistema</h1>
          <p class="page-subtitle">
            Parámetros generales del hospital, preferencias de uso y panel inicial.
          </p>
        </div>
        <div class="page-header__actions">
          <button
            class="btn btn--ghost"
            type="button"
            data-action="go-home"
          >
            ← Volver al panel
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two page-grid--settings">
        <article class="card settings-card">
          <header class="card__header">
            <div>
              <h2 class="card__title">Datos del hospital</h2>
              <p class="card__subtitle">
                Información de identificación que se mostrará en reportes y encabezados.
              </p>
            </div>
          </header>

          <div class="card__body">
            <div class="form-row">
              <label class="form-field">
                <span>Nombre del hospital</span>
                <input
                  id="settingsHospitalName"
                  class="app-input"
                  type="text"
                  placeholder="Ej. Hospital Regional de Ucayali"
                />
              </label>

              <label class="form-field">
                <span>Nombre corto</span>
                <input
                  id="settingsHospitalShortName"
                  class="app-input"
                  type="text"
                  placeholder="Ej. HRU"
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>RUC / Identificador</span>
                <input
                  id="settingsHospitalDocNumber"
                  class="app-input"
                  type="text"
                  placeholder="Ej. 20123456789"
                />
              </label>

              <label class="form-field">
                <span>Correo de contacto</span>
                <input
                  id="settingsHospitalEmail"
                  class="app-input"
                  type="email"
                  placeholder="Ej. admin@hospital.pe"
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Teléfono principal</span>
                <input
                  id="settingsHospitalPhone"
                  class="app-input"
                  type="text"
                  placeholder="Ej. (061) 123456"
                />
              </label>

              <label class="form-field">
                <span>Dirección</span>
                <input
                  id="settingsHospitalAddress"
                  class="app-input"
                  type="text"
                  placeholder="Ej. Jr. Principal 123 – Pucallpa"
                />
              </label>
            </div>
          </div>
        </article>

        <article class="card settings-card">
          <header class="card__header">
            <div>
              <h2 class="card__title">Parámetros de sistema</h2>
              <p class="card__subtitle">
                Zona horaria, formatos de fecha y lenguaje de la interfaz.
              </p>
            </div>
          </header>

          <div class="card__body">
            <div class="form-row">
              <label class="form-field">
                <span>Zona horaria</span>
                <select
                  id="settingsTimezone"
                  class="app-input"
                >
                  <option value="America/Lima">America/Lima (GMT-5)</option>
                  <option value="America/Bogota">America/Bogota (GMT-5)</option>
                  <option value="America/Mexico_City">America/Mexico City (GMT-6)</option>
                  <option value="America/Santiago">America/Santiago (GMT-3)</option>
                </select>
              </label>

              <label class="form-field">
                <span>Formato de fecha</span>
                <select
                  id="settingsDateFormat"
                  class="app-input"
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Formato de hora</span>
                <select
                  id="settingsTimeFormat"
                  class="app-input"
                >
                  <option value="24">24 horas</option>
                  <option value="12">12 horas (AM/PM)</option>
                </select>
              </label>

              <label class="form-field">
                <span>Idioma</span>
                <select
                  id="settingsLanguage"
                  class="app-input"
                >
                  <option value="es-PE">Español (Perú)</option>
                  <option value="es-ES">Español (España)</option>
                  <option value="en-US">Inglés (US)</option>
                </select>
              </label>
            </div>
          </div>
        </article>

        <article class="card settings-card">
          <header class="card__header">
            <div>
              <h2 class="card__title">Interfaz y panel inicial</h2>
              <p class="card__subtitle">
                Preferencias visuales y módulos destacados al ingresar.
              </p>
            </div>
          </header>

          <div class="card__body">
            <div class="form-row">
              <label class="form-field">
                <span>Tema</span>
                <select
                  id="settingsTheme"
                  class="app-input"
                >
                  <option value="auto">Automático (según sistema)</option>
                  <option value="light">Claro</option>
                  <option value="dark">Oscuro</option>
                </select>
              </label>

              <label class="form-field">
                <span>Módulo inicial al abrir</span>
                <select
                  id="settingsDefaultModule"
                  class="app-input"
                >
                  <option value="home">Panel principal</option>
                  <option value="admissions">Admisiones</option>
                  <option value="emergency">Emergencias</option>
                  <option value="appointments">Citas médicas</option>
                  <option value="billing">Facturación</option>
                </select>
              </label>
            </div>

            <div class="settings-toggle-group">
              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Mostrar KPIs de producción clínica en el panel
                </span>
                <input
                  id="settingsShowClinicalKpis"
                  type="checkbox"
                />
              </div>

              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Mostrar resumen financiero en el panel
                </span>
                <input
                  id="settingsShowBillingKpis"
                  type="checkbox"
                />
              </div>

              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Compactar tablas en pantallas pequeñas
                </span>
                <input
                  id="settingsCompactTables"
                  type="checkbox"
                />
              </div>
            </div>
          </div>
        </article>

        <article class="card settings-card">
          <header class="card__header">
            <div>
              <h2 class="card__title">Notificaciones internas</h2>
              <p class="card__subtitle">
                Alertas internas para áreas críticas (no SMS / correo externo).
              </p>
            </div>
          </header>

          <div class="card__body">
            <div class="settings-toggle-group">
              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Avisar en panel cuando haya pacientes en triage rojo sin atención
                </span>
                <input
                  id="settingsNotifyEmergency"
                  type="checkbox"
                />
              </div>

              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Avisar cuando existan resultados críticos de laboratorio
                </span>
                <input
                  id="settingsNotifyLab"
                  type="checkbox"
                />
              </div>

              <div class="settings-toggle-row">
                <span class="settings-toggle-label">
                  Avisar cuando farmacia tenga medicamentos en stock crítico
                </span>
                <input
                  id="settingsNotifyPharmacy"
                  type="checkbox"
                />
              </div>
            </div>
          </div>
        </article>
      </section>

      <footer class="settings-actions">
        <div
          class="settings-status"
          data-settings-status
        ></div>
        <div class="settings-actions__buttons">
          <button
            id="settingsResetBtn"
            class="btn btn--ghost"
            type="button"
          >
            Restaurar valores por defecto
          </button>
          <button
            id="settingsSaveBtn"
            class="btn btn--primary"
            type="button"
          >
            Guardar cambios
          </button>
        </div>
      </footer>
    </section>
  `;

  initSettingsPage(container);
}

function initSettingsPage(container) {
  const refs = {
    hospitalName: container.querySelector("#settingsHospitalName"),
    hospitalShortName: container.querySelector("#settingsHospitalShortName"),
    hospitalDocNumber: container.querySelector("#settingsHospitalDocNumber"),
    hospitalEmail: container.querySelector("#settingsHospitalEmail"),
    hospitalPhone: container.querySelector("#settingsHospitalPhone"),
    hospitalAddress: container.querySelector("#settingsHospitalAddress"),
    timezone: container.querySelector("#settingsTimezone"),
    dateFormat: container.querySelector("#settingsDateFormat"),
    timeFormat: container.querySelector("#settingsTimeFormat"),
    language: container.querySelector("#settingsLanguage"),
    theme: container.querySelector("#settingsTheme"),
    defaultModule: container.querySelector("#settingsDefaultModule"),
    showClinicalKpis: container.querySelector("#settingsShowClinicalKpis"),
    showBillingKpis: container.querySelector("#settingsShowBillingKpis"),
    compactTables: container.querySelector("#settingsCompactTables"),
    notifyEmergency: container.querySelector("#settingsNotifyEmergency"),
    notifyLab: container.querySelector("#settingsNotifyLab"),
    notifyPharmacy: container.querySelector("#settingsNotifyPharmacy"),
    saveBtn: container.querySelector("#settingsSaveBtn"),
    resetBtn: container.querySelector("#settingsResetBtn"),
    statusBox: container.querySelector("[data-settings-status]"),
  };

  if (!refs.saveBtn || !refs.resetBtn) return;

  let currentSettings = loadSettings();

  applySettingsToForm(refs, currentSettings);
  applyThemeToDocument(currentSettings.theme);
  applyLayoutFlagsToDocument(currentSettings);
  applySettingsToShell(currentSettings);

  refs.saveBtn.addEventListener("click", () => {
    currentSettings = readSettingsFromForm(refs);
    saveSettings(currentSettings);
    applyThemeToDocument(currentSettings.theme);
    applyLayoutFlagsToDocument(currentSettings);
    applySettingsToShell(currentSettings);
    showStatus(refs.statusBox, "Configuración guardada", "ok");
  });

  refs.resetBtn.addEventListener("click", () => {
    const confirmReset = window.confirm(
      "¿Restaurar configuración a valores por defecto?"
    );
    if (!confirmReset) return;

    currentSettings = getDefaultSettings();
    saveSettings(currentSettings);
    applySettingsToForm(refs, currentSettings);
    applyThemeToDocument(currentSettings.theme);
    applyLayoutFlagsToDocument(currentSettings);
    applySettingsToShell(currentSettings);
    showStatus(
      refs.statusBox,
      "Configuración restaurada a valores por defecto",
      "warn"
    );
  });
}

function getDefaultSettings() {
  return {
    hospitalName: "Hospital General",
    hospitalShortName: "HG",
    hospitalDocNumber: "",
    hospitalEmail: "",
    hospitalPhone: "",
    hospitalAddress: "",
    timezone: "America/Lima",
    dateFormat: "DD/MM/YYYY",
    timeFormat: "24",
    language: "es-PE",
    theme: "auto",
    defaultModule: "home",
    showClinicalKpis: true,
    showBillingKpis: true,
    compactTables: false,
    notifyEmergency: true,
    notifyLab: true,
    notifyPharmacy: true,
  };
}

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return getDefaultSettings();
    const parsed = JSON.parse(raw);
    return {
      ...getDefaultSettings(),
      ...(parsed || {}),
    };
  } catch {
    return getDefaultSettings();
  }
}

function saveSettings(settings) {
  try {
    const payload = JSON.stringify(settings || {});
    window.localStorage.setItem(SETTINGS_KEY, payload);
  } catch {
    // ignorar errores de storage
  }
}

function applySettingsToForm(refs, s) {
  if (!refs) return;

  if (refs.hospitalName) refs.hospitalName.value = s.hospitalName || "";
  if (refs.hospitalShortName)
    refs.hospitalShortName.value = s.hospitalShortName || "";
  if (refs.hospitalDocNumber)
    refs.hospitalDocNumber.value = s.hospitalDocNumber || "";
  if (refs.hospitalEmail) refs.hospitalEmail.value = s.hospitalEmail || "";
  if (refs.hospitalPhone) refs.hospitalPhone.value = s.hospitalPhone || "";
  if (refs.hospitalAddress)
    refs.hospitalAddress.value = s.hospitalAddress || "";

  if (refs.timezone) refs.timezone.value = s.timezone || "America/Lima";
  if (refs.dateFormat) refs.dateFormat.value = s.dateFormat || "DD/MM/YYYY";
  if (refs.timeFormat) refs.timeFormat.value = s.timeFormat || "24";
  if (refs.language) refs.language.value = s.language || "es-PE";

  if (refs.theme) refs.theme.value = s.theme || "auto";
  if (refs.defaultModule) refs.defaultModule.value = s.defaultModule || "home";

  if (refs.showClinicalKpis)
    refs.showClinicalKpis.checked = !!s.showClinicalKpis;
  if (refs.showBillingKpis) refs.showBillingKpis.checked = !!s.showBillingKpis;
  if (refs.compactTables) refs.compactTables.checked = !!s.compactTables;

  if (refs.notifyEmergency) refs.notifyEmergency.checked = !!s.notifyEmergency;
  if (refs.notifyLab) refs.notifyLab.checked = !!s.notifyLab;
  if (refs.notifyPharmacy) refs.notifyPharmacy.checked = !!s.notifyPharmacy;
}

function readSettingsFromForm(refs) {
  return {
    hospitalName: refs.hospitalName?.value?.trim() || "",
    hospitalShortName: refs.hospitalShortName?.value?.trim() || "",
    hospitalDocNumber: refs.hospitalDocNumber?.value?.trim() || "",
    hospitalEmail: refs.hospitalEmail?.value?.trim() || "",
    hospitalPhone: refs.hospitalPhone?.value?.trim() || "",
    hospitalAddress: refs.hospitalAddress?.value?.trim() || "",
    timezone: refs.timezone?.value || "America/Lima",
    dateFormat: refs.dateFormat?.value || "DD/MM/YYYY",
    timeFormat: refs.timeFormat?.value || "24",
    language: refs.language?.value || "es-PE",
    theme: refs.theme?.value || "auto",
    defaultModule: refs.defaultModule?.value || "home",
    showClinicalKpis: !!refs.showClinicalKpis?.checked,
    showBillingKpis: !!refs.showBillingKpis?.checked,
    compactTables: !!refs.compactTables?.checked,
    notifyEmergency: !!refs.notifyEmergency?.checked,
    notifyLab: !!refs.notifyLab?.checked,
    notifyPharmacy: !!refs.notifyPharmacy?.checked,
  };
}

function showStatus(el, message, type) {
  if (!el) return;
  el.textContent = message || "";
  el.classList.remove(
    "settings-status--ok",
    "settings-status--warn",
    "settings-status--error"
  );
  if (type === "ok") el.classList.add("settings-status--ok");
  if (type === "warn") el.classList.add("settings-status--warn");
  if (type === "error") el.classList.add("settings-status--error");

  if (!message) return;

  setTimeout(() => {
    el.textContent = "";
    el.classList.remove(
      "settings-status--ok",
      "settings-status--warn",
      "settings-status--error"
    );
  }, 3500);
}

function applyThemeToDocument(theme) {
  const root = document.documentElement;
  if (!root) return;

  let t = theme || "auto";

  if (t === "auto") {
    const prefersDark =
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    t = prefersDark ? "dark" : "light";
  }

  root.setAttribute("data-theme", t);
}

function applyLayoutFlagsToDocument(settings) {
  const body = document.body;
  if (!body) return;

  if (settings && settings.compactTables) {
    body.classList.add("layout--compact-tables");
  } else {
    body.classList.remove("layout--compact-tables");
  }
}

function applySettingsToShell(settings) {
  if (!settings) return;

  const name = settings.hospitalName || "Hospital General";
  const shortRaw = settings.hospitalShortName || "HG";
  const short = shortRaw.trim() || "HG";

  const sidebarMain = document.querySelector(".sidebar__title-main");
  const sidebarLogo = document.querySelector(".sidebar__logo");
  const headerTitle = document.querySelector(".app-header__title");
  const headerLogo = document.querySelector(".app-header__logo");

  if (sidebarMain) {
    sidebarMain.textContent = name;
  }
  if (sidebarLogo) {
    sidebarLogo.textContent = short.slice(0, 3).toUpperCase();
  }
  if (headerTitle) {
    headerTitle.textContent = name;
  }
  if (headerLogo) {
    headerLogo.textContent = short.slice(0, 3).toUpperCase();
  }
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "CF";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
}
