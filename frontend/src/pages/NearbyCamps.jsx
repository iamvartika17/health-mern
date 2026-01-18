import { useState } from "react";
import api from "../api";
import { FaLocationArrow, FaSearchLocation } from "react-icons/fa";

export default function NearbyCamps() {
  const [distance, setDistance] = useState(10);
  const [loading, setLoading] = useState(false);
  const [camps, setCamps] = useState([]);
  const [error, setError] = useState("");

  const findNearby = async () => {
    setError("");
    setLoading(true);
    setCamps([]);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lng = pos.coords.longitude;

          const res = await api.get(
            `/camps/nearby?lat=${lat}&lng=${lng}&distance=${distance}`
          );

          setCamps(res.data.camps || []);
        } catch (err) {
          setError(err.response?.data?.message || "Failed to fetch nearby camps");
        } finally {
          setLoading(false);
        }
      },
      () => {
        setError("Location permission denied. Please allow location access.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="container py-5" style={{ maxWidth: "1000px" }}>
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <div
          className="d-flex align-items-center justify-content-center rounded-circle"
          style={{
            width: 52,
            height: 52,
            background: "#0d6efd",
            color: "white",
            fontSize: 22,
          }}
        >
          <FaSearchLocation />
        </div>

        <div>
          <h1 className="fw-bold mb-1">Nearby Health Camps</h1>
          <p className="text-muted mb-0">
            Find health camps around your current location.
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="card shadow-sm border-0 rounded-4 mb-4">
        <div className="card-body p-4">
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label fw-semibold">Distance (km)</label>
              <select
                className="form-select"
                value={distance}
                onChange={(e) => setDistance(Number(e.target.value))}
              >
                <option value={2}>2 km</option>
                <option value={5}>5 km</option>
                <option value={10}>10 km</option>
                <option value={20}>20 km</option>
                <option value={50}>50 km</option>
              </select>
            </div>

            <div className="col-md-4">
              <button
                className="btn btn-primary w-100"
                onClick={findNearby}
                disabled={loading}
              >
                <FaLocationArrow className="me-2" />
                {loading ? "Finding..." : "Find Nearby Camps"}
              </button>
            </div>
          </div>

          {error && (
            <div className="alert alert-danger mt-4 mb-0" role="alert">
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="card shadow-sm border-0 rounded-4">
        <div className="card-body p-4">
          <h4 className="fw-bold mb-3">Results</h4>

          {loading && (
            <div className="text-muted">
              <div className="spinner-border spinner-border-sm me-2"></div>
              Searching nearby camps...
            </div>
          )}

          {!loading && camps.length === 0 && !error && (
            <p className="text-muted mb-0">No nearby camps found.</p>
          )}

          {!loading && camps.length > 0 && (
            <div className="list-group">
              {camps.map((camp) => (
                <a
                  key={camp._id}
                  href={`/camps/${camp._id}`}
                  className="list-group-item list-group-item-action py-3"
                  style={{ borderRadius: "12px", marginBottom: "10px" }}
                >
                  <div className="d-flex justify-content-between align-items-start">
                    <div>
                      <h5 className="mb-1 fw-bold">{camp.title}</h5>
                      <p className="mb-1 text-muted">{camp.address}</p>
                      <small className="text-muted">
                        Type: <b className="text-dark">{camp.campType}</b>
                      </small>
                    </div>

                    <span className="badge bg-dark text-capitalize px-3 py-2">
                      {camp.fee === 0 ? "Free" : `₹${camp.fee}`}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
