import { propertyEditions, propertyLimits, propertyModules } from "../config.js";
import { adminState } from "../state.js";
import { escapeHtml } from "../utils/html.js";
import { createProperty, listProperties, updateProperty } from "../services/properties.js";

function propertiesMarkup(page) {
  return `
    <header class="property-page-header">
      <div>
        <span class="property-page-kicker">PROPERTY MANAGEMENT</span>
        <h2>${page.title}</h2>
        <p>${page.description}</p>
      </div>
      <button class="primary-action property-create-button" id="property-create" type="button">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        Create property
      </button>
    </header>
    <section class="property-workspace property-directory" aria-labelledby="property-list-title">
      <div class="property-toolbar">
        <div><h2 id="property-list-title">Property directory</h2><p>Review property details, IDS version, activation, licences, and enabled modules.</p></div>
        <p class="property-status" id="property-status" role="status">Loading properties…</p>
      </div>
      <div class="property-filters" role="search" aria-label="Filter property directory">
        <label class="admin-field property-filter-search">Search properties
          <input id="property-search" type="search" placeholder="Name or property code" autocomplete="off">
        </label>
        <label class="admin-field">Activation
          <select data-property-filter="activation">
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="not-set">Not set</option>
          </select>
        </label>
        <label class="admin-field">IDS version
          <select data-property-filter="edition">
            <option value="">All versions</option>
            ${Object.keys(propertyEditions).map(edition => `<option value="${escapeHtml(edition)}">${escapeHtml(edition)}</option>`).join("")}
            <option value="Not configured">Not configured</option>
          </select>
        </label>
        <label class="admin-field">Activation date from
          <input type="date" data-property-filter="expiry-from">
        </label>
        <label class="admin-field">Activation date to
          <input type="date" data-property-filter="expiry-to">
        </label>
        <button class="property-filter-reset" id="property-clear-filters" type="button">Clear filters</button>
      </div>
      <div class="property-table-wrap">
        <table class="property-table">
          <thead><tr><th>Property</th><th>IDS version</th><th>Activation</th><th>Enabled modules</th><th>Actions</th></tr></thead>
          <tbody id="property-rows"><tr><td colspan="5">Loading properties…</td></tr></tbody>
        </table>
      </div>
    </section>
    <dialog class="property-dialog" id="property-dialog" aria-labelledby="property-dialog-title">
      <form id="property-form">
        <div class="property-dialog-header">
          <div><span class="eyebrow">PROPERTY SETUP</span><h2 id="property-dialog-title">Create property</h2></div>
          <button class="dialog-close" type="button" data-property-cancel aria-label="Close">×</button>
        </div>
        <p class="property-form-error" id="property-form-error" role="alert" hidden></p>
        <section class="property-form-section">
          <h3>Basic details</h3>
          <div class="property-basic-grid">
            <label class="admin-field">Property name<input name="name" maxlength="120" required autocomplete="organization" placeholder="e.g. Harbour Hotel"></label>
            <label class="admin-field">Property code<input name="propertyCode" maxlength="30" required placeholder="e.g. HOTEL-01"></label>
            <label class="admin-field">Activation valid until<input name="activationExpiresAt" type="date" required></label>
          </div>
        </section>
        <section class="property-form-section">
          <h3>Choose IDS version</h3>
          <div class="property-edition-grid" id="property-editions"></div>
        </section>
        <section class="property-form-section">
          <h3>Extra modules</h3>
          <p class="form-help">Included version modules stay assigned. Select any additional purchased modules below.</p>
          <div class="property-addon-grid" id="property-addons"></div>
        </section>
        <section class="property-form-section">
          <h3>Licence limits</h3>
          <p class="form-help">Enter the licensed capacity for each selected module that needs a limit.</p>
          <div class="property-limit-grid" id="property-limits"></div>
        </section>
        <div class="property-dialog-actions">
          <button class="secondary-action" type="button" data-property-cancel>Cancel</button>
          <button class="primary-action" type="submit" id="property-save">Save property</button>
        </div>
      </form>
    </dialog>
  `;
}

