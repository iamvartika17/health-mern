import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";

export default function EditCamp() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
    campType: "general",
    date: "",
    time: "",
    fee: 0,
    organizerPhone: "",
    lat: "",
    lng: "",
  });

  const fetchCamp = useCallback(async () => {
    try {
      const res = await api.get(`/camps/${id}`);
      const camp = res.data.camp;

      setForm({
        title: camp.title || "",
        description: camp.description || "",
        address: camp.address || "",
        campType: camp.campType || "general",
        date: camp.date ? camp.date.slice(0, 10) : "",
        time: camp.time || "",
        fee: camp.fee ?? 0,
        organizerPhone: camp.organizerPhone || "",
        lat: camp.location?.coordinates?.[1] ?? "",
        lng: camp.location?.coordinates?.[0] ?? "",
      });
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load camp data");
      navigate("/camps");
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchCamp();
  }, [fetchCamp]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        title: form.title,
        description: form.description,
        address: form.address,
        campType: form.campType,
        date: form.date,
        time: form.time,
        fee: Number(form.fee),
        organizerPhone: form.organizerPhone,
        lat: Number(form.lat),
        lng: Number(form.lng),
      };

      await api.put(`/camps/${id}`, payload);

      alert("Camp updated!");
      navigate(`/camps/${id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update camp");
    }
  };

  if (loading) return <h2>Loading camp data...</h2>;

  return (
    <div style={{ maxWidth: 600 }}>
      <h2>Edit Camp</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Camp Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <br /><br />

        <textarea
          name="description"
          placeholder="Camp Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          required
        />
        <br /><br />

        <label>Camp Type: </label>
        <select name="campType" value={form.campType} onChange={handleChange}>
          <option value="general">General</option>
          <option value="eye">Eye</option>
          <option value="dental">Dental</option>
          <option value="blood">Blood Donation</option>
          <option value="skin">Skin</option>
          <option value="vaccination">Vaccination</option>
        </select>

        <br /><br />

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="time"
          placeholder="Time (10AM - 4PM)"
          value={form.time}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="fee"
          type="number"
          placeholder="Fee"
          value={form.fee}
          onChange={handleChange}
        />
        <br /><br />

        <input
          name="organizerPhone"
          placeholder="Organizer Phone"
          value={form.organizerPhone}
          onChange={handleChange}
          required
        />
        <br /><br />

        <h4>Coordinates</h4>
        <input
          name="lat"
          placeholder="Latitude"
          value={form.lat}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="lng"
          placeholder="Longitude"
          value={form.lng}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Update Camp</button>
      </form>
    </div>
  );
}
