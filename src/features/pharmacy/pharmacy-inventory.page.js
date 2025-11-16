// src/features/pharmacy/pharmacy-inventory.page.js

const PHARMACY_PRODUCTS_KEY = "pharmacyProducts";
const PHARMACY_TEAM_KEY = "pharmacyTeam";

export function renderPharmacyInventoryPage(container) {
  container.innerHTML = `
    <section class="page page--pharmacy-inventory">
      <header class="page-header">
        <div>
          <h1 class="page-title">Catálogo y stock de farmacia</h1>
          <p class="page-subtitle">
            Gestión de productos farmacéuticos: precios, stock, estados y equipo responsable.
          </p>
        </div>
        <div class="page-header__actions">
          <button
            class="btn btn--ghost"
            data-action="go-pharmacy"
          >
            ← Volver a prescripciones
          </button>
        </div>
      </header>

      <section class="page-grid page-grid--two">
        <!-- LISTADO DE PRODUCTOS -->
        <article class="card card--table">
          <header class="card__header">
            <div>
              <h2 class="card__title">Productos de farmacia</h2>
              <p class="card__subtitle">
                Filtra por nombre, categoría, stock y estado. Selecciona un producto para editarlo.
              </p>
            </div>
          </header>

          <div class="pharmacy-inv-filters">
            <div class="form-row">
              <label class="form-field">
                <span>Búsqueda</span>
                <input
                  type="search"
                  class="app-input"
                  placeholder="Código, nombre comercial, genérico, marca..."
                  data-prod-search
                />
              </label>

              <label class="form-field">
                <span>Categoría</span>
                <select
                  class="app-input"
                  data-prod-category
                >
                  <option value="">Todas</option>
                  <option>Analgésicos</option>
                  <option>Antibióticos</option>
                  <option>Antiinflamatorios</option>
                  <option>Cardiovasculares</option>
                  <option>Antidiabéticos</option>
                  <option>Gastrointestinales</option>
                  <option>Respiratorios</option>
                  <option>Pediátricos</option>
                  <option>Otros</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado de stock</span>
                <select
                  class="app-input"
                  data-prod-stock-status
                >
                  <option value="">Todos</option>
                  <option value="low">Bajo stock</option>
                  <option value="zero">Sin stock</option>
                  <option value="ok">Stock OK</option>
                </select>
              </label>

              <label class="form-field">
                <span>Estado producto</span>
                <select
                  class="app-input"
                  data-prod-status-filter
                >
                  <option value="">Todos</option>
                  <option value="Activo">Activos</option>
                  <option value="Inactivo">Inactivos</option>
                </select>
              </label>
            </div>
          </div>

          <div class="pharmacy-inv-actions">
            <button
              class="btn btn--primary btn--sm"
              data-action="prod-mark-active"
            >
              Marcar como "Activo"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="prod-mark-inactive"
            >
              Marcar como "Inactivo"
            </button>
            <button
              class="btn btn--ghost btn--sm"
              data-action="prod-mark-low-stock"
            >
              Ajustar stock mínimo con el actual
            </button>
          </div>

          <div class="card__table-wrapper">
            <table class="table table--clickable">
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Producto</th>
                  <th>Presentación</th>
                  <th>Stock</th>
                  <th>Precio venta</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody data-prod-body></tbody>
            </table>
          </div>
        </article>

        <!-- FICHA DE PRODUCTO + EQUIPO -->
        <article class="card pharmacy-inv-detail">
          <header class="card__header">
            <div>
              <h2 class="card__title">Ficha de producto</h2>
              <p class="card__subtitle">
                Registra un nuevo producto o actualiza uno existente. Incluye stock, precios y responsable.
              </p>
            </div>
          </header>

          <div class="pharmacy-inv-detail__content" data-prod-detail></div>

          <div class="card__divider"></div>

          <div class="pharmacy-inv-form__content">
            <form class="pharmacy-inv-form">
              <div class="form-row">
                <label class="form-field">
                  <span>Código interno</span>
                  <input
                    type="text"
                    class="app-input"
                    name="codigo"
                    placeholder="Ej: MED-0001 (si se deja vacío se genera)"
                  />
                </label>
                <label class="form-field">
                  <span>Nombre comercial</span>
                  <input
                    type="text"
                    class="app-input"
                    name="nombre"
                    placeholder="Ej: Metformina 850 mg"
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Nombre genérico</span>
                  <input
                    type="text"
                    class="app-input"
                    name="nombreGenerico"
                    placeholder="Ej: Metformina"
                  />
                </label>
                <label class="form-field">
                  <span>Marca</span>
                  <input
                    type="text"
                    class="app-input"
                    name="marca"
                    placeholder="Lab. / Marca comercial"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Categoría</span>
                  <select
                    class="app-input"
                    name="categoria"
                  >
                    <option value="">Seleccionar</option>
                    <option>Analgésicos</option>
                    <option>Antibióticos</option>
                    <option>Antiinflamatorios</option>
                    <option>Cardiovasculares</option>
                    <option>Antidiabéticos</option>
                    <option>Gastrointestinales</option>
                    <option>Respiratorios</option>
                    <option>Pediátricos</option>
                    <option>Otros</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Grupo terapéutico</span>
                  <input
                    type="text"
                    class="app-input"
                    name="grupoTerapeutico"
                    placeholder="Ej: Hipoglucemiantes orales"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Presentación</span>
                  <input
                    type="text"
                    class="app-input"
                    name="presentacion"
                    placeholder="Tabletas, jarabe, ampolla..."
                  />
                </label>
                <label class="form-field">
                  <span>Concentración</span>
                  <input
                    type="text"
                    class="app-input"
                    name="concentracion"
                    placeholder="Ej: 850 mg, 500 mg/5 mL"
                  />
                </label>
                <label class="form-field">
                  <span>Vía</span>
                  <input
                    type="text"
                    class="app-input"
                    name="via"
                    placeholder="Oral, IV, IM, tópica..."
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Unidad de medida</span>
                  <input
                    type="text"
                    class="app-input"
                    name="unidadMedida"
                    placeholder="Frascos, blísters, ampollas..."
                  />
                </label>
                <label class="form-field">
                  <span>Stock actual</span>
                  <input
                    type="number"
                    min="0"
                    class="app-input"
                    name="stockActual"
                    placeholder="0"
                  />
                </label>
                <label class="form-field">
                  <span>Stock mínimo</span>
                  <input
                    type="number"
                    min="0"
                    class="app-input"
                    name="stockMinimo"
                    placeholder="10"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Precio compra (S/)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    class="app-input"
                    name="precioCompra"
                    placeholder="0.00"
                  />
                </label>
                <label class="form-field">
                  <span>Precio venta (S/)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    class="app-input"
                    name="precioVenta"
                    placeholder="0.00"
                    required
                  />
                </label>
                <label class="form-field">
                  <span>Impuesto (%)</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    class="app-input"
                    name="impuesto"
                    placeholder="18"
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Ubicación física</span>
                  <input
                    type="text"
                    class="app-input"
                    name="ubicacion"
                    placeholder="Farmacia principal, hospitalización, UCI..."
                  />
                </label>
                <label class="form-field">
                  <span>Responsable de stock</span>
                  <select
                    class="app-input"
                    name="equipoResponsableId"
                    data-prod-team-select
                  >
                    <option value="">Sin responsable asignado</option>
                  </select>
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Condiciones especiales</span>
                  <div class="pharmacy-inv-flags">
                    <label class="pharmacy-inv-flag">
                      <input type="checkbox" name="refrigerado" />
                      <span>Refrigerado</span>
                    </label>
                    <label class="pharmacy-inv-flag">
                      <input type="checkbox" name="controlado" />
                      <span>Medicamento controlado</span>
                    </label>
                    <label class="pharmacy-inv-flag">
                      <input type="checkbox" name="activo" checked />
                      <span>Producto activo</span>
                    </label>
                  </div>
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Observaciones</span>
                  <textarea
                    class="app-input"
                    name="observaciones"
                    rows="2"
                    placeholder="Indicaciones internas, advertencias, equivalentes..."
                  ></textarea>
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="button"
                  class="btn btn--ghost"
                  data-action="prod-clear-form"
                >
                  Limpiar formulario
                </button>
                <button
                  type="submit"
                  class="btn btn--primary"
                  data-role="prod-submit-btn"
                >
                  Registrar producto
                </button>
              </div>
            </form>
          </div>

          <div class="card__divider"></div>

          <!-- EQUIPO DE FARMACIA -->
          <header class="card__header">
            <div>
              <h2 class="card__title">Equipo de farmacia</h2>
              <p class="card__subtitle">
                Registra a tu equipo y asígnalos como responsables de productos o sectores.
              </p>
            </div>
          </header>

          <div class="pharmacy-team">
            <div class="pharmacy-team__filters">
              <div class="form-row">
                <label class="form-field">
                  <span>Filtrar por rol</span>
                  <select
                    class="app-input"
                    data-team-role-filter
                  >
                    <option value="">Todos</option>
                    <option>Químico farmacéutico</option>
                    <option>Técnico de farmacia</option>
                    <option>Asistente</option>
                    <option>Otro</option>
                  </select>
                </label>
              </div>
            </div>

            <div class="card__table-wrapper">
              <table class="table table--compact">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Rol</th>
                    <th>Turno</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody data-team-body></tbody>
              </table>
            </div>

            <form class="pharmacy-team-form">
              <div class="form-row">
                <label class="form-field">
                  <span>Nombre completo</span>
                  <input
                    type="text"
                    class="app-input"
                    name="nombre"
                    placeholder="Ej: Q.F. María Pérez"
                    required
                  />
                </label>
              </div>

              <div class="form-row">
                <label class="form-field">
                  <span>Rol</span>
                  <select
                    class="app-input"
                    name="rol"
                  >
                    <option>Químico farmacéutico</option>
                    <option>Técnico de farmacia</option>
                    <option>Asistente</option>
                    <option>Otro</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Turno</span>
                  <select
                    class="app-input"
                    name="turno"
                  >
                    <option>Mañana</option>
                    <option>Tarde</option>
                    <option>Noche</option>
                    <option>Rotativo</option>
                  </select>
                </label>
                <label class="form-field">
                  <span>Activo</span>
                  <div class="pharmacy-inv-flag">
                    <input type="checkbox" name="activo" checked />
                    <span>En servicio</span>
                  </div>
                </label>
              </div>

              <div class="form-row form-row--end">
                <button
                  type="submit"
                  class="btn btn--primary btn--sm"
                >
                  Agregar al equipo
                </button>
              </div>
            </form>
          </div>
        </article>
      </section>
    </section>
  `;

  initPharmacyInventoryPage(container);
}