export function getPropertyEdition(property) {
  const configuredEdition = [property.edition, property.idsVersion, property.version]
    .find(value => typeof value === "string" && value.trim());
  if (configuredEdition) return configuredEdition.trim();

  const enabledModules = new Set(
    (Array.isArray(property.modules) ? property.modules : [])
      .filter(module => module.enabled)
      .map(module => module.key)
  );
  const matchingEdition = Object.entries(propertyEditions).find(([, edition]) =>
    edition.modules.length === enabledModules.size && edition.modules.every(module => enabledModules.has(module))
  );
  return matchingEdition?.[0] || "Not configured";
}

export function filterProperties(properties, filters, today = new Date().toISOString().slice(0, 10)) {
  const search = filters.search.trim().toLowerCase();

  return properties.filter(property => {
    const expiry = property.activationExpiresAt || "";
    const active = Boolean(expiry && expiry >= today);
    const edition = getPropertyEdition(property);
    const searchableText = `${property.name || ""} ${property.propertyCode || ""}`.toLowerCase();

    if (search && !searchableText.includes(search)) return false;
    if (filters.activation === "active" && !active) return false;
    if (filters.activation === "expired" && (!expiry || active)) return false;
    if (filters.activation === "not-set" && expiry) return false;
    if (filters.edition && edition !== filters.edition) return false;
    if (filters.expiryFrom && (!expiry || expiry < filters.expiryFrom)) return false;
    if (filters.expiryTo && (!expiry || expiry > filters.expiryTo)) return false;
    return true;
  });
}

export function renderProperties(container, page) {
  container.innerHTML = propertiesMarkup(page);
  void loadProperties(container);
}

async function loadProperties(container) {
  const status = container.querySelector("#property-status");
  const rows = container.querySelector("#property-rows");
  try {
    const result = await listProperties();
    adminState.propertyCache = result.properties;
    renderPropertyRows(container);
  } catch (error) {
    if (status) status.textContent = error instanceof Error ? error.message : "Could not load properties.";
    if (rows) rows.innerHTML = '<tr><td class="property-empty" colspan="5">Property information could not be loaded.</td></tr>';
  }
}

function getFilteredProperties(container) {
  return filterProperties(adminState.propertyCache, {
    search: container.querySelector("#property-search")?.value || "",
    activation: container.querySelector('[data-property-filter="activation"]')?.value || "",
    edition: container.querySelector('[data-property-filter="edition"]')?.value || "",
    expiryFrom: container.querySelector('[data-property-filter="expiry-from"]')?.value || "",
    expiryTo: container.querySelector('[data-property-filter="expiry-to"]')?.value || ""
  });
}

function renderPropertyRows(container) {
  const rows = container.querySelector("#property-rows");
  if (!rows) return;
  const status = container.querySelector("#property-status");
  if (!adminState.propertyCache.length) {
    rows.innerHTML = '<tr><td class="property-empty" colspan="5">No properties yet. Create the first property to get started.</td></tr>';
    if (status) status.textContent = "0 properties in the directory.";
    return;
  }
  const filteredProperties = getFilteredProperties(container);
  const filtersApplied = Boolean(
    container.querySelector("#property-search")?.value.trim() ||
    container.querySelector('[data-property-filter="activation"]')?.value ||
    container.querySelector('[data-property-filter="edition"]')?.value ||
    container.querySelector('[data-property-filter="expiry-from"]')?.value ||
    container.querySelector('[data-property-filter="expiry-to"]')?.value
  );
  if (status) {
    status.textContent = filtersApplied
      ? `${filteredProperties.length} of ${adminState.propertyCache.length} properties match.`
      : `${adminState.propertyCache.length} ${adminState.propertyCache.length === 1 ? "property" : "properties"} in the directory.`;
  }
  if (!filteredProperties.length) {
    rows.innerHTML = '<tr><td class="property-empty" colspan="5">No properties match these filters. Adjust or clear your filters.</td></tr>';
    return;
  }
  rows.innerHTML = filteredProperties.map(property => {
    const modules = Array.isArray(property.modules) ? property.modules : [];
    const enabled = modules.filter(module => module.enabled).map(module => propertyModules[module.key] || module.key);
    const edition = getPropertyEdition(property);
    const expiry = property.activationExpiresAt || "";
    const active = expiry && expiry >= new Date().toISOString().slice(0, 10);
    return `
      <tr>
        <td class="property-identity"><strong>${escapeHtml(property.name)}</strong><small>${escapeHtml(property.propertyCode)}</small></td>
        <td><span class="property-version">${escapeHtml(edition)}</span></td>
        <td class="property-activation-cell">
          <span class="property-activation ${active ? "active" : expiry ? "expired" : ""}">${active ? "Active" : expiry ? "Expired" : "Not set"}</span>
          ${expiry ? `<small>${escapeHtml(expiry)}</small>` : ""}
        </td>
        <td><div class="property-module-badges">${enabled.map(name => `<span>${escapeHtml(name)}</span>`).join("") || "<span class=\"property-no-modules\">None</span>"}</div></td>
        <td><div class="property-row-actions">
          <button class="secondary-action property-edit-button" type="button" data-edit-property="${escapeHtml(property.propertyCode)}" aria-label="Edit ${escapeHtml(property.name)}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/></svg>
            Edit
          </button>
        </div></td>
      </tr>
    `;
  }).join("");
}

