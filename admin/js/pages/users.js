import { adminState } from "../state.js";
import { escapeHtml } from "../utils/html.js";
import { propertyModules } from "../config.js";
import { listProperties } from "../services/properties.js";
import { createAdminUser, listAdminUsers } from "../services/users.js";

const USERNAME_FORMAT = /^[a-z0-9._]{3,20}$/;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function usersMarkup(page) {
  return `
    <div class="section-heading">
      <div><h2>${page.title}</h2><p>${page.description}</p></div>
    </div>
    <section class="property-workspace" aria-labelledby="user-list-title">
      <div class="property-toolbar">
        <div><h2 id="user-list-title">Property user accounts</h2><p>Each account belongs to one property. A property can have multiple user accounts.</p></div>
        <button class="primary-action property-create-button" id="admin-user-create" type="button">Create user</button>
      </div>
      <p class="property-status" id="user-status" role="status">Loading users…</p>
      <div class="property-table-wrap">
        <table class="property-table">
          <thead><tr><th>Username</th><th>Name</th><th>Assigned property</th><th>Module access</th><th>Access until</th></tr></thead>
          <tbody id="admin-user-rows"><tr><td colspan="5">Loading users…</td></tr></tbody>
        </table>
      </div>
    </section>
    <dialog class="property-dialog user-dialog" id="admin-user-dialog" aria-labelledby="admin-user-dialog-title">
      <form id="admin-user-form">
        <div class="property-dialog-header">
          <div><span class="eyebrow">PROPERTY USER</span><h2 id="admin-user-dialog-title">Create user</h2></div>
          <button class="dialog-close" type="button" data-user-cancel aria-label="Close">×</button>
        </div>
        <p class="property-form-error" id="admin-user-error" role="alert" hidden></p>
        <section class="property-form-section">
          <h3>User details</h3>
          <div class="property-basic-grid">
            <label class="admin-field">Username or email<input name="username" minlength="3" maxlength="40" required autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="e.g. frontdesk or asha@example.com"></label>
            <label class="admin-field">Initial password<input name="password" type="password" minlength="12" maxlength="128" required autocomplete="new-password"></label>
            <label class="admin-field">First name<input name="firstName" maxlength="40" required autocomplete="given-name"></label>
            <label class="admin-field">Last name<input name="lastName" maxlength="40" required autocomplete="family-name"></label>
          </div>
          <p class="form-help">Use a 3–20 character username (letters, numbers, dots, underscores) or an email address like name@example.com. Passwords need 12–128 characters.</p>
        </section>
        <section class="property-form-section">
          <h3>Assign property</h3>
          <p class="form-help">Each user is assigned to exactly one property.</p>
          <label class="admin-field user-property-field">Property
            <select name="propertyCode" id="admin-user-property" required>
              <option value="">Choose a property…</option>
            </select>
          </label>
          <p class="form-help" id="admin-user-property-context">Choose which enabled modules the user can access.</p>
        </section>
        <section class="property-form-section">
          <h3>Module access</h3>
          <p class="form-help">Choose which enabled modules this user can access.</p>
          <div class="user-module-options" id="admin-user-module-options">
            <p class="form-help">Choose a property to see its enabled modules.</p>
          </div>
          <p class="property-form-error" id="admin-user-module-error" role="alert" hidden></p>
        </section>
        <section class="property-form-section">
          <h3>Account access</h3>
          <div class="property-basic-grid">
            <label class="admin-field">User access expires<input name="restrictedAt" id="admin-user-restricted-at" type="date" required></label>
          </div>
          <p class="form-help" id="admin-user-expiry-help">Defaults to the selected property's activation expiry. You can set an earlier date.</p>
        </section>
        <div class="property-dialog-actions">
          <button class="secondary-action" type="button" data-user-cancel>Cancel</button>
          <button class="primary-action" type="submit" id="admin-user-save">Create user</button>
        </div>
      </form>
    </dialog>
  `;
}

export function renderUsers(container, page) {
  container.innerHTML = usersMarkup(page);
  void loadAdminUsers(container);
}

