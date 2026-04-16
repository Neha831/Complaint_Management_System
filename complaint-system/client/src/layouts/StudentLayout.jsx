import React from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router-dom";

function StudentLayout() {
  return (
    <div style={{ display: "flex" }}>
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div style={{ flex: 1, marginLeft: "220px", background: "#f8fafc" }}>
        
        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <div style={{ padding: "90px 20px 20px" }}>
          <Outlet />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}

export default StudentLayout;