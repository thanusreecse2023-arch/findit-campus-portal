import React from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand">
          <span className="brand-mark">F</span>

          <span>
            FindIt
            <small>CAMPUS LOST & FOUND</small>
          </span>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/items">
            Found Items
          </NavLink>

          <NavLink to="/lost-items">
            Lost Items
          </NavLink>

          <NavLink to="/report-lost">
            Report Lost
          </NavLink>

          <Link to="/admin/login" className="nav-admin">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}