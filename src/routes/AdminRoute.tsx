import useIsAdmin from "@/hooks/auth/useIsAdmin";
import { Navigate, Outlet } from "react-router-dom";

const AdminRoute = () => {
  const isAdmin = useIsAdmin();

  return isAdmin ? <Outlet /> : <Navigate to="/" replace />;
};

export default AdminRoute;
