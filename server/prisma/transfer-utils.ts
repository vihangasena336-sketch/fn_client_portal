export interface TableDependency {
  table: string;
  dependsOn: string;
}

export function postgresPlaceholder(position: number, field: { kind: string; type: string }): string {
  const parameter = `$${position}`;
  if (field.kind !== "enum") return parameter;

  const enumType = field.type.replace(/"/g, '""');
  return `CAST(${parameter} AS "public"."${enumType}")`;
}

export function validateTransferUrls(source: string | undefined, target: string | undefined): {
  sourceUrl: string;
  targetUrl: string;
} {
  function validate(value: string | undefined, name: string, protocols: string[]): string {
    if (!value) throw new Error(`${name} is required.`);

    let url: URL;
    try {
      url = new URL(value);
    } catch {
      throw new Error(`${name} must be a valid database URL.`);
    }

    if (!protocols.includes(url.protocol)) {
      throw new Error(`${name} must use ${protocols.join(" or ")}.`);
    }
    return value;
  }

  return {
    sourceUrl: validate(source, "MYSQL_SOURCE_URL or a MySQL DATABASE_URL", ["mysql:"]),
    targetUrl: validate(target, "DIRECT_URL", ["postgres:", "postgresql:"])
  };
}

export function orderTables(tables: string[], dependencies: TableDependency[]): string[] {
  const tableSet = new Set(tables);
  const parents = new Map(tables.map(table => [table, new Set<string>()]));

  for (const dependency of dependencies) {
    if (tableSet.has(dependency.table) && tableSet.has(dependency.dependsOn)) {
      parents.get(dependency.table)?.add(dependency.dependsOn);
    }
  }

  const remaining = new Set(tables);
  const ordered: string[] = [];

  while (remaining.size > 0) {
    const ready = [...remaining]
      .filter(table => [...(parents.get(table) ?? [])].every(parent => !remaining.has(parent)))
      .sort();

    if (ready.length === 0) {
      throw new Error(`Foreign-key dependency cycle detected among: ${[...remaining].sort().join(", ")}.`);
    }

    for (const table of ready) {
      remaining.delete(table);
      ordered.push(table);
    }
  }

  return ordered;
}

export function toPostgresBoolean(value: unknown): boolean {
  if (typeof value === "boolean") return value;
  if (typeof value === "number" && (value === 0 || value === 1)) return value === 1;
  if (typeof value === "bigint" && (value === 0n || value === 1n)) return value === 1n;

  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "1" || normalized === "true" || normalized === "t") return true;
    if (normalized === "0" || normalized === "false" || normalized === "f") return false;
  }

  if (value instanceof Uint8Array && value.length > 0) {
    return value.some(byte => byte !== 0);
  }

  throw new Error("A MySQL boolean value could not be converted to PostgreSQL.");
}

export function toPostgresValue(value: unknown, type: string, required: boolean): unknown {
  if (value === undefined) throw new Error("A MySQL row is missing a selected column.");
  if (value === null) return type === "Json" && required ? "null" : null;
  if (type === "Boolean") return toPostgresBoolean(value);
  if (type === "Decimal") return String(value);

  if (type === "Json") {
    if (typeof value === "string") {
      try {
        return JSON.stringify(JSON.parse(value));
      } catch {
        return JSON.stringify(value);
      }
    }
    const serialized = JSON.stringify(value);
    if (serialized === undefined) throw new Error("A MySQL JSON value could not be serialized.");
    return serialized;
  }

  return value;
}
