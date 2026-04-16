import React from "react";
import "../../styles/Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      {/* LEFT SECTION */}
      <div className="nav-left">
        <h2 className="logo">ComplaintFlow</h2>
      </div>

      {/* CENTER SEARCH */}
      <div className="nav-center">
        <input
          type="text"
          placeholder="Search complaints..."
          className="search"
        />
      </div>

      {/* RIGHT SECTION */}
      <div className="nav-right">
        <div className="bell">
          🔔
          <span>3</span>
        </div>

        <div className="user">
          <div className="avatar">P</div>
          <span className="username">Prachi</span>
        </div>
      </div>
    </div>
  );
}