function selectedPropertyModules() {
  return new Set([...propertyEditions[adminState.propertyEdition].modules, ...adminState.propertyAddons]);
}

function renderEditionOptions(container) {
  const box = container.querySelector("#property-editions");
  if (!box) return;
  box.innerHTML = Object.entries(propertyEditions).map(([name, edition]) => `
    <label class="property-edition-card ${adminState.propertyEdition === name ? "selected" : ""}">
      <input type="radio" name="edition" value="${name}" ${adminState.propertyEdition === name ? "checked" : ""}>
      <span class="property-edition-name">${name}</span>
      <span class="property-edition-description">${edition.description}</span>
      <span class="property-edition-count">${edition.modules.length} included modules</span>
      <span class="property-edition-modules">${edition.modules.map(key => `<i>${escapeHtml(propertyModules[key])}</i>`).join("")}</span>
    </label>
  `).join("");
  renderPropertyAddons(container);
  renderPropertyLimits(container);
}

function renderPropertyAddons(container) {
  const box = container.querySelector("#property-addons");
  if (!box) return;
  const included = propertyEditions[adminState.propertyEdition].modules;
  const extras = Object.keys(propertyModules).filter(key => !included.includes(key));
  if (!extras.length) {
    box.innerHTML = '<p class="form-help">All IDS modules are included in this version.</p>';
    return;
  }
  box.innerHTML = extras.map(key => `
    <label class="property-addon">
      <input type="checkbox" data-property-addon="${key}" ${adminState.propertyAddons.has(key) ? "checked" : ""}>
      <span>${escapeHtml(propertyModules[key])}</span>
    </label>
  `).join("");
}

function renderPropertyLimits(container) {
  const box = container.querySelector("#property-limits");
  if (!box) return;
  const selected = selectedPropertyModules();
  box.innerHTML = Object.entries(propertyLimits)
    .filter(([key]) => selected.has(key))
    .map(([key, config]) => `
      <label class="admin-field">${escapeHtml(config.label)}
        <input type="number" min="1" max="100000" step="1" required data-property-limit="${key}" value="${escapeHtml(adminState.propertyLimitValues[key] ?? "")}">
      </label>
    `).join("");
}

function openPropertyDialog(container, property = null) {
  const form = container.querySelector("#property-form");
  const dialog = container.querySelector("#property-dialog");
  if (!form || !dialog) return;
  adminState.editingProperty = property;
  const editionLabel = property ? getPropertyEdition(property) : "";
  const matchedEdition = Object.keys(propertyEditions).find(name => name.toLowerCase() === editionLabel.toLowerCase());
  adminState.propertyEdition = matchedEdition || "Genie";
  const included = propertyEditions[adminState.propertyEdition].modules;
  adminState.propertyAddons = new Set((property?.modules || [])
    .filter(module => module.enabled && !included.includes(module.key))
    .map(module => module.key));
  adminState.propertyLimitValues = {
    fo: property?.frontOfficeRoomLimit ?? "",
    pos: property?.posOutletLimit ?? "",
    bqt: property?.banquetVenueLimit ?? ""
  };
  form.elements.name.value = property?.name || "";
  form.elements.propertyCode.value = property?.propertyCode || "";
  form.elements.propertyCode.readOnly = !!property;
  form.elements.activationExpiresAt.value = property?.activationExpiresAt || "";
  form.querySelector("#property-dialog-title").textContent = property ? "Edit property" : "Create property";
  form.querySelector("#property-save").textContent = property ? "Save changes" : "Create property";
  form.querySelector("#property-form-error").hidden = true;
  form.elements.activationExpiresAt.min = new Date().toISOString().slice(0, 10);
  renderEditionOptions(container);
  dialog.showModal();
}

