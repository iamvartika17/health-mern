import { Link } from "react-router-dom";
import { useEffect } from "react";
import "../styles/home.css";

export default function Home() {
  useEffect(() => {
    document.body.classList.add("yelp-home");
    return () => document.body.classList.remove("yelp-home");
  }, []);

  return (
    <div className="d-flex text-center text-white bg-transparent">
      <div className="cover-container d-flex w-100 h-100 p-3 mx-auto flex-column">
        <main className="px-3" style={{ marginTop: "22vh" }}>
          <h1>HealthCampFinder</h1>

          <p className="lead mt-3">
            Welcome to HealthCampFinder!
            <br />
            Find nearby health camps, view details and share reviews to help
            others.
          </p>

          <p className="lead">
            <Link to="/camps" className="btn btn-lg btn-secondary yelp-btn-secondary">
              View Camps
            </Link>
          </p>
        </main>

      
      </div>
    </div>
  );
}
