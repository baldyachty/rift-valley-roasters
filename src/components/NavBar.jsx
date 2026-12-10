import React from "react";
import { NavLink } from "react-router-dom";

function NavBar() {
  return (
    <header className="navbar">
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink
          to="/"
          end
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Home
        </NavLink>
        <NavLink
          to="/shop"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Shop
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
        >
          Admin Portal
        </NavLink>
      </nav>
    </header>
  );
}

export default NavBar;
