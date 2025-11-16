// src/features/home/home.page.js

import {
  getPatients,
  getSelectedPatientKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const QUICK_ADMISSIONS_KEY = "homeQuickAdmissions";

export function renderHomePage(container) {
  container.innerHTML = `
    <section class="page page--home">
      <header class="page-header">
        <div>
          <h1 class="page-title">Panel principal</h1>
          <p class="page-subtitle">
            Vista general del estado actual del hospital, flujo de pacientes y atajos a los módulos clave.
          </p>
        </div>
        <div class="page-header__actions">
          <button
            class="btn btn--ghost"
            data-action="go-patients"
          >
            Ver listado de pacientes
          </button>
          <button
            class="btn btn--primary"
            data-action="go-admissions"
          >
            + Nueva admisión
          </button>
        </div>
      </header>

      <!-- KPIs PRINCIPALES (DINÁMICOS) -->
      <section class="page-grid page-grid--kpi">
        <article class="card card--kpi">
          <div class="card-kpi__label">Pacientes hospitalizados</div>
          <div class="card-kpi__value" data-kpi-hosp-count>0</div>
          <div class="card-kpi__trend card-kpi__trend--neutral" data-kpi-hosp-trend>
            —
          </div>
          <div class="card-kpi__meta" data-kpi-hosp-meta>
            Cargando datos de pacientes...
          </div>
        </article>

        <article class="card card--kpi">
          <div class="card-kpi__label">Atenciones en emergencia (hoy)</div>
          <div class="card-kpi__value" data-kpi-emerg-count>0</div>
          <div class="card-kpi__trend card-kpi__trend--neutral" data-kpi-emerg-trend>
            —
          </div>
          <div class="card-kpi__meta" data-kpi-emerg-meta>
            Incluye registros de admisión rápida.
          </div>
        </article>

        <article class="card card--kpi">
          <div class="card-kpi__label">Citas del día</div>
          <div class="card-kpi__value" data-kpi-citas-count>0</div>
          <div class="card-kpi__trend card-kpi__trend--neutral" data-kpi-citas-trend>
            —
          </div>
          <div class="card-kpi__meta" data-kpi-citas-meta>
            Datos tomados del módulo de citas (si existe información).
          </div>
        </article>

        <article class="card card--kpi">
          <div class="card-kpi__label">Altas médicas registradas</div>
          <div class="card-kpi__value" data-kpi-altas-count>0</div>
          <div class="card-kpi__trend card-kpi__trend--neutral" data-kpi-altas-trend>
            —
          </div>
          <div class="card-kpi__meta" data-kpi-altas-meta>
            Contadas desde el estado clínico de los pacientes.
          </div>
        </article>
      </section>

      <!-- INGRESOS RECIENTES + ADMISION RÁPIDA -->
      <section class="page-grid page-grid--two">
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Ingresos recientes (emergencia / admisión rápida)</h2>
              <p class="card__subtitle">
                Últimos pacientes registrados desde este panel o módulo de emergencia.
              </p>
            </div>
            <button
              class="btn btn--ghost btn--sm"
              data-action="go-admissions"
            >
              Ver todos en admisiones
            </button>
          </header>

          <div class="card__table-wrapper">
            <table class="table">
              <thead>
                <tr>
                  <th>Doc. / H. Clínica</th>
                  <th>Paciente</th>
                  <th>Servicio</th>
                  <th>Hora</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-home-admissions-body></tbody>
            </table>
          </div>
        </article>

        <article class="card card--form">
          <header class="card__header">
            <div>
              <h2 class="card__title">Admisión rápida</h2>
              <p class="card__subtitle">
                Registro preliminar para pacientes que llegan por emergencia. Guarda un registro básico y luego completa la admisión en el módulo correspondiente.
              </p>
            </div>
          </header>

          <form class="quick-admission-form">
            <div class="form-row">
              <label class="form-field">
                <span>DNI / Doc. identidad</span>
                <input
                  type="text"
                  class="app-input"
                  name="dni"
                  placeholder="Ej: 72839451"
                />
              </label>

              <label class="form-field">
                <span>Apellidos y nombres</span>
                <input
                  type="text"
                  class="app-input"
                  name="nombre"
                  placeholder="Apellidos, Nombres"
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Motivo de ingreso</span>
                <input
                  type="text"
                  class="app-input"
                  name="motivo"
                  placeholder="Dolor torácico, politrauma, etc."
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Servicio</span>
                <select
                  class="app-input"
                  name="servicio"
                >
                  <option value="">Seleccionar servicio</option>
                  <option>Emergencia</option>
                  <option>Medicina interna</option>
                  <option>Cirugía</option>
                  <option>Pediatría</option>
                  <option>UCI</option>
                </select>
              </label>

              <label class="form-field">
                <span>Prioridad</span>
                <select
                  class="app-input"
                  name="prioridad"
                >
                  <option value="">Triage</option>
                  <option>Crítico</option>
                  <option>Urgente</option>
                  <option>No urgente</option>
                </select>
              </label>
            </div>

            <div class="form-row form-row--end">
              <button
                type="button"
                class="btn btn--ghost"
                data-role="home-quick-clear"
              >
                Limpiar
              </button>
              <button
                type="submit"
                class="btn btn--primary"
                data-role="home-quick-submit"
              >
                Registrar admisión rápida
              </button>
            </div>
          </form>
        </article>
      </section>

      <!-- VISTAS RÁPIDAS FARMACIA + FACTURACIÓN -->
      <section class="page-grid page-grid--two">
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Farmacia – prescripciones pendientes</h2>
              <p class="card__subtitle">
                Últimas prescripciones con estado Pendiente o En preparación.
              </p>
            </div>
            <button
              class="btn btn--ghost btn--sm"
              data-action="go-pharmacy"
            >
              Ir a Farmacia
            </button>
          </header>

          <div class="card__table-wrapper">
            <table class="table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Paciente</th>
                  <th>Medicamento</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-home-pharmacy-body></tbody>
            </table>
          </div>
        </article>

        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Facturación – cuentas pendientes</h2>
              <p class="card__subtitle">
                Comprobantes con estado Pendiente o Parcial desde el módulo de facturación.
              </p>
            </div>
            <button
              class="btn btn--ghost btn--sm"
              data-action="go-billing"
            >
              Ir a Facturación
            </button>
          </header>

          <div class="card__table-wrapper">
            <table class="table">
              <thead>
                <tr>
                  <th>N.º</th>
                  <th>Paciente</th>
                  <th>Estado</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody data-home-billing-body></tbody>
            </table>
          </div>
        </article>
      </section>
    </section>
  `;

  initHomePage(container);
}

function initHomePage(container) {
  // KPIs
  const kpiHospValue = container.querySelector("[data-kpi-hosp-count]");
  const kpiHospMeta = container.querySelector("[data-kpi-hosp-meta]");
  const kpiEmergValue = container.querySelector("[data-kpi-emerg-count]");
  const kpiEmergMeta = container.querySelector("[data-kpi-emerg-meta]");
  const kpiCitasValue = container.querySelector("[data-kpi-citas-count]");
  const kpiCitasMeta = container.querySelector("[data-kpi-citas-meta]");
  const kpiAltasValue = container.querySelector("[data-kpi-altas-count]");
  const kpiAltasMeta = container.querySelector("[data-kpi-altas-meta]");

  // Tablas
  const admissionsBody = container.querySelector("[data-home-admissions-body]");
  const pharmacyBody = container.querySelector("[data-home-pharmacy-body]");
  const billingBody = container.querySelector("[data-home-billing-body]");

  // Form admisión rápida
  const quickForm = container.querySelector(".quick-admission-form");
  const quickClearBtn = container.querySelector(
    "[data-role='home-quick-clear']"
  );

  if (!quickForm || !admissionsBody || !pharmacyBody || !billingBody) return;

  function loadDashboardData() {
    const patients = safeArray(getPatients());
    const quickAdmissions = loadArrayFromStorage(QUICK_ADMISSIONS_KEY);

    const pharmacyOrders = loadArrayFromStorage("pharmacyOrders");
    const billingRecords = loadArrayFromStorage("billingRecords");
    const emergencyVisits = loadArrayFromStorage("emergencyVisits");
    const appointments = loadArrayFromStorage("appointments");

    return {
      patients,
      quickAdmissions,
      pharmacyOrders,
      billingRecords,
      emergencyVisits,
      appointments,
    };
  }

  function refreshDashboard() {
    const {
      patients,
      quickAdmissions,
      pharmacyOrders,
      billingRecords,
      emergencyVisits,
      appointments,
    } = loadDashboardData();

    updateKpis({
      patients,
      quickAdmissions,
      emergencyVisits,
      appointments,
      kpiHospValue,
      kpiHospMeta,
      kpiEmergValue,
      kpiEmergMeta,
      kpiCitasValue,
      kpiCitasMeta,
      kpiAltasValue,
      kpiAltasMeta,
    });

    renderRecentAdmissions(admissionsBody, quickAdmissions);
    renderPharmacyPreview(pharmacyBody, pharmacyOrders);
    renderBillingPreview(billingBody, billingRecords);
  }

  quickForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(quickForm);
    const dni = String(data.get("dni") || "").trim();
    const nombre = String(data.get("nombre") || "").trim();
    const motivo = String(data.get("motivo") || "").trim();
    const servicio = String(data.get("servicio") || "").trim();
    const prioridad = String(data.get("prioridad") || "").trim();

    if (!dni && !nombre) {
      return;
    }

    const now = new Date();
    const fecha = todayIso();
    const hora = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const quickList = loadArrayFromStorage(QUICK_ADMISSIONS_KEY);
    const record = {
      id: Date.now(),
      fecha,
      hora,
      dni: dni || null,
      paciente: nombre || "Sin nombre",
      motivo: motivo || null,
      servicio: servicio || "Emergencia",
      prioridad: prioridad || "Sin triage",
      via: "Emergencia",
      estado: "En evaluación",
      createdAt: buildIsoDateTime(fecha, hora),
    };

    quickList.push(record);
    saveArrayToStorage(QUICK_ADMISSIONS_KEY, quickList);

    // Vincular con maestro de pacientes si ya existe
    if (dni) {
      tryToSetPatientContextByDni(dni);
    }

    quickForm.reset();
    refreshDashboard();
  });

  if (quickClearBtn) {
    quickClearBtn.addEventListener("click", () => {
      quickForm.reset();
    });
  }

  refreshDashboard();
}

