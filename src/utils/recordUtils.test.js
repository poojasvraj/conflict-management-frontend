import { describe, expect, it } from "vitest";
import { getConflictMessage, getRecordId, isConflictError, normalizeRecord, unwrapList } from "./recordUtils";

describe("record utilities", () => {
  it("unwraps common list response shapes", () => {
    const rows = [{ id: "r1" }];
    expect(unwrapList(rows)).toEqual(rows);
    expect(unwrapList({ records: rows })).toEqual(rows);
    expect(unwrapList({ content: rows })).toEqual(rows);
    expect(unwrapList({ unexpected: true })).toEqual([]);
  });

  it("normalizes backend record identifiers and version", () => {
    expect(normalizeRecord({ _id: "r2", name: "Example", currentVersion: "4" })).toMatchObject({
      id: "r2", title: "Example", version: 4, status: "PENDING",
    });
    expect(getRecordId({ recordId: "r3" })).toBe("r3");
  });

  it("recognizes HTTP 409 as a concurrency conflict", () => {
    expect(isConflictError({ response: { status: 409 } })).toBe(true);
    expect(isConflictError({ response: { status: 400 } })).toBe(false);
  });

  it("uses backend conflict message when supplied", () => {
    expect(getConflictMessage({ response: { data: { message: "Stale version" } } })).toBe("Stale version");
  });
});