async function saveProperty(container, form) {
  const errorMessage = form.querySelector("#property-form-error");
  const saveButton = form.querySelector("#property-save");
  const modules = [...selectedPropertyModules()];
  const payload = {
    name: form.elements.name.value.trim(),
    edition: adminState.propertyEdition,
    activationExpiresAt: form.elements.activationExpiresAt.value,
    frontOfficeRoomLimit: modules.includes("fo") ? Number(adminState.propertyLimitValues.fo) : null,
    posOutletLimit: modules.includes("pos") ? Number(adminState.propertyLimitValues.pos) : null,
    banquetVenueLimit: modules.includes("bqt") ? Number(adminState.propertyLimitValues.bqt) : null,
    modules
  };
  if (!adminState.editingProperty) payload.propertyCode = form.elements.propertyCode.value.trim();

  saveButton.disabled = true;
  errorMessage.hidden = true;
  try {
    if (adminState.editingProperty) {
      await updateProperty(adminState.editingProperty.propertyCode, payload);
    } else {
      await createProperty(payload);
    }
    container.querySelector("#property-dialog").close();
    const status = container.querySelector("#property-status");
    if (status) status.textContent = adminState.editingProperty ? "Property updated." : "Property created.";
    await loadProperties(container);
  } catch (error) {
    errorMessage.textContent = error instanceof Error ? error.message : "Could not save this property.";
    errorMessage.hidden = false;
  } finally {
    saveButton.disabled = false;
  }
}

export function setupPropertiesEvents(container) {
  container.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("#property-clear-filters")) {
      const search = container.querySelector("#property-search");
      if (search) search.value = "";
      for (const filter of container.querySelectorAll("[data-property-filter]")) filter.value = "";
      renderPropertyRows(container);
      return;
    }
    if (target.closest("#property-create")) {
      openPropertyDialog(container);
      return;
    }
    if (target.closest("[data-property-cancel]")) {
      container.querySelector("#property-dialog")?.close();
      return;
    }
    const editButton = target.closest("[data-edit-property]");
    if (editButton) {
      const property = adminState.propertyCache.find(item => item.propertyCode === editButton.getAttribute("data-edit-property"));
      if (property) openPropertyDialog(container, property);
    }
  });

  container.addEventListener("change", event => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLSelectElement)) return;
    if (target.dataset.propertyFilter) {
      renderPropertyRows(container);
      return;
    }
    if (target.name === "edition" && target.checked && Object.hasOwn(propertyEditions, target.value)) {
      adminState.propertyEdition = target.value;
      for (const moduleKey of propertyEditions[adminState.propertyEdition].modules) adminState.propertyAddons.delete(moduleKey);
      renderEditionOptions(container);
    } else if (target.dataset.propertyAddon) {
      if (target.checked) adminState.propertyAddons.add(target.dataset.propertyAddon);
      else adminState.propertyAddons.delete(target.dataset.propertyAddon);
      renderPropertyLimits(container);
    } else if (target.dataset.propertyLimit) {
      adminState.propertyLimitValues[target.dataset.propertyLimit] = target.value;
    }
  });

  container.addEventListener("input", event => {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.id === "property-search") {
      renderPropertyRows(container);
      return;
    }
    if (target instanceof HTMLInputElement && target.dataset.propertyLimit) {
      adminState.propertyLimitValues[target.dataset.propertyLimit] = target.value;
    }
  });

  container.addEventListener("submit", event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== "property-form") return;
    event.preventDefault();
    void saveProperty(container, form);
  });
}
