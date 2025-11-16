// src/features/patients/patients.page.js

import { getPatients, setSelectedPatientKey } from "../../shared/data-store.js";

export function renderPatientsPage(container) {
  container.innerHTML = `
    <section class="page page--patients">
      <header class="page-header">
        <div>
          <h1 class="page-title">Pacientes</h1>
          <p class="page-subtitle">
            Listado maestro de pacientes construido a partir de las admisiones del sistema.
          </p>
        </div>
        <div class="page-header__actions">
          <button
            class="btn btn--ghost"
            data-action="go-home"
          >
            ← Volver al panel
          </button>
          <button
            class="btn btn--primary"
            data-action="go-admissions"
          >
            + Nueva admisión
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Pacientes registrados</h2>
              <p class="card__subtitle">
                Búsqueda por nombre, documento o N.º de historia clínica.
              </p>
            </div>
            <div class="card__kpis card__kpis--compact">
              <span class="chip chip--soft">
                Total: <strong data-patients-count>0</strong>
              </span>
              <span class="chip chip--soft">
                Hospitalizados: <strong data-patients-hosp>0</strong>
              </span>
            </div>
          </header>

          <div class="patients-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Buscar</span>
                <input
                  type="search"
                  class="app-input"
                  placeholder="Nombre, DNI o H. Clínica"
                  data-patient-search
                />
              </label>

              <label class="form-field">
                <span>Estado clínico</span>
                <select
                  class="app-input"
                  data-patient-estado
                >
                  <option value="">Todos</option>
                  <option value="Crítico">Crítico</option>
                  <option value="Delicado">Delicado</option>
                  <option value="Hospitalizado">Hospitalizado</option>
                  <option value="Ambulatorio">Ambulatorio</option>
                  <option value="Alta">Alta</option>
                </select>
              </label>

              <label class="form-field">
                <span>Servicio</span>
                <select
                  class="app-input"
                  data-patient-servicio
                >
                  <option value="">Todos</option>
                  <option>Emergencia</option>
                  <option>Medicina interna</option>
                  <option>Cirugía</option>
                  <option>Pediatría</option>
                  <option>Ginecología</option>
                  <option>UCI</option>
                </select>
              </label>
            </div>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>H. Clínica</th>
                  <th>Paciente</th>
                  <th>Edad</th>
                  <th>Sexo</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-patients-body></tbody>
            </table>
          </div>
        </article>

        <article
          class="card patient-detail"
          data-patient-detail
        >
          <!-- Se rellena por JS -->
        </article>
      </section>
    </section>
  `;

  initPatientsPage(container);
}

