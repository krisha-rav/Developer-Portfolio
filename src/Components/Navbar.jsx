import React from "react";
import "../CSS/navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="container navbar-content">

        <a href="#home" className="logo">
          Krisha<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>

      </div>

    </nav>
  );
}

export default Navbar;
