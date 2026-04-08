import { useParams } from "react-router-dom";
import { useFetch } from "../hooks/useFetch";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductDetail = () => {
  const { id } = useParams();
  const { data: product, loading } = useFetch(`https://fakestoreapi.com/products/${id}`);
  const { addToCart } = useContext(CartContext);

  if (loading) return <p className="status">Cargando detalle del producto...</p>;

  return (
    <div className="container">
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} width="200" />
      <p>{product.description}</p>
      <p className="price">${product.price}</p>
      <button onClick={() => addToCart(product)} className="btn-cart">
        Añadir al carrito
      </button>
    </div>
  );
};

export default ProductDetail;
