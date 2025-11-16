// src/features/lab/lab.page.js

import {
  getPatients,
  getSelectedPatientKey,
  getPatientByKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const LAB_ORDERS_KEY = "labOrders";

export function renderLabPage(container) {
  container.innerHTML = `
    <section class="page page--lab">
      <header class="page-header">
        <div>
          <h1 class="page-title">Laboratorio</h1>
          <p class="page-subtitle">
            Órdenes de laboratorio, estado de procesamiento y resultados, vinculados al maestro de pacientes.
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
            Crear admisión para toma de muestra
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <!-- LISTA DE ÓRDENES -->
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Órdenes de laboratorio</h2>
              <p class="card__subtitle">
                Filtra por fecha, área, estado o paciente. Selecciona una orden para ver su detalle.
              </p>
            </div>
          </header>

          <div class="lab-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Fecha</span>
                <input
                  type="date"
                  class="app-input"
                  data-lab-date
                />
              </label>

              <label class="form-field">
                <span>Área</span>
                <select
                  class="app-input"
                  data-lab-area
                >
                  <option value="">Todas</option>
                  <option>Hematología</option>
                  <option>Bioquímica</option>
                  <option>Microbiología</option>
                  <option>Gasometría</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado</span>
                <select
                  class="app-input"
                  data-lab-status
                >
                  <option value="">Todos</option>
                  <option>Pendiente</option>
                  <option>En proceso</option>
                  <option>Informado</option>
                  <option>Rechazado</option>
                </select>
              </label>

              <label class="form-field">
                <span>Pacientes</span>
                <div style="display:flex; align-items:center; gap:0.35rem;">
                  <input
                    type="checkbox"
                    data-lab-selected-patient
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
                  placeholder="Paciente, DNI, historia, orden, médico..."
                  data-lab-search
                />
              </label>
            </div>
          </div>

          <div class="lab-actions">
            <button
              class="btn btn--primary btn--sm"
              data-action="lab-start"
            >
              Marcar como "En proceso"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="lab-inform"
            >
              Marcar como "Informado"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="lab-reject"
            >
              Marcar como "Rechazado"
            </button>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Prueba principal</th>
                  <th>Área</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-lab-body></tbody>
            </table>
          </div>
        </article>

        <!-- DETALLE + NUEVA ORDEN -->
        <article class="card lab-detail">
          <header class="card__header">
            <div>
              <h2 class="card__title">Detalle de orden</h2>
              <p class="card__subtitle">
                Información del paciente, datos clínicos y resultados principales.
              </p>
            </div>
          </header>

          <div class="lab-detail__content" data-lab-detail></div>

          <div class="card__divider"></div>

          <header class="card__header">
            <div>
              <h2 class="card__title">Nueva orden de laboratorio</h2>
              <p class="card__subtitle">
                Registra una nueva orden. Si vienes desde "Pacientes" o "Emergencias", se rellenan los datos básicos del paciente.
              </p>
            </div>
          </header>

          <div class="lab-form__content">
            <form class="lab-form">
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
                  <span>Servicio solicitante</span>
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
                  <span>Médico solicitante</span>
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
                  <span>Área</span>
                  <select
                    class="app-input"
                    name="area"
                    required
                  >
                    <option value="">Seleccionar</option>
                    <option>Hematología</option>
                    <option>Bioquímica</option>
                    <option>Microbiología</option>
                    <option>Gasometría</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Tipo de muestra</span>
                  <input
                    type="text"
                    class="app-input"
                    name="muestra"
                    placeholder="Suero, sangre total, orina, etc."
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Prueba principal</span>
                  <input
                    type="text"
                    class="app-input"
                    name="pruebaPrincipal"
                    placeholder="Ej: Hemograma, Glucosa, Creatinina..."
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Unidades</span>
                  <input
                    type="text"
                    class="app-input"
                    name="pruebaUnidades"
                    placeholder="mg/dL, g/dL, %, etc."
                  />
                </label>
                <label class="form-field">
                  <span>Rango de referencia</span>
                  <input
                    type="text"
                    class="app-input"
                    name="pruebaReferencia"
                    placeholder="Ej: 70 – 110"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Notas / datos clínicos</span>
                  <textarea
                    class="app-input"
                    name="interpretacion"
                    rows="2"
                    placeholder="Motivo clínico, sospecha diagnóstica, etc."
                  ></textarea>
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="lab-clear-form"
                >
                  Limpiar
                </button>
                <button
                  type="submit"
                  class="btn btn--primary"
                >
                  Registrar orden
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </section>
  `;

  initLabPage(container);
}

function initLabPage(container) {
  const tbody = container.querySelector("[data-lab-body]");
  const searchInput = container.querySelector("[data-lab-search]");
  const dateInput = container.querySelector("[data-lab-date]");
  const areaSelect = container.querySelector("[data-lab-area]");
  const statusSelect = container.querySelector("[data-lab-status]");
  const onlyPatientCheckbox = container.querySelector(
    "[data-lab-selected-patient]"
  );
  const detailCard = container.querySelector("[data-lab-detail]");

  const startBtn = container.querySelector("[data-action='lab-start']");
  const informBtn = container.querySelector("[data-action='lab-inform']");
  const rejectBtn = container.querySelector("[data-action='lab-reject']");

  const headerAdmissionsBtn = container.querySelector(
    ".page-header__actions [data-action='go-admissions']"
  );

  const form = container.querySelector(".lab-form");

  if (
    !tbody ||
    !searchInput ||
    !dateInput ||
    !areaSelect ||
    !statusSelect ||
    !detailCard ||
    !form
  ) {
    return;
  }

  let orders = loadLabOrdersFromStorage();
  if (!Array.isArray(orders)) orders = [];
  orders = attachPatientKeys(orders);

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

  // FORM CAMPOS
  const formFecha = form.querySelector("input[name='fecha']");
  const formHora = form.querySelector("input[name='hora']");
  const formPaciente = form.querySelector("input[name='paciente']");
  const formHistoria = form.querySelector("input[name='historia']");
  const formDni = form.querySelector("input[name='dni']");
  const formServicio = form.querySelector("select[name='servicio']");
  const formMedico = form.querySelector("input[name='medico']");
  const formPrioridad = form.querySelector("select[name='prioridad']");
  const formArea = form.querySelector("select[name='area']");
  const formMuestra = form.querySelector("input[name='muestra']");
  const formPrueba = form.querySelector("input[name='pruebaPrincipal']");
  const formPruebaUnidades = form.querySelector("input[name='pruebaUnidades']");
  const formPruebaReferencia = form.querySelector(
    "input[name='pruebaReferencia']"
  );
  const formInterpretacion = form.querySelector(
    "textarea[name='interpretacion']"
  );
  const clearFormBtn = form.querySelector("[data-action='lab-clear-form']");

  function setFormDefaults() {
    if (formFecha) formFecha.value = todayIso();
    if (formHora) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      formHora.value = `${hh}:${mm}`;
    }
    if (formPrioridad && !formPrioridad.value) formPrioridad.value = "Normal";
    if (formArea && !formArea.value) formArea.value = "";
  }

  function prefFillFromPatientContext() {
    const p = currentPatientKey ? getPatientByKey(currentPatientKey) : null;
    if (!p) return;
    if (formPaciente) formPaciente.value = p.nombre || "";
    if (formHistoria) formHistoria.value = p.historia || "";
    if (formDni) formDni.value = p.dni || "";
    if (formServicio && !formServicio.value && p.servicio) {
      formServicio.value = p.servicio;
    }
  }

  setFormDefaults();
  prefFillFromPatientContext();

  if (clearFormBtn) {
    clearFormBtn.addEventListener("click", () => {
      form.reset();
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
      // NO hacemos preventDefault: app.js se encarga de navegar a Admisiones.
    });
  }

  function applyFilters() {
    const term = normalize(searchInput.value);
    const dateFilter = (dateInput.value || "").trim();
    const areaFilter = (areaSelect.value || "").trim();
    const statusFilter = (statusSelect.value || "").trim();
    const onlySelected = !!(onlyPatientCheckbox && onlyPatientCheckbox.checked);

    filtered = orders.filter((o) => {
      const matchesTerm =
        !term ||
        normalize(o.paciente).includes(term) ||
        normalize(o.dni).includes(term) ||
        normalize(o.historia).includes(term) ||
        normalize(o.medico).includes(term) ||
        normalize(o.orden).includes(term);

      const matchesDate = !dateFilter || o.fecha === dateFilter;

      const matchesArea =
        !areaFilter ||
        (o.area || "").toLowerCase() === areaFilter.toLowerCase();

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
        matchesArea &&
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
          No se encontraron órdenes con los filtros seleccionados.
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

      const pruebaPrincipal =
        o.pruebas && o.pruebas[0] ? o.pruebas[0].nombre : "—";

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
        <td>${pruebaPrincipal}</td>
        <td>${o.area || "—"}</td>
        <td>
          <span class="badge badge--status ${badgeClassForLabStatus(o.estado)}">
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
        <div class="lab-detail__empty">
          No hay información de orden de laboratorio para mostrar.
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
      saveLabOrdersToStorage(orders);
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

    const pruebaPrincipal = o.pruebas && o.pruebas[0] ? o.pruebas[0] : null;

    detailCard.innerHTML = `
      <div class="lab-detail__header">
        <div class="lab-detail__avatar">
          ${getInitials(o.paciente)}
        </div>
        <div class="lab-detail__main">
          <h2 class="lab-detail__title">Orden ${o.orden || "—"}</h2>
          <div class="lab-detail__meta">
            <span>Paciente <strong>${o.paciente || "—"}</strong></span>
            <span>H. Clínica <strong>${o.historia || "—"}</strong></span>
            <span>DNI <strong>${o.dni || "—"}</strong></span>
          </div>
          <div class="lab-detail__chips">
            <span class="chip">
              ${formatDateLabel(o.fecha)} • ${o.hora || "—"}
            </span>
            <span class="chip chip--soft">
              Área: ${o.area || "—"}
            </span>
            <span class="chip">
              Prioridad: ${o.prioridad || "Normal"}
            </span>
          </div>
        </div>
      </div>

      <div class="lab-detail__section">
        <h3 class="lab-detail__section-title">Paciente (maestro)</h3>
        <div class="lab-detail__grid">
          <div>
            <span class="lab-detail__label">Estado clínico</span>
            <span class="lab-detail__value">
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
            <span class="lab-detail__label">Edad / Sexo</span>
            <span class="lab-detail__value">${edadLabel} • ${sexoLabel}</span>
          </div>
          <div>
            <span class="lab-detail__label">Teléfono</span>
            <span class="lab-detail__value">${telefono}</span>
          </div>
          <div>
            <span class="lab-detail__label">Servicio actual / solicitante</span>
            <span class="lab-detail__value">${servicioPaciente}</span>
          </div>
          <div>
            <span class="lab-detail__label">Ubicación del paciente</span>
            <span class="lab-detail__value">${ubicacionPaciente}</span>
          </div>
        </div>
      </div>

      <div class="lab-detail__section">
        <h3 class="lab-detail__section-title">Datos clínicos de la orden</h3>
        <div class="lab-detail__grid">
          <div>
            <span class="lab-detail__label">Servicio solicitante</span>
            <span class="lab-detail__value">${o.servicio || "—"}</span>
          </div>
          <div>
            <span class="lab-detail__label">Médico solicitante</span>
            <span class="lab-detail__value">${o.medico || "—"}</span>
          </div>
          <div>
            <span class="lab-detail__label">Tipo de muestra</span>
            <span class="lab-detail__value">${o.muestra || "—"}</span>
          </div>
          <div>
            <span class="lab-detail__label">Estado actual</span>
            <span class="lab-detail__value">
              <span class="badge badge--status ${badgeClassForLabStatus(
                o.estado
              )}">
                ${o.estado || "Sin estado"}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="lab-detail__section">
        <h3 class="lab-detail__section-title">Pruebas de la orden</h3>
        <div class="lab-detail__tests-wrapper">
          <table class="table lab-detail__tests-table">
            <thead>
              <tr>
                <th>Prueba</th>
                <th>Resultado</th>
                <th>Unidades</th>
                <th>Rango ref.</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              ${(o.pruebas || [])
                .map((p) => {
                  return `
                    <tr>
                      <td>${p.nombre || "—"}</td>
                      <td>${p.resultado ?? "—"}</td>
                      <td>${p.unidades ?? "—"}</td>
                      <td>${p.referencia ?? "—"}</td>
                      <td>${p.estado || "—"}</td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </div>

      ${
        pruebaPrincipal
          ? `
      <div class="lab-detail__section">
        <h3 class="lab-detail__section-title">Resumen de resultado principal</h3>
        <div class="lab-detail__grid lab-detail__grid--single">
          <div>
            <span class="lab-detail__label">Prueba principal</span>
            <span class="lab-detail__value">
              ${pruebaPrincipal.nombre || "—"}
            </span>
          </div>
          <div>
            <span class="lab-detail__label">Resultado</span>
            <span class="lab-detail__value">
              ${pruebaPrincipal.resultado ?? "Pendiente"}
              ${pruebaPrincipal.unidades ? " " + pruebaPrincipal.unidades : ""}
            </span>
          </div>
          <div>
            <span class="lab-detail__label">Interpretación</span>
            <span class="lab-detail__value">
              ${o.interpretacion ?? "Sin interpretación registrada."}
            </span>
          </div>
        </div>
      </div>
      `
          : ""
      }

      <div class="lab-detail__section lab-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-patients"
          data-role="lab-open-patient"
        >
          Ver ficha del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-appointments"
          data-role="lab-open-appointments"
        >
          Ver / agendar citas
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-emergency"
          data-role="lab-open-emergency"
        >
          Ver en emergencias
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-billing"
          data-role="lab-open-billing"
        >
          Ver facturación
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="lab-copy-info"
        >
          Copiar resumen de orden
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
    orden,
    patient,
    estadoClinico,
    telefono,
    servicioPaciente,
    ubicacionPaciente
  ) {
    const rolesNav = [
      "lab-open-patient",
      "lab-open-appointments",
      "lab-open-emergency",
      "lab-open-billing",
    ];

    rolesNav.forEach((role) => {
      const btn = detailCard.querySelector(`[data-role='${role}']`);
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (!patientKey) return;
        setSelectedPatientKey(patientKey);
      });
    });

    const copyBtn = detailCard.querySelector("[data-role='lab-copy-info']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const lines = [
          `Orden: ${orden.orden || ""}`,
          `Paciente: ${orden.paciente || ""}`,
          `H. Clínica: ${orden.historia || ""}`,
          `DNI: ${orden.dni || ""}`,
          `Estado clínico: ${estadoClinico}`,
          `Fecha / hora: ${orden.fecha || ""} ${orden.hora || ""}`,
          `Área: ${orden.area || ""}`,
          `Prioridad: ${orden.prioridad || ""}`,
          `Servicio solicitante: ${orden.servicio || ""}`,
          `Médico solicitante: ${orden.medico || ""}`,
          `Muestra: ${orden.muestra || ""}`,
          `Estado orden laboratorio: ${orden.estado || ""}`,
          `Teléfono paciente: ${telefono || ""}`,
          `Ubicación paciente: ${ubicacionPaciente || ""}`,
          `Interpretación: ${orden.interpretacion || ""}`,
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

  function markInProcess() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "En proceso";
    saveLabOrdersToStorage(orders);
    applyFilters();
  }

  function markInformed() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "Informado";
    saveLabOrdersToStorage(orders);
    applyFilters();
  }

  function markRejected() {
    if (!selectedId) return;
    const o = orders.find((ord) => ord.id === selectedId);
    if (!o) return;
    o.estado = "Rechazado";
    saveLabOrdersToStorage(orders);
    applyFilters();
  }

  // NUEVA ORDEN DESDE FORM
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
    const area = (data.get("area") || "").toString().trim();
    const muestra = (data.get("muestra") || "").toString().trim();
    const pruebaNombre = (data.get("pruebaPrincipal") || "").toString().trim();
    const pruebaUnidades = (data.get("pruebaUnidades") || "").toString().trim();
    const pruebaReferencia = (data.get("pruebaReferencia") || "")
      .toString()
      .trim();
    const interpretacion = (data.get("interpretacion") || "").toString().trim();

    if (!fecha || !hora || !pacienteNombre || !area || !pruebaNombre) return;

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

    const ordenCorrelativa = generateLabOrderNumber(orders, fecha);

    const nuevaOrden = {
      id: Date.now(),
      orden: ordenCorrelativa,
      fecha,
      hora,
      llegada: llegadaIso,
      paciente: pacienteNombre,
      historia,
      dni,
      servicio,
      medico,
      prioridad,
      area,
      muestra,
      estado: "Pendiente",
      interpretacion: interpretacion || null,
      pruebas: [
        {
          nombre: pruebaNombre,
          resultado: null,
          unidades: pruebaUnidades || null,
          referencia: pruebaReferencia || null,
          estado: "Pendiente",
        },
      ],
      pacienteKey,
      telefono,
    };

    orders.push(nuevaOrden);
    saveLabOrdersToStorage(orders);

    selectedId = nuevaOrden.id;
    applyFilters();

    form.reset();
    setFormDefaults();
    prefFillFromPatientContext();
  });

  // LISTENERS FILTROS Y BOTONES
  searchInput.addEventListener("input", () => applyFilters());
  dateInput.addEventListener("change", () => applyFilters());
  areaSelect.addEventListener("change", () => applyFilters());
  statusSelect.addEventListener("change", () => applyFilters());
  if (onlyPatientCheckbox) {
    onlyPatientCheckbox.addEventListener("change", () => applyFilters());
  }

  if (startBtn) {
    startBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markInProcess();
    });
  }

  if (informBtn) {
    informBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markInformed();
    });
  }

  if (rejectBtn) {
    rejectBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markRejected();
    });
  }

  applyFilters();
}

/* STORAGE LAB */

function loadLabOrdersFromStorage() {
  try {
    const raw = window.localStorage.getItem(LAB_ORDERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveLabOrdersToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(LAB_ORDERS_KEY, payload);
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

/* HELPERS COMPARTIDOS */

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function badgeClassForLabStatus(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("pendiente")) return "badge--status-yellow";
  if (e.includes("proceso")) return "badge--status-blue";
  if (e.includes("informado")) return "badge--status-green";
  if (e.includes("rechazado")) return "badge--status-red";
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
  if (!parts.length) return "LB";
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

function generateLabOrderNumber(list, fechaIso) {
  const prefix = fechaIso ? fechaIso.replace(/-/g, "") : "GEN";
  const count = list.filter((o) => o.fecha === fechaIso).length + 1;
  const padded = String(count).padStart(3, "0");
  return `LAB-${prefix}-${padded}`;
}
