import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./ShippingPolicyPage.css";

function ShippingPolicyPage({ cart }) {
return (
<> <Navbar cart={cart} />


  <div className="policy-page">
    <h1>Shipping Policy</h1>

    <p>
      We aim to process and dispatch
      orders as quickly as possible.
    </p>

    <h2>UK Delivery</h2>

    <p>
      Orders are typically delivered
      within 2–5 business days.
    </p>

    <h2>Order Processing</h2>

    <p>
      Orders are processed Monday
      to Friday, excluding public
      holidays.
    </p>

    <h2>Shipping Updates</h2>

    <p>
      Customers will receive updates
      regarding the status of their
      orders where applicable.
    </p>
  </div>

  <Footer />
</>


);
}

export default ShippingPolicyPage;
