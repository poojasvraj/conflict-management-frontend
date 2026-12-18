import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import { getApiErrorMessage } from "../services/api";
import { getAdminRecords, getConflicts } from "../services/recordService";
import { getRecordId, normalizeRecord, unwrapList } from "../utils/recordUtils";

export default function AdminDashboard() {
  const [records, setRecords] = useState([]);
  const [conflicts, setConflicts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getAdminRecords(), getConflicts()])
      .then(([recordResponse, conflictResponse]) => {
        if (!active) return;
        setRecords(unwrapList(recordResponse.data).map(normalizeRecord));
        setConflicts(unwrapList(conflictResponse.data));
      })
      .catch((err) => { if (active) setError(getApiErrorMessage(err)); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  if (loading) return <Loading label="Loading administration data…" />;

  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">ADMINISTRATION</p><h1>System overview</h1><p className="muted">Monitor shared records and persisted update conflicts.</p></div><Link className="button button-secondary" to="/records">User workspace</Link></div>
      <Alert>{error}</Alert>
      <div className="stats-grid"><div className="stat-card"><span>Total records</span><strong>{records.length}</strong></div><div className="stat-card"><span>Recorded conflicts</span><strong>{conflicts.length}</strong></div></div>
      <div className="panel table-panel"><div className="section-title"><h2>All records</h2></div>
        {records.length === 0 ? <p className="muted">No records returned by the backend.</p> : <div className="table-wrap"><table><thead><tr><th>Title</th><th>Status</th><th>Version</th></tr></thead><tbody>{records.map((record) => <tr key={String(getRecordId(record))}><td>{record.title}</td><td>{record.status}</td><td>{record.version}</td></tr>)}</tbody></table></div>}
      </div>
      <div className="panel table-panel"><div className="section-title"><h2>Conflict history</h2></div>
        {conflicts.length === 0 ? <p className="muted">No conflicts have been recorded.</p> : <div className="table-wrap"><table><thead><tr><th>Conflict</th><th>Record</th><th>Details</th></tr></thead><tbody>{conflicts.map((item, index) => { const conflictId = item.id ?? item._id ?? item.conflictId; return <tr key={String(conflictId ?? index)}><td>{conflictId ?? `Conflict ${index + 1}`}</td><td>{item.recordId ?? item.record?.id ?? "—"}</td><td>{conflictId ? <Link to={`/admin/conflicts/${encodeURIComponent(conflictId)}`}>View details</Link> : item.message ?? item.reason ?? "Recorded conflict"}</td></tr>; })}</tbody></table></div>}
      </div>
    </section>
  );
}
