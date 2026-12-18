import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import { getApiErrorMessage } from "../services/api";
import { deleteRecord, getRecords } from "../services/recordService";
import { useAuth } from "../context/AuthContext";
import { getRecordId, normalizeRecord, unwrapList } from "../utils/recordUtils";

export default function Records() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const response = await getRecords();
      setRecords(unwrapList(response.data).map(normalizeRecord));
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function remove(record) {
    if (!window.confirm(`Delete "${record.title}"? This cannot be undone.`)) return;
    try {
      await deleteRecord(getRecordId(record));
      setRecords((current) => current.filter((item) => getRecordId(item) !== getRecordId(record)));
    } catch (err) {
      setError(getApiErrorMessage(err));
    }
  }

  return (
    <section>
      <div className="page-heading">
        <div><p className="eyebrow">SHARED WORKSPACE</p><h1>Records</h1><p className="muted">Changes are version-checked to prevent silent overwrites.</p></div>
        <Link className="button button-primary" to="/records/new">+ New record</Link>
      </div>
      <Alert>{error}</Alert>
      {loading ? <Loading label="Loading records…" /> : records.length === 0 ? (
        <div className="empty-state"><h2>No records yet</h2><p>Create the first shared record to get started.</p><Link className="button button-primary" to="/records/new">Create record</Link></div>
      ) : (
        <div className="record-grid">
          {records.map((record) => (
            <article className="record-card" key={String(getRecordId(record))}>
              <div className="record-card-top"><span className={`status status-${String(record.status).toLowerCase()}`}>{record.status}</span><span className="version">Version {record.version}</span></div>
              <h2>{record.title}</h2>
              <p>{record.description || "No description provided."}</p>
              <div className="record-actions">
                <Link className="button button-secondary button-small" to={`/records/${encodeURIComponent(getRecordId(record))}/edit`}>Open / edit</Link>
                {user?.role === "ADMIN" && <button className="button button-danger button-small" onClick={() => remove(record)}>Delete</button>}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
