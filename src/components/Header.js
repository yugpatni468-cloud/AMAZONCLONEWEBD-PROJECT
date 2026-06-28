import "./Header.css";

function Header({ cartCount }) {
  return (
    <header className="header">
      <h2>Amazon Clone</h2>

      <input
        type="text"
        placeholder="Search Amazon"
      />

      <div>
        Cart 🛒 {cartCount}
      </div>
    </header>
  );
}

export default Header;