import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import DeveloperDashboard from "./pages/developer/Dashboard";
import ClientDashboard from "./pages/client/Dashboard";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes (auth guard will come later) */}
      <Route path="/developer" element={<DeveloperDashboard />} />
      <Route path="/client" element={<ClientDashboard />} />
    </Routes>
  );
}
