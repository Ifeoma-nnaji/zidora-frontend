import { useState } from "react";
import {
Link,
useNavigate
} from "react-router-dom";

import "./Navbar.css";

function Navbar({
cart = [],
searchTerm = "",
setSearchTerm = () => {}
}) {
const [menuOpen, setMenuOpen] =
useState(false);

const navigate = useNavigate();

let totalQuantity = 0;

cart.forEach((cartItem) => {
totalQuantity +=
cartItem.quantity;
});

function handleSearchChange(
event
) {
setSearchTerm(
event.target.value
);


navigate("/shop");


}

function handleKeyDown(event) {
if (event.key === "Enter") {
navigate("/shop");
}
}

return ( <header className="header">


  <div className="left-section">
    <Link
      to="/"
      className="header-link"
    >
      <img
        className="logo"
        src="/images/zidora-logo.jpeg"
        alt="Zidora Naturals"
      />
    </Link>

    <h1 className="brand-name">
      Zidora Naturals
    </h1>
  </div>

  <button
    className="menu-btn"
    onClick={() =>
      setMenuOpen(!menuOpen)
    }
  >
   
  </button>

  <div
    className={
      menuOpen
        ? "middle-section active"
        : "middle-section"
    }
  >
    <Link to="/">
      Home
    </Link>

    <Link to="/shop">
      Shop
    </Link>

    <Link to="/blog">
      Wellness Journal
    </Link>

    <Link to="/about">
      About
    </Link>

    <Link to="/contact">
      Contact
    </Link>
  </div>

  <div className="right-section">
    <input
      className="search-bar"
      type="text"
      placeholder="Search products..."
      value={searchTerm}
      onChange={
        handleSearchChange
      }
      onKeyDown={
        handleKeyDown
      }
    />

      <Link
      className="account-link"
      to="/login"
    >
      Account
    </Link>

    <Link
      className="cart-link"
      to="/cart"
    >
      Cart ({totalQuantity})
    </Link>
  </div>

</header>


);
}

export default Navbar;