/* ====== RENDERIZADO DE BLOQUES ====== */

function updateKpis({
  patients,
  quickAdmissions,
  emergencyVisits,
  appointments,
  kpiHospValue,
  kpiHospMeta,
  kpiEmergValue,
  kpiEmergMeta,
  kpiCitasValue,
  kpiCitasMeta,
  kpiAltasValue,
  kpiAltasMeta,
}) {
  const today = todayIso();

  // Pacientes hospitalizados (desde maestro)
  const hospPatients = patients.filter((p) =>
    isHospitalizedState(p && p.estado)
  );
  const criticalPatients = patients.filter((p) =>
    isCriticalState(p && p.estado)
  );
  const uciPatients = patients.filter((p) =>
    includesText(p && p.servicio, "uci")
  );

  if (kpiHospValue) {
    kpiHospValue.textContent = String(hospPatients.length || 0);
  }
  if (kpiHospMeta) {
    kpiHospMeta.innerHTML = `
      Críticos: <strong>${criticalPatients.length}</strong>
      • UCI: <strong>${uciPatients.length}</strong>
      • Total pacientes: <strong>${patients.length}</strong>
    `;
  }

  // Emergencia (hoy) – intenta usar emergencyVisits, si no hay, usa admisión rápida
  const emergTodayFromEmergency = emergencyVisits.filter((e) => {
    const f =
      e && (e.fecha || e.fechaAtencion || e.fechaIngreso || e.fechaTriage);
    return f === today;
  }).length;

  const emergTodayFromQuick = quickAdmissions.filter(
    (a) => a && a.fecha === today
  ).length;

  const emergToday = emergTodayFromEmergency || emergTodayFromQuick;

  if (kpiEmergValue) {
    kpiEmergValue.textContent = String(emergToday || 0);
  }
  if (kpiEmergMeta) {
    if (emergToday > 0) {
      kpiEmergMeta.textContent =
        "Registros de hoy en emergencia / admisión rápida.";
    } else {
      kpiEmergMeta.textContent = "Sin registros de emergencia para hoy.";
    }
  }

  // Citas del día
  const citasHoy = appointments.filter((c) => {
    const f = c && (c.fecha || c.fechaCita);
    return f === today;
  });

  const citasTotal = citasHoy.length;
  const citasAsistidas = citasHoy.filter((c) => {
    const e = normalize((c && c.estado) || "");
    return e.includes("asist") || e.includes("atendi");
  }).length;
  const asistencia =
    citasTotal > 0 ? Math.round((citasAsistidas * 100) / citasTotal) : 0;

  if (kpiCitasValue) {
    kpiCitasValue.textContent = String(citasTotal || 0);
  }
  if (kpiCitasMeta) {
    if (citasTotal > 0) {
      kpiCitasMeta.textContent = `Asistencia aproximada: ${asistencia}%`;
    } else {
      kpiCitasMeta.textContent =
        "Aún no hay citas registradas para hoy en el sistema.";
    }
  }

  // Altas médicas (por estado clínico)
  const altas = patients.filter((p) => includesText(p && p.estado, "alta"));

  if (kpiAltasValue) {
    kpiAltasValue.textContent = String(altas.length || 0);
  }
  if (kpiAltasMeta) {
    kpiAltasMeta.textContent =
      "Pacientes cuyo estado clínico indica alta (no necesariamente solo del día).";
  }
}

