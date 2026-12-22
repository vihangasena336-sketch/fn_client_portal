async function request(method, path, body) {
  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : { "Accept": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  let result = {};
  try {
    result = await response.json();
  } catch {
    result = {};
  }
  if (!response.ok) {
    throw new Error(typeof result.error === "string" ? result.error : "The request could not be completed.");
  }
  return result;
}

export function listAdminUsers() {
  return request("GET", "/api/admin/users");
}

export function createAdminUser(user) {
  return request("POST", "/api/admin/users", user);
}
