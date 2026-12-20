import "./Navbar.css";

import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Menu
} from "lucide-react";

import logo from "../assets/logo-scolar.png";

const Navbar = () => {

  return (

    <header className="navbar">

      <div className="navbar-blur"></div>

      <div className="nav-container">

        {/* LEFT */}

        <Link to="/" className="nav-left">

          <div className="logo-wrapper">

            <img
              src={logo}
              alt="IMS Logo"
              className="logo"
            />

          </div>

          <div className="logo-text">

            <h2>
              Scholar Node
            </h2>

            <span>
              Institution Management System
            </span>

          </div>

        </Link>

        {/* CENTER */}

        <div className="nav-center">

          <Link to="/">
            Home
          </Link>

          <Link to="/about">
            About
          </Link>

          <Link to="/courses">
            Courses
          </Link>

          <Link to="/contact">
            Contact
          </Link>

        </div>

        {/* RIGHT */}

        <div className="nav-right">

          <a
            href="http://localhost:5000/admin/login"
            className="login-btn"
          >

            Login Portal

            <ArrowUpRight size={18} />

          </a>

          <button className="mobile-menu">

            <Menu size={24} />

          </button>

        </div>

      </div>

    </header>
  );
};

export default Navbar;