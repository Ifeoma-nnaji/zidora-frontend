import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./FAQPage.css";

function FAQPage({ cart }) {
return (
<> <Navbar cart={cart} />

  <div className="faq-page">
    <h1>
      Frequently Asked Questions
    </h1>

    <div className="faq-item">
      <h3>
        How long does delivery take?
      </h3>

      <p>
        Most UK orders are delivered
        within 2–5 business days.
      </p>
    </div>

    <div className="faq-item">
      <h3>
        Do you ship internationally?
      </h3>

      <p>
        International shipping will
        be available soon.
      </p>
    </div>

    <div className="faq-item">
      <h3>
        Are your products natural?
      </h3>

      <p>
        We carefully source natural
        herbs, oils, teas and wellness
        products.
      </p>
    </div>

    <div className="faq-item">
      <h3>
        Can I return my order?
      </h3>

      <p>
        Please see our Returns Policy
        page for full details.
      </p>
    </div>
  </div>

  <Footer />
</>


);
}

export default FAQPage;
