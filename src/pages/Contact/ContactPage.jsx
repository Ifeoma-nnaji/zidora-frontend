import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import "./ContactPage.css";

function ContactPage({ cart }) {
return (
<> <Navbar cart={cart} />

  <div className="contact-page">
    <h1>Contact Us</h1>

    <p className="contact-intro">
      We'd love to hear from you.
      Get in touch with any
      questions about our products
      or your order.
    </p>

    <div className="contact-container">

      <div className="contact-info">
        <h2>Get In Touch</h2>

        <p>
          📧 Email:
          support@zidoranaturals.com
        </p>

        <p>
          📱 Phone:
          +44 0000 000000
        </p>

        <p>
          💬 WhatsApp:
          +44 0000 000000
        </p>

        <p>
          📍 United Kingdom
        </p>
      </div>

      <form className="contact-form">
        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <textarea
          placeholder="Your Message"
        ></textarea>

        <button type="submit">
          Send Message
        </button>
      </form>

    </div>
  </div>

  <Footer />
</>


);
}

export default ContactPage;
