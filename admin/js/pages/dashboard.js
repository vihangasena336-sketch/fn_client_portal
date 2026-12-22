import { listProperties } from "../services/properties.js";
import { listAdminUsers } from "../services/users.js";

const dashboardMarkup = `
  <section class="welcome-card" aria-labelledby="welcome-title">
    <div class="welcome-copy">
      <span class="welcome-kicker">IDS ADMIN WORKSPACE</span>
      <h2 id="welcome-title">Your property portfolio, all in one place.</h2>
      <p>Manage properties, user accounts, and module access from one central workspace.</p>
      <a class="primary-action" href="#properties">
        Manage properties
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
      </a>
    </div>
  </section>

  <div class="section-heading">
    <div><h2>Portfolio snapshot</h2><p>Live totals for properties, property users, and enabled modules.</p></div>
  </div>
  <section class="metric-grid" aria-label="Portfolio summary">
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-icon orange"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3 8 3v16M2 21h20M9 8h1m4 0h1m-6 4h1m4 0h1m-5 9v-4h4v4"/></svg></span>
        <span class="metric-state" id="dashboard-property-state">Loading…</span>
      </div>
      <p class="metric-label">Properties</p><p class="metric-value" id="dashboard-property-count">—</p><p class="metric-foot">Property directory</p>
    </article>
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-icon blue"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1.5a6.5 6.5 0 0 1 13 0V20zM16 5a3.5 3.5 0 0 1 0 6.8m2 2.2a5 5 0 0 1 3.5 4.5V20h-3"/></svg></span>
        <span class="metric-state" id="dashboard-users-state">Loading…</span>
      </div>
      <p class="metric-label">User accounts</p><p class="metric-value" id="dashboard-user-count">—</p><p class="metric-foot">Property users across all properties</p>
    </article>
    <article class="metric-card">
      <div class="metric-top">
        <span class="metric-icon violet"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg></span>
        <span class="metric-state" id="dashboard-modules-state">Loading…</span>
      </div>
      <p class="metric-label">Enabled modules</p><p class="metric-value" id="dashboard-enabled-module-count">—</p><p class="metric-foot">Across all properties</p>
    </article>
  </section>

  <div class="section-heading">
    <div><h2>Admin workspace</h2><p>Choose an area to manage.</p></div>
  </div>
  <section class="workspace-grid" aria-label="Admin sections">
    <a class="workspace-card" href="#properties">
      <span class="workspace-icon orange"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3 8 3v16M2 21h20M9 8h1m4 0h1m-6 4h1m4 0h1m-5 9v-4h4v4"/></svg></span>
      <h3>Properties</h3><p>Property profiles, editions, activation, and limits.</p><span class="card-link">Open section <span aria-hidden="true">→</span></span>
    </a>
    <a class="workspace-card" href="#data-collection">
      <span class="workspace-icon teal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2"/></svg></span>
      <h3>Data collection</h3><p>Download saved property data in IDS Excel templates.</p><span class="card-link">Open section <span aria-hidden="true">→</span></span>
    </a>
    <a class="workspace-card" href="#users">
      <span class="workspace-icon blue"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1.5a6.5 6.5 0 0 1 13 0V20zM16 5a3.5 3.5 0 0 1 0 6.8m2 2.2a5 5 0 0 1 3.5 4.5V20h-3"/></svg></span>
      <h3>Users</h3><p>Property user accounts, each assigned to one property.</p><span class="card-link">Open section <span aria-hidden="true">→</span></span>
    </a>
    <a class="workspace-card" href="#modules">
      <span class="workspace-icon violet"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg></span>
      <h3>Module access</h3><p>Enabled modules and licence settings by property.</p><span class="card-link">Open section <span aria-hidden="true">→</span></span>
    </a>
    <a class="workspace-card" href="#audit-logs">
      <span class="workspace-icon teal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h8l4 4v14H7zM15 3v5h5M10 13h6m-6 4h6M4 7v14h12"/></svg></span>
      <h3>Audit logs</h3><p>Security events and a history of key changes.</p><span class="card-link">Open section <span aria-hidden="true">→</span></span>
    </a>
  </section>

  <aside class="setup-banner" aria-label="Development status">
    <span class="setup-banner-icon" aria-hidden="true">i</span>
    <div><strong>Property and user management</strong><p>Create properties, configure licences and module access, and manage property-user accounts here. IDS administrator management and audit history are in preview.</p></div>
  </aside>
`;

export function renderDashboard(container) {
  container.innerHTML = dashboardMarkup;
  void loadDashboardMetrics(container);
}

async function loadDashboardMetrics(container) {
  const count = container.querySelector("#dashboard-property-count");
  const moduleCount = container.querySelector("#dashboard-enabled-module-count");
  const userCount = container.querySelector("#dashboard-user-count");
  if (!count || !moduleCount || !userCount) return;
  const state = container.querySelector("#dashboard-property-state");
  const moduleState = container.querySelector("#dashboard-modules-state");
  const userState = container.querySelector("#dashboard-users-state");
  const [propertiesResult, usersResult] = await Promise.allSettled([
    listProperties(),
    listAdminUsers()
  ]);
  if (!count.isConnected) return;

  if (propertiesResult.status === "fulfilled") {
    const properties = propertiesResult.value.properties;
    count.textContent = String(properties.length);
    moduleCount.textContent = String(properties.reduce(
      (total, property) => total + property.modules.filter(module => module.enabled).length,
      0
    ));
    if (state) state.textContent = "Connected";
    if (moduleState) moduleState.textContent = "Connected";
  } else {
    count.textContent = "—";
    moduleCount.textContent = "—";
    const message = propertiesResult.reason instanceof Error
      ? `Error: ${propertiesResult.reason.message}`
      : "Error loading properties.";
    if (state) state.textContent = message;
    if (moduleState) moduleState.textContent = message;
  }

  if (usersResult.status === "fulfilled") {
    userCount.textContent = String(usersResult.value.users.length);
    if (userState) userState.textContent = "Connected";
  } else {
    userCount.textContent = "—";
    if (userState) {
      userState.textContent = usersResult.reason instanceof Error
        ? `Error: ${usersResult.reason.message}`
        : "Error loading users.";
    }
  }
}
