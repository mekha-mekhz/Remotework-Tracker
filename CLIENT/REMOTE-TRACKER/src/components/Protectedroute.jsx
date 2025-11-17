import React from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, roles = [] }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); 

  // If not logged in
  if (!token) {
    return <Navigate to="/login" />;
  }

  
  if (roles.length > 0 && !roles.includes(role)) {
    return <Navigate to="/taskmanager" />; 
  }

  return children;
}

export default ProtectedRoute;
