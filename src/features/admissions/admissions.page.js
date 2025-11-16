// src/features/admissions/admissions.page.js

import { getAdmissions, addAdmission } from "../../shared/data-store.js";

export function renderAdmissionsPage(container) {
  container.innerHTML = `
    <section class="page page--admissions">
      <header class="page-header">
        <div>
          <h1 class="page-title">Admisiones</h1>
          <p class="page-subtitle">
            Registro estructurado de ingresos de pacientes al hospital.
          </p>
        </div>
        <div class="page-header__actions">
          <button class="btn btn--ghost" data-action="go-home">
            ← Volver al panel
          </button>
          <button class="btn btn--primary" type="button" data-action="focus-admission-form">
            Nueva admisión
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <article class="card card--form">
          <header class="card__header">
            <div>
              <h2 class="card__title">Registro de admisión</h2>
              <p class="card__subtitle">
                Completa los datos principales del paciente y el motivo de ingreso.
              </p>
            </div>
          </header>

          <form class="admission-form">
            <div class="form-row">
              <label class="form-field">
                <span>N.º Historia clínica</span>
                <input
                  type="text"
                  class="app-input"
                  name="historia"
                  placeholder="Ej: 000124"
                />
              </label>

              <label class="form-field">
                <span>DNI / Doc. identidad</span>
                <input
                  type="text"
                  class="app-input"
                  name="dni"
                  placeholder="Documento de identidad"
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Apellidos y nombres</span>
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
                <span>Sexo</span>
                <select class="app-input" name="sexo">
                  <option value="">Seleccionar</option>
                  <option>Femenino</option>
                  <option>Masculino</option>
                </select>
              </label>

              <label class="form-field">
                <span>Edad</span>
                <input
                  type="number"
                  min="0"
                  max="120"
                  class="app-input"
                  name="edad"
                  placeholder="Años"
                />
              </label>

              <label class="form-field">
                <span>Fecha de nacimiento</span>
                <input
                  type="date"
                  class="app-input"
                  name="fechaNacimiento"
                />
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Tipo de paciente</span>
                <select class="app-input" name="tipoPaciente" required>
                  <option value="">Seleccionar</option>
                  <option>Emergencia</option>
                  <option>Ambulatorio</option>
                  <option>Hospitalización</option>
                  <option>Consulta externa</option>
                  <option>Postoperatorio</option>
                  <option>Alta</option>
                </select>
              </label>

              <label class="form-field">
                <span>Servicio médico</span>
                <select class="app-input" name="servicio" required>
                  <option value="">Seleccionar</option>
                  <option>Emergencia</option>
                  <option>Medicina interna</option>
                  <option>Cirugía</option>
                  <option>Pediatría</option>
                  <option>Ginecología</option>
                  <option>UCI</option>
                </select>
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Diagnóstico de ingreso (resumen)</span>
                <textarea
                  class="app-input"
                  name="diagnostico"
                  rows="3"
                  placeholder="Texto libre de diagnóstico o motivo principal."
                ></textarea>
              </label>
            </div>

            <div class="form-row">
              <label class="form-field">
                <span>Responsable / Acompañante</span>
                <input
                  type="text"
                  class="app-input"
                  name="responsable"
                  placeholder="Nombre de responsable o familiar"
                />
              </label>

              <label class="form-field">
                <span>Teléfono contacto</span>
                <input
                  type="tel"
                  class="app-input"
                  name="telefonoResponsable"
                  placeholder="Celular"
                />
              </label>
            </div>

            <div class="form-row form-row--end">
              <button
                type="button"
                class="btn btn--ghost"
                data-action="clear-admission-form"
              >
                Limpiar
              </button>
              <button type="submit" class="btn btn--primary">
                Registrar admisión
              </button>
            </div>
          </form>
        </article>

        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Admisiones</h2>
              <p class="card__subtitle">
                Listado de ingresos registrados en el sistema.
              </p>
            </div>
          </header>

          <div class="card__table-wrapper">
            <table class="table">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>H. Clínica</th>
                  <th>Paciente</th>
                  <th>Servicio</th>
                  <th>Tipo</th>
                </tr>
              </thead>
              <tbody data-admissions-body></tbody>
            </table>
          </div>
        </article>
      </section>
    </section>
  `;

  wireAdmissionForm(container);
}

function wireAdmissionForm(container) {
  const form = container.querySelector(".admission-form");
  const tbody = container.querySelector("[data-admissions-body]");
  if (!form || !tbody) return;

  const clearBtn = container.querySelector(
    "[data-action='clear-admission-form']"
  );
  const focusBtn = container.querySelector(
    "[data-action='focus-admission-form']"
  );

  let admissions = getAdmissions();
  renderAdmissionsTable(tbody, admissions);

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      form.reset();
      const pacienteInput = form.querySelector("input[name='paciente']");
      if (pacienteInput) pacienteInput.focus();
    });
  }

  if (focusBtn) {
    focusBtn.addEventListener("click", () => {
      const pacienteInput = form.querySelector("input[name='paciente']");
      if (pacienteInput) pacienteInput.focus();
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    const paciente = (data.get("paciente") || "").toString().trim();
    if (!paciente) return;

    const historia = (data.get("historia") || "").toString().trim();
    const dni = (data.get("dni") || "").toString().trim();
    const sexo = (data.get("sexo") || "").toString().trim();
    const edad = (data.get("edad") || "").toString().trim();
    const fechaNacimiento = (data.get("fechaNacimiento") || "")
      .toString()
      .trim();
    const tipoPaciente = (data.get("tipoPaciente") || "").toString().trim();
    const servicio = (data.get("servicio") || "").toString().trim();
    const diagnostico = (data.get("diagnostico") || "").toString().trim();
    const responsable = (data.get("responsable") || "").toString().trim();
    const telefonoResponsable = (data.get("telefonoResponsable") || "")
      .toString()
      .trim();

    const now = new Date();
    const fecha = now.toISOString().slice(0, 10);
    const hora = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    const nuevo = {
      id: Date.now(),
      fecha,
      hora,
      historia,
      dni,
      paciente,
      sexo,
      edad,
      fechaNacimiento,
      tipo: tipoPaciente,
      servicio,
      diagnostico,
      responsable,
      telefono: telefonoResponsable,
    };

    admissions = addAdmission(nuevo);
    renderAdmissionsTable(tbody, admissions);

    form.reset();
    const pacienteInput = form.querySelector("input[name='paciente']");
    if (pacienteInput) pacienteInput.focus();
  });
}

function renderAdmissionsTable(tbody, admissions) {
  tbody.innerHTML = "";

  if (!admissions || !admissions.length) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="6" style="text-align:center; font-size:12px; color:#6b7280;">
        No hay admisiones registradas todavía.
      </td>
    `;
    tbody.appendChild(tr);
    return;
  }

  const items = admissions.slice().sort((a, b) => {
    return (b.id || 0) - (a.id || 0);
  });

  items.forEach((adm) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatDateLabel(adm.fecha)}</td>
      <td>${adm.hora || "—"}</td>
      <td>${adm.historia || "—"}</td>
      <td>${adm.paciente || "—"}</td>
      <td>${adm.servicio || "—"}</td>
      <td>${adm.tipo || "—"}</td>
    `;
    tbody.appendChild(tr);
  });
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "—";
  const [year, month, day] = String(isoDate).split("-");
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}
