import assert from "node:assert/strict";
import { test } from "node:test";
import {
  orderTables,
  postgresPlaceholder,
  toPostgresBoolean,
  toPostgresValue,
  validateTransferUrls
} from "../prisma/transfer-utils.js";

test("PostgreSQL enum placeholders cast parameters to their declared enum type", () => {
  assert.equal(
    postgresPlaceholder(2, { kind: "enum", type: "ModuleKey" }),
    'CAST($2 AS "public"."ModuleKey")'
  );
  assert.equal(postgresPlaceholder(3, { kind: "scalar", type: "String" }), "$3");
});

test("table ordering places foreign-key parents before children", () => {
  const ordered = orderTables(
    ["child", "parent", "independent"],
    [{ table: "child", dependsOn: "parent" }]
  );

  assert.deepEqual(ordered, ["independent", "parent", "child"]);
});

test("table ordering rejects foreign-key cycles before copying data", () => {
  assert.throws(
    () => orderTables(
      ["first", "second"],
      [
        { table: "first", dependsOn: "second" },
        { table: "second", dependsOn: "first" }
      ]
    ),
    /Foreign-key dependency cycle/
  );
});

test("MySQL boolean values convert to PostgreSQL booleans", () => {
  assert.equal(toPostgresBoolean(Buffer.from([0])), false);
  assert.equal(toPostgresBoolean(Buffer.from([1])), true);
  assert.equal(toPostgresBoolean(0), false);
  assert.equal(toPostgresBoolean(1), true);
  assert.throws(() => toPostgresBoolean(2), /could not be converted/);
});

test("MySQL decimals and JSON values retain their PostgreSQL-safe representations", () => {
  assert.equal(toPostgresValue("12.30", "Decimal", true), "12.30");
  assert.equal(toPostgresValue({ room: 4 }, "Json", true), "{\"room\":4}");
  assert.equal(toPostgresValue("null", "Json", true), "null");
  assert.equal(toPostgresValue(null, "Json", true), "null");
});

test("transfer requires MySQL source and PostgreSQL target URLs", () => {
  assert.deepEqual(
    validateTransferUrls(
      "mysql://user:password@localhost:3306/app",
      "postgresql://user:password@localhost:5432/app"
    ),
    {
      sourceUrl: "mysql://user:password@localhost:3306/app",
      targetUrl: "postgresql://user:password@localhost:5432/app"
    }
  );
  assert.throws(
    () => validateTransferUrls("postgresql://user:password@localhost/app", "mysql://user:password@localhost/app"),
    /must use/
  );
});