function renderAdminUserRows(container) {
  const rows = container.querySelector("#admin-user-rows");
  if (!rows) return;
  if (!adminState.userCache.length) {
    rows.innerHTML = '<tr><td class="property-empty" colspan="5">No property users yet. Create a user to grant access.</td></tr>';
    return;
  }
  rows.innerHTML = adminState.userCache.map(user => `
    <tr>
      <td><strong>${escapeHtml(user.username)}</strong></td>
      <td>${escapeHtml(`${user.firstName || ""} ${user.lastName || ""}`.trim())}</td>
      <td><strong>${escapeHtml(user.property?.name || "Property unavailable")}</strong><small>${escapeHtml(user.property?.propertyCode || "")}</small></td>
      <td>${escapeHtml((user.modules || []).map(moduleKey => propertyModules[moduleKey] || moduleKey).join(", ") || "No modules")}</td>
      <td>${escapeHtml(user.blocked ? "Blocked" : user.restrictedAt || "No expiry")}</td>
    </tr>
  `).join("");
}

async function loadAdminUsers(container) {
  const status = container.querySelector("#user-status");
  const rows = container.querySelector("#admin-user-rows");
  try {
    const [propertiesResult, usersResult] = await Promise.all([listProperties(), listAdminUsers()]);
    adminState.propertyCache = propertiesResult.properties;
    adminState.userCache = usersResult.users;
    renderAdminUserRows(container);
    const createButton = container.querySelector("#admin-user-create");
    if (createButton) createButton.disabled = adminState.propertyCache.length === 0;
    if (status) {
      status.textContent = adminState.propertyCache.length
        ? `${adminState.userCache.length} ${adminState.userCache.length === 1 ? "user" : "users"} across ${adminState.propertyCache.length} ${adminState.propertyCache.length === 1 ? "property" : "properties"}.`
        : "Create a property before adding a user.";
    }
  } catch (error) {
    if (status) status.textContent = error instanceof Error ? error.message : "Could not load property users.";
    if (rows) rows.innerHTML = '<tr><td class="property-empty" colspan="5">User information could not be loaded.</td></tr>';
  }
}

function renderUserProperties(form) {
  const select = form.elements.propertyCode;
  const currentCode = adminState.selectedUserPropertyCode;
  select.innerHTML = '<option value="">Choose a property…</option>' + adminState.propertyCache.map(property =>
    `<option value="${escapeHtml(property.propertyCode)}">${escapeHtml(property.name)} · ${escapeHtml(property.propertyCode)}</option>`
  ).join("");
  select.value = currentCode;
}

function renderUserModuleOptions(form, propertyCode) {
  const options = form.querySelector("#admin-user-module-options");
  const property = adminState.propertyCache.find(item => item.propertyCode === propertyCode);
  const enabledModules = (property?.modules || [])
    .filter(module => module.enabled && propertyModules[module.key])
    .map(module => module.key);
  options.innerHTML = enabledModules.length
    ? enabledModules.map(moduleKey => `
        <label class="user-module-option">
          <input type="checkbox" name="moduleKeys" value="${escapeHtml(moduleKey)}">
          <span>${escapeHtml(propertyModules[moduleKey])}</span>
        </label>
      `).join("")
    : '<p class="form-help">No modules are enabled for this property. Enable a module before creating a user.</p>';
  form.querySelector("#admin-user-module-error").hidden = true;
}

function openAdminUserDialog(container) {
  const form = container.querySelector("#admin-user-form");
  const dialog = container.querySelector("#admin-user-dialog");
  if (!form || !dialog || !adminState.propertyCache.length) return;
  form.reset();
  adminState.selectedUserPropertyCode = "";
  form.querySelector("#admin-user-error").hidden = true;
  form.elements.restrictedAt.min = new Date().toISOString().slice(0, 10);
  form.elements.restrictedAt.removeAttribute("max");
  clearUserValidation(form);
  renderUserProperties(form);
  renderUserModuleOptions(form, "");
  dialog.showModal();
}

function selectUserProperty(form, propertyCode) {
  adminState.selectedUserPropertyCode = propertyCode;
  const property = adminState.propertyCache.find(item => item.propertyCode === propertyCode);
  const today = new Date().toISOString().slice(0, 10);
  const activationExpiry = property?.activationExpiresAt || "";
  const hasFutureExpiry = activationExpiry >= today;
  form.elements.restrictedAt.max = hasFutureExpiry ? activationExpiry : "";
  if (!hasFutureExpiry) form.elements.restrictedAt.removeAttribute("max");
  form.elements.restrictedAt.value = hasFutureExpiry ? activationExpiry : today;
  form.querySelector("#admin-user-property-context").textContent = property
    ? `${property.name} · Property code: ${property.propertyCode}. Select the modules this user needs.`
    : "Choose which enabled modules the user can access.";
  form.querySelector("#admin-user-expiry-help").textContent = hasFutureExpiry
    ? "Defaults to the property's activation expiry. You can set an earlier date, but not a later one."
    : "The property's activation expiry is not in the future. Account expiry must be today or later.";
  renderUserModuleOptions(form, propertyCode);
}

