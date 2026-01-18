import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function NewCamp() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
    campType: "general",
    date: "",
    time: "",
    fee: 0,
    organizerPhone: "",
    
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/camps", {
        title: form.title,
        description: form.description,
        address: form.address,
        campType: form.campType,
        date: form.date,
        time: form.time,
        fee: form.fee,
        organizerPhone: form.organizerPhone,
        
      });

      navigate(`/camps/${res.data.camp._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create camp");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #eef2ff 100%)",
        padding: "40px 0",
      }}
    >
      <div className="container" style={{ maxWidth: "800px" }}>
        <div className="text-center mb-4">
          <h1 className="fw-bold">Create New Health Camp</h1>
          <p className="text-muted mb-0">
            Add camp details so users can find nearby health camps and share
            reviews.
          </p>
        </div>

        <div className="card shadow-lg border-0 rounded-4">
          <div className="card-body p-4 p-md-5">
            <form onSubmit={handleSubmit}>
              {/* Title */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Camp Title</label>
                <input
                  className="form-control form-control-lg"
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Camp Description
                </label>
                <textarea
                  className="form-control"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Write short info about the camp..."
                  required
                />
              </div>

              {/* Address */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Address</label>
                <input
                  className="form-control"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  
                  required
                />
              </div>

              {/* Camp type */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Camp Type</label>
                <select
                  className="form-select"
                  name="campType"
                  value={form.campType}
                  onChange={handleChange}
                >
                  <option value="general">General</option>
                  <option value="eye">Eye</option>
                  <option value="dental">Dental</option>
                  <option value="blood">Blood Donation</option>
                  <option value="skin">Skin</option>
                  <option value="vaccination">Vaccination</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Date</label>
                    <input
                      type="date"
                      className="form-control"
                      name="date"
                      value={form.date}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Time</label>
                    <input
                      className="form-control"
                      name="time"
                      value={form.time}
                      onChange={handleChange}
                      placeholder="e.g., 10AM - 4PM"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Fee & Phone */}
              <div className="row g-3">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Fee</label>
                    <input
                      type="number"
                      className="form-control"
                      name="fee"
                      value={form.fee}
                      onChange={handleChange}
                      placeholder="0 for free"
                    />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      Organizer Phone
                    </label>
                    <input
                      className="form-control"
                      name="organizerPhone"
                      value={form.organizerPhone}
                      onChange={handleChange}
                      
                      required
                    />
                  </div>
                </div>
              </div>

              
             

                

              {/* Submit */}
              <div className="d-grid">
                <button type="submit" className="btn btn-primary btn-lg">
                  Create Camp
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
