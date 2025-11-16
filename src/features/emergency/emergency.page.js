// src/features/emergency/emergency.page.js

import {
  getPatients,
  getSelectedPatientKey,
  getPatientByKey,
  setSelectedPatientKey,
} from "../../shared/data-store.js";

const EMERGENCY_KEY = "emergencyCases";

export function renderEmergencyPage(container) {
  container.innerHTML = `
    <section class="page page--emergency">
      <header class="page-header">
        <div>
          <h1 class="page-title">Emergencias</h1>
          <p class="page-subtitle">
            Gestión de triage, cola de atención y estado de los casos en tiempo real, vinculada al maestro de pacientes.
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
            Crear admisión desde emergencia
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <!-- LISTA / COLA -->
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Triage y cola de atención</h2>
              <p class="card__subtitle">
                Orden de atención priorizado según triage, tiempo de llegada y vínculo con pacientes hospitalizados.
              </p>
            </div>
          </header>

          <div class="emergency-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Prioridad</span>
                <select
                  class="app-input"
                  data-er-priority
                >
                  <option value="">Todas</option>
                  <option>Rojo</option>
                  <option>Amarillo</option>
                  <option>Verde</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado</span>
                <select
                  class="app-input"
                  data-er-status
                >
                  <option value="">Todos</option>
                  <option>En cola</option>
                  <option>En atención</option>
                  <option>Atendida</option>
                  <option>Derivada</option>
                </select>
              </label>

              <label class="form-field">
                <span>Pacientes</span>
                <div style="display:flex; align-items:center; gap:0.35rem;">
                  <input
                    type="checkbox"
                    data-er-inpatients-only
                  />
                  <span style="font-size:12px; color:#4b5563;">
                    Solo hospitalizados / críticos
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
                  placeholder="Paciente, DNI, motivo, historia clínica..."
                  data-er-search
                />
              </label>
            </div>
          </div>

          <div class="emergency-actions">
            <button
              class="btn btn--primary btn--sm"
              data-action="er-next"
            >
              Llamar siguiente según triage
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="er-attended"
            >
              Marcar como atendida
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="er-derivada"
            >
              Derivar a otro servicio
            </button>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Prioridad</th>
                  <th>Motivo</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-er-body></tbody>
            </table>
          </div>
        </article>

        <!-- DETALLE + NUEVO CASO -->
        <article class="card emergency-detail">
          <header class="card__header">
            <div>
              <h2 class="card__title">Detalle de caso</h2>
              <p class="card__subtitle">
                Información clínica inicial, vínculo con el paciente y accesos rápidos a otras secciones.
              </p>
            </div>
          </header>

          <div class="emergency-detail__content" data-emergency-detail></div>

          <div class="card__divider"></div>

          <header class="card__header">
            <div>
              <h2 class="card__title">Nuevo caso de emergencia</h2>
              <p class="card__subtitle">
                Registra triage y signos vitales. Si vienes desde "Pacientes", se rellenan los datos básicos.
              </p>
            </div>
          </header>

          <div class="emergency-form__content">
            <form class="emergency-form">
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
                  <span>Hora de llegada</span>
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
                  <span>Prioridad (triage)</span>
                  <select
                    class="app-input"
                    name="prioridad"
                    required
                  >
                    <option value="">Seleccionar</option>
                    <option>Rojo</option>
                    <option>Amarillo</option>
                    <option>Verde</option>
                  </select>
                </label>

                <label class="form-field">
                  <span>Origen</span>
                  <select
                    class="app-input"
                    name="origen"
                  >
                    <option>Ingreso propio</option>
                    <option>Traslado SAMU</option>
                    <option>Referencia de otro hospital</option>
                    <option>Otro</option>
                  </select>
                </label>

                <label class="form-field">
                  <span>Destino sugerido</span>
                  <select
                    class="app-input"
                    name="destino"
                  >
                    <option>Emergencia</option>
                    <option>UCI</option>
                    <option>Medicina interna</option>
                    <option>Cirugía</option>
                    <option>Pediatría</option>
                    <option>Ginecología</option>
                    <option>Observación</option>
                  </select>
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Motivo de consulta</span>
                  <input
                    type="text"
                    class="app-input"
                    name="motivo"
                    placeholder="Dolor torácico, fiebre, politrauma, etc."
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>FC (lpm)</span>
                  <input
                    type="number"
                    class="app-input"
                    name="fc"
                    min="0"
                  />
                </label>
                <label class="form-field">
                  <span>FR (rpm)</span>
                  <input
                    type="number"
                    class="app-input"
                    name="fr"
                    min="0"
                  />
                </label>
                <label class="form-field">
                  <span>SatO₂ (%)</span>
                  <input
                    type="number"
                    class="app-input"
                    name="satO2"
                    min="0"
                    max="100"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>PA</span>
                  <input
                    type="text"
                    class="app-input"
                    name="pa"
                    placeholder="Ej: 120/80"
                  />
                </label>
                <label class="form-field">
                  <span>Temperatura (°C)</span>
                  <input
                    type="number"
                    step="0.1"
                    class="app-input"
                    name="temp"
                  />
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="er-clear-form"
                >
                  Limpiar
                </button>
                <button
                  type="submit"
                  class="btn btn--primary"
                >
                  Registrar caso
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </section>
  `;

  initEmergencyPage(container);
}

