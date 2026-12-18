import api from "./api";

export const getRecords = () => api.get("/api/records");
export const getRecord = (id) => api.get(`/api/records/${encodeURIComponent(id)}`);
export const createRecord = (payload) => api.post("/api/records", payload);
export const updateRecord = (id, payload) => api.put(`/api/records/${encodeURIComponent(id)}`, payload);
export const deleteRecord = (id) => api.delete(`/api/records/${encodeURIComponent(id)}`);

export const getAdminRecords = () => api.get("/api/admin/records");
export const getConflicts = () => api.get("/api/admin/conflicts");
export const getConflict = (id) => api.get(`/api/admin/conflicts/${encodeURIComponent(id)}`);