function renderRecentAdmissions(tbody, quickAdmissions) {
  tbody.innerHTML = "";

  const list = [...quickAdmissions]
    .filter(Boolean)
    .sort((a, b) => {
      const da = Date.parse(a.createdAt || a.fecha || "") || 0;
      const db = Date.parse(b.createdAt || b.fecha || "") || 0;
      return db - da;
    })
    .slice(0, 5);

  if (!list.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="5" style="text-align:center; font-size:12px; color:#6b7280;">
        Aún no se han registrado admisiones rápidas desde este panel.
      </td>
    `;
    tbody.appendChild(tr);
    return;
  }

  list.forEach((a) => {
    const tr = document.createElement("tr");

    const docOrHc = a.historia || a.hc || a.dni || "—";
    const paciente = a.paciente || "Sin nombre";
    const servicio = a.servicio || "Emergencia";
    const hora =
      a.hora ||
      (a.createdAt && a.createdAt.split("T")[1]?.substring(0, 5)) ||
      "—";
    const estado = a.estado || a.prioridad || "En evaluación";

    tr.innerHTML = `
      <td>${docOrHc}</td>
      <td>${paciente}</td>
      <td>${servicio}</td>
      <td>${hora}</td>
      <td>
        <span class="badge badge--status ${badgeClassForTriageOrState(
          estado,
          a.prioridad
        )}">
          ${estado}
        </span>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function renderPharmacyPreview(tbody, pharmacyOrders) {
  tbody.innerHTML = "";

  const pending = pharmacyOrders
    .filter((o) => {
      const e = normalize(o && o.estado);
      return e.includes("pendiente") || e.includes("prepar");
    })
    .sort((a, b) => {
      const da = Date.parse(buildIsoDateTime(a.fecha, a.hora)) || 0;
      const db = Date.parse(buildIsoDateTime(b.fecha, b.hora)) || 0;
      return db - da;
    })
    .slice(0, 5);

  if (!pending.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="4" style="text-align:center; font-size:12px; color:#6b7280;">
        No hay prescripciones pendientes o en preparación en Farmacia.
      </td>
    `;
    tbody.appendChild(tr);
    return;
  }

  pending.forEach((o) => {
    const fecha = o.fecha ? formatDateLabel(o.fecha) : "—";
    const paciente = o.paciente || "Sin nombre";
    const medPrincipal =
      o.meds && o.meds[0] && o.meds[0].nombre ? o.meds[0].nombre : "—";
    const estado = o.estado || "Sin estado";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${fecha}</td>
      <td>${paciente}</td>
      <td>${medPrincipal}</td>
      <td>
        <span class="badge badge--status ${badgeClassForPharmacyStatus(
          estado
        )}">
          ${estado}
        </span>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

function renderBillingPreview(tbody, billingRecords) {
  tbody.innerHTML = "";

  const list = billingRecords
    .filter((b) => {
      const e = normalize(b && b.estado);
      return e.includes("pendiente") || e.includes("parcial");
    })
    .sort((a, b) => {
      const da = Date.parse(buildIsoDateTime(a.fecha, a.hora)) || 0;
      const db = Date.parse(buildIsoDateTime(b.fecha, b.hora)) || 0;
      return db - da;
    })
    .slice(0, 5);

  if (!list.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="4" style="text-align:center; font-size:12px; color:#6b7280;">
        No hay comprobantes pendientes o parciales en Facturación.
      </td>
    `;
    tbody.appendChild(tr);
    return;
  }

  list.forEach((b) => {
    const numero = b.numero || "—";
    const paciente = b.paciente || "Sin nombre";
    const estado = b.estado || "Sin estado";
    const total = formatCurrency(b.total || 0, b.moneda || "PEN");

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${numero}</td>
      <td>${paciente}</td>
      <td>
        <span class="badge badge--status ${badgeClassForBillingStatus(estado)}">
          ${estado}
        </span>
      </td>
      <td style="text-align:right;">${total}</td>
    `;

    tbody.appendChild(tr);
  });
}

/* ====== HELPERS STORAGE / PACIENTES ====== */

function loadArrayFromStorage(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(Boolean);
  } catch (_) {
    return [];
  }
}

function saveArrayToStorage(key, list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(key, payload);
  } catch (_) {}
}

function safeArray(value) {
  return Array.isArray(value) ? value : [];
}

function tryToSetPatientContextByDni(dni) {
  const patients = safeArray(getPatients());
  const dniN = String(dni || "").trim();
  if (!dniN) return;

  const found = patients.find((p) => String(p.dni || "").trim() === dniN);
  if (!found) return;

  if (found.key) {
    setSelectedPatientKey(found.key);
  }
}

/* ====== HELPERS DE ESTADO / CLASES ====== */

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function includesText(raw, text) {
  if (!raw) return false;
  return normalize(raw).includes(normalize(text));
}

function isHospitalizedState(estado) {
  const e = normalize(estado);
  if (!e) return false;
  return (
    e.includes("hospital") ||
    e.includes("uci") ||
    e.includes("emergencia") ||
    e.includes("observacion") ||
    e.includes("observación") ||
    e.includes("internado")
  );
}

function isCriticalState(estado) {
  const e = normalize(estado);
  if (!e) return false;
  return e.includes("critico") || e.includes("crítico");
}

function badgeClassForTriageOrState(estado, prioridad) {
  const e = normalize(estado || prioridad || "");
  if (e.includes("critico") || e.includes("crítico"))
    return "badge--status-red";
  if (e.includes("urgente")) return "badge--status-yellow";
  if (e.includes("alta")) return "badge--status-green";
  if (e.includes("evaluacion") || e.includes("evaluación"))
    return "badge--status-blue";
  return "badge--status-neutral";
}

function badgeClassForPharmacyStatus(estado) {
  const e = normalize(estado);
  if (e.includes("pendiente")) return "badge--status-yellow";
  if (e.includes("preparacion") || e.includes("preparación"))
    return "badge--status-blue";
  if (e.includes("dispensado")) return "badge--status-green";
  if (e.includes("anulado")) return "badge--status-red";
  return "badge--status-neutral";
}

function badgeClassForBillingStatus(estado) {
  const e = normalize(estado);
  if (e.includes("pendiente")) return "badge--status-yellow";
  if (e.includes("parcial")) return "badge--status-blue";
  if (e.includes("pagado")) return "badge--status-green";
  if (e.includes("anulado")) return "badge--status-red";
  return "badge--status-neutral";
}

/* ====== HELPERS DE FECHAS / MONEDA ====== */

function todayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function buildIsoDateTime(fechaIso, hora) {
  if (!fechaIso || !hora) return "";
  return `${fechaIso}T${hora}:00`;
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function formatCurrency(amount, moneda) {
  const n = Number(amount) || 0;
  const symbol = moneda === "USD" ? "$" : "S/";
  try {
    return (
      symbol +
      " " +
      n.toLocaleString("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  } catch (_) {
    return symbol + " " + n.toFixed(2);
  }
}
