import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart } = useContext(CartContext);

  const total = cart.reduce((acc, product) => acc + product.price, 0);

  return (
    <div className="container">
      <h2>Carrito de compras</h2>
      {cart.length === 0 ? (
        <p>Tu carrito esta vacio.</p>
      ) : (
        <div className="cart-list">
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <p>{item.title} - ${item.price}</p>
            </div>
          ))}
          <h3>Total en dolares: ${total.toFixed(2)}</h3>
        </div>
      )}
    </div>
  );
};

export default Cart;
