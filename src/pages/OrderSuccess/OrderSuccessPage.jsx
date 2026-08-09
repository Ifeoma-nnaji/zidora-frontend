import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import "./OrderSuccessPage.css";

function OrderSuccessPage() {
const orderNumber = "ZN-ORDER";

return (
<> <Navbar cart={[]} />

  <div className="success-page">
    <div className="success-card">
      <div className="success-icon">
        ✓
      </div>

      <h1>
        Order Placed Successfully!
      </h1>

      <p>
        Thank you for shopping with
        Zidora Naturals.
      </p>

      <p>
        Your order is being processed.
      </p>

      <div className="order-number">
        Order Number:
        <strong>
          {orderNumber}
        </strong>
      </div>

      <Link
        to="/shop"
        className="continue-btn"
      >
        Continue Shopping
      </Link>
    </div>
  </div>
</>


);
}

export default OrderSuccessPage;
