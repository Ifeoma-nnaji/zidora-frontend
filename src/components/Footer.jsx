import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
return ( <footer className="footer"> <div className="footer-container">

    <div className="footer-section">
      <h3>Zidora Naturals</h3>

      <p>
        Natural wellness products
        inspired by nature and
        designed to support a
        healthier lifestyle.
      </p>
    </div>

    <div className="footer-section">
      <h3>Quick Links</h3>

      <ul>
        <li>
          <Link to="/">
            Home
          </Link>
        </li>

        <li>
          <Link to="/shop">
            Shop
          </Link>
        </li>

        <li>
          <Link to="/blog">
            Wellness Journal
          </Link>
        </li>

        <li>
          <Link to="/about">
            About Us
          </Link>
        </li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Customer Support</h3>

      <ul>
        <li>
          <Link to="/contact">
            Contact Us
          </Link>
        </li>

        <li>
          <Link to="/shipping-policy">
            Shipping Policy
          </Link>
        </li>

        <li>
          <Link to="/returns-policy">
            Returns Policy
          </Link>
        </li>

        <li>
          <Link to="/faq">
            FAQs
          </Link>
        </li>
      </ul>
    </div>

    <div className="footer-section">
      <h3>Contact</h3>

      <p>
        Email:
        info@zidoranaturals.com
      </p>

      <p>
        Phone:
        +44 000 000 0000
      </p>
    </div>

  </div>

  <div className="footer-bottom">
    <p>
      © 2026 Zidora Naturals.
      All Rights Reserved.
    </p>
  </div>
</footer>


);
}

export default Footer;
