// src/shared/data-store.js

export const ADMISSIONS_KEY = "admissionsRecords";
export const SELECTED_PATIENT_KEY = "selectedPatientKey";

function safeLoadList(key) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function safeSaveList(key, list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(key, payload);
  } catch (_) {}
}

// ─────────────────────────────────────────────
// ADMISIONES
// ─────────────────────────────────────────────

export function getAdmissions() {
  return safeLoadList(ADMISSIONS_KEY);
}

export function saveAdmissions(list) {
  safeSaveList(ADMISSIONS_KEY, list || []);
}

export function addAdmission(adm) {
  const current = getAdmissions();
  current.push(adm);
  saveAdmissions(current);
  return current;
}

// ─────────────────────────────────────────────
// PACIENTES (derivados de admisiones)
// ─────────────────────────────────────────────

export function getPatients() {
  const admissions = getAdmissions();
  return buildPatientsFromAdmissions(admissions);
}

export function getPatientByKey(key) {
  if (!key) return null;
  const patients = getPatients();
  return patients.find((p) => p.key === key) || null;
}

function buildPatientsFromAdmissions(admissions) {
  const map = new Map();

  (admissions || []).forEach((adm) => {
    const historia = (adm.historia || "").toString().trim();
    const dni = (adm.dni || "").toString().trim();
    const nombre = (adm.paciente || "").toString().trim();

    const key = dni || historia || nombre.toLowerCase() || String(adm.id || "");

    if (!key) return;

    const existing = map.get(key) || {};

    const estadoClinico =
      inferEstadoClinicoFromAdmission(adm) || existing.estado || "Sin estado";

    const ultimoIngreso =
      buildIngresoLabel(adm.fecha, adm.hora) || existing.ultimoIngreso || "";

    const paciente = {
      key,
      historia: historia || existing.historia || "",
      dni: dni || existing.dni || "",
      nombre: nombre || existing.nombre || "",
      sexo: adm.sexo || existing.sexo || "",
      edad:
        adm.edad != null && adm.edad !== ""
          ? adm.edad
          : existing.edad != null
          ? existing.edad
          : "",
      servicio: adm.servicio || existing.servicio || "",
      tipoPaciente: adm.tipo || existing.tipoPaciente || "",
      estado: estadoClinico,
      telefono:
        adm.telefono || adm.telefonoResponsable || existing.telefono || "",
      direccion: adm.direccion || existing.direccion || "",
      distrito: adm.distrito || existing.distrito || "",
      provincia: adm.provincia || existing.provincia || "",
      departamento: adm.departamento || existing.departamento || "",
      diagnostico: adm.diagnostico || existing.diagnostico || "",
      ultimoIngreso,
      totalAdmisiones: (existing.totalAdmisiones || 0) + 1,
    };

    map.set(key, paciente);
  });

  return Array.from(map.values());
}

function buildIngresoLabel(fechaIso, hora) {
  if (!fechaIso && !hora) return "";
  if (fechaIso) {
    const fecha = formatDateLabel(fechaIso);
    if (hora) return `${fecha} ${hora}`;
    return fecha;
  }
  return hora || "";
}

function formatDateLabel(isoDate) {
  if (!isoDate) return "—";
  const parts = String(isoDate).split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  if (!year || !month || !day) return isoDate;
  return `${day}/${month}/${year}`;
}

function inferEstadoClinicoFromAdmission(adm) {
  const tipo = String(adm.tipo || "").toLowerCase();
  const servicio = String(adm.servicio || "").toLowerCase();

  if (
    servicio.includes("uci") ||
    servicio.includes("emergencia") ||
    tipo.includes("emergencia")
  ) {
    return "Crítico";
  }

  if (servicio.includes("cirug") || tipo.includes("postoperator")) {
    return "Delicado";
  }

  if (
    tipo.includes("hospital") ||
    servicio.includes("medicina interna") ||
    servicio.includes("pediatr") ||
    servicio.includes("ginecolog")
  ) {
    return "Hospitalizado";
  }

  if (tipo.includes("ambulator") || tipo.includes("consulta")) {
    return "Ambulatorio";
  }

  if (tipo.includes("alta")) {
    return "Alta";
  }

  return "Sin estado";
}

// ─────────────────────────────────────────────
// CONTEXTO: PACIENTE SELECCIONADO ENTRE PÁGINAS
// ─────────────────────────────────────────────

export function setSelectedPatientKey(key) {
  try {
    window.localStorage.setItem(SELECTED_PATIENT_KEY, String(key || ""));
  } catch (_) {}
}

export function getSelectedPatientKey() {
  try {
    const v = window.localStorage.getItem(SELECTED_PATIENT_KEY);
    return v || null;
  } catch (_) {
    return null;
  }
}

export function clearSelectedPatientKey() {
  try {
    window.localStorage.removeItem(SELECTED_PATIENT_KEY);
  } catch (_) {}
}
