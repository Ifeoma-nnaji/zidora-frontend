import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./CartPage.css";

function CartPage({ cart, setCart }) {
const total = cart.reduce((sum, item) => {
const price = Number(
item.price.replace("£", "")
);


return sum + price * item.quantity;


}, 0);

function increaseQuantity(slug) {
setCart(
cart.map((item) =>
item.slug === slug
? {
...item,
quantity: item.quantity + 1
}
: item
)
);
}

function decreaseQuantity(slug) {
setCart(
cart
.map((item) =>
item.slug === slug
? {
...item,
quantity: item.quantity - 1
}
: item
)
.filter((item) => item.quantity > 0)
);
}

function removeItem(slug) {
setCart(
cart.filter(
(item) => item.slug !== slug
)
);
}

return (
<> <Navbar cart={cart} />


  <div className="cart-page">
    <h1>Your Cart</h1>

    {cart.length === 0 ? (
      <p>Your cart is empty.</p>
    ) : (
      <>
        {cart.map((item) => (
          <div
            className="cart-item"
            key={item.slug}
          >
            <img
              src={item.image}
              alt={item.name}
              className="cart-item-image"
            />

            <div className="cart-item-details">
              <h3>{item.name}</h3>

              <p>{item.price}</p>

              <div className="quantity-controls">
                <button
                  onClick={() =>
                    decreaseQuantity(item.slug)
                  }
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(item.slug)
                  }
                >
                  +
                </button>
              </div>

              <button
                className="remove-btn"
                onClick={() =>
                  removeItem(item.slug)
                }
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="cart-summary">
          <h2>
            Total: £{total.toFixed(2)}
          </h2>

          <Link
            to="/checkout"
            className="checkout-btn"
          >
            Proceed To Checkout
          </Link>
        </div>
      </>
    )}
  </div>
</>


);
}

export default CartPage;


