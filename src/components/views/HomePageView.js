/*==================================================
HomePageView.js

The Views component is responsible for rendering web page with data provided by the corresponding Container component.
It constructs a React component to display the home page.
================================================== */
import { Link } from "react-router-dom";

const HomePageView = () => {
  // Render Home page view
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Campus Management System</h1>
      <p>
        Welcome! This application lets you manage campuses and students.
        You can view all campuses and students, add new ones, edit their
        information, and delete them.
      </p>

      <div style={{ marginTop: "2rem" }}>
        <h2>Get Started</h2>
        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <Link to="/campuses">
            <button>View All Campuses</button>
          </Link>
          <Link to="/students">
            <button>View All Students</button>
          </Link>
        </div>
      </div>
    </div>
  );    
}

export default HomePageView;
