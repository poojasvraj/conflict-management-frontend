import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import { getApiErrorMessage } from "../services/api";
import { createRecord, getRecord, updateRecord } from "../services/recordService";
import { getConflictMessage, isConflictError, normalizeRecord, RECORD_STATUSES } from "../utils/recordUtils";

const EMPTY = { title: "", description: "", status: "PENDING" };

export default function RecordForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(EMPTY);
  const [expectedVersion, setExpectedVersion] = useState(null);
  const [loading, setLoading] = useState(editing);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);
  const [latest, setLatest] = useState(null);

  const loadRecord = useCallback(() => getRecord(id)
    .then((response) => {
      const record = normalizeRecord(response.data);
      setForm({ title: record.title, description: record.description, status: record.status });
      setExpectedVersion(record.version);
      setLatest(record);
      setConflict(false);
      setError("");
    })
    .catch((err) => setError(getApiErrorMessage(err)))
    .finally(() => setLoading(false)), [id]);

  useEffect(() => { if (editing) loadRecord(); }, [editing, loadRecord]);

  function reloadLatest() {
    setLoading(true);
    loadRecord();
  }

  function change(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setConflict(false);
    setBusy(true);
    try {
      if (editing) {
        if (expectedVersion === null) throw new Error("Record version is missing. Reload the record before updating.");
        await updateRecord(id, { ...form, expectedVersion });
      } else {
        await createRecord(form);
      }
      navigate("/records", { replace: true });
    } catch (err) {
      if (isConflictError(err)) {
        setConflict(true);
        setError(getConflictMessage(err));
      } else {
        setError(getApiErrorMessage(err));
      }
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Loading label="Loading record…" />;

  return (
    <section className="form-page">
      <div className="page-heading"><div><p className="eyebrow">RECORD MANAGEMENT</p><h1>{editing ? "Edit record" : "Create record"}</h1><p className="muted">{editing ? `Editing version ${expectedVersion ?? "—"}` : "Add a record to the shared workspace."}</p></div><Link className="button button-secondary" to="/records">Back to records</Link></div>
      {error && <Alert type={conflict ? "warning" : "error"}>{error}</Alert>}
      {conflict && <div className="conflict-panel"><strong>Conflict detected — update rejected.</strong><p>Your draft has not been submitted again. Reload the latest database version before retrying.</p><button className="button button-primary button-small" onClick={reloadLatest}>Load latest version</button>{latest && <span className="muted"> Previously loaded version: {latest.version}</span>}</div>}
      <form className="panel form-panel" onSubmit={submit}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={form.title} onChange={change} required maxLength={150} />
        <label htmlFor="description">Description</label>
        <textarea id="description" name="description" rows="5" value={form.description} onChange={change} required maxLength={2000} />
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={form.status} onChange={change}>
          {RECORD_STATUSES.map((status) => <option key={status} value={status}>{status}</option>)}
        </select>
        {editing && <p className="field-note">Expected version sent to backend: <strong>{expectedVersion ?? "not loaded"}</strong></p>}
        <button className="button button-primary" disabled={busy || (editing && expectedVersion === null)}>{busy ? "Saving…" : editing ? "Save update" : "Create record"}</button>
      </form>
    </section>
  );
}
