import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { isLogged, login, logout } = useContext(CartContext);

  return (
    <nav className="navbar">
      <div className="links">
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
          Inicio
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => (isActive ? "active" : "")}>
          Productos
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
          Carrito
        </NavLink>
      </div>
      <button onClick={isLogged ? logout : login}>
        {isLogged ? "Cerrar sesion" : "Iniciar sesion"}
      </button>
    </nav>
  );
};

export default Navbar;
