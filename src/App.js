import { useState } from "react";
import Header from "./components/Header";
import Product from "./components/Product";
import Cart from "./components/Cart";
import products from "./data";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <Header cartCount={cart.length} />

      <div className="products">
        {products.map((item) => (
          <Product
            key={item.id}
            product={item}
            addToCart={addToCart}
          />
        ))}
      </div>

      <Cart cart={cart} />
    </div>
  );
}

export default App;