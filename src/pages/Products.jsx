import { useFetch } from "../hooks/useFetch";
import { Link } from "react-router-dom";

const Products = () => {
  const { data, loading } = useFetch("https://fakestoreapi.com/products");

  if (loading) return <p className="status">Cargando productos...</p>;

  return (
    <div className="container">
      <h2>Catalogo de productos</h2>
      <div className="product-list">
        {data.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.title}</h3>
            <img src={product.image} alt={product.title} width="100" />
            <p>${product.price}</p>
            <Link to={`/product/${product.id}`} className="btn">
              Ver mas
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
