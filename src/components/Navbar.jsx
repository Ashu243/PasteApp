import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 py-4 text-white">
      {/* Logo / Brand */}
      <NavLink to="/" className="text-2xl font-bold">
        Paste
      </NavLink>

      {/* Links */}
      <div className="flex gap-6 text-lg">
        <NavLink
          to="/paste"
          className={({ isActive }) =>
            isActive ? "text-yellow-400 font-semibold" : "hover:text-yellow-300"
          }
        >
          All Pastes
        </NavLink>
        {/* <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-yellow-400 font-semibold" : "hover:text-yellow-300"
          }
        >
          Search
        </NavLink> */}
      </div>
    </nav>
  );
};

export default Navbar;
