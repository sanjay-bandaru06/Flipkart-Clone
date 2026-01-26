import { FaSearch, FaUserCircle, FaShoppingCart, FaStore } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import logo from "../assets/flipkart-logo.png";
import "./styles/Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <img src={logo} alt="Flipkart" className="logo-img" />

      <div className="search-box">
        <FaSearch className="search-icon" />
        <input
          className="search"
          placeholder="Search for Products, Brands and More"
        />
      </div>

      <div className="nav-links">
        <span onClick={() => navigate("/login")}>
          <FaUserCircle /> Account
        </span>
        <span><FaShoppingCart /> Cart</span>
        <span><FaStore /> Seller</span>
      </div>
    </div>
  );
}
