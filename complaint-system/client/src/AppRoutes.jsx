import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Profile from "./pages/student/Profile";
import MyComplaints from "./pages/student/MyComplaints";
import Notifications from "./pages/student/Notifications";
import SubmitComplaint from "./pages/student/SubmitComplaint";
import Dashboard from "./pages/student/Dashboard";

import StudentLayout from "./layouts/StudentLayout";

function AppRoutes() {
  return (
    <Router>
      <Routes>

        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/student" />} />

        {/* Student Layout */}
        <Route path="/student" element={<StudentLayout />}>

          {/* Default page */}
          <Route index element={<Dashboard />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="complaints" element={<MyComplaints />} />
          <Route path="submit" element={<SubmitComplaint />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />

        </Route>

        {/* Fallback */}
        <Route path="*" element={<h2>Page Not Found</h2>} />

      </Routes>
    </Router>
  );
}

export default AppRoutes;