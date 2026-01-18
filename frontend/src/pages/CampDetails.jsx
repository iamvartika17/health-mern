import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import api from "../api";
import ReviewForm from "../components/ReviewForm";
import { useAuth } from "../context/AuthContext";
import CampMapBox from "../components/CampMapBox";

import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaRupeeSign,
  FaPhoneAlt,
} from "react-icons/fa";

export default function CampDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [camp, setCamp] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCamp = useCallback(async () => {
    try {
      const res = await api.get(`/camps/${id}`);
      setCamp(res.data.camp);
    } catch (err) {
      console.error(err);
      setCamp(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const deleteCamp = async () => {
    if (!camp?._id) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this camp?"
    );
    if (!confirmDelete) return;

    try {
      await api.delete(`/camps/${camp._id}`);
      alert("Camp deleted successfully");
      navigate("/camps");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete camp");
    }
  };

  useEffect(() => {
    fetchCamp();
  }, [fetchCamp]);

  if (loading) {
    return (
      <div className="text-center text-muted py-5">
        <div className="spinner-border" role="status"></div>
        <p className="mt-3 mb-0">Loading camp...</p>
      </div>
    );
  }

  if (!camp) return <h2>Camp not found</h2>;

  const isAuthor = user && camp.author?._id === user._id;

  return (
    <div className="row g-4">
      {/* LEFT SIDE */}
      <div className="col-lg-8">
        {/* Title and Back button */}
        <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap">
          <div>
            <h1 className="fw-bold mb-1">{camp.title}</h1>
            <p className="text-muted mb-0">
              Posted by <b>{camp.author?.username || "Unknown"}</b>
            </p>
          </div>

          <Link to="/camps" className="btn btn-outline-secondary">
            Back to Camps
          </Link>
        </div>

        <hr />

        {/* Camp info */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h4 className="fw-bold">About this camp</h4>
            <p className="text-muted">{camp.description}</p>

            <hr />

            <div className="row g-3">
              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted">
                  <FaMapMarkerAlt />
                  <span className="text-dark">{camp.address}</span>
                </div>
              </div>

              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted">
                  <FaCalendarAlt />
                  <span className="text-dark">
                    {new Date(camp.date).toDateString()}
                  </span>
                </div>
              </div>

              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted">
                  <FaClock />
                  <span className="text-dark">{camp.time}</span>
                </div>
              </div>

              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted">
                  <FaRupeeSign />
                  <span className="text-dark">
                    {camp.fee === 0 ? "Free" : `₹${camp.fee}`}
                  </span>
                </div>
              </div>

              <div className="col-md-6">
                <div className="d-flex align-items-center gap-2 text-muted">
                  <FaPhoneAlt />
                  <span className="text-dark">{camp.organizerPhone}</span>
                </div>
              </div>

              <div className="col-md-6">
                <span className="badge bg-secondary text-capitalize">
                  Camp Type: {camp.campType}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <h4 className="fw-bold">Reviews</h4>

            {camp.reviews?.length === 0 && (
              <p className="text-muted">No reviews yet.</p>
            )}

            {camp.reviews?.map((review) => (
              <div
                key={review._id}
                className="border rounded-3 p-3 mb-3 bg-white"
              >
                <p className="mb-1 fw-semibold">Rating: {review.rating}/5</p>
                <p className="mb-1">{review.text}</p>
                <small className="text-muted">
                  By {review.author?.username || "Unknown"}
                </small>
              </div>
            ))}

            <hr />

            {/* Review Form */}
            {user ? (
              <ReviewForm campId={camp._id} onReviewAdded={fetchCamp} />
            ) : (
              <div className="alert alert-light border mb-0">
                Please login to add a review.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="col-lg-4">
        {}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h5 className="fw-bold">Location</h5>

            {camp.location?.coordinates?.length === 2 ? (
              <CampMapBox
                lng={camp.location.coordinates[0]}
                lat={camp.location.coordinates[1]}
                title={camp.title}
              />
            ) : (
              <p className="text-muted mb-0">No location available.</p>
            )}
          </div>
        </div>

        {/* Camp Details card */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h5 className="fw-bold">Camp Details</h5>

            <ul className="list-group list-group-flush mt-3">
              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Organizer</span>
                <span className="fw-semibold">
                  {camp.author?.username || "Unknown"}
                </span>
              </li>

              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Phone</span>
                <span className="fw-semibold">{camp.organizerPhone}</span>
              </li>

              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Date</span>
                <span className="fw-semibold">
                  {new Date(camp.date).toDateString()}
                </span>
              </li>

              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Time</span>
                <span className="fw-semibold">{camp.time}</span>
              </li>

              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Fee</span>
                <span className="fw-semibold">
                  {camp.fee === 0 ? "Free" : `₹${camp.fee}`}
                </span>
              </li>

              <li className="list-group-item d-flex justify-content-between">
                <span className="text-muted">Type</span>
                <span className="badge bg-secondary text-capitalize">
                  {camp.campType}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Manage Camp */}
        {isAuthor && (
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-bold">Manage Camp</h5>

              <div className="d-grid gap-2 mt-3">
                <button
                  className="btn btn-outline-primary"
                  onClick={() => navigate(`/camps/${camp._id}/edit`)}
                >
                  Edit Camp
                </button>

                <button className="btn btn-outline-danger" onClick={deleteCamp}>
                  Delete Camp
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}