function initPharmacyInventoryPage(container) {
  const tbody = container.querySelector("[data-prod-body]");
  const searchInput = container.querySelector("[data-prod-search]");
  const categorySelect = container.querySelector("[data-prod-category]");
  const stockStatusSelect = container.querySelector("[data-prod-stock-status]");
  const statusFilterSelect = container.querySelector(
    "[data-prod-status-filter]"
  );
  const detailCard = container.querySelector("[data-prod-detail]");

  const markActiveBtn = container.querySelector(
    "[data-action='prod-mark-active']"
  );
  const markInactiveBtn = container.querySelector(
    "[data-action='prod-mark-inactive']"
  );
  const markLowStockBtn = container.querySelector(
    "[data-action='prod-mark-low-stock']"
  );

  const form = container.querySelector(".pharmacy-inv-form");
  const submitBtn = form.querySelector("[data-role='prod-submit-btn']");
  const clearFormBtn = form.querySelector("[data-action='prod-clear-form']");
  const teamSelect = form.querySelector("[data-prod-team-select]");

  const teamTbody = container.querySelector("[data-team-body]");
  const teamRoleFilterSelect = container.querySelector(
    "[data-team-role-filter]"
  );
  const teamForm = container.querySelector(".pharmacy-team-form");

  if (
    !tbody ||
    !searchInput ||
    !categorySelect ||
    !stockStatusSelect ||
    !statusFilterSelect ||
    !detailCard ||
    !form ||
    !teamTbody ||
    !teamForm
  ) {
    return;
  }

  let products = loadProductsFromStorage();
  if (!Array.isArray(products)) products = [];
  products = products.map((p) => ({
    ...p,
    stockActual: toNumber(p.stockActual),
    stockMinimo: toNumber(p.stockMinimo),
    precioCompra: toNumber(p.precioCompra),
    precioVenta: toNumber(p.precioVenta),
    impuesto: toNumber(p.impuesto),
  }));

  let team = loadTeamFromStorage();
  if (!Array.isArray(team)) team = [];

  let filteredProducts = [...products];
  let filteredTeam = [...team];
  let selectedProductId = filteredProducts[0] ? filteredProducts[0].id : null;
  let selectedTeamId = filteredTeam[0] ? filteredTeam[0].id : null;
  let editingProductId = null;

  wireTeamSelectOptions(teamSelect, team, null);

  const formFields = getProductFormFields(form);

  function applyProductFilters() {
    const term = normalize(formFields.search.value);
    const category = (categorySelect.value || "").trim();
    const stockStatus = (stockStatusSelect.value || "").trim();
    const statusFilter = (statusFilterSelect.value || "").trim();

    filteredProducts = products.filter((p) => {
      const matchText =
        !term ||
        normalize(p.codigo).includes(term) ||
        normalize(p.nombre).includes(term) ||
        normalize(p.nombreGenerico).includes(term) ||
        normalize(p.marca).includes(term);

      const matchCategory =
        !category ||
        (p.categoria || "").toLowerCase() === category.toLowerCase();

      const statusEval = getStockStatus(p);
      const matchStock = !stockStatus || stockStatus === statusEval;

      const matchEstado =
        !statusFilter ||
        (p.estado || "").toLowerCase() === statusFilter.toLowerCase();

      return matchText && matchCategory && matchStock && matchEstado;
    });

    if (!filteredProducts.some((p) => p.id === selectedProductId)) {
      selectedProductId = filteredProducts[0] ? filteredProducts[0].id : null;
    }

    renderProductRows();
    renderProductDetail();
  }

  function renderProductRows() {
    tbody.innerHTML = "";

    if (!filteredProducts.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="6" style="text-align:center; font-size:12px; color:#6b7280;">
          No se encontraron productos con los filtros seleccionados.
        </td>
      `;
      tbody.appendChild(tr);
      return;
    }

    filteredProducts.forEach((p) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(p.id);

      if (p.id === selectedProductId) {
        tr.classList.add("table-row--selected");
      }

      const stockLabel = `${toNumber(p.stockActual)} / ${toNumber(
        p.stockMinimo
      )}`;
      const stockStatus = getStockStatus(p);
      const stockBadgeClass = badgeClassForStockStatus(stockStatus);

      tr.innerHTML = `
        <td>${p.codigo || "—"}</td>
        <td>${p.nombre || "—"}</td>
        <td>${p.presentacion || "—"}</td>
        <td>
          <span class="badge ${stockBadgeClass}">
            ${stockLabel}
          </span>
        </td>
        <td>S/ ${toMoney(p.precioVenta)}</td>
        <td>
          <span class="badge badge--status ${badgeClassForProductStatus(
            p.estado
          )}">
            ${p.estado || "Sin estado"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedProductId = p.id;
        editingProductId = p.id;
        renderProductRows();
        renderProductDetail();
        fillProductForm(form, p, team);
      });

      tbody.appendChild(tr);
    });
  }

  function renderProductDetail() {
    const p =
      filteredProducts.find((prod) => prod.id === selectedProductId) ||
      filteredProducts[0] ||
      null;

    if (!p) {
      detailCard.innerHTML = `
        <div class="pharmacy-detail__empty">
          No hay producto seleccionado.
        </div>
      `;
      editingProductId = null;
      submitBtn.textContent = "Registrar producto";
      return;
    }

    const stockStatus = getStockStatus(p);
    const stockBadgeClass = badgeClassForStockStatus(stockStatus);

    const margen = toNumber(p.precioVenta) - toNumber(p.precioCompra);
    const margenPorc =
      toNumber(p.precioVenta) > 0
        ? (margen / toNumber(p.precioVenta)) * 100
        : 0;

    const teamMember = p.equipoResponsableId
      ? team.find((t) => String(t.id) === String(p.equipoResponsableId))
      : null;

    detailCard.innerHTML = `
      <div class="pharmacy-detail__header">
        <div class="pharmacy-detail__avatar">
          ${getInitials(p.nombre)}
        </div>
        <div class="pharmacy-detail__main">
          <h2 class="pharmacy-detail__title">
            ${p.nombre || "Producto sin nombre"}
          </h2>
          <div class="pharmacy-detail__meta">
            <span>Código <strong>${p.codigo || "—"}</strong></span>
            <span>Categoría <strong>${p.categoria || "—"}</strong></span>
            <span>Grupo terapéutico <strong>${
              p.grupoTerapeutico || "—"
            }</strong></span>
          </div>
          <div class="pharmacy-detail__chips">
            <span class="chip">
              ${p.presentacion || "Sin presentación"}
            </span>
            <span class="chip chip--soft">
              ${p.concentracion || "Sin concentración"}
            </span>
            <span class="chip">
              ${p.via || "Vía no registrada"}
            </span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Stock y precios</h3>
        <div class="pharmacy-detail__grid">
          <div>
            <span class="pharmacy-detail__label">Stock actual / mínimo</span>
            <span class="pharmacy-detail__value">
              <span class="badge ${stockBadgeClass}">
                ${toNumber(p.stockActual)} / ${toNumber(p.stockMinimo)} ${
      p.unidadMedida || ""
    }
              </span>
            </span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Precio compra</span>
            <span class="pharmacy-detail__value">S/ ${toMoney(
              p.precioCompra
            )}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Precio venta</span>
            <span class="pharmacy-detail__value">S/ ${toMoney(
              p.precioVenta
            )}</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Impuesto</span>
            <span class="pharmacy-detail__value">${toNumber(
              p.impuesto
            )} %</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Margen estimado</span>
            <span class="pharmacy-detail__value">
              S/ ${toMoney(margen)} (${toMoney(margenPorc)} %)
            </span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Estado producto</span>
            <span class="pharmacy-detail__value">
              <span class="badge badge--status ${badgeClassForProductStatus(
                p.estado
              )}">
                ${p.estado || "Sin estado"}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Ubicación y condiciones</h3>
        <div class="pharmacy-detail__grid">
          <div>
            <span class="pharmacy-detail__label">Ubicación física</span>
            <span class="pharmacy-detail__value">${
              p.ubicacion || "Sin ubicación"
            }</span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Condiciones especiales</span>
            <span class="pharmacy-detail__value">
              ${
                p.refrigerado
                  ? '<span class="chip chip--soft">Refrigerado</span>'
                  : ""
              }
              ${
                p.controlado
                  ? '<span class="chip chip--soft">Medicamento controlado</span>'
                  : ""
              }
              ${
                !p.refrigerado && !p.controlado
                  ? "Sin condiciones especiales"
                  : ""
              }
            </span>
          </div>
          <div>
            <span class="pharmacy-detail__label">Responsable de stock</span>
            <span class="pharmacy-detail__value">
              ${
                teamMember
                  ? `${teamMember.nombre} (${teamMember.rol})`
                  : "No asignado"
              }
            </span>
          </div>
        </div>
      </div>

      <div class="pharmacy-detail__section">
        <h3 class="pharmacy-detail__section-title">Observaciones</h3>
        <div class="pharmacy-detail__grid pharmacy-detail__grid--single">
          <div>
            <span class="pharmacy-detail__label">Notas internas</span>
            <span class="pharmacy-detail__value">${
              p.observaciones || "Sin observaciones registradas."
            }</span>
          </div>
        </div>
      </div>
    `;

    editingProductId = p.id;
    submitBtn.textContent = "Actualizar producto";
  }

  function applyTeamFilters() {
    const roleFilter = (teamRoleFilterSelect.value || "").trim();

    filteredTeam = team.filter((m) => {
      const matchRole =
        !roleFilter || (m.rol || "").toLowerCase() === roleFilter.toLowerCase();
      return matchRole;
    });

    if (!filteredTeam.some((m) => m.id === selectedTeamId)) {
      selectedTeamId = filteredTeam[0] ? filteredTeam[0].id : null;
    }

    renderTeamRows();
    wireTeamSelectOptions(
      teamSelect,
      team,
      editingProductId
        ? getProductById(products, editingProductId)?.equipoResponsableId
        : null
    );
  }

  function renderTeamRows() {
    teamTbody.innerHTML = "";

    if (!filteredTeam.length) {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td colspan="4" style="text-align:center; font-size:12px; color:#6b7280;">
          No hay miembros registrados en el equipo de farmacia.
        </td>
      `;
      teamTbody.appendChild(tr);
      return;
    }

    filteredTeam.forEach((m) => {
      const tr = document.createElement("tr");
      tr.dataset.id = String(m.id);

      if (m.id === selectedTeamId) {
        tr.classList.add("table-row--selected");
      }

      tr.innerHTML = `
        <td>${m.nombre}</td>
        <td>${m.rol}</td>
        <td>${m.turno}</td>
        <td>
          <span class="badge badge--status ${
            m.activo ? "badge--status-green" : "badge--status-neutral"
          }">
            ${m.activo ? "Activo" : "Inactivo"}
          </span>
        </td>
      `;

      tr.addEventListener("click", () => {
        selectedTeamId = m.id;
        renderTeamRows();
        if (teamSelect) {
          teamSelect.value = String(m.id);
        }
      });

      teamTbody.appendChild(tr);
    });
  }

  function submitProductForm(event) {
    event.preventDefault();

    const data = new FormData(form);

    const nombre = (data.get("nombre") || "").toString().trim();
    if (!nombre) return;

    const codigoRaw = (data.get("codigo") || "").toString().trim();

    const baseObj = {
      codigo: codigoRaw,
      nombre,
      nombreGenerico: (data.get("nombreGenerico") || "").toString().trim(),
      marca: (data.get("marca") || "").toString().trim(),
      categoria: (data.get("categoria") || "").toString().trim(),
      grupoTerapeutico: (data.get("grupoTerapeutico") || "").toString().trim(),
      presentacion: (data.get("presentacion") || "").toString().trim(),
      concentracion: (data.get("concentracion") || "").toString().trim(),
      via: (data.get("via") || "").toString().trim(),
      unidadMedida: (data.get("unidadMedida") || "").toString().trim(),
      stockActual: toNumber(data.get("stockActual")),
      stockMinimo: toNumber(data.get("stockMinimo")),
      precioCompra: toNumber(data.get("precioCompra")),
      precioVenta: toNumber(data.get("precioVenta")),
      impuesto: toNumber(data.get("impuesto")),
      ubicacion: (data.get("ubicacion") || "").toString().trim(),
      equipoResponsableId:
        (data.get("equipoResponsableId") || "").toString().trim() || null,
      refrigerado: !!data.get("refrigerado"),
      controlado: !!data.get("controlado"),
      estado: data.get("activo") ? "Activo" : "Inactivo",
      observaciones: (data.get("observaciones") || "").toString().trim(),
    };

    if (editingProductId) {
      const idx = products.findIndex((p) => p.id === editingProductId);
      if (idx !== -1) {
        const old = products[idx];
        const codigoNuevo =
          baseObj.codigo || old.codigo || generateProductCode(products);
        products[idx] = {
          ...old,
          ...baseObj,
          codigo: codigoNuevo,
          updatedAt: new Date().toISOString(),
        };
        selectedProductId = products[idx].id;
      }
    } else {
      const newId = Date.now();
      const codigo = baseObj.codigo || generateProductCode(products);

      const nuevo = {
        id: newId,
        ...baseObj,
        codigo,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      products.push(nuevo);
      selectedProductId = newId;
    }

    saveProductsToStorage(products);

    editingProductId = null;
    submitBtn.textContent = "Registrar producto";
    form.reset();
    applyProductFilters();
    applyTeamFilters();
  }

  function clearProductForm() {
    form.reset();
    editingProductId = null;
    submitBtn.textContent = "Registrar producto";
    applyProductFilters();
  }

  function markSelectedProductActive() {
    if (!selectedProductId) return;
    const p = products.find((prod) => prod.id === selectedProductId);
    if (!p) return;
    p.estado = "Activo";
    p.updatedAt = new Date().toISOString();
    saveProductsToStorage(products);
    applyProductFilters();
  }

  function markSelectedProductInactive() {
    if (!selectedProductId) return;
    const p = products.find((prod) => prod.id === selectedProductId);
    if (!p) return;
    p.estado = "Inactivo";
    p.updatedAt = new Date().toISOString();
    saveProductsToStorage(products);
    applyProductFilters();
  }

  function markSelectedProductLowStock() {
    if (!selectedProductId) return;
    const p = products.find((prod) => prod.id === selectedProductId);
    if (!p) return;
    p.stockMinimo = toNumber(p.stockActual);
    p.updatedAt = new Date().toISOString();
    saveProductsToStorage(products);
    applyProductFilters();
  }

  function submitTeamForm(event) {
    event.preventDefault();

    const data = new FormData(teamForm);

    const nombre = (data.get("nombre") || "").toString().trim();
    if (!nombre) return;

    const rol = (data.get("rol") || "").toString().trim() || "Otro";
    const turno = (data.get("turno") || "").toString().trim() || "Rotativo";
    const activo = !!data.get("activo");

    const nuevo = {
      id: Date.now(),
      nombre,
      rol,
      turno,
      activo,
      createdAt: new Date().toISOString(),
    };

    team.push(nuevo);
    saveTeamToStorage(team);

    teamForm.reset();
    applyTeamFilters();
  }

  searchInput.addEventListener("input", () => applyProductFilters());
  categorySelect.addEventListener("change", () => applyProductFilters());
  stockStatusSelect.addEventListener("change", () => applyProductFilters());
  statusFilterSelect.addEventListener("change", () => applyProductFilters());

  if (markActiveBtn) {
    markActiveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markSelectedProductActive();
    });
  }

  if (markInactiveBtn) {
    markInactiveBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markSelectedProductInactive();
    });
  }

  if (markLowStockBtn) {
    markLowStockBtn.addEventListener("click", (e) => {
      e.preventDefault();
      markSelectedProductLowStock();
    });
  }

  form.addEventListener("submit", submitProductForm);

  if (clearFormBtn) {
    clearFormBtn.addEventListener("click", (e) => {
      e.preventDefault();
      clearProductForm();
    });
  }

  teamForm.addEventListener("submit", submitTeamForm);
  teamRoleFilterSelect.addEventListener("change", () => applyTeamFilters());

  applyProductFilters();
  applyTeamFilters();
}

/* STORAGE */

function loadProductsFromStorage() {
  try {
    const raw = window.localStorage.getItem(PHARMACY_PRODUCTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveProductsToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(PHARMACY_PRODUCTS_KEY, payload);
  } catch (_) {}
}

function loadTeamFromStorage() {
  try {
    const raw = window.localStorage.getItem(PHARMACY_TEAM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch (_) {
    return [];
  }
}

function saveTeamToStorage(list) {
  try {
    const payload = JSON.stringify(list || []);
    window.localStorage.setItem(PHARMACY_TEAM_KEY, payload);
  } catch (_) {}
}

/* HELPERS */

function normalize(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function toNumber(v) {
  const n = Number(v);
  if (Number.isNaN(n)) return 0;
  return n;
}

function toMoney(v) {
  const n = toNumber(v);
  return n.toFixed(2);
}

function getStockStatus(p) {
  const actual = toNumber(p.stockActual);
  const minimo = toNumber(p.stockMinimo);
  if (actual <= 0) return "zero";
  if (actual <= minimo) return "low";
  return "ok";
}

function badgeClassForStockStatus(status) {
  if (status === "zero") return "badge--status-red";
  if (status === "low") return "badge--status-yellow";
  if (status === "ok") return "badge--status-green";
  return "badge--status-neutral";
}

function badgeClassForProductStatus(estado) {
  const e = (estado || "").toLowerCase();
  if (e.includes("inactivo")) return "badge--status-neutral";
  if (e.includes("activo")) return "badge--status-green";
  return "badge--status-neutral";
}

function getInitials(nombreCompleto) {
  const parts = String(nombreCompleto || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 3);
  if (!parts.length) return "PR";
  const initials = parts.map((p) => p[0].toUpperCase()).join("");
  return initials.slice(0, 3);
}

function generateProductCode(products) {
  const prefix = "MED";
  const count = (products || []).length + 1;
  const padded = String(count).padStart(4, "0");
  return `${prefix}-${padded}`;
}

function getProductFormFields(form) {
  return {
    search: form.closest(".page").querySelector("[data-prod-search]"),
  };
}

function fillProductForm(form, p, team) {
  if (!p) return;
  form.codigo.value = p.codigo || "";
  form.nombre.value = p.nombre || "";
  form.nombreGenerico.value = p.nombreGenerico || "";
  form.marca.value = p.marca || "";
  form.categoria.value = p.categoria || "";
  form.grupoTerapeutico.value = p.grupoTerapeutico || "";
  form.presentacion.value = p.presentacion || "";
  form.concentracion.value = p.concentracion || "";
  form.via.value = p.via || "";
  form.unidadMedida.value = p.unidadMedida || "";
  form.stockActual.value = toNumber(p.stockActual);
  form.stockMinimo.value = toNumber(p.stockMinimo);
  form.precioCompra.value = toNumber(p.precioCompra) || "";
  form.precioVenta.value = toNumber(p.precioVenta) || "";
  form.impuesto.value = toNumber(p.impuesto) || "";
  form.ubicacion.value = p.ubicacion || "";
  form.observaciones.value = p.observaciones || "";

  form.refrigerado.checked = !!p.refrigerado;
  form.controlado.checked = !!p.controlado;
  form.activo.checked = (p.estado || "").toLowerCase() !== "inactivo";

  const teamSelect = form.querySelector("[data-prod-team-select]");
  wireTeamSelectOptions(teamSelect, team, p.equipoResponsableId || null);
}

function wireTeamSelectOptions(selectEl, team, selectedId) {
  if (!selectEl) return;
  const currentValue = selectedId != null ? String(selectedId) : selectEl.value;

  const previous = Array.from(selectEl.options).map((o) => o.value);
  const needRebuild =
    previous.length !== team.length + 1 ||
    team.some((m) => !previous.includes(String(m.id)));

  if (!needRebuild) {
    if (currentValue) selectEl.value = currentValue;
    return;
  }

  selectEl.innerHTML = "";
  const opt0 = document.createElement("option");
  opt0.value = "";
  opt0.textContent = "Sin responsable asignado";
  selectEl.appendChild(opt0);

  team.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = String(m.id);
    opt.textContent = `${m.nombre} (${m.rol})`;
    selectEl.appendChild(opt);
  });

  if (currentValue) {
    selectEl.value = currentValue;
  }
}

function getProductById(list, id) {
  return (list || []).find((p) => p.id === id) || null;
}
