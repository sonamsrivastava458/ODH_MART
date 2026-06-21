import { useState } from "react";
import { FaSearch, FaBars, FaUser, FaHeart, FaShoppingBag } from "react-icons/fa";

import "./Navbar.css";
import logo from "../assets/new_odh_logo-removebg-preview.png";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* LEFT */}
      <div className="nav-left">

        <img
          src={logo}
          alt="ODH Mart"
          className="nav-logo"
        />

        
  <div className="brand-text">
    <span>ODH MART</span>
  </div>

      </div>
    

      {/* CENTER */}
      <div className="nav-links">

        <a href="#">MEN</a>
        <a href="#">WOMEN</a>
        <a href="#">KIDS</a>
        <a href="#">HOME</a>
        <a href="#">ELECTRONICS</a>
        <a href="#">BEAUTY</a>
        <a href="#">DEALS</a>

      </div>

      {/* RIGHT */}
      <div className="nav-right">

        <div className="search-box">

          <FaSearch className="search-icon" />

          <input
            type="text"
            placeholder="Search for products, brands and more"
          />

        </div>

        <div className="menu-wrapper">

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <FaBars />
          </button>

          {menuOpen && (
            <div className="dropdown-menu">

              <div className="menu-item">
                <FaUser />
                <span>Profile</span>
              </div>

              <div className="menu-item">
                <FaHeart />
                <span>Wishlist</span>
              </div>

              <div className="menu-item">
                <FaShoppingBag />
                <span>Cart</span>
              </div>

            </div>
          )}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;