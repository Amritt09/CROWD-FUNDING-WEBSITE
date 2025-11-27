import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="nav-logo">
          <h2>FundMe</h2>
        </Link>
      </div>

      <div className="nav-right">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/discover" className="nav-link">Discover</Link>
        <Link to="/upload" className="nav-link">Start a Project</Link>
        <Link to="/donate">
  {/* <button className="btn-donate">Donate Now</button> */}
</Link>

        <Link to="/login">
          <button className="nav-btn">Login</button>
        </Link>
      </div>
    </nav>
  );
}
