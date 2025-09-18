import { useEffect, useState } from "react";
import "../styles/PatientList.css"; // Import the CSS file

function PatientList() {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [filterDisease, setFilterDisease] = useState("");
  const [filterAge, setFilterAge] = useState({ min: "", max: "" });

  const fetchPatients = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/patients");
      const data = await response.json();
      setPatients(data);
      setFilteredPatients(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching patients:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  useEffect(() => {
    let filtered = [...patients];

    if (searchName) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (filterDisease) {
      filtered = filtered.filter(
        (p) => p.diseaseType.toLowerCase() === filterDisease.toLowerCase()
      );
    }

    if (filterAge.min) {
      filtered = filtered.filter((p) => p.age >= Number(filterAge.min));
    }
    if (filterAge.max) {
      filtered = filtered.filter((p) => p.age <= Number(filterAge.max));
    }

    setFilteredPatients(filtered);
  }, [searchName, filterDisease, filterAge, patients]);

  if (loading) return <p className="loading-text">Loading patients...</p>;

  return (
    <div className="patient-container">
      <h2 className="patient-heading">Patient List</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          className="filter-input"
        />
        <input
          type="text"
          placeholder="Filter by disease"
          value={filterDisease}
          onChange={(e) => setFilterDisease(e.target.value)}
          className="filter-input"
        />
        <input
          type="number"
          placeholder="Min Age"
          value={filterAge.min}
          onChange={(e) =>
            setFilterAge({ ...filterAge, min: e.target.value })
          }
          className="filter-input"
        />
        <input
          type="number"
          placeholder="Max Age"
          value={filterAge.max}
          onChange={(e) =>
            setFilterAge({ ...filterAge, max: e.target.value })
          }
          className="filter-input"
        />
      </div>

      {/* Table */}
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
            <tr key={p.id}>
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
  );
}

export default PatientList;
