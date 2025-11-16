// src/features/appointments/appointments.page.js

import {
  getPatients,
  getSelectedPatientKey,
  getPatientByKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const APPOINTMENTS_KEY = "appointmentsRecords";

export function renderAppointmentsPage(container) {
  container.innerHTML = `
    <section class="page page--appointments">
      <header class="page-header">
        <div>
          <h1 class="page-title">Citas médicas</h1>
          <p class="page-subtitle">
            Agenda de citas vinculada al maestro de pacientes, con filtros por fecha, servicio, estado y propósito (preventiva, control, hospitalizado).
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
              <h2 class="card__title">Agenda de citas</h2>
              <p class="card__subtitle">
                Filtra por fecha, servicio, estado, propósito o pacientes hospitalizados y selecciona una cita para ver el detalle.
              </p>
            </div>
          </header>

          <div class="appointments-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Fecha</span>
                <input
                  type="date"
                  class="app-input"
                  data-appt-date
                />
              </label>

              <label class="form-field">
                <span>Servicio</span>
                <select
                  class="app-input"
                  data-appt-service
                >
                  <option value="">Todos</option>
                  <option>Medicina interna</option>
                  <option>Cirugía</option>
                  <option>Pediatría</option>
                  <option>Ginecología</option>
                  <option>Emergencia</option>
                  <option>UCI</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado</span>
                <select
                  class="app-input"
                  data-appt-status
                >
                  <option value="">Todos</option>
                  <option>Agendada</option>
                  <option>En curso</option>
                  <option>Atendida</option>
                  <option>Cancelada</option>
                </select>
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Propósito</span>
                <select
                  class="app-input"
                  data-appt-purpose
                >
                  <option value="">Todos</option>
                  <option value="preventiva">Consulta preventiva</option>
                  <option value="control">Control / seguimiento</option>
                  <option value="sintoma">Síntoma o dolencia</option>
                  <option value="otro">Otro</option>
                </select>
              </label>

              <label class="form-field">
                <span>Pacientes</span>
                <div style="display:flex; align-items:center; gap:0.35rem;">
                  <input
                    type="checkbox"
                    data-appt-inpatients-only
                  />
                  <span style="font-size:12px; color:#4b5563;">
                    Solo pacientes hospitalizados
                  </span>
                </div>
              </label>

              <label class="form-field">
                <span>Búsqueda rápida</span>
                <input
                  type="search"
                  class="app-input"
                  placeholder="Paciente, médico, consultorio, historia, DNI..."
                  data-appt-search
                />
              </label>
            </div>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Médico</th>
                  <th>Servicio</th>
                  <th>Propósito</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-appt-body></tbody>
            </table>
          </div>
        </article>

        <article class="card appointment-detail">
          <header class="card__header">
            <div>
              <h2 class="card__title">Detalle de cita</h2>
              <p class="card__subtitle">
                Información de la cita seleccionada y resumen del paciente (incluye estado clínico y si está hospitalizado).
              </p>
            </div>
          </header>

          <div class="appointment-detail__content" data-appointment-detail></div>

          <div class="card__divider"></div>

          <header class="card__header">
            <div>
              <h2 class="card__title">Nueva cita</h2>
              <p class="card__subtitle">
                Agenda citas preventivas, de control o para pacientes ya ingresados. Si vienes desde "Pacientes", se rellena automáticamente.
              </p>
            </div>
          </header>

          <div class="appointment-form__content">
            <form class="appointment-form">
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
                  <span>Servicio</span>
                  <select
                    class="app-input"
                    name="servicio"
                    required
                  >
                    <option value="">Seleccionar</option>
                    <option>Medicina interna</option>
                    <option>Cirugía</option>
                    <option>Pediatría</option>
                    <option>Ginecología</option>
                    <option>Emergencia</option>
                    <option>UCI</option>
                  </select>
                </label>

                <label class="form-field">
                  <span>Tipo de atención</span>
                  <select
                    class="app-input"
                    name="tipo"
                    required
                  >
                    <option>Presencial</option>
                    <option>Teleconsulta</option>
                  </select>
                </label>

                <label class="form-field">
                  <span>Estado de cita</span>
                  <select
                    class="app-input"
                    name="estado"
                    required
                  >
                    <option>Agendada</option>
                    <option>En curso</option>
                    <option>Atendida</option>
                    <option>Cancelada</option>
                  </select>
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Propósito</span>
                  <select
                    class="app-input"
                    name="proposito"
                    required
                  >
                    <option value="preventiva">Consulta preventiva</option>
                    <option value="control">Control / seguimiento</option>
                    <option value="sintoma">Síntoma o dolencia</option>
                    <option value="otro">Otro</option>
                  </select>
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Médico(a)</span>
                  <input
                    type="text"
                    class="app-input"
                    name="medico"
                  />
                </label>
                <label class="form-field">
                  <span>Consultorio / Ambiente</span>
                  <input
                    type="text"
                    class="app-input"
                    name="consultorio"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Motivo</span>
                  <input
                    type="text"
                    class="app-input"
                    name="motivo"
                    placeholder="Ej: Control de hipertensión, chequeo preventivo..."
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Notas</span>
                  <textarea
                    class="app-input"
                    name="notas"
                    rows="2"
                  ></textarea>
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="clear-appointment-form"
                >
                  Limpiar
                </button>
                <button
                  type="submit"
                  class="btn btn--primary"
                >
                  Guardar cita
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </section>
  `;

  initAppointmentsPage(container);
}

function initAppointmentsPage(container) {
  const tbody = container.querySelector("[data-appt-body]");
  const searchInput = container.querySelector("[data-appt-search]");
  const dateInput = container.querySelector("[data-appt-date]");
  const serviceSelect = container.querySelector("[data-appt-service]");
  const statusSelect = container.querySelector("[data-appt-status]");
  const purposeSelect = container.querySelector("[data-appt-purpose]");
  const inpatientsOnlyCheckbox = container.querySelector(
    "[data-appt-inpatients-only]"
  );
  const detailWrapper = container.querySelector("[data-appointment-detail]");
  const form = container.querySelector(".appointment-form");

  if (
    !tbody ||
    !searchInput ||
    !dateInput ||
    !serviceSelect ||
    !statusSelect ||
    !purposeSelect ||
    !detailWrapper ||
    !form
  ) {
    return;
  }

  let appointments = loadAppointmentsFromStorage();
  if (!Array.isArray(appointments)) appointments = [];

  const initialSelectedKey = getSelectedPatientKey();
  let currentPatientContextKey = initialSelectedKey || null;
  const initialPatient = currentPatientContextKey
    ? getPatientByKey(currentPatientContextKey)
    : null;

  let filtered = [...appointments];
  let selectedId = filtered[0] ? filtered[0].id : null;

  const formFecha = form.querySelector("input[name='fecha']");
  const formHora = form.querySelector("input[name='hora']");
  const formPaciente = form.querySelector("input[name='paciente']");
  const formHistoria = form.querySelector("input[name='historia']");
  const formDni = form.querySelector("input[name='dni']");
  const formServicio = form.querySelector("select[name='servicio']");
  const formProposito = form.querySelector("select[name='proposito']");

  if (formFecha) {
    formFecha.value = todayIso();
  }
  if (formHora) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    formHora.value = `${hh}:${mm}`;
  }
  if (formProposito && !formProposito.value) {
    formProposito.value = "preventiva";
  }

  if (initialPatient) {
    if (formPaciente) formPaciente.value = initialPatient.nombre || "";
    if (formHistoria) formHistoria.value = initialPatient.historia || "";
    if (formDni) formDni.value = initialPatient.dni || "";
    if (formServicio && initialPatient.servicio) {
      formServicio.value = initialPatient.servicio;
    }
    if (formProposito) {
      formProposito.value = "control";
    }
  }

  const clearFormBtn = container.querySelector(
    "[data-action='clear-appointment-form']"
  );

  if (clearFormBtn) {
    clearFormBtn.addEventListener("click", () => {
      form.reset();
      if (formFecha) formFecha.value = todayIso();
      if (formHora) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        formHora.value = `${hh}:${mm}`;
      }
      if (formProposito)
        formProposito.value = initialPatient ? "control" : "preventiva";
      if (initialPatient) {
        if (formPaciente) formPaciente.value = initialPatient.nombre || "";
        if (formHistoria) formHistoria.value = initialPatient.historia || "";
        if (formDni) formDni.value = initialPatient.dni || "";
        if (formServicio && initialPatient.servicio) {
          formServicio.value = initialPatient.servicio;
        }
      }
    });
  }

  function applyFilters() {
    const term = normalizeText(searchInput.value);
    const dateFilter = (dateInput.value || "").trim();
    const serviceFilter = (serviceSelect.value || "").trim();
    const statusFilter = (statusSelect.value || "").trim();
    const purposeFilter = (purposeSelect.value || "").trim();
    const inpatientsOnly = !!(
      inpatientsOnlyCheckbox && inpatientsOnlyCheckbox.checked
    );

    filtered = appointments.filter((a) => {
      const matchesTerm =
        !term ||
        normalizeText(a.paciente).includes(term) ||
        normalizeText(a.medico).includes(term) ||
        normalizeText(a.consultorio).includes(term) ||
        normalizeText(a.historia).includes(term) ||
        normalizeText(a.dni).includes(term);

      const matchesDate = !dateFilter || a.fecha === dateFilter;

      const matchesService =
        !serviceFilter ||
        (a.servicio || "").toLowerCase() === serviceFilter.toLowerCase();

      const matchesStatus =
        !statusFilter ||
        (a.estado || "").toLowerCase() === statusFilter.toLowerCase();

      const matchesPurpose =
        !purposeFilter || (a.proposito || "").trim() === purposeFilter;

      let matchesInpatients = true;
      if (inpatientsOnly) {
        const pk =
          a.pacienteKey ||
          findPacienteKeyByData(a.dni, a.historia, a.paciente) ||
          null;
        if (!pk) {
          matchesInpatients = false;
        } else {
          const patient = getPatientByKey(pk);
          matchesInpatients = !!patient && isHospitalizedState(patient.estado);
        }
      }

      return (
        matchesTerm &&
        matchesDate &&
        matchesService &&
        matchesStatus &&
        matchesPurpose &&
        matchesInpatients
      );
    });

    if (!filtered.some((a) => a.id === selectedId)) {
      selectedId = filtered[0] ? filtered[0].id : null;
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
          No se encontraron citas con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filtered.forEach((a) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(a.id);

      if (a.id === selectedId) {
        tr.classList.add("table-row--selected");
      }

      const pk =
        a.pacienteKey ||
        findPacienteKeyByData(a.dni, a.historia, a.paciente) ||
        null;
      const patient = pk ? getPatientByKey(pk) : null;
      const estadoClinico = patient ? patient.estado || "" : "";
      const esHosp = isHospitalizedState(estadoClinico);

      tr.innerHTML = `
        <td>${a.hora || "—"}</td>
        <td>
          ${a.paciente || "—"}
          ${
            esHosp
              ? `<span style="display:inline-block; margin-left:4px; font-size:10px; padding:2px 6px; border-radius:999px; background:#fee2e2; color:#b91c1c;">
                   Hosp.
                 </span>`
              : ""
          }
        </td>
        <td>${a.medico || "—"}</td>
        <td>${a.servicio || "—"}</td>
        <td>${labelForPurpose(a.proposito)}</td>
        <td>
          <span class="badge badge--status ${badgeClassForEstadoCita(
            a.estado
          )}">
            ${a.estado || "Sin estado"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedId = a.id;

        const newKey =
          a.pacienteKey ||
          findPacienteKeyByData(a.dni, a.historia, a.paciente) ||
          null;

        if (newKey) {
          currentPatientContextKey = newKey;
          setSelectedPatientKey(newKey);
        }

        renderRows();
        renderDetail();
      });

      tbody.appendChild(tr);
    });
  }

  function renderDetail() {
    const appt =
      filtered.find((a) => a.id === selectedId) ||
      filtered[0] ||
      appointments[0] ||
      null;

    if (!appt) {
      detailWrapper.innerHTML = `
        <div class="appointment-detail__empty">
          No hay información de cita para mostrar.
        </div>
      `;
      return;
    }

    const patientKey =
      appt.pacienteKey ||
      findPacienteKeyByData(appt.dni, appt.historia, appt.paciente) ||
      null;

    if (patientKey && !appt.pacienteKey) {
      appt.pacienteKey = patientKey;
      saveAppointmentsToStorage(appointments);
      setSelectedPatientKey(patientKey);
      currentPatientContextKey = patientKey;
    }

    const patient = patientKey ? getPatientByKey(patientKey) : null;

    const telefono = (patient && patient.telefono) || appt.telefono || "—";
    const estadoClinico = patient ? patient.estado || "Sin estado" : "Sin dato";
    const servicioPaciente = patient
      ? patient.servicio || "Sin servicio asignado"
      : appt.servicio || "Sin servicio";
    const sexoLabel = patient ? getSexoLabel(patient.sexo) : "Sin dato";
    const edadLabel =
      patient && patient.edad != null && patient.edad !== ""
        ? `${patient.edad} años`
        : "Edad no registrada";
    const ubicacionPaciente = patient
      ? [patient.distrito, patient.provincia, patient.departamento]
          .filter(Boolean)
          .join(", ") || "—"
      : "—";

    const esHosp = isHospitalizedState(estadoClinico);

    detailWrapper.innerHTML = `
      <div class="appointment-detail__header">
        <div class="appointment-detail__avatar">
          ${getInitials(appt.paciente)}
        </div>
        <div class="appointment-detail__main">
          <h2 class="appointment-detail__title">${
            appt.paciente || "Paciente sin nombre"
          }</h2>
          <div class="appointment-detail__meta">
            <span>H. Clínica <strong>${
              appt.historia || (patient && patient.historia) || "—"
            }</strong></span>
            <span>DNI <strong>${
              appt.dni || (patient && patient.dni) || "—"
            }</strong></span>
          </div>
          <div class="appointment-detail__chips">
            <span class="chip">
              ${formatDateLabel(appt.fecha)} • ${appt.hora || "—"}
            </span>
            <span class="chip chip--soft">
              ${appt.servicio || "Sin servicio"}
            </span>
            <span class="chip">
              ${labelForPurpose(appt.proposito)}
            </span>
            <span class="chip chip--soft">
              Estado cita: ${appt.estado || "Sin estado"}
            </span>
          </div>
        </div>
      </div>

      <div class="appointment-detail__section">
        <h3 class="appointment-detail__section-title">Paciente</h3>
        <div class="appointment-detail__grid">
          <div>
            <span class="appointment-detail__label">Estado clínico</span>
            <span class="appointment-detail__value">
              <span class="badge badge--status ${badgeClassForEstadoPaciente(
                estadoClinico
              )}">
                ${estadoClinico}
              </span>
              ${
                esHosp
                  ? `<span style="margin-left:8px; font-size:11px; color:#b91c1c;">
                       Paciente hospitalizado (interconsulta / control interno)
                     </span>`
                  : ""
              }
            </span>
          </div>
          <div>
            <span class="appointment-detail__label">Edad / Sexo</span>
            <span class="appointment-detail__value">${edadLabel} • ${sexoLabel}</span>
          </div>
          <div>
            <span class="appointment-detail__label">Teléfono</span>
            <span class="appointment-detail__value">${telefono}</span>
          </div>
          <div>
            <span class="appointment-detail__label">Servicio actual</span>
            <span class="appointment-detail__value">${servicioPaciente}</span>
          </div>
          <div>
            <span class="appointment-detail__label">Ubicación</span>
            <span class="appointment-detail__value">${ubicacionPaciente}</span>
          </div>
        </div>
      </div>

      <div class="appointment-detail__section">
        <h3 class="appointment-detail__section-title">Motivo y notas</h3>
        <div class="appointment-detail__grid appointment-detail__grid--single">
          <div>
            <span class="appointment-detail__label">Motivo</span>
            <span class="appointment-detail__value">${appt.motivo || "—"}</span>
          </div>
          <div>
            <span class="appointment-detail__label">Notas</span>
            <span class="appointment-detail__value">${appt.notas || "—"}</span>
          </div>
        </div>
      </div>

      <div class="appointment-detail__section appointment-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-patients"
          data-role="appt-open-patient"
        >
          Ver ficha del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-lab"
          data-role="appt-open-lab"
        >
          Ordenar exámenes de laboratorio
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-pharmacy"
          data-role="appt-open-pharmacy"
        >
          Ver / crear recetas
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-billing"
          data-role="appt-open-billing"
        >
          Ver facturación del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="appt-copy-info"
        >
          Copiar resumen de cita
        </button>
      </div>
    `;

    const actionButtons = detailWrapper.querySelectorAll(
      "[data-role^='appt-open-']"
    );
    actionButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!patientKey) return;
        setSelectedPatientKey(patientKey);
      });
    });

    const copyBtn = detailWrapper.querySelector("[data-role='appt-copy-info']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = [
          `Paciente: ${appt.paciente || ""}`,
          `H. Clínica: ${appt.historia || (patient && patient.historia) || ""}`,
          `DNI: ${appt.dni || (patient && patient.dni) || ""}`,
          `Fecha / hora: ${formatDateLabel(appt.fecha)} ${appt.hora || ""}`,
          `Servicio: ${appt.servicio || ""}`,
          `Tipo atención: ${appt.tipo || ""}`,
          `Propósito: ${labelForPurpose(appt.proposito)}`,
          `Estado cita: ${appt.estado || ""}`,
          `Estado clínico: ${estadoClinico}`,
          `Motivo: ${appt.motivo || ""}`,
          `Notas: ${appt.notas || ""}`,
          `Teléfono: ${telefono}`,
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

  searchInput.addEventListener("input", () => applyFilters());
  dateInput.addEventListener("change", () => applyFilters());
  serviceSelect.addEventListener("change", () => applyFilters());
  statusSelect.addEventListener("change", () => applyFilters());
  purposeSelect.addEventListener("change", () => applyFilters());
  if (inpatientsOnlyCheckbox) {
    inpatientsOnlyCheckbox.addEventListener("change", () => applyFilters());
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const fecha = (data.get("fecha") || "").toString().trim();
    const hora = (data.get("hora") || "").toString().trim();
    const paciente = (data.get("paciente") || "").toString().trim();
    const historia = (data.get("historia") || "").toString().trim();
    const dni = (data.get("dni") || "").toString().trim();
    const servicio = (data.get("servicio") || "").toString().trim();
    const tipo = (data.get("tipo") || "").toString().trim();
    const estado = (data.get("estado") || "").toString().trim();
    const proposito =
      (data.get("proposito") || "").toString().trim() || "preventiva";
    const medico = (data.get("medico") || "").toString().trim();
    const consultorio = (data.get("consultorio") || "").toString().trim();
    const motivo = (data.get("motivo") || "").toString().trim();
    const notas = (data.get("notas") || "").toString().trim();

    if (!fecha || !hora || !paciente) return;

    let pacienteKey =
      currentPatientContextKey ||
      findPacienteKeyByData(dni, historia, paciente) ||
      null;

    let telefono = "";
    let estadoClinico = "";
    if (pacienteKey) {
      const p = getPatientByKey(pacienteKey);
      if (p) {
        if (p.telefono) telefono = p.telefono;
        if (p.estado) estadoClinico = p.estado;
      }
      setSelectedPatientKey(pacienteKey);
      currentPatientContextKey = pacienteKey;
    }

    const nuevo = {
      id: Date.now(),
      fecha,
      hora,
      paciente,
      historia,
      dni,
      servicio,
      tipo,
      estado: estado || "Agendada",
      proposito,
      medico,
      consultorio,
      motivo,
      notas,
      pacienteKey,
      telefono,
    };

    appointments.push(nuevo);
    saveAppointmentsToStorage(appointments);

    selectedId = nuevo.id;

    if (!dateInput.value) {
      dateInput.value = fecha;
    }

    applyFilters();

    form.reset();
    if (formFecha) formFecha.value = fecha;
    if (formHora) formHora.value = hora;
    if (formProposito) {
      if (currentPatientContextKey) {
        formProposito.value = "control";
      } else {
        formProposito.value = "preventiva";
      }
    }
    if (currentPatientContextKey) {
      const p = getPatientByKey(currentPatientContextKey);
      if (p) {
        if (formPaciente) formPaciente.value = p.nombre || "";
        if (formHistoria) formHistoria.value = p.historia || "";
        if (formDni) formDni.value = p.dni || "";
        if (formServicio && p.servicio) formServicio.value = p.servicio;
      }
    }
  });

  applyFilters();
}

function loadAppointmentsFromStorage() {
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveAppointmentsToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(APPOINTMENTS_KEY, payload);
  } catch (_) {}
}

function findPacienteKeyByData(dni, historia, nombre) {
  const patients = getPatients();
  const dniN = String(dni || "").trim();
  const hcN = String(historia || "").trim();
  const nomN = normalizeText(nombre);

  let found =
    patients.find((p) => String(p.dni || "").trim() === dniN && dniN) ||
    patients.find((p) => String(p.historia || "").trim() === hcN && hcN) ||
    patients.find((p) => normalizeText(p.nombre) === nomN && nomN);

  return found ? found.key : null;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function badgeClassForEstadoCita(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("agendada")) return "badge--status-yellow";
  if (e.includes("curso")) return "badge--status-yellow";
  if (e.includes("atendida")) return "badge--status-green";
  if (e.includes("cancelada")) return "badge--status-red";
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

function labelForPurpose(value) {
  const v = (value || "").trim();
  if (v === "preventiva") return "Consulta preventiva";
  if (v === "control") return "Control / seguimiento";
  if (v === "sintoma") return "Síntoma o dolencia";
  if (v === "otro") return "Otro";
  return "Sin propósito";
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "CT";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "—";
  const [year, month, day] = String(isoDate).split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function todayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getSexoLabel(sexoRaw) {
  const s = String(sexoRaw || "").toLowerCase();
  if (!s) return "Sin dato";
  if (s.startsWith("f")) return "Femenino";
  if (s.startsWith("m")) return "Masculino";
  return "Sin dato";
}
