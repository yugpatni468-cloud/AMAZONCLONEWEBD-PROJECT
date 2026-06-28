import "./Product.css";

function Product({ product, addToCart }) {
  return (
    <div className="product">

      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <h2>${product.price}</h2>

      <button
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

    </div>
  );
}

export default Product;