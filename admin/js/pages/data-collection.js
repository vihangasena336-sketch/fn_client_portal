import { propertyModules } from "../config.js";
import { adminState } from "../state.js";
import { escapeHtml } from "../utils/html.js";
import { getPropertyModuleData, listProperties } from "../services/properties.js";

const MAX_VIEW_ROWS = 200;
const MAX_VIEW_COLUMNS = 12;
const VIEW_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="3"/></svg>';
const DOWNLOAD_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5"/><path d="M4 19v2h16v-2"/></svg>';

// Data loaded by "View data", keyed by "<propertyCode>:<moduleKey>".
// The Download button inside the viewer exports exactly what is on screen.
const viewCache = new Map();
let activeView = null; // { propertyCode, moduleKey }

/* ---------- Markup ---------- */

function dataCollectionMarkup(page) {
  return `
    <div class="section-heading">
      <div><h2>${page.title}</h2><p>${page.description}</p></div>
    </div>
    <dialog class="data-viewer" id="data-viewer" aria-label="Saved module data viewer" aria-live="polite"></dialog>
    <section class="section-intro" aria-label="${page.heading}">
      <span class="workspace-icon ${page.tone}">${page.icon}</span>
      <div><h2>${page.heading}</h2><p>${page.description}</p></div>
    </section>
    <section class="property-workspace data-collection-workspace" aria-labelledby="data-collection-title">
      <div class="property-toolbar">
        <div><h2 id="data-collection-title">Export saved data</h2><p>Choose a property to see its modules, then view or download each module's data.</p></div>
      </div>
      <div class="data-collection-fields">
        <label class="admin-field">Property code
          <select id="data-collection-property" disabled>
            <option value="">Loading properties…</option>
          </select>
        </label>
      </div>
      <p class="property-status" id="data-collection-status" role="status">Loading properties…</p>
      <div class="property-table-wrap" id="data-collection-table-wrap" hidden>
        <table class="property-table data-module-table">
          <thead>
            <tr><th>Module</th><th>Status</th><th class="data-actions-heading">Actions</th></tr>
          </thead>
          <tbody id="data-collection-modules"></tbody>
        </table>
      </div>
    </section>
  `;
}

