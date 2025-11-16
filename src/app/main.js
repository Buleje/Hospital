// src/app/main.js
import { renderShellLayout } from "../shared/shell-layout.js";
import { renderHomePage } from "../features/home/home.page.js";
import { renderAdmissionsPage } from "../features/admissions/admissions.page.js";
import { renderPatientsPage } from "../features/patients/patients.page.js";
import { renderAppointmentsPage } from "../features/appointments/appointments.page.js";
import { renderEmergencyPage } from "../features/emergency/emergency.page.js";
import { renderLabPage } from "../features/lab/lab.page.js";
import { renderPharmacyPage } from "../features/pharmacy/pharmacy.page.js";
import { renderPharmacyInventoryPage } from "../features/pharmacy/pharmacy-inventory.page.js";
import { renderBillingPage } from "../features/billing/billing.page.js";
import { renderSettingsPage } from "../features/settings/settings.page.js";

const LAST_PAGE_KEY = "appLastPage";

let mainContainer = null;
let currentView = "home";

function initApp() {
  const root = document.getElementById("app");
  if (!root) return;

  renderShellLayout(root);

  mainContainer = document.querySelector("[data-main-content]");
  if (!mainContainer) return;

  setupMenuToggle();
  setupNavigation();

  const lastView = getLastPage() || "home";
  navigateTo(lastView);
}

function navigateTo(view) {
  if (!mainContainer) return;

  currentView = view;
  saveLastPage(view);

  if (view === "home") {
    renderHomePage(mainContainer);
  } else if (view === "admissions") {
    renderAdmissionsPage(mainContainer);
  } else if (view === "patients") {
    renderPatientsPage(mainContainer);
  } else if (view === "appointments") {
    renderAppointmentsPage(mainContainer);
  } else if (view === "emergency") {
    renderEmergencyPage(mainContainer);
  } else if (view === "lab") {
    renderLabPage(mainContainer);
  } else if (view === "pharmacy") {
    renderPharmacyPage(mainContainer);
  } else if (view === "pharmacyInventory") {
    renderPharmacyInventoryPage(mainContainer);
  } else if (view === "billing") {
    renderBillingPage(mainContainer);
  } else if (view === "settings") {
    renderSettingsPage(mainContainer);
  } else {
    renderHomePage(mainContainer);
  }

  updateActiveSidebar(view);
  wirePageLevelActions();
}

function saveLastPage(view) {
  try {
    window.localStorage.setItem(LAST_PAGE_KEY, String(view || "home"));
  } catch (_) {}
}

function getLastPage() {
  try {
    const value = window.localStorage.getItem(LAST_PAGE_KEY);
    return value || null;
  } catch (_) {
    return null;
  }
}

function setupNavigation() {
  const navItems = document.querySelectorAll(".sidebar-nav__item[data-nav]");
  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-nav");
      if (!view) return;
      navigateTo(view);
    });
  });
}

function updateActiveSidebar(view) {
  const navItems = document.querySelectorAll(".sidebar-nav__item[data-nav]");
  navItems.forEach((btn) => {
    const isActive = btn.getAttribute("data-nav") === view;
    btn.classList.toggle("sidebar-nav__item--active", isActive);
  });
}

function wirePageLevelActions() {
  const goAdmissionsBtns = document.querySelectorAll(
    "[data-action='go-admissions']"
  );
  goAdmissionsBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("admissions");
    });
  });

  const goHomeBtns = document.querySelectorAll("[data-action='go-home']");
  goHomeBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("home");
    });
  });

  const goPatientsBtns = document.querySelectorAll(
    "[data-action='go-patients']"
  );
  goPatientsBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("patients");
    });
  });

  const goAppointmentsBtns = document.querySelectorAll(
    "[data-action='go-appointments']"
  );
  goAppointmentsBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("appointments");
    });
  });

  const goEmergencyBtns = document.querySelectorAll(
    "[data-action='go-emergency']"
  );
  goEmergencyBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("emergency");
    });
  });

  const goLabBtns = document.querySelectorAll("[data-action='go-lab']");
  goLabBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("lab");
    });
  });

  const goPharmacyBtns = document.querySelectorAll(
    "[data-action='go-pharmacy']"
  );
  goPharmacyBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("pharmacy");
    });
  });

  const goPharmacyInventoryBtns = document.querySelectorAll(
    "[data-action='go-pharmacy-inventory']"
  );
  goPharmacyInventoryBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("pharmacyInventory");
    });
  });

  const goBillingBtns = document.querySelectorAll("[data-action='go-billing']");
  goBillingBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("billing");
    });
  });

  const goSettingsBtns = document.querySelectorAll(
    "[data-action='go-settings']"
  );
  goSettingsBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      navigateTo("settings");
    });
  });

  const wipeBtns = document.querySelectorAll("[data-action='wipe-data']");
  wipeBtns.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.preventDefault();
      const ok = window.confirm(
        "¿Eliminar TODOS los datos locales del sistema? Esta acción no se puede deshacer."
      );
      if (!ok) return;
      wipeAllAppData();
    });
  });
}

function wipeAllAppData() {
  const FLAG_KEY = "__APP_WIPED__";

  try {
    window.localStorage.clear();
  } catch (_) {}

  try {
    window.localStorage.setItem(FLAG_KEY, "1");
    window.localStorage.setItem(LAST_PAGE_KEY, "home");
  } catch (_) {}

  try {
    window.sessionStorage.clear();
  } catch (_) {}

  try {
    if (window.indexedDB) {
      // No todos soportan .databases(), así que solo recargamos.
    }
  } catch (_) {}

  window.location.reload();
}

function setupMenuToggle() {
  const btn = document.getElementById("appMenuToggle");
  const sidebar = document.querySelector(".app-sidebar");
  if (!btn || !sidebar) return;

  btn.addEventListener("click", () => {
    sidebar.classList.toggle("app-sidebar--open");
  });
}

document.addEventListener("DOMContentLoaded", initApp);
