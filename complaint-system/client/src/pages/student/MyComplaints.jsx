import React, { useState } from "react";
import "../../styles/MyComplaints.css";
import {
  FaSearch,
  FaFilter,
  FaCheck,
  FaClock,
  FaTimes,
  FaExclamationTriangle
} from "react-icons/fa";

function MyComplaints() {
  const [searchQuery, setSearchQuery] = useState("");

  const complaints = [
    { id: "CMP-001", title: "Internet connectivity issue", category: "Technical Issue", date: "2026-03-28", status: "In Progress", priority: "High" },
    { id: "CMP-002", title: "Wrong billing amount", category: "Billing Issue", date: "2026-03-27", status: "Pending", priority: "Medium" },
    { id: "CMP-003", title: "Broken street light", category: "Infrastructure Issue", date: "2026-03-26", status: "Resolved", priority: "Low" },
    { id: "CMP-004", title: "Service not available", category: "Service Issue", date: "2026-03-25", status: "Escalated", priority: "High" },
    { id: "CMP-005", title: "Payment portal not working", category: "Technical Issue", date: "2026-03-24", status: "Resolved", priority: "Medium" },
    { id: "CMP-006", title: "Duplicate charge on bill", category: "Billing Issue", date: "2026-03-23", status: "Resolved", priority: "High" },
    { id: "CMP-007", title: "Road maintenance required", category: "Infrastructure Issue", date: "2026-03-22", status: "In Progress", priority: "Low" },
    { id: "CMP-008", title: "Customer service issue", category: "Service Issue", date: "2026-03-21", status: "Rejected", priority: "Low" },
  ];

  const filtered = complaints.filter(c =>
    c.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStatusIcon = (status) => {
    if (status === "Resolved") return <FaCheck />;
    if (status === "Pending") return <FaClock />;
    if (status === "Rejected") return <FaTimes />;
    if (status === "Escalated") return <FaExclamationTriangle />;
    return <FaClock />;
  };

  return (
    <div className="page-container">

      <h1 className="page-title">My Complaints</h1>
      <p className="page-subtitle">
        View and manage all your submitted complaints
      </p>

      {/* FILTER */}
      <div className="card">
        <h3 className="filter-title">
          <FaFilter /> Filters
        </h3>

        <div className="filters">
          <div className="input-box">
            <FaSearch className="input-icon" />
            <input
              type="text"
              placeholder="Search complaint..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <select><option>All Categories</option></select>
          <select><option>All Statuses</option></select>
          <select><option>All Priorities</option></select>
        </div>
      </div>

      {/* TABLE */}
      <div className="card table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Category</th>
              <th>Date</th>
              <th>Priority</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((c) => (
              <tr key={c.id}>
                <td data-label="ID">{c.id}</td>
                <td data-label="Title">{c.title}</td>
                <td data-label="Category">{c.category}</td>
                <td data-label="Date">{c.date}</td>

                <td data-label="Priority">
                  <span className={`badge badge-${c.priority.toLowerCase()}`}>
                    {c.priority}
                  </span>
                </td>

                <td data-label="Status">
                  <span className={`badge status-${c.status.replace(" ", "").toLowerCase()}`}>
                    {renderStatusIcon(c.status)}
                    {c.status}
                  </span>
                </td>

                <td data-label="Action">
                  <a href="#" className="action-link">
                    View Details
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default MyComplaints;