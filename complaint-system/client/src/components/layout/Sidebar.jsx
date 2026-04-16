import React from "react";
import { NavLink } from "react-router-dom";
import "../../styles/Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>ComplaintFlow</h2>

      <ul>
        <li>
          <NavLink to="/student/dashboard" className={({isActive}) => isActive ? "active" : ""}>
            📊 Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink to="/student/submit" className={({isActive}) => isActive ? "active" : ""}>
            📝 Submit Complaint
          </NavLink>
        </li>

        <li>
          <NavLink to="/student/complaints" className={({isActive}) => isActive ? "active" : ""}>
            📄 My Complaints
          </NavLink>
        </li>

        <li>
          <NavLink to="/student/notifications" className={({isActive}) => isActive ? "active" : ""}>
            🔔 Notifications
          </NavLink>
        </li>

        <li>
          <NavLink to="/student/profile" className={({isActive}) => isActive ? "active" : ""}>
            👤 Profile
          </NavLink>
        </li>
      </ul>
    </div>
  );
}