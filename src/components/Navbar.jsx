import { Link } from "react-router-dom";
import "./Navbar.css";
import profilePic from "../assets/profile.svg";

function Navbar() {
  return (
    <nav className="sidebar">
      <img src={profilePic} alt="Top Sokserey" className="profile-photo" />
      <h1 className="sitename">Top Sokserey</h1>

      <div className="social-links">
        <a href="#"><i className="bi bi-facebook"></i></a>
        <a href="#"><i className="bi bi-instagram"></i></a>
        <a href="#"><i className="bi bi-linkedin"></i></a>
      </div>

      <ul className="nav-links">
        <li><Link to="/"><i className="bi bi-house"></i> Home</Link></li>
        <li><Link to="/about"><i className="bi bi-person"></i> About</Link></li>
        <li><Link to="/resume"><i className="bi bi-file-earmark-text"></i> Resume</Link></li>
        <li><Link to="/contact"><i className="bi bi-envelope"></i> Contact</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
