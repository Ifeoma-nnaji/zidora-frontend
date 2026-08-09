import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../../components/Navbar";

import "./CheckoutPage.css";

function CheckoutPage({ cart }) {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const [customerName, setCustomerName] = useState(
    user
      ? `${user.firstName} ${user.lastName}`
      : ""
  );

  const [email, setEmail] = useState(
    user?.email || ""
  );

  const [phone, setPhone] = useState("");

  const [deliveryAddress, setDeliveryAddress] =
    useState("");

  const total = cart.reduce((sum, item) => {
    return (
      sum +
      Number(item.price) * item.quantity
    );
  }, 0);

  const handleContinueToPayment = (e) => {
    e.preventDefault();

    const checkoutData = {
      customerName,
      email,
      phone,
      deliveryAddress,
      totalAmount: total,
      items: cart
    };

    localStorage.setItem(
      "checkoutData",
      JSON.stringify(checkoutData)
    );

    navigate("/payment");
  };

  return (
    <>
      <Navbar cart={cart} />

      <div className="checkout-page">

        <h1>Checkout</h1>

        <form
          className="checkout-form"
          onSubmit={handleContinueToPayment}
        >

          <input
            type="text"
            placeholder="Full Name"
            value={customerName}
            onChange={(e) =>
              setCustomerName(e.target.value)
            }
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            required
          />

          <textarea
            placeholder="Delivery Address"
            value={deliveryAddress}
            onChange={(e) =>
              setDeliveryAddress(
                e.target.value
              )
            }
            required
          />

          <h2>
            Order Total: $
            {total.toFixed(2)}
          </h2>

          <button
            type="submit"
            className="place-order-btn"
            disabled={cart.length === 0}
          >
            Continue to Payment
          </button>

        </form>

      </div>
    </>
  );
}

export default CheckoutPage;