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

export function listProperties() {
  return request("GET", "/api/admin/properties");
}

export function createProperty(property) {
  return request("POST", "/api/admin/properties", property);
}

export function updateProperty(propertyCode, property) {
  return request("PATCH", `/api/admin/properties/${encodeURIComponent(propertyCode)}`, property);
}

export function getPropertyModuleData(propertyCode, moduleKey) {
  return request(
    "GET",
    `/api/admin/properties/${encodeURIComponent(propertyCode)}/export/${encodeURIComponent(moduleKey)}`
  );
}