function clearUserValidation(form) {
  for (const name of ["username", "firstName", "lastName"]) {
    form.elements[name].setCustomValidity("");
  }
}

function validateAdminUserForm(form) {
  const username = form.elements.username;
  const firstName = form.elements.firstName;
  const lastName = form.elements.lastName;
  const normalizedUsername = username.value.trim().toLowerCase();
  const isValidUsername = USERNAME_FORMAT.test(normalizedUsername) && normalizedUsername !== "ids";
  const isValidEmail = normalizedUsername.length <= 40 && EMAIL_FORMAT.test(normalizedUsername);
  username.setCustomValidity(isValidUsername || isValidEmail
    ? ""
    : "Enter a 3–20 character username or a valid email address like name@example.com (up to 40 characters).");
  firstName.setCustomValidity(firstName.value.trim() ? "" : "Enter a first name.");
  lastName.setCustomValidity(lastName.value.trim() ? "" : "Enter a last name.");
  const moduleInputs = form.querySelectorAll('input[name="moduleKeys"]');
  const moduleError = form.querySelector("#admin-user-module-error");
  const hasSelectedModules = form.querySelector('input[name="moduleKeys"]:checked');
  if (!hasSelectedModules) {
    moduleError.textContent = moduleInputs.length
      ? "Select at least one module for this user."
      : "This property has no enabled modules. Enable a module before creating a user.";
    moduleError.hidden = false;
  } else {
    moduleError.hidden = true;
  }
  return form.reportValidity() && !!hasSelectedModules;
}

async function saveAdminUser(container, form) {
  if (!validateAdminUserForm(form)) return;
  const errorMessage = form.querySelector("#admin-user-error");
  const saveButton = form.querySelector("#admin-user-save");
  const payload = {
    username: form.elements.username.value.trim().toLowerCase(),
    password: form.elements.password.value,
    firstName: form.elements.firstName.value.trim(),
    lastName: form.elements.lastName.value.trim(),
    propertyCode: form.elements.propertyCode.value,
    moduleKeys: Array.from(form.querySelectorAll('input[name="moduleKeys"]:checked'), input => input.value),
    restrictedAt: form.elements.restrictedAt.value
  };
  saveButton.disabled = true;
  errorMessage.hidden = true;
  try {
    await createAdminUser(payload);
    form.reset();
    container.querySelector("#admin-user-dialog").close();
    await loadAdminUsers(container);
    const status = container.querySelector("#user-status");
    if (status) status.textContent = "User created successfully.";
  } catch (error) {
    errorMessage.textContent = error instanceof Error ? error.message : "Could not create this user.";
    errorMessage.hidden = false;
  } finally {
    saveButton.disabled = false;
  }
}

export function setupUsersEvents(container) {
  container.addEventListener("click", event => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest("#admin-user-create")) {
      openAdminUserDialog(container);
    } else if (target.closest("[data-user-cancel]")) {
      container.querySelector("#admin-user-dialog")?.close();
    }
  });

  container.addEventListener("change", event => {
    const target = event.target;
    const form = container.querySelector("#admin-user-form");
    if (!form) return;
    if (target instanceof HTMLInputElement && target.name === "moduleKeys") {
      if (form.querySelector('input[name="moduleKeys"]:checked')) {
        form.querySelector("#admin-user-module-error").hidden = true;
      }
      return;
    }
    if (target instanceof HTMLSelectElement && target.id === "admin-user-property") {
      selectUserProperty(form, target.value);
    }
  });

  container.addEventListener("input", event => {
    const target = event.target;
    if (target instanceof HTMLInputElement && ["username", "firstName", "lastName"].includes(target.name)) {
      target.setCustomValidity("");
    }
  });

  container.addEventListener("submit", event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || form.id !== "admin-user-form") return;
    event.preventDefault();
    void saveAdminUser(container, form);
  });
}
