import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import { useAuth } from "../../context/AuthContext";

export default function Logout() {
  const navigate = useNavigate();
  const { setUser } = useAuth();

  useEffect(() => {
    const logout = async () => {
      await api.post("/auth/logout");
      setUser(null);
      alert("✅ Logged out");
      navigate("/");
    };

    logout();
  }, [navigate, setUser]);

  return <h2>Logging out...</h2>;
}
