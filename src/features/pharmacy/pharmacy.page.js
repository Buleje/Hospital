// src/features/pharmacy/pharmacy.page.js

import {
  getPatients,
  getSelectedPatientKey,
  getPatientByKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const PHARMACY_ORDERS_KEY = "pharmacyOrders";
const PHARMACY_INVENTORY_KEY = "pharmacyInventory";

export function renderPharmacyPage(container) {
  container.innerHTML = `
    <section class="page page--pharmacy">
      <header class="page-header">
        <div>
          <h1 class="page-title">Farmacia</h1>
          <p class="page-subtitle">
            Gestión de prescripciones, estados de dispensación y detalle de medicamentos, vinculados al maestro de pacientes e inventario de farmacia.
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
            class="btn btn--ghost"
            type="button"
            data-action="go-pharmacy-inventory"
          >
            Inventario de farmacia
          </button>
          <button
            class="btn btn--primary"
            data-action="go-admissions"
          >
            Crear admisión para prescripción
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <!-- LISTADO DE PRESCRIPCIONES -->
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Prescripciones en cola</h2>
              <p class="card__subtitle">
                Filtra por fecha, servicio, estado, paciente o medicamento. Selecciona una prescripción para ver el detalle.
              </p>
            </div>
          </header>

          <div class="pharmacy-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Fecha</span>
                <input
                  type="date"
                  class="app-input"
                  data-ph-date
                />
              </label>

              <label class="form-field">
                <span>Servicio</span>
                <select
                  class="app-input"
                  data-ph-service
                >
                  <option value="">Todos</option>
                  <option>Medicina interna</option>
                  <option>Cirugía</option>
                  <option>Pediatría</option>
                  <option>Ginecología</option>
                  <option>Emergencia</option>
                  <option>UCI</option>
                  <option>Consulta externa</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado</span>
                <select
                  class="app-input"
                  data-ph-status
                >
                  <option value="">Todos</option>
                  <option>Pendiente</option>
                  <option>En preparación</option>
                  <option>Dispensado</option>
                  <option>Anulado</option>
                </select>
              </label>

              <label class="form-field">
                <span>Pacientes</span>
                <div style="display:flex; align-items:center; gap:0.35rem;">
                  <input
                    type="checkbox"
                    data-ph-selected-patient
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
                  placeholder="Paciente, Rx, medicamento, médico..."
                  data-ph-search
                />
              </label>
            </div>
          </div>

          <div class="pharmacy-actions">
            <button
              class="btn btn--primary btn--sm"
              data-action="ph-preparing"
            >
              Marcar como "En preparación"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="ph-dispensed"
            >
              Marcar como "Dispensado"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="ph-cancel"
            >
              Marcar como "Anulado"
            </button>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Medicamento principal</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-ph-body></tbody>
            </table>
          </div>
        </article>

        <!-- DETALLE + NUEVA PRESCRIPCIÓN -->
        <article class="card pharmacy-detail">
          <header class="card__header">
            <div>
              <h2 class="card__title">Prescripción seleccionada</h2>
              <p class="card__subtitle">
                Información del paciente, datos de la receta y medicamentos indicados, con estado de stock en inventario.
              </p>
            </div>
          </header>

          <div class="pharmacy-detail__content" data-ph-detail></div>

          <div class="card__divider"></div>

          <header class="card__header">
            <div>
              <h2 class="card__title">Nueva prescripción de farmacia</h2>
              <p class="card__subtitle">
                Registra una nueva prescripción. Si vienes desde "Pacientes", "Emergencias" o "Citas", se rellenan los datos básicos del paciente. Puedes buscar el medicamento en el inventario de farmacia.
              </p>
            </div>
          </header>

          <div class="pharmacy-form__content">
            <form class="pharmacy-form">
              <div class="form-row">
                <label class="form-field">
                  <span>Fecha</span>
                  <input
                    type="date"
                    class="app-input"
                    name="fecha"
                    required
                  />
                </label>
                <label class="form-field">
                  <span>Hora</span>
                  <input
                    type="time"
                    class="app-input"
                    name="hora"
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Paciente</span>
                  <input
                    type="text"
                    class="app-input"
                    name="paciente"
                    placeholder="Apellidos, Nombres"
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>N.º Historia clínica</span>
                  <input
                    type="text"
                    class="app-input"
                    name="historia"
                  />
                </label>
                <label class="form-field">
                  <span>DNI</span>
                  <input
                    type="text"
                    class="app-input"
                    name="dni"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Servicio tratante</span>
                  <select
                    class="app-input"
                    name="servicio"
                  >
                    <option value="">Seleccionar</option>
                    <option>Medicina interna</option>
                    <option>Cirugía</option>
                    <option>Pediatría</option>
                    <option>Ginecología</option>
                    <option>UCI</option>
                    <option>Emergencia</option>
                    <option>Consulta externa</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Médico prescriptor</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medico"
                    placeholder="Apellidos y nombres"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Prioridad</span>
                  <select
                    class="app-input"
                    name="prioridad"
                  >
                    <option>Normal</option>
                    <option>Urgente</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Tipo de prescripción</span>
                  <select
                    class="app-input"
                    name="tipo"
                  >
                    <option>Ambulatoria</option>
                    <option>Hospitalización</option>
                    <option>Postoperatoria</option>
                    <option>Emergencia</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Ubicación de dispensación</span>
                  <input
                    type="text"
                    class="app-input"
                    name="ubicacion"
                    placeholder="Farmacia principal, hospitalización, UCI..."
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Medicamento principal</span>
                  <div class="pharmacy-med-search">
                    <input
                      type="text"
                      class="app-input"
                      name="medNombre"
                      data-ph-med-name
                      placeholder="Ej: Metformina 850 mg"
                      required
                    />
                    <button
                      type="button"
                      class="btn btn--ghost btn--sm"
                      data-action="ph-inv-search"
                    >
                      Buscar en inventario
                    </button>
                    <button
                      type="button"
                      class="btn btn--ghost btn--sm"
                      data-action="go-pharmacy-inventory"
                    >
                      Inventario
                    </button>
                  </div>
                </label>
              </div>

              <div
                class="pharmacy-inventory-hints"
                data-ph-inv-results
              ></div>

              <div class="form-row">
                <label class="form-field">
                  <span>Dosis</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medDosis"
                    placeholder="1 tableta, 1 ampolla..."
                  />
                </label>
                <label class="form-field">
                  <span>Frecuencia</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medFrecuencia"
                    placeholder="Cada 8 h, cada 12 h..."
                  />
                </label>
                <label class="form-field">
                  <span>Duración</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medDuracion"
                    placeholder="3 días, 7 días..."
                  />
                </label>
                <label class="form-field">
                  <span>Vía</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medVia"
                    placeholder="Oral, IV, IM..."
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Notas / advertencias</span>
                  <textarea
                    class="app-input"
                    name="notas"
                    rows="2"
                    placeholder="Advertencias, verificar alergias, instrucciones al paciente..."
                  ></textarea>
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="ph-clear-form"
                >
                  Limpiar
                </button>
                <button
                  type="submit"
                  class="btn btn--primary"
                >
                  Registrar prescripción
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </section>
  `;

  initPharmacyPage(container);
}

function initPharmacyPage(container) {
  const tbody = container.querySelector("[data-ph-body]");
  const searchInput = container.querySelector("[data-ph-search]");
  const dateInput = container.querySelector("[data-ph-date]");
  const serviceSelect = container.querySelector("[data-ph-service]");
  const statusSelect = container.querySelector("[data-ph-status]");
  const onlyPatientCheckbox = container.querySelector(
    "[data-ph-selected-patient]"
  );
  const detailCard = container.querySelector("[data-ph-detail]");

  const preparingBtn = container.querySelector("[data-action='ph-preparing']");
  const dispensedBtn = container.querySelector("[data-action='ph-dispensed']");
  const cancelBtn = container.querySelector("[data-action='ph-cancel']");

  const headerAdmissionsBtn = container.querySelector(
    ".page-header__actions [data-action='go-admissions']"
  );

  const form = container.querySelector(".pharmacy-form");

  const invResultsBox = container.querySelector("[data-ph-inv-results]");
  const invSearchBtn = container.querySelector("[data-action='ph-inv-search']");

  if (
    !tbody ||
    !searchInput ||
    !dateInput ||
    !serviceSelect ||
    !statusSelect ||
    !detailCard ||
    !form
  ) {
    return;
  }

  let orders = loadPharmacyOrdersFromStorage();
  if (!Array.isArray(orders)) orders = [];
  orders = attachPatientKeys(orders);

  let inventory = loadPharmacyInventoryFromStorage();

  const initialSelectedPatientKey = getSelectedPatientKey();
  let currentPatientKey = initialSelectedPatientKey || null;

  let filtered = [...orders];
  let selectedId = null;

  if (currentPatientKey) {
    const byPk = orders.find((o) => o.pacienteKey === currentPatientKey);
    if (byPk) {
      selectedId = byPk.id;
    }
  }
  if (!selectedId && filtered[0]) {
    selectedId = filtered[0].id;
  }

  const formFecha = form.querySelector("input[name='fecha']");
  const formHora = form.querySelector("input[name='hora']");
  const formPaciente = form.querySelector("input[name='paciente']");
  const formHistoria = form.querySelector("input[name='historia']");
  const formDni = form.querySelector("input[name='dni']");
  const formServicio = form.querySelector("select[name='servicio']");
  const formMedico = form.querySelector("input[name='medico']");
  const formPrioridad = form.querySelector("select[name='prioridad']");
  const formTipo = form.querySelector("select[name='tipo']");
  const formUbicacion = form.querySelector("input[name='ubicacion']");
  const formMedNombre = form.querySelector("input[name='medNombre']");
  const formMedDosis = form.querySelector("input[name='medDosis']");
  const formMedFrecuencia = form.querySelector("input[name='medFrecuencia']");
  const formMedDuracion = form.querySelector("input[name='medDuracion']");
  const formMedVia = form.querySelector("input[name='medVia']");
  const formNotas = form.querySelector("textarea[name='notas']");
  const clearFormBtn = form.querySelector("[data-action='ph-clear-form']");
  const medNameInput =
    form.querySelector("[data-ph-med-name]") || formMedNombre;

  let selectedInventoryProduct = null;

  function setFormDefaults() {
    if (formFecha) formFecha.value = todayIso();
    if (formHora) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      formHora.value = `${hh}:${mm}`;
    }
    if (formPrioridad && !formPrioridad.value) formPrioridad.value = "Normal";
    if (formTipo && !formTipo.value) formTipo.value = "Ambulatoria";
    if (formUbicacion && !formUbicacion.value) {
      formUbicacion.value = "Farmacia principal";
    }
  }

  function prefFillFromPatientContext() {
    const p = currentPatientKey ? getPatientByKey(currentPatientKey) : null;
    if (!p) return;

    if (formPaciente && !formPaciente.value) {
      formPaciente.value = p.nombre || "";
    }
    if (formHistoria && !formHistoria.value) {
      formHistoria.value = p.historia || "";
    }
    if (formDni && !formDni.value) {
      formDni.value = p.dni || "";
    }
    if (formServicio && !formServicio.value && p.servicio) {
      formServicio.value = p.servicio;
    }
  }

  setFormDefaults();
  prefFillFromPatientContext();

  if (clearFormBtn) {
    clearFormBtn.addEventListener("click", () => {
      form.reset();
      selectedInventoryProduct = null;
      if (invResultsBox) invResultsBox.innerHTML = "";
      setFormDefaults();
      prefFillFromPatientContext();
    });
  }

  if (headerAdmissionsBtn) {
    headerAdmissionsBtn.addEventListener("click", () => {
      if (!selectedId) return;
      const ord = orders.find((o) => o.id === selectedId);
      if (!ord) return;

      const pk =
        ord.pacienteKey ||
        findPacienteKeyByData(ord.dni, ord.historia, ord.paciente);

      if (pk) {
        setSelectedPatientKey(pk);
      }
    });
  }

  function renderInventoryHints(termRaw) {
    if (!invResultsBox) return;

    invResultsBox.innerHTML = "";
    inventory = loadPharmacyInventoryFromStorage();

    if (!inventory.length) {
      invResultsBox.innerHTML = `
        <div class="ph-inv-hints__empty">
          No hay productos registrados en el inventario de farmacia.
        </div>
      `;
      return;
    }

    const term = String(termRaw || "").trim();
    if (!term) {
      invResultsBox.innerHTML = `
        <div class="ph-inv-hints__empty">
          Escribe el nombre del medicamento y presiona "Buscar en inventario".
        </div>
      `;
      return;
    }

    const tNorm = normalize(term);
    const matches = inventory
      .filter((prod) => {
        const name = getInventoryName(prod);
        const code = String(prod.codigo || prod.code || "").trim();
        return (
          normalize(name).includes(tNorm) ||
          (code && normalize(code).includes(tNorm))
        );
      })
      .slice(0, 15);

    if (!matches.length) {
      invResultsBox.innerHTML = `
        <div class="ph-inv-hints__empty">
          No se encontraron medicamentos en inventario que coincidan con "${term}".
        </div>
      `;
      return;
    }

    const listHtml = matches
      .map((prod, idx) => {
        const name = getInventoryName(prod);
        const form = getInventoryForm(prod);
        const stock = getInventoryStock(prod);
        const minStock = getInventoryMinStock(prod);
        const price = getInventoryPrice(prod);

        const stockLabel =
          stock === null
            ? "Sin dato"
            : `${stock} ${(
                prod.unidad ||
                prod.unidadMedida ||
                ""
              ).trim()}`.trim();

        let stockClass = "ph-inv-tag--none";
        if (stock !== null) {
          if (stock <= (minStock || 0)) {
            stockClass = "ph-inv-tag--low";
          } else {
            stockClass = "ph-inv-tag--ok";
          }
        }

        const codeLabel = prod.codigo || prod.code || "";

        return `
          <div class="ph-inv-item" data-ph-inv-index="${idx}">
            <div class="ph-inv-item__main">
              <div class="ph-inv-item__name">${name}</div>
              <div class="ph-inv-item__meta">
                ${
                  form
                    ? `<span class="ph-inv-item__meta-pill">${form}</span>`
                    : ""
                }
                ${
                  codeLabel
                    ? `<span class="ph-inv-item__meta-pill">Código: ${codeLabel}</span>`
                    : ""
                }
              </div>
            </div>
            <div class="ph-inv-item__right">
              <div class="ph-inv-item__stock">
                <span class="ph-inv-tag ${stockClass}">
                  Stock: ${stockLabel}
                </span>
                ${
                  price !== null
                    ? `<span class="ph-inv-price">S/ ${price.toFixed(2)}</span>`
                    : ""
                }
              </div>
              <button
                type="button"
                class="btn btn--ghost btn--sm"
                data-ph-inv-use="${idx}"
              >
                Usar
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    invResultsBox.innerHTML = `
      <div class="ph-inv-list">
        ${listHtml}
      </div>
    `;

    if (invResultsBox) {
      invResultsBox.querySelectorAll("[data-ph-inv-use]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-ph-inv-use") || "0");
          const prod = matches[idx];
          if (!prod) return;

          selectedInventoryProduct = prod;

          if (medNameInput) medNameInput.value = getInventoryName(prod);
          if (formMedVia && !formMedVia.value && prod.via) {
            formMedVia.value = prod.via;
          }
          if (formMedDosis && !formMedDosis.value && prod.dosis) {
            formMedDosis.value = prod.dosis;
          }
          if (
            formMedFrecuencia &&
            !formMedFrecuencia.value &&
            prod.frecuencia
          ) {
            formMedFrecuencia.value = prod.frecuencia;
          }

          invResultsBox.innerHTML = `
              <div class="ph-inv-hints__selected">
                Medicamento seleccionado desde inventario: <strong>${getInventoryName(
                  prod
                )}</strong>
              </div>
            `;
        });
      });
    }
  }

  function applyFilters() {
    const term = normalize(searchInput.value);
    const dateFilter = (dateInput.value || "").trim();
    const serviceFilter = (serviceSelect.value || "").trim();
    const statusFilter = (statusSelect.value || "").trim();
    const onlySelected = !!(onlyPatientCheckbox && onlyPatientCheckbox.checked);

    filtered = orders.filter((o) => {
      const matchesTerm =
        !term ||
        normalize(o.paciente).includes(term) ||
        normalize(o.dni).includes(term) ||
        normalize(o.historia).includes(term) ||
        normalize(o.rx).includes(term) ||
        normalize(o.medico).includes(term) ||
        (o.meds || []).some((m) => normalize(m.nombre).includes(term));

      const matchesDate = !dateFilter || o.fecha === dateFilter;

      const matchesService =
        !serviceFilter ||
        (o.servicio || "").toLowerCase() === serviceFilter.toLowerCase();

      const matchesStatus =
        !statusFilter ||
        (o.estado || "").toLowerCase() === statusFilter.toLowerCase();

      let matchesPatient = true;
      if (onlySelected) {
        if (!currentPatientKey) {
          matchesPatient = false;
        } else {
          const pk =
            o.pacienteKey ||
            findPacienteKeyByData(o.dni, o.historia, o.paciente);
          matchesPatient = pk === currentPatientKey;
        }
      }

      return (
        matchesTerm &&
        matchesDate &&
        matchesService &&
        matchesStatus &&
        matchesPatient
      );
    });

    if (!filtered.some((o) => o.id === selectedId)) {
      if (currentPatientKey) {
        const fromContext = filtered.find(
          (o) => o.pacienteKey === currentPatientKey
        );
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
  }

  function renderRows() {
    tbody.innerHTML = "";

    if (!filtered.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="5" style="text-align:center; font-size:12px; color:#6b7280;">
          No se encontraron prescripciones con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((o) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(o.id);

      if (o.id === selectedId) {
        tr.classList.add("table-row--selected");
      }

      const medPrincipal = o.meds && o.meds[0] ? o.meds[0].nombre : "—";

      const pk =
        o.pacienteKey || findPacienteKeyByData(o.dni, o.historia, o.paciente);
      const patient = pk ? getPatientByKey(pk) : null;
      const estadoClinico = patient ? patient.estado || "" : "";
      const esHosp = isHospitalizedState(estadoClinico);

      tr.innerHTML = `
        <td>${o.hora || "—"}</td>
        <td>
          ${o.paciente || "—"}
          ${
            esHosp
              ? `<span style="display:inline-block; margin-left:4px; font-size:10px; padding:2px 6px; border-radius:999px; background:#fee2e2; color:#b91c1c;">
                   Hosp.
                 </span>`
              : ""
          }
        </td>
        <td>${medPrincipal}</td>
        <td>${o.servicio || "—"}</td>
        <td>
          <span class="badge badge--status ${badgeClassForPharmacyStatus(
            o.estado
          )}">
            ${o.estado || "Sin estado"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedId = o.id;

        const newKey =
          o.pacienteKey || findPacienteKeyByData(o.dni, o.historia, o.paciente);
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
    const o =
      filtered.find((ord) => ord.id === selectedId) ||
      filtered[0] ||
      orders[0] ||
      null;

    if (!o) {
      detailCard.innerHTML = `
        <div class="pharmacy-detail__empty">
          No hay información de prescripción para mostrar.
        </div>
      `;
      return;
    }

    let patientKey =
      o.pacienteKey ||
      findPacienteKeyByData(o.dni, o.historia, o.paciente) ||
      null;

    if (patientKey && !o.pacienteKey) {
      o.pacienteKey = patientKey;
      savePharmacyOrdersToStorage(orders);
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
    const telefono = (patient && patient.telefono) || o.telefono || "—";
    const ubicacionPaciente = patient
      ? [patient.distrito, patient.provincia, patient.departamento]
          .filter(Boolean)
          .join(", ") || "—"
      : "—";
    const servicioPaciente = patient
      ? patient.servicio || "Sin servicio asignado"
      : o.servicio || "Sin servicio";

    const esHosp = isHospitalizedState(estadoClinico);

    const medPrincipal = o.meds && o.meds[0] ? o.meds[0] : null;

    inventory = loadPharmacyInventoryFromStorage();

    detailCard.innerHTML = `
      <div class="pharmacy-detail__header">
        <div class="pharmacy-detail__avatar">
          ${getInitials(o.paciente)}
        </div>
        <div class="pharmacy-detail__main">
          <h2 class="pharmacy-detail__title">Rx ${o.rx || "—"}</h2>
          <div class="pharmacy-detail__meta">
            <span>Paciente <strong>${o.paciente || "—"}</strong></span>
            <span>H. Clínica <strong>${o.historia || "—"}</strong></span>
            <span>DNI <strong>${o.dni || "—"}</strong></span>
          </div>
          <div class="pharmacy-detail__chips">
            <span class="chip">
              ${formatDateLabel(o.fecha)} • ${o.hora || "—"}
            </span>
            <span class="chip chip--soft">
              Servicio: ${o.servicio || "—"}
            </span>
            <span class="chip">
              Tipo: ${o.tipo || "—"}
            </span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Paciente (maestro)</h3>
        <div class="pharmacy-detail__grid">
          <div>
            <span class="pharmacy-detail__label">Estado clínico</span>
            <span class="pharmacy-detail__value">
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
            <span class="pharmacy-detail__label">Edad / Sexo</span>
            <span class="pharmacy-detail__value">${edadLabel} • ${sexoLabel}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Teléfono</span>
            <span class="pharmacy-detail__value">${telefono}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Servicio actual</span>
            <span class="pharmacy-detail__value">${servicioPaciente}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Ubicación del paciente</span>
            <span class="pharmacy-detail__value">${ubicacionPaciente}</span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Datos de dispensación</h3>
        <div class="pharmacy-detail__grid">
          <div>
            <span class="pharmacy-detail__label">Ubicación de dispensación</span>
            <span class="pharmacy-detail__value">${o.ubicacion || "—"}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Médico prescriptor</span>
            <span class="pharmacy-detail__value">${o.medico || "—"}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Prioridad</span>
            <span class="pharmacy-detail__value">${
              o.prioridad || "Normal"
            }</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Estado actual</span>
            <span class="pharmacy-detail__value">
              <span class="badge badge--status ${badgeClassForPharmacyStatus(
                o.estado
              )}">
                ${o.estado || "Sin estado"}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Medicamentos de la receta</h3>
        <div class="pharmacy-detail__meds-wrapper">
          <table class="table pharmacy-detail__meds-table">
            <thead>
              <tr>
                <th>Medicamento</th>
                <th>Dosis</th>
                <th>Frecuencia</th>
                <th>Duración</th>
                <th>Vía</th>
                <th>Estado</th>
                <th>Inventario</th>
              </tr>
            </thead>
            <tbody>
              ${(o.meds || [])
                .map((m) => {
                  const invItem = findInventoryItemForMedication(m, inventory);
                  const stockValue =
                    invItem != null ? getInventoryStock(invItem) : null;
                  const minValue =
                    invItem != null ? getInventoryMinStock(invItem) : null;
                  const stockLabel =
                    stockValue == null ? "Sin dato" : String(stockValue);
                  let stockClass = "ph-inv-tag--none";
                  if (stockValue != null) {
                    if (stockValue <= (minValue || 0)) {
                      stockClass = "ph-inv-tag--low";
                    } else {
                      stockClass = "ph-inv-tag--ok";
                    }
                  }
                  const price =
                    invItem != null ? getInventoryPrice(invItem) : null;
                  const priceLabel =
                    price != null ? ` • S/ ${price.toFixed(2)}` : "";

                  return `
                    <tr>
                      <td>${m.nombre || "—"}</td>
                      <td>${m.dosis || "—"}</td>
                      <td>${m.frecuencia || "—"}</td>
                      <td>${m.duracion || "—"}</td>
                      <td>${m.via || "—"}</td>
                      <td>${m.estado || "—"}</td>
                      <td>
                        <span class="ph-inv-tag ${stockClass}">
                          Stock: ${stockLabel}${priceLabel}
                        </span>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Notas / advertencias</h3>
        <div class="pharmacy-detail__grid pharmacy-detail__grid--single">
          <div>
            <span class="pharmacy-detail__label">Notas de farmacia</span>
            <span class="pharmacy-detail__value">
              ${o.notas || "Sin notas registradas."}
            </span>
          </div>
        </div>
      </div>

      ${
        medPrincipal
          ? `
      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Resumen del medicamento principal</h3>
        <div class="pharmacy-detail__grid pharmacy-detail__grid--single">
          <div>
            <span class="pharmacy-detail__label">Medicamento</span>
            <span class="pharmacy-detail__value">
              ${medPrincipal.nombre || "—"}
            </span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Esquema</span>
            <span class="pharmacy-detail__value">
              ${medPrincipal.dosis || "Según orden"}, ${
              medPrincipal.frecuencia || "Según orden"
            }, ${medPrincipal.duracion || "Según orden"}
            </span>
          </div>
        </div>
      </div>
      `
          : ""
      }

      <div class="pharmacy-detail__section pharmacy-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-patients"
          data-role="ph-open-patient"
        >
          Ver ficha del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-appointments"
          data-role="ph-open-appointments"
        >
          Ver / agendar citas
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-emergency"
          data-role="ph-open-emergency"
        >
          Ver en emergencias
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-lab"
          data-role="ph-open-lab"
        >
          Ver órdenes de laboratorio
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-billing"
          data-role="ph-open-billing"
        >
          Ver facturación
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-pharmacy-inventory"
        >
          Ver inventario de farmacia
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="ph-copy-info"
        >
          Copiar resumen de Rx
        </button>
      </div>
    `;

    wireDetailActions(
      detailCard,
      patientKey,
      o,
      patient,
      estadoClinico,
      telefono,
      servicioPaciente,
      ubicacionPaciente
    );
  }

  function wireDetailActions(
    detailCard,
    patientKey,
    rx,
    patient,
    estadoClinico,
    telefono,
    servicioPaciente,
    ubicacionPaciente
  ) {
    const rolesNav = [
      "ph-open-patient",
      "ph-open-appointments",
      "ph-open-emergency",
      "ph-open-lab",
      "ph-open-billing",
    ];

    rolesNav.forEach((role) => {
      const btn = detailCard.querySelector(`[data-role='${role}']`);
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (!patientKey) return;
        setSelectedPatientKey(patientKey);
      });
    });

    const copyBtn = detailCard.querySelector("[data-role='ph-copy-info']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const lines = [
          `Rx: ${rx.rx || ""}`,
          `Paciente: ${rx.paciente || ""}`,
          `H. Clínica: ${rx.historia || ""}`,
          `DNI: ${rx.dni || ""}`,
          `Estado clínico: ${estadoClinico}`,
          `Fecha / hora: ${rx.fecha || ""} ${rx.hora || ""}`,
          `Servicio: ${rx.servicio || ""}`,
          `Tipo de prescripción: ${rx.tipo || ""}`,
          `Ubicación de dispensación: ${rx.ubicacion || ""}`,
          `Prioridad: ${rx.prioridad || ""}`,
          `Estado farmacia: ${rx.estado || ""}`,
          `Teléfono paciente: ${telefono || ""}`,
          `Ubicación paciente: ${ubicacionPaciente || ""}`,
          `Notas: ${rx.notas || ""}`,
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

  function markPreparing() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "En preparación";
    (o.meds || []).forEach((m) => {
      if (!m.estado || m.estado === "Pendiente") {
        m.estado = "En preparación";
      }
    });
    savePharmacyOrdersToStorage(orders);
    applyFilters();
  }

  function markDispensed() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "Dispensado";
    (o.meds || []).forEach((m) => {
      if (m.estado !== "Anulado") {
        m.estado = "Dispensado";
      }
    });
    savePharmacyOrdersToStorage(orders);
    applyFilters();
  }

  function markCancelled() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "Anulado";
    (o.meds || []).forEach((m) => {
      m.estado = "Anulado";
    });
    savePharmacyOrdersToStorage(orders);
    applyFilters();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const fecha = (data.get("fecha") || "").toString().trim();
    const hora = (data.get("hora") || "").toString().trim();
    const pacienteNombre = (data.get("paciente") || "").toString().trim();
    const historia = (data.get("historia") || "").toString().trim();
    const dni = (data.get("dni") || "").toString().trim();
    const servicio = (data.get("servicio") || "").toString().trim();
    const medico = (data.get("medico") || "").toString().trim();
    const prioridad =
      (data.get("prioridad") || "").toString().trim() || "Normal";
    const tipo = (data.get("tipo") || "").toString().trim() || "Ambulatoria";
    const ubicacion =
      (data.get("ubicacion") || "").toString().trim() || "Farmacia principal";
    const medNombre = (data.get("medNombre") || "").toString().trim();
    const medDosis = (data.get("medDosis") || "").toString().trim();
    const medFrecuencia = (data.get("medFrecuencia") || "").toString().trim();
    const medDuracion = (data.get("medDuracion") || "").toString().trim();
    const medVia = (data.get("medVia") || "").toString().trim();
    const notas = (data.get("notas") || "").toString().trim();

    if (!fecha || !hora || !pacienteNombre || !medNombre) return;

    let pacienteKey =
      currentPatientKey ||
      findPacienteKeyByData(dni, historia, pacienteNombre) ||
      null;

    let telefono = "";
    if (pacienteKey) {
      const p = getPatientByKey(pacienteKey);
      if (p && p.telefono) telefono = p.telefono;
      currentPatientKey = pacienteKey;
      setSelectedPatientKey(pacienteKey);
    }

    const llegadaIso = buildIsoDateTime(fecha, hora);

    const rxNumber = generateRxNumber(orders, fecha);

    const nuevaOrden = {
      id: Date.now(),
      rx: rxNumber,
      fecha,
      hora,
      llegada: llegadaIso,
      paciente: pacienteNombre,
      historia,
      dni,
      servicio,
      medico,
      prioridad,
      tipo,
      ubicacion,
      estado: "Pendiente",
      notas: notas || null,
      meds: [
        {
          nombre: medNombre,
          dosis: medDosis || "Según orden",
          frecuencia: medFrecuencia || "Según orden",
          duracion: medDuracion || "Según orden",
          via: medVia || "Sin especificar",
          estado: "Pendiente",
          inventoryId:
            selectedInventoryProduct && selectedInventoryProduct.id != null
              ? selectedInventoryProduct.id
              : null,
          inventoryCode:
            selectedInventoryProduct &&
            (selectedInventoryProduct.codigo || selectedInventoryProduct.code)
              ? selectedInventoryProduct.codigo || selectedInventoryProduct.code
              : null,
        },
      ],
      pacienteKey,
      telefono,
    };

    orders.push(nuevaOrden);
    savePharmacyOrdersToStorage(orders);

    selectedId = nuevaOrden.id;
    applyFilters();

    form.reset();
    selectedInventoryProduct = null;
    if (invResultsBox) invResultsBox.innerHTML = "";
    setFormDefaults();
    prefFillFromPatientContext();
  });

  searchInput.addEventListener("input", () => applyFilters());
  dateInput.addEventListener("change", () => applyFilters());
  serviceSelect.addEventListener("change", () => applyFilters());
  statusSelect.addEventListener("change", () => applyFilters());
  if (onlyPatientCheckbox) {
    onlyPatientCheckbox.addEventListener("change", () => applyFilters());
  }

  if (preparingBtn) {
    preparingBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markPreparing();
    });
  }

  if (dispensedBtn) {
    dispensedBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markDispensed();
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markCancelled();
    });
  }

  if (medNameInput && invResultsBox) {
    medNameInput.addEventListener("input", () => {
      const value = medNameInput.value || "";
      if (value.trim().length >= 3) {
        renderInventoryHints(value);
      } else {
        invResultsBox.innerHTML = "";
      }
    });
  }

  if (invSearchBtn) {
    invSearchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const value = medNameInput ? medNameInput.value : "";
      renderInventoryHints(value);
    });
  }

  applyFilters();
}

/* STORAGE FARMACIA */

function loadPharmacyOrdersFromStorage() {
  try {
    const raw = window.localStorage.getItem(PHARMACY_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function savePharmacyOrdersToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(PHARMACY_ORDERS_KEY, payload);
  } catch (_) {}
}

function attachPatientKeys(orders) {
  if (!Array.isArray(orders) || !orders.length) return [];
  const copy = orders.map((o) => ({ ...o }));
  copy.forEach((o) => {
    if (!o.pacienteKey) {
      const key = findPacienteKeyByData(o.dni, o.historia, o.paciente);
      if (key) o.pacienteKey = key;
    }
  });
  return copy;
}

/* INVENTARIO FARMACIA */

function loadPharmacyInventoryFromStorage() {
  try {
    const raw = window.localStorage.getItem(PHARMACY_INVENTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function getInventoryName(prod) {
  return (
    prod.nombre ||
    prod.nombreComercial ||
    prod.producto ||
    prod.descripcion ||
    prod.nombreGenerico ||
    prod.name ||
    "Sin nombre"
  );
}

function getInventoryForm(prod) {
  return (
    prod.formaFarmaceutica || prod.forma || prod.presentacion || prod.via || ""
  );
}

function getInventoryStock(prod) {
  if (typeof prod.stockActual === "number") return prod.stockActual;
  if (typeof prod.stock === "number") return prod.stock;
  if (typeof prod.cantidad === "number") return prod.cantidad;
  return null;
}

function getInventoryMinStock(prod) {
  if (typeof prod.stockMinimo === "number") return prod.stockMinimo;
  if (typeof prod.minStock === "number") return prod.minStock;
  return null;
}

function getInventoryPrice(prod) {
  if (typeof prod.precioVenta === "number") return prod.precioVenta;
  if (typeof prod.precio === "number") return prod.precio;
  if (typeof prod.price === "number") return prod.price;
  return null;
}

function findInventoryItemForMedication(med, inventoryList) {
  if (!inventoryList || !inventoryList.length || !med) return null;

  const id = med.inventoryId;
  if (id != null) {
    const byId = inventoryList.find((p) => p.id === id);
    if (byId) return byId;
  }

  const code = med.inventoryCode || med.codigo || med.code;
  if (code) {
    const codeNorm = String(code).trim().toLowerCase();
    const byCode =
      inventoryList.find(
        (p) =>
          String(p.codigo || p.code || "")
            .trim()
            .toLowerCase() === codeNorm
      ) || null;
    if (byCode) return byCode;
  }

  const term = normalize(med.nombre || "");
  if (!term) return null;

  return (
    inventoryList.find((p) => normalize(getInventoryName(p)) === term) ||
    inventoryList.find((p) => normalize(getInventoryName(p)).includes(term))
  );
}

/* HELPERS COMPARTIDOS */

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function badgeClassForPharmacyStatus(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("pendiente")) return "badge--status-yellow";
  if (e.includes("preparación") || e.includes("preparacion")) {
    return "badge--status-blue";
  }
  if (e.includes("dispensado")) return "badge--status-green";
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
  if (!parts.length) return "PH";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "—";
  const [year, month, day] = isoDate.split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function getSexoLabel(sexoRaw) {
  const s = String(sexoRaw || "").toLowerCase();
  if (!s) return "Sin dato";
  if (s.startsWith("f")) return "Femenino";
  if (s.startsWith("m")) return "Masculino";
  return "Sin dato";
}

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

function generateRxNumber(list, fechaIso) {
  const prefix = fechaIso ? fechaIso.replace(/-/g, "") : "GEN";
  const count = list.filter((o) => o.fecha === fechaIso).length + 1;
  const padded = String(count).padStart(3, "0");
  return `RX-${prefix}-${padded}`;
}
