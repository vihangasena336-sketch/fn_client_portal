async function readJson(response) {
  const result = await response.json();
  if (!response.ok) {
    throw new Error(typeof result.error === "string" ? result.error : "The request could not be completed.");
  }
  return result;
}

export async function loginAdmin(username, password) {
  const response = await fetch("/api/admin/login", {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });
  return readJson(response);
}

export async function getAdminSession() {
  const response = await fetch("/api/admin/session", {
    credentials: "same-origin",
    headers: { "Accept": "application/json" }
  });
  if (response.status === 401 || response.status === 403) return null;
  return readJson(response);
}

export async function logoutAdmin() {
  const response = await fetch("/api/admin/logout", {
    method: "POST",
    credentials: "same-origin"
  });
  if (response.status === 401 || response.status === 403) return;
  if (!response.ok) await readJson(response);
}
