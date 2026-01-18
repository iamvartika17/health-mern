import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { fetchMe } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/login", form); // ✅ login only once
      await fetchMe(); // ✅ update navbar state

      alert("✅ Logged in!");
      navigate("/camps");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 400 }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="email"
          placeholder="email"
          value={form.email}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          name="password"
          placeholder="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        <br />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
