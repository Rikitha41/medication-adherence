import React from "react";
import "../styles/about.css"; // Import CSS from styles folder

function About() {
  return (
    <div className="about-container">
      <h1>About This App</h1>
      <p>
        This Patient Adherence Dashboard is designed to monitor and analyze
        patient behavior related to medication adherence. It integrates:
      </p>
      <ul>
        <li>Patient management (Add/View patients)</li>
        <li>Interactive charts showing risk levels and trends</li>
        <li>PDF report export for healthcare reporting</li>
        <li>Filters and detailed patient insights</li>
      </ul>
      <p>
        Built using <strong>React</strong> on the frontend, <strong>Flask</strong> for
        the backend, <strong>MySQL</strong> for the database, and <strong>Chart.js</strong> for visualizations.
      </p>
    </div>
  );
}

export default About;
