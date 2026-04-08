import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isLogged, setIsLogged] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const login = () => setIsLogged(true);
  const logout = () => setIsLogged(false);

  return (
    <CartContext.Provider value={{ cart, addToCart, isLogged, login, logout }}>
      {children}
    </CartContext.Provider>
  );
};
