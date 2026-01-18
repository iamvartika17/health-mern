import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import CampClusterMap from "../components/CampClusterMap";

export default function CampList() {
  const { user } = useAuth();

  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [campType, setCampType] = useState("all");

  const fetchCamps = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/camps`, {
        params: { search, campType },
      });

      setCamps(res.data.camps || []);
    } catch (err) {
      console.error("Fetch camps error:", err);
      alert(err.response?.data?.message || "Failed to fetch camps");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCamps();
    // eslint-disable-next-line
  }, []);

  return (
    <div>
      {/* Header + Add button */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <div>
          <h1 className="fw-bold mb-1">All Health Camps</h1>
          <p className="text-muted mb-0">Browse camps and check full details.</p>
        </div>

        {user && (
          <Link to="/camps/new" className="btn btn-primary">
            Add New Camp
          </Link>
        )}
      </div>

      {/* Search */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-6">
              <input
                className="form-control"
                placeholder="Search by title or address..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="col-md-4">
              <select
                className="form-select"
                value={campType}
                onChange={(e) => setCampType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="eye">Eye</option>
                <option value="dental">Dental</option>
                <option value="blood">Blood</option>
                <option value="general">General</option>
                <option value="vaccination">Vaccination</option>
                <option value="skin">Skin</option>
              </select>
            </div>

            <div className="col-md-2 d-grid">
              <button className="btn btn-dark" onClick={fetchCamps}>
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Map View  */}
      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body">
          <h4 className="fw-bold mb-3">Map View</h4>

          {camps.length > 0 ? (
            <div style={{ height: "420px", width: "100%" }}>
              <CampClusterMap camps={camps} />
            </div>
          ) : (
            <p className="text-muted mb-0">No camps available for map view.</p>
          )}
        </div>
      </div>

      {/* Camps */}
      {loading && <p className="text-muted">Loading camps...</p>}

      {!loading && camps.length === 0 && (
        <div className="alert alert-light border text-muted">No camps found.</div>
      )}

      {!loading &&
        camps.map((camp) => (
          <div key={camp._id} className="card shadow-sm border-0 mb-3">
            <div className="card-body">
              <h4 className="fw-bold">{camp.title}</h4>
              <p className="text-muted">{camp.description}</p>

              <p className="mb-1">
                <b>Type:</b> {camp.campType}
              </p>

              <p className="mb-3">
                <b>Address:</b> {camp.address}
              </p>

              <Link to={`/camps/${camp._id}`} className="btn btn-link px-0">
                View Details
              </Link>
            </div>
          </div>
        ))}
    </div>
  );
}