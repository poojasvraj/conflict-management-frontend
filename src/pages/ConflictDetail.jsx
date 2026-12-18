import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Alert from "../components/Alert";
import Loading from "../components/Loading";
import { getApiErrorMessage } from "../services/api";
import { getConflict } from "../services/recordService";

export default function ConflictDetail() {
  const { id } = useParams();
  const [conflict, setConflict] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getConflict(id).then((response) => setConflict(response.data))
      .catch((err) => setError(getApiErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loading label="Loading conflict…" />;
  return <section className="form-page">
    <div className="page-heading"><div><p className="eyebrow">ADMIN · AUDIT</p><h1>Conflict details</h1></div><Link className="button button-secondary" to="/admin">Back to admin</Link></div>
    <Alert>{error}</Alert>
    {conflict && <pre className="json-view">{JSON.stringify(conflict, null, 2)}</pre>}
  </section>;
}