function initEmergencyPage(container) {
  const tbody = container.querySelector("[data-er-body]");
  const searchInput = container.querySelector("[data-er-search]");
  const prioritySelect = container.querySelector("[data-er-priority]");
  const statusSelect = container.querySelector("[data-er-status]");
  const inpatientsOnlyCheckbox = container.querySelector(
    "[data-er-inpatients-only]"
  );
  const detailCard = container.querySelector("[data-emergency-detail]");
  const nextBtn = container.querySelector("[data-action='er-next']");
  const attendedBtn = container.querySelector("[data-action='er-attended']");
  const derivadaBtn = container.querySelector("[data-action='er-derivada']");
  const headerAdmissionsBtn = container.querySelector(
    ".page-header__actions [data-action='go-admissions']"
  );
  const form = container.querySelector(".emergency-form");

  if (
    !tbody ||
    !searchInput ||
    !prioritySelect ||
    !statusSelect ||
    !detailCard ||
    !form
  ) {
    return;
  }

  let casos = loadEmergencyCasesFromStorage();
  if (!Array.isArray(casos)) casos = [];
  casos = attachPatientKeys(casos);

  const initialSelectedPatientKey = getSelectedPatientKey();
  let currentPatientKey = initialSelectedPatientKey || null;

  let filtrados = [...casos];
  let seleccionadoId = null;

  if (currentPatientKey) {
    const match = casos.find((c) => c.pacienteKey === currentPatientKey);
    if (match) {
      seleccionadoId = match.id;
    }
  }
  if (!seleccionadoId && filtrados[0]) {
    seleccionadoId = filtrados[0].id;
  }

  // FORM: campos
  const formFecha = form.querySelector("input[name='fecha']");
  const formHora = form.querySelector("input[name='hora']");
  const formPaciente = form.querySelector("input[name='paciente']");
  const formHistoria = form.querySelector("input[name='historia']");
  const formDni = form.querySelector("input[name='dni']");
  const formPrioridad = form.querySelector("select[name='prioridad']");
  const formOrigen = form.querySelector("select[name='origen']");
  const formDestino = form.querySelector("select[name='destino']");
  const formMotivo = form.querySelector("input[name='motivo']");
  const formFc = form.querySelector("input[name='fc']");
  const formFr = form.querySelector("input[name='fr']");
  const formSat = form.querySelector("input[name='satO2']");
  const formPa = form.querySelector("input[name='pa']");
  const formTemp = form.querySelector("input[name='temp']");
  const clearFormBtn = form.querySelector("[data-action='er-clear-form']");

  function setFormDefaults() {
    if (formFecha) formFecha.value = todayIso();
    if (formHora) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, "0");
      const mm = String(now.getMinutes()).padStart(2, "0");
      formHora.value = `${hh}:${mm}`;
    }
    if (formOrigen && !formOrigen.value) formOrigen.value = "Ingreso propio";
    if (formDestino && !formDestino.value) formDestino.value = "Emergencia";
    if (formPrioridad && !formPrioridad.value) formPrioridad.value = "";
  }

  function prefFillFromPatientContext() {
    const p = currentPatientKey ? getPatientByKey(currentPatientKey) : null;
    if (!p) return;
    if (formPaciente) formPaciente.value = p.nombre || "";
    if (formHistoria) formHistoria.value = p.historia || "";
    if (formDni) formDni.value = p.dni || "";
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
      if (!seleccionadoId) return;
      const casoSel = casos.find((c) => c.id === seleccionadoId);
      if (!casoSel) return;

      const pk =
        casoSel.pacienteKey ||
        findPacienteKeyByData(casoSel.dni, casoSel.historia, casoSel.paciente);

      if (pk) {
        setSelectedPatientKey(pk);
      }
    });
  }

  function aplicarFiltros() {
    const term = normalizar(searchInput.value);
    const prioridad = (prioritySelect.value || "").trim();
    const estado = (statusSelect.value || "").trim();
    const inpatientsOnly = !!(
      inpatientsOnlyCheckbox && inpatientsOnlyCheckbox.checked
    );

    filtrados = casos.filter((c) => {
      const coincideTexto =
        !term ||
        normalizar(c.paciente).includes(term) ||
        normalizar(c.dni).includes(term) ||
        normalizar(c.motivo).includes(term) ||
        normalizar(c.historia).includes(term);

      const coincidePrioridad =
        !prioridad ||
        (c.prioridad || "").toLowerCase() === prioridad.toLowerCase();

      const coincideEstado =
        !estado || (c.estado || "").toLowerCase() === estado.toLowerCase();

      let coincideHospital = !inpatientsOnly;

      if (inpatientsOnly) {
        const pk =
          c.pacienteKey ||
          findPacienteKeyByData(c.dni, c.historia, c.paciente) ||
          null;
        if (!pk) {
          coincideHospital = false;
        } else {
          const p = getPatientByKey(pk);
          coincideHospital = !!p && isHospitalizedState(p.estado);
        }
      }

      return (
        coincideTexto && coincidePrioridad && coincideEstado && coincideHospital
      );
    });

    if (!filtrados.some((c) => c.id === seleccionadoId)) {
      const fromContext =
        currentPatientKey &&
        filtrados.find((c) => c.pacienteKey === currentPatientKey);
      if (fromContext) {
        seleccionadoId = fromContext.id;
      } else {
        seleccionadoId = filtrados[0] ? filtrados[0].id : null;
      }
    }

    renderFilas();
    renderDetalle();
  }

  function renderFilas() {
    tbody.innerHTML = "";

    if (!filtrados.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="5" style="text-align:center; font-size:12px; color:#6b7280;">
          No se encontraron casos con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filtrados.forEach((c) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(c.id);

      if (c.id === seleccionadoId) {
        tr.classList.add("table-row--selected");
      }

      const pk =
        c.pacienteKey ||
        findPacienteKeyByData(c.dni, c.historia, c.paciente) ||
        null;
      const paciente = pk ? getPatientByKey(pk) : null;
      const estadoClinico = paciente ? paciente.estado || "" : "";
      const esHosp = isHospitalizedState(estadoClinico);

      tr.innerHTML = `
        <td>${c.hora || "—"}</td>
        <td>
          ${c.paciente || "—"}
          ${
            esHosp
              ? `<span style="display:inline-block; margin-left:4px; font-size:10px; padding:2px 6px; border-radius:999px; background:#fee2e2; color:#b91c1c;">
                   Hosp.
                 </span>`
              : ""
          }
        </td>
        <td>
          <span class="badge ${badgeClassForPrioridad(c.prioridad)}">
            ${c.prioridad || "Sin triage"}
          </span>
        </td>
        <td>${c.motivo || "—"}</td>
        <td>
          <span class="badge badge--status ${badgeClassForEstadoEmergencia(
            c.estado
          )}">
            ${c.estado || "Sin estado"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        seleccionadoId = c.id;

        const newKey =
          c.pacienteKey ||
          findPacienteKeyByData(c.dni, c.historia, c.paciente) ||
          null;

        if (newKey) {
          currentPatientKey = newKey;
          setSelectedPatientKey(newKey);
        }

        renderFilas();
        renderDetalle();
      });

      tbody.appendChild(tr);
    });
  }

  function renderDetalle() {
    const caso =
      filtrados.find((c) => c.id === seleccionadoId) ||
      filtrados[0] ||
      casos[0] ||
      null;

    if (!caso) {
      detailCard.innerHTML = `
        <div class="emergency-detail__empty">
          No hay información de emergencia para mostrar.
        </div>
      `;
      return;
    }

    let patientKey =
      caso.pacienteKey ||
      findPacienteKeyByData(caso.dni, caso.historia, caso.paciente) ||
      null;

    if (patientKey && !caso.pacienteKey) {
      caso.pacienteKey = patientKey;
      saveEmergencyCasesToStorage(casos);
    }

    if (patientKey) {
      currentPatientKey = patientKey;
      setSelectedPatientKey(patientKey);
    }

    const paciente = patientKey ? getPatientByKey(patientKey) : null;

    const tiempoEspera = calcularTiempoEsperaMin(caso.llegada);
    const estadoClinico = paciente
      ? paciente.estado || "Sin estado registrado"
      : "Sin dato";
    const sexoLabel = paciente ? getSexoLabel(paciente.sexo) : "Sin dato";
    const edadLabel =
      paciente &&
      paciente.edad !== undefined &&
      paciente.edad !== null &&
      paciente.edad !== ""
        ? `${paciente.edad} años`
        : "Edad no registrada";
    const telefono = (paciente && paciente.telefono) || caso.telefono || "—";
    const ubicacionPaciente = paciente
      ? [paciente.distrito, paciente.provincia, paciente.departamento]
          .filter(Boolean)
          .join(", ") || "—"
      : "—";
    const servicioPaciente = paciente
      ? paciente.servicio || "Sin servicio asignado"
      : caso.destino || "Sin servicio";

    const esHosp = isHospitalizedState(estadoClinico);

    detailCard.innerHTML = `
      <div class="emergency-detail__header">
        <div class="emergency-detail__avatar">
          ${getInitials(caso.paciente)}
        </div>
        <div class="emergency-detail__main">
          <h2 class="emergency-detail__title">${
            caso.paciente || "Paciente sin nombre"
          }</h2>
          <div class="emergency-detail__meta">
            <span>H. Clínica <strong>${caso.historia || "—"}</strong></span>
            <span>DNI <strong>${caso.dni || "—"}</strong></span>
            <span>Llegó a las <strong>${caso.hora || "—"}</strong></span>
          </div>
          <div class="emergency-detail__chips">
            <span class="chip ${chipClassForPrioridad(caso.prioridad)}">
              Triage ${caso.prioridad || "Sin dato"}
            </span>
            <span class="chip chip--soft">
              Origen: ${caso.origen || "—"}
            </span>
            <span class="chip">
              Espera aprox. ${tiempoEspera} min
            </span>
          </div>
        </div>
      </div>

      <div class="emergency-detail__section">
        <h3 class="emergency-detail__section-title">Paciente (maestro)</h3>
        <div class="emergency-detail__grid">
          <div>
            <span class="emergency-detail__label">Estado clínico</span>
            <span class="emergency-detail__value">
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
            <span class="emergency-detail__label">Edad / Sexo</span>
            <span class="emergency-detail__value">${edadLabel} • ${sexoLabel}</span>
          </div>
          <div>
            <span class="emergency-detail__label">Teléfono</span>
            <span class="emergency-detail__value">${telefono}</span>
          </div>
          <div>
            <span class="emergency-detail__label">Servicio actual / destino</span>
            <span class="emergency-detail__value">${servicioPaciente}</span>
          </div>
          <div>
            <span class="emergency-detail__label">Ubicación del paciente</span>
            <span class="emergency-detail__value">${ubicacionPaciente}</span>
          </div>
        </div>
      </div>

      <div class="emergency-detail__section">
        <h3 class="emergency-detail__section-title">Signos vitales iniciales</h3>
        <div class="emergency-detail__grid">
          <div>
            <span class="emergency-detail__label">FC</span>
            <span class="emergency-detail__value">${
              caso.signos?.fc ?? "—"
            } lpm</span>
          </div>
          <div>
            <span class="emergency-detail__label">FR</span>
            <span class="emergency-detail__value">${
              caso.signos?.fr ?? "—"
            } rpm</span>
          </div>
          <div>
            <span class="emergency-detail__label">SatO₂</span>
            <span class="emergency-detail__value">${
              caso.signos?.satO2 ?? "—"
            }%</span>
          </div>
          <div>
            <span class="emergency-detail__label">PA</span>
            <span class="emergency-detail__value">${
              caso.signos?.pa ?? "—"
            }</span>
          </div>
          <div>
            <span class="emergency-detail__label">Temperatura</span>
            <span class="emergency-detail__value">${
              caso.signos?.temp ?? "—"
            } °C</span>
          </div>
        </div>
      </div>

      <div class="emergency-detail__section emergency-detail__section--actions">
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-patients"
          data-role="er-open-patient"
        >
          Ver ficha del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-appointments"
          data-role="er-open-appointments"
        >
          Agendar control / interconsulta
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-lab"
          data-role="er-open-lab"
        >
          Solicitar exámenes de laboratorio
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-action="go-billing"
          data-role="er-open-billing"
        >
          Ver facturación del paciente
        </button>
        <button
          class="btn btn--ghost"
          type="button"
          data-role="er-copy-info"
        >
          Copiar resumen de caso
        </button>
      </div>
    `;

    wireDetailActions(
      detailCard,
      patientKey,
      caso,
      paciente,
      estadoClinico,
      telefono,
      servicioPaciente,
      ubicacionPaciente
    );
  }

  function wireDetailActions(
    detailCard,
    patientKey,
    caso,
    paciente,
    estadoClinico,
    telefono,
    servicioPaciente,
    ubicacionPaciente
  ) {
    const rolesNav = [
      "er-open-patient",
      "er-open-appointments",
      "er-open-lab",
      "er-open-billing",
    ];

    rolesNav.forEach((role) => {
      const btn = detailCard.querySelector(`[data-role='${role}']`);
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (!patientKey) return;
        setSelectedPatientKey(patientKey);
      });
    });

    const copyBtn = detailCard.querySelector("[data-role='er-copy-info']");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const lines = [
          `Paciente: ${caso.paciente || ""}`,
          `H. Clínica: ${caso.historia || ""}`,
          `DNI: ${caso.dni || ""}`,
          `Estado clínico: ${estadoClinico}`,
          `Fecha / hora llegada: ${caso.fecha || ""} ${caso.hora || ""}`,
          `Prioridad (triage): ${caso.prioridad || ""}`,
          `Motivo: ${caso.motivo || ""}`,
          `Origen: ${caso.origen || ""}`,
          `Destino sugerido: ${caso.destino || ""}`,
          `Estado en emergencia: ${caso.estado || ""}`,
          `Ubicación actual: ${caso.ubicacion || ""}`,
          `Servicio actual: ${servicioPaciente || ""}`,
          `Teléfono: ${telefono || ""}`,
          `Ubicación paciente: ${ubicacionPaciente || ""}`,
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

  function llamarSiguiente() {
    const siguiente = encontrarSiguienteCaso(casos);
    if (!siguiente) return;

    casos.forEach((c) => {
      if (c.id === siguiente.id) {
        c.estado = "En atención";
        c.ubicacion = "Sala de atención inmediata";
      }
    });

    seleccionadoId = siguiente.id;
    saveEmergencyCasesToStorage(casos);
    aplicarFiltros();
  }

  function marcarAtendida() {
    if (!seleccionadoId) return;
    const caso = casos.find((c) => c.id === seleccionadoId);
    if (!caso) return;

    caso.estado = "Atendida";
    caso.ubicacion = "Alta / salida por emergencia";
    saveEmergencyCasesToStorage(casos);
    aplicarFiltros();
  }

  function marcarDerivada() {
    if (!seleccionadoId) return;
    const caso = casos.find((c) => c.id === seleccionadoId);
    if (!caso) return;

    caso.estado = "Derivada";
    caso.ubicacion = "Derivada a " + (caso.destino || "otro servicio");
    saveEmergencyCasesToStorage(casos);
    aplicarFiltros();
  }

  // NUEVO CASO DESDE FORM
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const fecha = (data.get("fecha") || "").toString().trim();
    const hora = (data.get("hora") || "").toString().trim();
    const pacienteNombre = (data.get("paciente") || "").toString().trim();
    const historia = (data.get("historia") || "").toString().trim();
    const dni = (data.get("dni") || "").toString().trim();
    const prioridad = (data.get("prioridad") || "").toString().trim();
    const origen = (data.get("origen") || "").toString().trim();
    const destino = (data.get("destino") || "").toString().trim();
    const motivo = (data.get("motivo") || "").toString().trim();
    const fc = toNumberOrNull(data.get("fc"));
    const fr = toNumberOrNull(data.get("fr"));
    const satO2 = toNumberOrNull(data.get("satO2"));
    const pa = (data.get("pa") || "").toString().trim();
    const temp = toNumberOrNull(data.get("temp"));

    if (!fecha || !hora || !pacienteNombre || !prioridad || !motivo) return;

    let pacienteKey =
      currentPatientKey ||
      findPacienteKeyByData(dni, historia, pacienteNombre) ||
      null;

    let telefono = "";
    if (pacienteKey) {
      const p = getPatientByKey(pacienteKey);
      if (p && p.telefono) telefono = p.telefono;
      setSelectedPatientKey(pacienteKey);
      currentPatientKey = pacienteKey;
    }

    const llegadaIso = buildIsoDateTime(fecha, hora);

    const nuevo = {
      id: Date.now(),
      fecha,
      llegada: llegadaIso,
      hora,
      paciente: pacienteNombre,
      historia,
      dni,
      prioridad,
      motivo,
      origen: origen || "Ingreso propio",
      destino: destino || "Emergencia",
      estado: "En cola",
      ubicacion: "Área de triage",
      signos: {
        fc,
        fr,
        satO2,
        pa,
        temp,
      },
      pacienteKey,
      telefono,
    };

    casos.push(nuevo);
    saveEmergencyCasesToStorage(casos);

    seleccionadoId = nuevo.id;
    aplicarFiltros();

    form.reset();
    setFormDefaults();
    prefFillFromPatientContext();
  });

  // LISTENERS FILTROS Y BOTONES
  searchInput.addEventListener("input", () => aplicarFiltros());
  prioritySelect.addEventListener("change", () => aplicarFiltros());
  statusSelect.addEventListener("change", () => aplicarFiltros());
  if (inpatientsOnlyCheckbox) {
    inpatientsOnlyCheckbox.addEventListener("change", () => aplicarFiltros());
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.preventDefault();
      llamarSiguiente();
    });
  }

  if (attendedBtn) {
    attendedBtn.addEventListener("click", (e) => {
      e.preventDefault();
      marcarAtendida();
    });
  }

  if (derivadaBtn) {
    derivadaBtn.addEventListener("click", (e) => {
      e.preventDefault();
      marcarDerivada();
    });
  }

  aplicarFiltros();
}

/* STORAGE */

function loadEmergencyCasesFromStorage() {
  try {
    const raw = window.localStorage.getItem(EMERGENCY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveEmergencyCasesToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(EMERGENCY_KEY, payload);
  } catch (_) {}
}

function attachPatientKeys(cases) {
  if (!Array.isArray(cases) || !cases.length) return [];
  const copy = cases.map((c) => ({ ...c }));
  copy.forEach((c) => {
    if (!c.pacienteKey) {
      const key = findPacienteKeyByData(c.dni, c.historia, c.paciente);
      if (key) c.pacienteKey = key;
    }
  });
  return copy;
}

/* HELPERS COMPARTIDOS */

function normalizar(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function priorityWeight(prioridad) {
  const p = (prioridad || "").toLowerCase();
  if (p.includes("rojo")) return 1;
  if (p.includes("amarillo")) return 2;
  if (p.includes("verde")) return 3;
  return 4;
}

function encontrarSiguienteCaso(casos) {
  const candidatos = casos.filter(
    (c) => (c.estado || "").toLowerCase() === "en cola"
  );

  if (!candidatos.length) return null;

  return candidatos.slice().sort((a, b) => {
    const pa = priorityWeight(a.prioridad);
    const pb = priorityWeight(b.prioridad);
    if (pa !== pb) return pa - pb;
    const ta = new Date(a.llegada).getTime();
    const tb = new Date(b.llegada).getTime();
    return ta - tb;
  })[0];
}

function calcularTiempoEsperaMin(isoLlegada) {
  if (!isoLlegada) return 0;
  const llegada = new Date(isoLlegada).getTime();
  const ahora = Date.now();
  const diffMs = Math.max(ahora - llegada, 0);
  return Math.round(diffMs / 60000);
}

function badgeClassForPrioridad(prioridad) {
  const p = (prioridad || "").toLowerCase();
  if (p.includes("rojo")) return "badge--triage-red";
  if (p.includes("amarillo")) return "badge--triage-yellow";
  if (p.includes("verde")) return "badge--triage-green";
  return "badge--status-neutral";
}

function chipClassForPrioridad(prioridad) {
  const p = (prioridad || "").toLowerCase();
  if (p.includes("rojo")) return "chip chip--triage-red";
  if (p.includes("amarillo")) return "chip chip--triage-yellow";
  if (p.includes("verde")) return "chip chip--triage-green";
  return "chip";
}

function badgeClassForEstadoEmergencia(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("cola")) return "badge--status-yellow";
  if (e.includes("atencion")) return "badge--status-blue";
  if (e.includes("atendida")) return "badge--status-green";
  if (e.includes("derivada")) return "badge--status-neutral";
  return "badge--status-yellow";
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
  const nomN = normalizar(nombre);

  const found =
    patients.find((p) => String(p.dni || "").trim() === dniN && dniN) ||
    patients.find((p) => String(p.historia || "").trim() === hcN && hcN) ||
    patients.find((p) => normalizar(p.nombre) === nomN && nomN);

  return found ? found.key : null;
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "ER";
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

function toNumberOrNull(v) {
  if (v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}
