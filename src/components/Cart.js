import "./Cart.css";

function Cart({ cart }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart">

      <h2>Shopping Cart</h2>

      {cart.map((item, index) => (
        <div key={index}>
          {item.title} - ${item.price}
        </div>
      ))}

      <hr />

      <h3>Total: ${total}</h3>

    </div>
  );
}

export default Cart;