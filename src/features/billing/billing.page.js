// src/features/billing/billing.page.js

import {
  getPatients,
  getSelectedPatientKey,
  getPatientByKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const BILLING_STORAGE_KEY = "billingRecords";

export function renderBillingPage(container) {
  container.innerHTML = `
    <section class="page page--billing">
      <header class="page-header">
        <div>
          <h1 class="page-title">Facturación</h1>
          <p class="page-subtitle">
            Gestión de comprobantes, estados de cobro y resumen de montos facturados, vinculados al maestro de pacientes.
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
            Crear admisión para facturación
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Comprobantes emitidos</h2>
              <p class="card__subtitle">
                Filtra por rango de fechas, tipo de atención, estado, paciente o aseguradora. Selecciona un comprobante para ver el detalle.
              </p>
            </div>
          </header>

          <div class="billing-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Fecha desde</span>
                <input
                  type="date"
                  class="app-input"
                  data-bill-date-from
                />
              </label>

              <label class="form-field">
                <span>Fecha hasta</span>
                <input
                  type="date"
                  class="app-input"
                  data-bill-date-to
                />
              </label>

              <label class="form-field">
                <span>Tipo de atención</span>
                <select
                  class="app-input"
                  data-bill-type
                >
                  <option value="">Todos</option>
                  <option>Ambulatoria</option>
                  <option>Hospitalización</option>
                  <option>Emergencia</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado</span>
                <select
                  class="app-input"
                  data-bill-status
                >
                  <option value="">Todos</option>
                  <option>Pendiente</option>
                  <option>Parcial</option>
                  <option>Pagado</option>
                  <option>Anulado</option>
                </select>
              </label>

              <label class="form-field">
                <span>Pacientes</span>
                <div style="display:flex; align-items:center; gap:0.35rem;">
                  <input
                    type="checkbox"
                    data-bill-selected-patient
                  />
                  <span style="font-size:12px; color:#4b5563;">
                    Solo paciente seleccionado
                  </span>
                </div>
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Búsqueda rápida</span>
                <input
                  type="search"
                  class="app-input"
                  placeholder="Paciente, DNI, N.º comprobante, aseguradora..."
                  data-bill-search
                />
              </label>
            </div>
          </div>

          <div
            class="billing-summary"
            data-bill-summary
          ></div>

          <div class="billing-actions">
            <button
              class="btn btn--primary btn--sm"
              data-action="bill-paid"
            >
              Marcar como "Pagado"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="bill-partial"
            >
              Marcar como "Parcial"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="bill-cancel"
            >
              Marcar como "Anulado"
            </button>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>N.º</th>
                  <th>Fecha</th>
                  <th>Paciente</th>
                  <th>Tipo</th>
                  <th>Aseguradora</th>
                  <th>Estado</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody data-bill-body></tbody>
            </table>
          </div>
        </article>

        <article
          class="card billing-detail"
          data-billing-detail
        >
        </article>
      </section>
    </section>
  `;

  initBillingPage(container);
}

function initBillingPage(container) {
  const tbody = container.querySelector("[data-bill-body]");
  const searchInput = container.querySelector("[data-bill-search]");
  const dateFromInput = container.querySelector("[data-bill-date-from]");
  const dateToInput = container.querySelector("[data-bill-date-to]");
  const typeSelect = container.querySelector("[data-bill-type]");
  const statusSelect = container.querySelector("[data-bill-status]");
  const detailCard = container.querySelector("[data-billing-detail]");
  const summaryBox = container.querySelector("[data-bill-summary]");
  const onlyPatientCheckbox = container.querySelector(
    "[data-bill-selected-patient]"
  );

  const paidBtn = container.querySelector("[data-action='bill-paid']");
  const partialBtn = container.querySelector("[data-action='bill-partial']");
  const cancelBtn = container.querySelector("[data-action='bill-cancel']");

  if (
    !tbody ||
    !searchInput ||
    !dateFromInput ||
    !dateToInput ||
    !typeSelect ||
    !statusSelect ||
    !detailCard
  ) {
    return;
  }

  let bills = loadBillingFromStorage();
  if (!Array.isArray(bills)) bills = [];
  bills = attachPatientKeysToBills(bills);

  const initialSelectedPatientKey = getSelectedPatientKey();
  let currentPatientKey = initialSelectedPatientKey || null;

  let filtered = [...bills];
  let selectedId = null;

  if (currentPatientKey) {
    const byPk = bills.find((b) => {
      const pk =
        b.pacienteKey || findPacienteKeyByData(b.dni, b.historia, b.paciente);
      return pk === currentPatientKey;
    });
    if (byPk) {
      selectedId = byPk.id;
    }
  }
  if (!selectedId && filtered[0]) {
    selectedId = filtered[0].id;
  }

  if (bills[0] && bills[0].fecha) {
    dateFromInput.value = bills[0].fecha;
    dateToInput.value = bills[0].fecha;
  }

  function applyFilters() {
    const term = normalize(searchInput.value);
    const from = (dateFromInput.value || "").trim();
    const to = (dateToInput.value || "").trim();
    const typeFilter = (typeSelect.value || "").trim();
    const statusFilter = (statusSelect.value || "").trim();
    const onlySelected = !!(onlyPatientCheckbox && onlyPatientCheckbox.checked);

    filtered = bills.filter((b) => {
      const matchesTerm =
        !term ||
        normalize(b.paciente).includes(term) ||
        normalize(b.dni).includes(term) ||
        normalize(b.historia).includes(term) ||
        normalize(b.numero).includes(term) ||
        normalize(b.aseguradora).includes(term);

      const matchesType =
        !typeFilter ||
        (b.tipoAtencion || "").toLowerCase() === typeFilter.toLowerCase();

      const matchesStatus =
        !statusFilter ||
        (b.estado || "").toLowerCase() === statusFilter.toLowerCase();

      const matchesFrom = !from || b.fecha >= from;
      const matchesTo = !to || b.fecha <= to;

      let matchesPatient = true;
      if (onlySelected) {
        if (!currentPatientKey) {
          matchesPatient = false;
        } else {
          const pk =
            b.pacienteKey ||
            findPacienteKeyByData(b.dni, b.historia, b.paciente);
          matchesPatient = pk === currentPatientKey;
        }
      }

      return (
        matchesTerm &&
        matchesType &&
        matchesStatus &&
        matchesFrom &&
        matchesTo &&
        matchesPatient
      );
    });

    if (!filtered.some((b) => b.id === selectedId)) {
      if (currentPatientKey) {
        const fromContext = filtered.find((b) => {
          const pk =
            b.pacienteKey ||
            findPacienteKeyByData(b.dni, b.historia, b.paciente);
          return pk === currentPatientKey;
        });
        if (fromContext) {
          selectedId = fromContext.id;
        } else {
          selectedId = filtered[0] ? filtered[0].id : null;
        }
      } else {
        selectedId = filtered[0] ? filtered[0].id : null;
      }
    }

    renderRows();
    renderDetail();
    renderSummary();
  }

  function renderRows() {
    tbody.innerHTML = "";

    if (!filtered.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="7" style="text-align:center; font-size:12px; color:#6b7280;">
          No se encontraron comprobantes con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((b) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(b.id);

      if (b.id === selectedId) {
        tr.classList.add("table-row--selected");
      }

      const pk =
        b.pacienteKey || findPacienteKeyByData(b.dni, b.historia, b.paciente);
      const patient = pk ? getPatientByKey(pk) : null;
      const estadoClinico = patient ? patient.estado || "" : "";
      const esHosp = isHospitalizedState(estadoClinico);

      tr.innerHTML = `
        <td>${b.numero || "—"}</td>
        <td>${b.fecha ? formatDateLabel(b.fecha) : "—"}</td>
        <td>
          ${b.paciente || "—"}
          ${
            esHosp
              ? `<span style="display:inline-block; margin-left:4px; font-size:10px; padding:2px 6px; border-radius:999px; background:#fee2e2; color:#b91c1c;">
                   Hosp.
                 </span>`
              : ""
          }
        </td>
        <td>${b.tipoAtencion || "—"}</td>
        <td>${b.aseguradora || "—"}</td>
        <td>
          <span class="badge badge--status ${badgeClassForBillingStatus(
            b.estado
          )}">
            ${b.estado || "Sin estado"}
          </span>
        </td>
        <td style="text-align:right;">
          ${formatCurrency(b.total || 0, b.moneda || "PEN")}
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedId = b.id;

        const newKey =
          b.pacienteKey || findPacienteKeyByData(b.dni, b.historia, b.paciente);
        if (newKey) {
          currentPatientKey = newKey;
          setSelectedPatientKey(newKey);
        }

        renderRows();
        renderDetail();
      });

      tbody.appendChild(tr);
    });
  }

  function renderDetail() {
    const b =
      filtered.find((bill) => bill.id === selectedId) ||
      filtered[0] ||
      bills[0] ||
      null;

    if (!b) {
      detailCard.innerHTML = `
        <div class="billing-detail__empty">
          No hay información de facturación para mostrar.
        </div>
      `;
      return;
    }

    let patientKey =
      b.pacienteKey ||
      findPacienteKeyByData(b.dni, b.historia, b.paciente) ||
      null;

    if (patientKey && !b.pacienteKey) {
      b.pacienteKey = patientKey;
      saveBillingToStorage(bills);
    }

    if (patientKey) {
      currentPatientKey = patientKey;
      setSelectedPatientKey(patientKey);
    }

    const patient = patientKey ? getPatientByKey(patientKey) : null;
    const estadoClinico = patient
      ? patient.estado || "Sin estado registrado"
      : "Sin dato";
    const sexoLabel = patient ? getSexoLabel(patient.sexo) : "Sin dato";
    const edadLabel =
      patient &&
      patient.edad !== undefined &&
      patient.edad !== null &&
      patient.edad !== ""
        ? `${patient.edad} años`
        : "Edad no registrada";
    const telefono = (patient && patient.telefono) || b.telefono || "—";
    const ubicacionPaciente = patient
      ? [patient.distrito, patient.provincia, patient.departamento]
          .filter(Boolean)
          .join(", ") || "—"
      : "—";
    const servicioPaciente = patient
      ? patient.servicio || "Sin servicio asignado"
      : b.servicio || "Sin servicio";
    const esHosp = isHospitalizedState(estadoClinico);

    detailCard.innerHTML = `
      <div class="billing-detail__header">
        <div class="billing-detail__avatar">
          ${getInitials(b.paciente)}
        </div>
        <div class="billing-detail__main">
          <h2 class="billing-detail__title">${b.numero || "—"}</h2>
          <div class="billing-detail__meta">
            <span>Paciente <strong>${b.paciente || "—"}</strong></span>
            <span>H. Clínica <strong>${b.historia || "—"}</strong></span>
            <span>DNI <strong>${b.dni || "—"}</strong></span>
          </div>
          <div class="billing-detail__chips">
            <span class="chip">
              ${b.fecha ? formatDateLabel(b.fecha) : "—"} • ${b.hora || "—"}
            </span>
            <span class="chip chip--soft">
              ${b.tipoAtencion || "—"} • ${b.servicio || "—"}
            </span>
            <span class="chip">
              ${b.aseguradora || "—"} (${b.tipoComprobante || "—"})
            </span>
          </div>
        </div>
      </div>

      <div class="billing-detail__section">
        <h3 class="billing-detail__section-title">Paciente (maestro)</h3>
        <div class="billing-detail__grid">
          <div>
            <span class="billing-detail__label">Estado clínico</span>
            <span class="billing-detail__value">
              <span class="badge badge--status ${badgeClassForEstadoPaciente(
                estadoClinico
              )}">
                ${estadoClinico}
              </span>
              ${
                esHosp
                  ? `<span style="margin-left:8px; font-size:11px; color:#b91c1c;">
                       Paciente hospitalizado / crítico
                     </span>`
                  : ""
              }
            </span>
          </div>
          <div>
            <span class="billing-detail__label">Edad / Sexo</span>
            <span class="billing-detail__value">${edadLabel} • ${sexoLabel}</span>
          </div>
          <div>
            <span class="billing-detail__label">Teléfono</span>
            <span class="billing-detail__value">${telefono}</span>
          </div>
          <div>
            <span class="billing-detail__label">Servicio actual</span>
            <span class="billing-detail__value">${servicioPaciente}</span>
          </div>
          <div>
            <span class="billing-detail__label">Ubicación del paciente</span>
            <span class="billing-detail__value">${ubicacionPaciente}</span>
          </div>
        </div>
      </div>

      <div class="billing-detail__section">
        <h3 class="billing-detail__section-title">Datos de cobro</h3>
        <div class="billing-detail__grid">
          <div>
            <span class="billing-detail__label">Estado</span>
            <span class="billing-detail__value">
              <span class="badge badge--status ${badgeClassForBillingStatus(
                b.estado
              )}">
                ${b.estado || "Sin estado"}
              </span>
            </span>
          </div>
          <div>
            <span class="billing-detail__label">Forma de pago</span>
            <span class="billing-detail__value">${b.formaPago || "—"}</span>
          </div>
          <div>
            <span class="billing-detail__label">Moneda</span>
            <span class="billing-detail__value">${b.moneda || "PEN"}</span>
          </div>
          <div>
            <span class="billing-detail__label">Total</span>
            <span class="billing-detail__value">
              ${formatCurrency(b.total || 0, b.moneda || "PEN")}
            </span>
          </div>
        </div>
      </div>

      <div class="billing-detail__section">
        <h3 class="billing-detail__section-title">Detalle de ítems</h3>
        <div class="billing-detail__items-wrapper">
          <table class="table billing-detail__items-table">
            <thead>
              <tr>
                <th>Descripción</th>
                <th>Tipo</th>
                <th>Cant.</th>
                <th>U.</th>
                <th>P. Unit.</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              ${(b.items || [])
                .map((it) => {
                  return `
                      <tr>
                        <td>${it.descripcion || "—"}</td>
                        <td>${it.tipo || "—"}</td>
                        <td>${it.cantidad ?? "—"}</td>
                        <td>${it.unidad || "—"}</td>
                        <td style="text-align:right;">
                          ${formatCurrency(
                            it.precioUnitario || 0,
                            b.moneda || "PEN"
                          )}
                        </td>
                        <td style="text-align:right;">
                          ${formatCurrency(it.subtotal || 0, b.moneda || "PEN")}
                        </td>
                      </tr>
                    `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="billing-detail__section">
        <h3 class="billing-detail__section-title">Notas</h3>
        <div class="billing-detail__grid billing-detail__grid--single">
          <div>
            <span class="billing-detail__label">Observaciones</span>
            <span class="billing-detail__value">
              ${b.notas || "Sin observaciones registradas."}
            </span>
          </div>
        </div>
      </div>

      <div class="billing-detail__section billing-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-patients"
          data-role="bill-open-patient"
        >
          Ver ficha del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-admissions"
          data-role="bill-open-admissions"
        >
          Ver admisiones
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-emergency"
          data-role="bill-open-emergency"
        >
          Ver en emergencias
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-lab"
          data-role="bill-open-lab"
        >
          Ver órdenes de laboratorio
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-pharmacy"
          data-role="bill-open-pharmacy"
        >
          Ver prescripciones farmacia
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="bill-copy-info"
        >
          Copiar resumen de cuenta
        </button>
      </div>
    `;

    wireDetailActions(
      detailCard,
      patientKey,
      b,
      estadoClinico,
      telefono,
      servicioPaciente,
      ubicacionPaciente
    );
  }

  function wireDetailActions(
    detailCard,
    patientKey,
    bill,
    estadoClinico,
    telefono,
    servicioPaciente,
    ubicacionPaciente
  ) {
    const rolesNav = [
      "bill-open-patient",
      "bill-open-admissions",
      "bill-open-emergency",
      "bill-open-lab",
      "bill-open-pharmacy",
    ];

    rolesNav.forEach((role) => {
      const btn = detailCard.querySelector(`[data-role='${role}']`);
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (!patientKey) return;
        setSelectedPatientKey(patientKey);
      });
    });

    const copyBtn = detailCard.querySelector("[data-role='bill-copy-info']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const lines = [
          `Comprobante: ${bill.numero || ""} (${bill.tipoComprobante || ""})`,
          `Paciente: ${bill.paciente || ""}`,
          `H. Clínica: ${bill.historia || ""}`,
          `DNI: ${bill.dni || ""}`,
          `Estado clínico: ${estadoClinico}`,
          `Fecha / hora: ${bill.fecha || ""} ${bill.hora || ""}`,
          `Tipo de atención: ${bill.tipoAtencion || ""}`,
          `Servicio: ${bill.servicio || ""}`,
          `Aseguradora: ${bill.aseguradora || ""}`,
          `Estado de cobro: ${bill.estado || ""}`,
          `Forma de pago: ${bill.formaPago || ""}`,
          `Moneda: ${bill.moneda || ""}`,
          `Total: ${formatCurrency(bill.total || 0, bill.moneda || "PEN")}`,
          `Teléfono paciente: ${telefono || ""}`,
          `Ubicación paciente: ${ubicacionPaciente || ""}`,
          `Notas: ${bill.notas || ""}`,
        ].filter(Boolean);

        const text = lines.join("\n");

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text);
          }
        } catch (_) {}
      });
    }
  }

  function renderSummary() {
    if (!summaryBox) return;

    const totalFacturas = filtered.length;
    const totalMonto = filtered.reduce(
      (acc, b) => acc + (Number(b.total) || 0),
      0
    );
    const totalPendiente = filtered
      .filter((b) => (b.estado || "").toLowerCase() === "pendiente")
      .reduce((acc, b) => acc + (Number(b.total) || 0), 0);
    const totalPagado = filtered
      .filter((b) => (b.estado || "").toLowerCase() === "pagado")
      .reduce((acc, b) => acc + (Number(b.total) || 0), 0);

    const moneda = filtered[0]?.moneda || "PEN";

    summaryBox.innerHTML = `
      <div class="billing-summary__item">
        <span class="billing-summary__label">Comprobantes</span>
        <span class="billing-summary__value">${totalFacturas}</span>
      </div>
      <div class="billing-summary__item">
        <span class="billing-summary__label">Total facturado</span>
        <span class="billing-summary__value">
          ${formatCurrency(totalMonto, moneda)}
        </span>
      </div>
      <div class="billing-summary__item">
        <span class="billing-summary__label">Pendiente</span>
        <span class="billing-summary__value billing-summary__value--pending">
          ${formatCurrency(totalPendiente, moneda)}
        </span>
      </div>
      <div class="billing-summary__item">
        <span class="billing-summary__label">Pagado</span>
        <span class="billing-summary__value billing-summary__value--paid">
          ${formatCurrency(totalPagado, moneda)}
        </span>
      </div>
    `;
  }

  function markPaid() {
    if (!selectedId) return;
    const b = bills.find((bill) => bill.id === selectedId);
    if (!b) return;
    b.estado = "Pagado";
    saveBillingToStorage(bills);
    applyFilters();
  }

  function markPartial() {
    if (!selectedId) return;
    const b = bills.find((bill) => bill.id === selectedId);
    if (!b) return;
    b.estado = "Parcial";
    saveBillingToStorage(bills);
    applyFilters();
  }

  function markCancelled() {
    if (!selectedId) return;
    const b = bills.find((bill) => bill.id === selectedId);
    if (!b) return;
    b.estado = "Anulado";
    saveBillingToStorage(bills);
    applyFilters();
  }

  searchInput.addEventListener("input", () => applyFilters());
  dateFromInput.addEventListener("change", () => applyFilters());
  dateToInput.addEventListener("change", () => applyFilters());
  typeSelect.addEventListener("change", () => applyFilters());
  statusSelect.addEventListener("change", () => applyFilters());
  if (onlyPatientCheckbox) {
    onlyPatientCheckbox.addEventListener("change", () => applyFilters());
  }

  if (paidBtn) {
    paidBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markPaid();
    });
  }

  if (partialBtn) {
    partialBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markPartial();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markCancelled();
    });
  }

  applyFilters();
}

/* STORAGE FACTURACIÓN */

function loadBillingFromStorage() {
  try {
    const raw = window.localStorage.getItem(BILLING_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveBillingToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(BILLING_STORAGE_KEY, payload);
  } catch (_) {}
}

function attachPatientKeysToBills(list) {
  if (!Array.isArray(list) || !list.length) return [];
  const copy = list.map((b) => ({ ...b }));
  copy.forEach((b) => {
    if (!b.pacienteKey) {
      const key = findPacienteKeyByData(b.dni, b.historia, b.paciente);
      if (key) b.pacienteKey = key;
    }
  });
  saveBillingToStorage(copy);
  return copy;
}

/* HELPERS COMPARTIDOS */

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function badgeClassForBillingStatus(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("pendiente")) return "badge--status-yellow";
  if (e.includes("parcial")) return "badge--status-blue";
  if (e.includes("pagado")) return "badge--status-green";
  if (e.includes("anulado")) return "badge--status-red";
  return "badge--status-neutral";
}

function badgeClassForEstadoPaciente(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("crítico") || e.includes("critico"))
    return "badge--status-red";
  if (e.includes("delicado")) return "badge--status-yellow";
  if (e.includes("hospital")) return "badge--status-yellow";
  if (e.includes("ambulator")) return "badge--status-neutral";
  if (e.includes("alta")) return "badge--status-green";
  return "badge--status-neutral";
}

function isHospitalizedState(estado) {
  const e = (estado || "").toLowerCase();
  if (!e) return false;
  return (
    e.includes("hospital") ||
    e.includes("uci") ||
    e.includes("emergencia") ||
    e.includes("crítico") ||
    e.includes("critico") ||
    e.includes("delicado")
  );
}

function findPacienteKeyByData(dni, historia, nombre) {
  const patients = getPatients();
  const dniN = String(dni || "").trim();
  const hcN = String(historia || "").trim();
  const nomN = normalize(nombre);

  const found =
    patients.find((p) => String(p.dni || "").trim() === dniN && dniN) ||
    patients.find((p) => String(p.historia || "").trim() === hcN && hcN) ||
    patients.find((p) => normalize(p.nombre) === nomN && nomN);

  return found ? found.key : null;
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "FT";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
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
  } catch {
    return symbol + " " + n.toFixed(2);
  }
}

function getSexoLabel(sexoRaw) {
  const s = String(sexoRaw || "").toLowerCase();
  if (!s) return "Sin dato";
  if (s.startsWith("f")) return "Femenino";
  if (s.startsWith("m")) return "Masculino";
  return "Sin dato";
}
