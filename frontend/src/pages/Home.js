import React from "react";
//import "./home.css";
import "../styles/home.css";

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to the Patient Adherence Dashboard</h1>
      <p>
        This application helps track patient medication adherence, visualize
        risk trends, and provide actionable insights for healthcare providers.
      </p>
      <p>
        Navigate using the menu above to add patients, view the patient list,
        or explore the dashboard with charts and reports.
      </p>
    </div>
  );
}

export default Home;
