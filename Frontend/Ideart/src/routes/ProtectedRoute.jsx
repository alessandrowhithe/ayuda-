import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedTypes }) => {
  const token = localStorage.getItem("token");
  const userType = localStorage.getItem("userType");

  if (!token) return <Navigate to="/login" replace />;
  if (allowedTypes && !allowedTypes.includes(userType))
    return <Navigate to="/unauthorized" replace />;

  return <Outlet />;
};

export default ProtectedRoute;