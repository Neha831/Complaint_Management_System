import React from "react";  // ✅ MUST BE HERE

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router-dom";

function StudentLayout() {
  return (
    <div style={{ display: "flex" }}>
      
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "20px" }}>
          <Outlet />
        </div>

        <Footer />
      </div>

    </div>
  );
}

export default StudentLayout;