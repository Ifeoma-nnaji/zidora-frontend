import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./ReturnsPolicyPage.css";

function ReturnsPolicyPage({ cart }) {
return (
<> <Navbar cart={cart} />

  <div className="policy-page">
    <h1>Returns Policy</h1>

    <p>
      Customer satisfaction is
      important to us.
    </p>

    <h2>Returns</h2>

    <p>
      If you receive a damaged or
      incorrect item, please contact
      us within 14 days of delivery.
    </p>

    <h2>Eligibility</h2>

    <p>
      Returned products must be
      unused and in their original
      condition.
    </p>

    <h2>Contact</h2>

    <p>
      Please contact our support
      team for assistance with any
      return requests.
    </p>
  </div>

  <Footer />
</>


);
}

export default ReturnsPolicyPage;
