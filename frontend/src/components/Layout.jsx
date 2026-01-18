import Navbar from "./Navbar";
import { useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className={isHome ? "" : "app-bg"}>
      <Navbar />

      {/* ✅ HOME (full screen background) */}
      {isHome ? (
        <main>{children}</main>
      ) : (
        <main className="container py-4">{children}</main>
      )}

      {/* ✅ Footer only for internal pages */}
      {!isHome && (
        <footer className="border-top mt-5 py-3 bg-white">
          <div className="container text-muted small">
            ©HealthCampFinder
          </div>
        </footer>
      )}
    </div>
  );
}