function initPatientsPage(container) {
  const tbody = container.querySelector("[data-patients-body]");
  const searchInput = container.querySelector("[data-patient-search]");
  const estadoSelect = container.querySelector("[data-patient-estado]");
  const servicioSelect = container.querySelector("[data-patient-servicio]");
  const detailCard = container.querySelector("[data-patient-detail]");
  const countEl = container.querySelector("[data-patients-count]");
  const hospCountEl = container.querySelector("[data-patients-hosp]");

  if (!tbody || !searchInput || !estadoSelect || !servicioSelect || !detailCard)
    return;

  const patients = getPatients();

  let filtered = [...patients];
  let selectedKey = filtered[0] ? filtered[0].key : null;

  updateHeaderStats();

  function updateHeaderStats() {
    const total = patients.length;
    const hosp = patients.filter((p) =>
      String(p.estado || "")
        .toLowerCase()
        .includes("hospital")
    ).length;

    if (countEl) countEl.textContent = String(total);
    if (hospCountEl) hospCountEl.textContent = String(hosp);
  }

  function applyFilters() {
    const term = normalizeText(searchInput.value);
    const estado = (estadoSelect.value || "").trim();
    const servicio = (servicioSelect.value || "").trim();

    filtered = patients.filter((p) => {
      const hayTermino =
        !term ||
        normalizeText(p.nombre).includes(term) ||
        normalizeText(p.dni).includes(term) ||
        normalizeText(p.historia).includes(term);

      const coincideEstado =
        !estado || (p.estado || "").toLowerCase() === estado.toLowerCase();

      const coincideServicio =
        !servicio ||
        (p.servicio || "").toLowerCase() === servicio.toLowerCase();

      return hayTermino && coincideEstado && coincideServicio;
    });

    if (!filtered.some((p) => p.key === selectedKey)) {
      selectedKey = filtered[0] ? filtered[0].key : null;
    }

    renderRows();
    renderDetail();
  }

  function renderRows() {
    tbody.innerHTML = "";

    if (!filtered.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="6" style="text-align:center; font-size:12px; color:#6b7280;">
          No se encontraron pacientes con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((p) => {
      const tr = document.createElement("tr");
      tr.dataset.key = p.key;
      if (p.key === selectedKey) {
        tr.classList.add("table-row--selected");
      }
      tr.innerHTML = `
        <td>${p.historia || "—"}</td>
        <td>${p.nombre || "—"}</td>
        <td>${p.edad != null && p.edad !== "" ? p.edad : "—"}</td>
        <td>${getSexoLabel(p.sexo)}</td>
        <td>${p.servicio || "—"}</td>
        <td>
          <span class="badge badge--status ${badgeClassForEstado(p.estado)}">
            ${p.estado || "Sin estado"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedKey = p.key;
        renderRows();
        renderDetail();
      });

      tbody.appendChild(tr);
    });
  }

  function renderDetail() {
    const patient =
      filtered.find((p) => p.key === selectedKey) ||
      filtered[0] ||
      patients[0] ||
      null;

    if (!patient) {
      detailCard.innerHTML = `
        <div class="patient-detail__empty">
          No hay pacientes registrados todavía. Registra una nueva admisión para crear pacientes.
        </div>
      `;
      return;
    }

    const sexoLabel = getSexoLabel(patient.sexo);
    const edadLabel =
      patient.edad != null && patient.edad !== ""
        ? `${patient.edad} años`
        : "Edad no registrada";

    const contactoTelefono = patient.telefono || "—";
    const contactoDireccion = patient.direccion || "—";
    const contactoUbicacion =
      [patient.distrito, patient.provincia, patient.departamento]
        .filter(Boolean)
        .join(", ") || "—";

    const ultimoIngreso = patient.ultimoIngreso || "—";
    const diagnostico = patient.diagnostico || "—";

    detailCard.innerHTML = `
      <div class="patient-detail__header">
        <div class="patient-detail__avatar">
          ${getInitials(patient.nombre)}
        </div>
        <div class="patient-detail__main">
          <h2 class="patient-detail__name">${
            patient.nombre || "Paciente sin nombre"
          }</h2>
          <div class="patient-detail__meta">
            <span>H. Clínica <strong>${patient.historia || "—"}</strong></span>
            <span>DNI <strong>${patient.dni || "—"}</strong></span>
          </div>
          <div class="patient-detail__chips">
            <span class="chip">
              ${edadLabel} • ${sexoLabel}
            </span>
            <span class="chip">
              ${patient.tipoPaciente || "Tipo no definido"}
            </span>
            <span class="chip chip--soft">
              ${patient.servicio || "Sin servicio asignado"}
            </span>
            <span class="chip chip--soft">
              Estado: ${patient.estado || "Sin estado"}
            </span>
          </div>
        </div>
      </div>

      <div class="patient-detail__section">
        <h3 class="patient-detail__section-title">Contacto</h3>
        <div class="patient-detail__grid">
          <div>
            <span class="patient-detail__label">Teléfono</span>
            <span class="patient-detail__value">${contactoTelefono}</span>
          </div>
          <div>
            <span class="patient-detail__label">Dirección</span>
            <span class="patient-detail__value">${contactoDireccion}</span>
          </div>
          <div>
            <span class="patient-detail__label">Ubicación</span>
            <span class="patient-detail__value">
              ${contactoUbicacion}
            </span>
          </div>
        </div>
      </div>

      <div class="patient-detail__section">
        <h3 class="patient-detail__section-title">Actividad reciente</h3>
        <div class="patient-detail__grid">
          <div>
            <span class="patient-detail__label">Último ingreso</span>
            <span class="patient-detail__value">${ultimoIngreso}</span>
          </div>
          <div>
            <span class="patient-detail__label">Diagnóstico principal</span>
            <span class="patient-detail__value">${diagnostico}</span>
          </div>
          <div>
            <span class="patient-detail__label">Total admisiones</span>
            <span class="patient-detail__value">${
              patient.totalAdmisiones || 1
            }</span>
          </div>
        </div>
      </div>

      <div class="patient-detail__section patient-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-admissions"
          data-role="patient-open-admissions"
        >
          Ver admisiones / nueva admisión
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-appointments"
          data-role="patient-open-appointments"
        >
          Crear cita médica
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-lab"
          data-role="patient-open-lab"
        >
          Ver / crear órdenes de laboratorio
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-pharmacy"
          data-role="patient-open-pharmacy"
        >
          Ver / crear recetas
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-billing"
          data-role="patient-open-billing"
        >
          Ver facturación
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="patient-copy-basic"
        >
          Copiar datos básicos
        </button>
      </div>
    `;

    // Vincular paciente seleccionado con otros módulos
    const actionButtons = detailCard.querySelectorAll(
      "[data-role^='patient-open-']"
    );
    actionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setSelectedPatientKey(patient.key);
      });
    });

    const copyBtn = detailCard.querySelector(
      "[data-role='patient-copy-basic']"
    );
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = [
          `Paciente: ${patient.nombre || ""}`,
          `H. Clínica: ${patient.historia || ""}`,
          `DNI: ${patient.dni || ""}`,
          `Edad: ${
            patient.edad != null && patient.edad !== "" ? patient.edad : ""
          }`,
          `Sexo: ${sexoLabel}`,
          `Servicio: ${patient.servicio || ""}`,
          `Estado: ${patient.estado || ""}`,
          `Diagnóstico: ${diagnostico}`,
          `Teléfono: ${contactoTelefono}`,
        ]
          .filter(Boolean)
          .join("\n");

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
          }
        } catch (_) {}
      });
    }
  }

  searchInput.addEventListener("input", () => {
    applyFilters();
  });

  estadoSelect.addEventListener("change", () => {
    applyFilters();
  });

  servicioSelect.addEventListener("change", () => {
    applyFilters();
  });

  applyFilters();
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function badgeClassForEstado(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("crítico") || e.includes("critico"))
    return "badge--status-red";
  if (e.includes("delicado")) return "badge--status-yellow";
  if (e.includes("hospital")) return "badge--status-yellow";
  if (e.includes("ambulator")) return "badge--status-neutral";
  if (e.includes("alta")) return "badge--status-green";
  return "badge--status-neutral";
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "PA";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
}

function getSexoLabel(sexoRaw) {
  const s = String(sexoRaw || "").toLowerCase();
  if (!s) return "Sin dato";
  if (s.startsWith("f")) return "Femenino";
  if (s.startsWith("m")) return "Masculino";
  return "Sin dato";
}
