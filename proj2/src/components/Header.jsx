import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <div>
      <NavLink to="/">Login</NavLink> ||
      <NavLink to="/registration">Registration</NavLink> ||
      <NavLink to="/userdetails">UserDetails</NavLink> ||
      <NavLink to="/portfolio">Portfolio</NavLink> ||
    </div>
  );
}

export default Header;
