import { Link, NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const isHome = location.pathname === "/";

  const navClass = ({ isActive }) =>
    isActive ? "yelp-nav-link active" : "yelp-nav-link";

  return (
    <header className={isHome ? "py-3" : "bg-dark py-3"}>
      <div className="container d-flex justify-content-between align-items-center">
        <Link
          to="/"
          className="fw-bold text-white text-decoration-none"
          style={{ fontSize: "1.2rem" }}
        >
          HealthCampFinder
        </Link>

        <nav className="d-flex align-items-center">
          <NavLink to="/" className={navClass}>
            Home
          </NavLink>

          <NavLink to="/camps" className={navClass}>
            Camps
          </NavLink>

          <NavLink to="/nearby" className={navClass}>
            Nearby
          </NavLink>

          {!loading && !user && (
            <>
              <NavLink to="/register" className={navClass}>
                Register
              </NavLink>
              <NavLink to="/login" className={navClass}>
                Login
              </NavLink>
            </>
          )}

          {!loading && user && (
            <NavLink to="/logout" className={navClass}>
              Logout
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