function moduleRowsMarkup(modules) {
  return modules.map(module => {
    const key = escapeHtml(module.key);
    const name = escapeHtml(propertyModules[module.key] || module.key);
    return `
      <tr>
        <td><strong>${name}</strong><small>${key}</small></td>
        <td><span class="module-state ${module.enabled ? "enabled" : "disabled"}">${module.enabled ? "Enabled" : "Disabled"}</span></td>
        <td>
          <div class="module-actions">
            <button class="module-icon-button view" type="button" data-view-module="${key}" aria-label="View ${name} data" title="View ${name} data" aria-pressed="false">${VIEW_ICON}</button>
            <button class="module-icon-button download" type="button" data-download-module="${key}" aria-label="Download ${name} workbook" title="Download ${name} workbook">${DOWNLOAD_ICON}</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

/* ---------- Helpers ---------- */

function moduleName(key) {
  return propertyModules[key] || key;
}

function selectedProperty(container) {
  const select = container.querySelector("#data-collection-property");
  return adminState.propertyCache.find(item => item.propertyCode === select?.value) || null;
}

function setStatus(container, message) {
  const status = container.querySelector("#data-collection-status");
  if (status) status.textContent = message;
}

function setPressed(container, moduleKey) {
  container.querySelectorAll("[data-view-module]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.viewModule === moduleKey));
  });
}

function isActive(propertyCode, moduleKey) {
  return activeView?.propertyCode === propertyCode && activeView?.moduleKey === moduleKey;
}

function formatLabel(key) {
  const text = String(key).replace(/[-_]+/g, " ").trim();
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "Screen";
}

function cellText(value) {
  if (value === null || value === undefined) return "";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

/* ---------- Saved-data viewer ----------
   Adjust extractRows() if your saved "screens" use a different shape. */

function extractRows(screen) {
  if (Array.isArray(screen)) return screen;
  if (!screen || typeof screen !== "object") return [];
  for (const key of ["rows", "data", "items", "records", "entries"]) {
    if (Array.isArray(screen[key])) return screen[key];
  }
  return [];
}

function normalizeScreens(screens) {
  const entries = Array.isArray(screens)
    ? screens.map((screen, index) => [screen?.name || screen?.title || screen?.label || screen?.key || `Screen ${index + 1}`, screen])
    : Object.entries(screens || {});
  return entries.map(([key, screen]) => ({
    title: (screen && !Array.isArray(screen) && (screen.title || screen.name || screen.label)) || formatLabel(key),
    rows: extractRows(screen)
  }));
}

function rowsTableMarkup(rows) {
  const shown = rows.slice(0, MAX_VIEW_ROWS);
  const first = shown[0];
  let headers;
  let bodyRows;

  if (Array.isArray(first)) {
    const width = Math.min(Math.max(...shown.map(row => row.length)), MAX_VIEW_COLUMNS);
    headers = Array.from({ length: width }, (_, index) => `Column ${index + 1}`);
    bodyRows = shown.map(row => headers.map((_, index) => cellText(row[index])));
  } else {
    const keys = [];
    for (const row of shown.slice(0, 50)) {
      if (row && typeof row === "object") {
        for (const key of Object.keys(row)) if (!keys.includes(key)) keys.push(key);
      }
    }
    headers = keys.slice(0, MAX_VIEW_COLUMNS);
    bodyRows = shown.map(row => headers.map(key => cellText(row?.[key])));
  }

  return `
    <div class="property-table-wrap data-screen-table">
      <table class="property-table">
        <thead><tr>${headers.map(header => `<th>${escapeHtml(formatLabel(header))}</th>`).join("")}</tr></thead>
        <tbody>${bodyRows.map(cells => `<tr>${cells.map(cell => `<td title="${escapeHtml(cell)}">${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
    ${rows.length > MAX_VIEW_ROWS ? `<p class="data-note">Showing the first ${MAX_VIEW_ROWS} of ${rows.length} rows. Download the workbook to get everything.</p>` : ""}
  `;
}

function screenMarkup(screen) {
  return `
    <div class="data-screen">
      <h4>${escapeHtml(screen.title)} <span>${screen.rows.length} ${screen.rows.length === 1 ? "row" : "rows"}</span></h4>
      ${screen.rows.length ? rowsTableMarkup(screen.rows) : '<p class="data-empty">No saved rows on this screen.</p>'}
    </div>
  `;
}

function viewerMarkup(property, moduleKey, data) {
  const screens = normalizeScreens(data.screens);
  const total = screens.reduce((sum, screen) => sum + screen.rows.length, 0);
  return `
    <div class="data-viewer-header">
      <div>
        <h3 id="data-viewer-title">${escapeHtml(moduleName(moduleKey))} data</h3>
        <p>${escapeHtml(property.name)} · ${total} saved ${total === 1 ? "row" : "rows"}</p>
      </div>
      <div class="module-actions">
        <button class="module-icon-button download" type="button" data-viewer-download aria-label="Download ${escapeHtml(moduleName(moduleKey))} workbook" title="Download workbook">${DOWNLOAD_ICON}</button>
        <button class="secondary-action" type="button" data-viewer-close>Close</button>
      </div>
    </div>
    ${screens.length ? screens.map(screenMarkup).join("") : '<p class="data-empty">No saved data for this module yet.</p>'}
  `;
}

function closeViewer(container) {
  activeView = null;
  const viewer = container.querySelector("#data-viewer");
  if (viewer) {
    if (viewer.open) viewer.close();
    viewer.innerHTML = "";
  }
  setPressed(container, "");
}

async function loadModuleData(property, moduleKey) {
  const data = await getPropertyModuleData(property.propertyCode, moduleKey);
  viewCache.set(`${property.propertyCode}:${moduleKey}`, data);
  return data;
}

async function openViewer(container, moduleKey, button) {
  const property = selectedProperty(container);
  const viewer = container.querySelector("#data-viewer");
  if (!property || !viewer) return;

  activeView = { propertyCode: property.propertyCode, moduleKey };
  setPressed(container, moduleKey);
  viewer.innerHTML = '<p class="data-empty">Loading saved data…</p>';
  if (!viewer.open) viewer.showModal();
  button.disabled = true;
  try {
    const data = await loadModuleData(property, moduleKey);
    if (!isActive(property.propertyCode, moduleKey)) return;
    viewer.innerHTML = viewerMarkup(property, moduleKey, data);
    setStatus(container, `Viewing ${moduleName(moduleKey)} data for ${property.name}.`);
  } catch (error) {
    if (!isActive(property.propertyCode, moduleKey)) return;
    viewer.innerHTML = `<p class="property-form-error" role="alert">${escapeHtml(error instanceof Error ? error.message : "Could not load saved data.")}</p>`;
  } finally {
    button.disabled = false;
  }
}

/* ---------- Modules table ---------- */

function renderModules(container) {
  const wrap = container.querySelector("#data-collection-table-wrap");
  const body = container.querySelector("#data-collection-modules");
  if (!wrap || !body) return;

  closeViewer(container);
  const property = selectedProperty(container);
  if (!property) {
    wrap.hidden = true;
    body.innerHTML = "";
    setStatus(container, "Select a property code to see its modules.");
    return;
  }

  const modules = property.modules || [];
  wrap.hidden = false;
  if (!modules.length) {
    body.innerHTML = '<tr><td class="property-empty" colspan="3">No modules are configured for this property.</td></tr>';
    setStatus(container, `${property.name} has no modules configured for export.`);
    return;
  }
  body.innerHTML = moduleRowsMarkup(modules);
  setStatus(container, `${property.name}: ${modules.length} ${modules.length === 1 ? "module" : "modules"} available. Disabled modules can still be exported.`);
}

export function renderDataCollection(container, page) {
  viewCache.clear();
  activeView = null;
  container.innerHTML = dataCollectionMarkup(page);
  container.querySelector("#data-viewer")?.addEventListener("close", () => {
    activeView = null;
    setPressed(container, "");
  });
  void loadDataCollectionProperties(container);
}

async function loadDataCollectionProperties(container) {
  const select = container.querySelector("#data-collection-property");
  if (!select) return;

  try {
    const result = await listProperties();
    adminState.propertyCache = result.properties;
    if (!adminState.propertyCache.length) {
      select.innerHTML = '<option value="">No properties available</option>';
      select.disabled = true;
      setStatus(container, "Create a property before exporting data.");
      return;
    }
    select.innerHTML = '<option value="">Select a property…</option>' + adminState.propertyCache.map(property =>
      `<option value="${escapeHtml(property.propertyCode)}">${escapeHtml(property.propertyCode)} — ${escapeHtml(property.name)}</option>`
    ).join("");
    select.disabled = false;
    setStatus(container, "Select a property code to see its modules.");
  } catch (error) {
    select.innerHTML = '<option value="">Could not load properties</option>';
    select.disabled = true;
    setStatus(container, error instanceof Error ? error.message : "Could not load properties.");
  }
}

/* ---------- Excel export ---------- */

async function getWorkbookExporter() {
  if (!adminState.exporterFramePromise) {
    adminState.exporterFramePromise = new Promise((resolve, reject) => {
      const frame = document.createElement("iframe");
      const timer = window.setTimeout(() => reject(new Error("The Excel exporter did not load in time.")), 30000);
      frame.hidden = true;
      frame.title = "IDS Excel workbook generator";
      frame.addEventListener("load", () => {
        window.clearTimeout(timer);
        if (typeof frame.contentWindow?.__idsAdminExport !== "function") {
          reject(new Error("The user-side Excel workbook generator is unavailable."));
          return;
        }
        resolve(frame);
      }, { once: true });
      frame.addEventListener("error", () => {
        window.clearTimeout(timer);
        reject(new Error("Could not load the user-side Excel workbook generator."));
      }, { once: true });
      frame.src = "/index.html?admin-export=1";
      document.body.appendChild(frame);
    }).catch(error => {
      adminState.exporterFramePromise = null;
      throw error;
    });
  }
  return adminState.exporterFramePromise;
}

// cachedData is passed when downloading from the viewer; otherwise the latest data is fetched.
async function downloadWorkbook(container, property, moduleKey, button, cachedData = null) {
  button.disabled = true;
  setStatus(container, `Preparing the ${moduleName(moduleKey)} Excel workbook…`);
  try {
    const data = cachedData || await getPropertyModuleData(property.propertyCode, moduleKey);
    const exporter = await getWorkbookExporter();
    const workbook = await exporter.contentWindow.__idsAdminExport({
      moduleKey,
      property: {
        ...property,
        ...data.property
      },
      screens: data.screens
    });
    const url = URL.createObjectURL(workbook.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = workbook.fileName;
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    setStatus(container, `Downloaded ${workbook.savedRows} saved rows in ${workbook.fileName}.`);
  } catch (error) {
    setStatus(container, error && typeof error.message === "string"
      ? error.message
      : "Could not create the Excel workbook.");
  } finally {
    button.disabled = false;
  }
}

/* ---------- Events ---------- */

export function setupDataCollectionEvents(container) {
  container.addEventListener("change", event => {
    if (event.target instanceof HTMLSelectElement && event.target.id === "data-collection-property") {
      renderModules(container);
    }
  });

  container.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const viewButton = target.closest("[data-view-module]");
    if (viewButton instanceof HTMLButtonElement) {
      void openViewer(container, viewButton.dataset.viewModule, viewButton);
      return;
    }

    const downloadButton = target.closest("[data-download-module]");
    if (downloadButton instanceof HTMLButtonElement) {
      const property = selectedProperty(container);
      if (property) void downloadWorkbook(container, property, downloadButton.dataset.downloadModule, downloadButton);
      return;
    }

    const viewerDownload = target.closest("[data-viewer-download]");
    if (viewerDownload instanceof HTMLButtonElement && activeView) {
      const property = selectedProperty(container);
      const cached = viewCache.get(`${activeView.propertyCode}:${activeView.moduleKey}`);
      if (property && cached) void downloadWorkbook(container, property, activeView.moduleKey, viewerDownload, cached);
      return;
    }

    if (target.closest("[data-viewer-close]")) closeViewer(container);
  });
}