import { Link } from "react-router-dom";
import "../styles/Navbar.css"; // Import the CSS file

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/add-patient" className="nav-link">Add Patient</Link>
      <Link to="/patients" className="nav-link">Patient List</Link>
      <Link to="/dashboard" className="nav-link">Dashboard</Link>
      <Link to="/about" className="nav-link">About</Link>
    </nav>
  );
}

export default Navbar;
