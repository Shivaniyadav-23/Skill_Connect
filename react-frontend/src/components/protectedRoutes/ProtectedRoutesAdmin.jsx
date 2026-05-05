// src/components/protectedRoutes/ProtectedRoutesAdmin.js
import { Outlet, Navigate } from "react-router-dom";
import AuthenticationService from "../../api/authentication/AuthenticationService";

const ProtectedRoutesAdmin = () => {
  const isAdmin = AuthenticationService.isAdminLoggedIn();
  return isAdmin ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectedRoutesAdmin;
