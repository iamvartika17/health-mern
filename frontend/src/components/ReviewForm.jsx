import { useState } from "react";
import api from "../api";
import { FaStar } from "react-icons/fa";

export default function ReviewForm({ campId, onReviewAdded }) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const submitReview = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please write a review before submitting.");
      return;
    }

    try {
      setLoading(true);

      await api.post(`/reviews/${campId}`, {
        rating,
        text,
      });

      setText("");
      setRating(5);

      if (onReviewAdded) onReviewAdded();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-body p-4">
        <h4 className="fw-bold mb-3">Add Review</h4>

        <form onSubmit={submitReview}>
          {/* ⭐ Rating */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Rating</label>

            <div className="d-flex align-items-center gap-2">
              <select
                className="form-select"
                style={{ maxWidth: "140px" }}
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              >
                <option value={1}>1 Star</option>
                <option value={2}>2 Stars</option>
                <option value={3}>3 Stars</option>
                <option value={4}>4 Stars</option>
                <option value={5}>5 Stars</option>
              </select>

              <div className="d-flex align-items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar
                    key={i}
                    size={18}
                    color={i < rating ? "#f5c518" : "#d9d9d9"}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Review Text */}
          <div className="mb-3">
            <label className="form-label fw-semibold">Your Review</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="Share your experience about this camp..."
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary px-4"
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </div>
  );
}
