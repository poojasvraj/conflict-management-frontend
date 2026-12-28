// Same values as the RecordStatus enum in the backend
export const RECORD_STATUSES = ["PENDING", "APPROVED", "REJECTED"];

export function unwrapList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.content)) return payload.content;
  if (Array.isArray(payload?.records)) return payload.records;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

export function getRecordId(record) {
  return record?.id ?? record?._id ?? record?.recordId ?? "";
}

export function normalizeRecord(record = {}) {
  return {
    ...record,
    id: getRecordId(record),
    title: record.title ?? record.name ?? "Untitled record",
    description: record.description ?? "",
    status: record.status ?? "PENDING",
    version: Number(record.version ?? record.currentVersion ?? 0),
  };
}

export function isConflictError(error) {
  return error?.response?.status === 409;
}

export function getConflictMessage(error) {
  const data = error?.response?.data;
  return data?.message || data?.error ||
    "This record was updated by someone else after you opened it. Your changes were not saved. Reload the latest version and apply your changes again.";
}
