import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { user, checkingAuth } = useAuth();

  if (checkingAuth) return <p className="page-message">Checking your session...</p>;
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}