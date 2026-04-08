import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const ProtectedRoute = () => {
  const { isLogged } = useContext(CartContext);

  if (!isLogged) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
