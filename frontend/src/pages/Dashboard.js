import { useEffect, useState } from "react";
import { Pie, Bar, Line } from "react-chartjs-2";
import html2pdf from "html2pdf.js";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
} from "chart.js";

import "../styles/Dashboard.css"; // Import CSS

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement
);

function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [filters, setFilters] = useState({ disease: "", minAge: "", maxAge: "", risk: "" });
  const [selectedPatient, setSelectedPatient] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:5000/patients")
      .then((res) => res.json())
      .then((data) => {
        setPatients(data);
        setFilteredPatients(data);
      })
      .catch((err) => console.error(err));
  }, []);

  const calculateRisk = (p) => {
    if (p.missedRefills >= 5) return "High";
    if (p.missedRefills >= 2) return "Medium";
    return "Low";
  };

  useEffect(() => {
    let filtered = [...patients];

    if (filters.disease) {
      filtered = filtered.filter(
        (p) => p.diseaseType.toLowerCase() === filters.disease.toLowerCase()
      );
    }
    if (filters.minAge) filtered = filtered.filter((p) => p.age >= Number(filters.minAge));
    if (filters.maxAge) filtered = filtered.filter((p) => p.age <= Number(filters.maxAge));
    if (filters.risk) filtered = filtered.filter((p) => calculateRisk(p) === filters.risk);

    setFilteredPatients(filtered);
  }, [filters, patients]);

  // Pie chart data
  const riskCounts = { Low: 0, Medium: 0, High: 0 };
  filteredPatients.forEach((p) => {
    const risk = calculateRisk(p);
    riskCounts[risk] += 1;
  });
  const pieData = {
    labels: ["Low Risk", "Medium Risk", "High Risk"],
    datasets: [
      {
        label: "# of Patients",
        data: [riskCounts.Low, riskCounts.Medium, riskCounts.High],
        backgroundColor: ["#4caf50", "#ff9800", "#f44336"],
      },
    ],
  };

  // Bar chart: Missed refills per disease
  const diseaseMissed = {};
  filteredPatients.forEach((p) => {
    if (!diseaseMissed[p.diseaseType]) diseaseMissed[p.diseaseType] = 0;
    diseaseMissed[p.diseaseType] += p.missedRefills;
  });
  const barData = {
    labels: Object.keys(diseaseMissed),
    datasets: [
      {
        label: "Missed Refills",
        data: Object.values(diseaseMissed),
        backgroundColor: "#2196f3",
      },
    ],
  };

  // Line chart: High-risk trend
  const lineData = {
    labels: filteredPatients.map((p) => `Patient ${p.id}`),
    datasets: [
      {
        label: "High Risk Trend",
        data: filteredPatients.map((p) => (calculateRisk(p) === "High" ? 1 : 0)),
        fill: false,
        borderColor: "#f44336",
        tension: 0.1,
      },
    ],
  };

  const handleDownloadPDF = () => {
    const element = document.getElementById("dashboard-report");
    html2pdf()
      .set({
        margin: 1,
        filename: "Patient_Report.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
      })
      .from(element)
      .save();
  };

  return (
    <div className="dashboard-container">
      <h2 className="dashboard-heading">Dashboard</h2>
      <button className="download-btn" onClick={handleDownloadPDF}>Download PDF</button>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Filter by disease"
          value={filters.disease}
          onChange={(e) => setFilters({ ...filters, disease: e.target.value })}
          className="filter-input"
        />
        <input
          type="number"
          placeholder="Min Age"
          value={filters.minAge}
          onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
          className="filter-input"
        />
        <input
          type="number"
          placeholder="Max Age"
          value={filters.maxAge}
          onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
          className="filter-input"
        />
        <select
          value={filters.risk}
          onChange={(e) => setFilters({ ...filters, risk: e.target.value })}
          className="filter-input"
        >
          <option value="">All Risks</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {/* Charts and Table */}
      <div id="dashboard-report">
        <div className="chart-container">
          <h3>Risk Distribution</h3>
          <Pie data={pieData} />
        </div>

        <div className="chart-container">
          <h3>Missed Refills per Disease</h3>
          <Bar data={barData} />
        </div>

        <div className="chart-container">
          <h3>High-Risk Trend</h3>
          <Line data={lineData} />
        </div>

        <h3>Patient List</h3>
        <table className="patient-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Missed Refills</th>
              <th>Last Refill</th>
              <th>Total Medications</th>
              <th>Side Effects</th>
              <th>Disease Type</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.map((p) => (
              <tr key={p.id} onClick={() => setSelectedPatient(p)} className="patient-row">
                <td>{p.id}</td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.missedRefills}</td>
                <td>{p.lastRefill}</td>
                <td>{p.totalMedications}</td>
                <td>{p.sideEffects ? "Yes" : "No"}</td>
                <td>{p.diseaseType}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Patient Modal */}
      {selectedPatient && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Patient Detail: {selectedPatient.name}</h3>
            <p>Age: {selectedPatient.age}</p>
            <p>Gender: {selectedPatient.gender}</p>
            <p>Missed Refills: {selectedPatient.missedRefills}</p>
            <p>Last Refill: {selectedPatient.lastRefill}</p>
            <p>Total Medications: {selectedPatient.totalMedications}</p>
            <p>Side Effects: {selectedPatient.sideEffects ? "Yes" : "No"}</p>
            <p>Disease Type: {selectedPatient.diseaseType}</p>
            <p>Predicted Risk: {calculateRisk(selectedPatient)}</p>
            <button className="close-btn" onClick={() => setSelectedPatient(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
