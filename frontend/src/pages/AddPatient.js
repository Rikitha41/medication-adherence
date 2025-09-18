import { useState } from "react";
import "../styles/addPatient.css";

function AddPatient() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    missedRefills: "",
    lastRefill: "",
    totalMedications: "",
    sideEffects: false,
    diseaseType: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://127.0.0.1:5000/add_patient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert(data.message);
      setFormData({
        name: "",
        age: "",
        gender: "",
        missedRefills: "",
        lastRefill: "",
        totalMedications: "",
        sideEffects: false,
        diseaseType: "",
      });
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add patient");
    }
  };

  return (
    <div className="add-patient-container">
      <h2>Add Patient</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
        </label>
        <label>
          Age <input name="age" type="number" value={formData.age} onChange={handleChange} placeholder="Age" required />
        </label>
        <label>
          Gender <input name="gender" value={formData.gender} onChange={handleChange} placeholder="Gender" />
        </label>
        <label>
          Missed Refills <input name="missedRefills" type="number" value={formData.missedRefills} onChange={handleChange} placeholder="Missed Refills" />
        </label>
        <label>
          Last Refill <input name="lastRefill" type="date" value={formData.lastRefill} onChange={handleChange} />
        </label>
        <label>
          Total Medications <input name="totalMedications" type="number" value={formData.totalMedications} onChange={handleChange} placeholder="Total Medications" />
        </label>
        <label className="checkbox-label full-width">
          <input name="sideEffects" type="checkbox" checked={formData.sideEffects} onChange={handleChange} />
          Side Effects Reported
        </label>
        <label className="full-width">
          Disease Type <input name="diseaseType" value={formData.diseaseType} onChange={handleChange} placeholder="Disease Type" />
        </label>
        <button type="submit" className="full-width">Add Patient</button>
      </form>
    </div>
  );
}

export default AddPatient;
