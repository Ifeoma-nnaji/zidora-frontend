import { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
const [email, setEmail] =
useState("");

const [message, setMessage] =
useState("");

function handleSubscribe() {
  if (!email) {
    setMessage(
      "⚠ Please enter your email."
    );
    return;
  }

  setMessage(
    "✅ Thank you for subscribing!"
  );

  setEmail("");
}

return ( <section className="newsletter"> <div className="newsletter-content"> <h2>
Join Our Wellness Community </h2>


    <p>
      Subscribe to receive wellness
      tips, special offers and new
      product updates.
    </p>

    <div className="newsletter-form">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(event) =>
          setEmail(
            event.target.value
          )
        }
      />

      <button
        onClick={handleSubscribe}
      >
        Subscribe
      </button>
    </div>

    {message && (
      <p className="newsletter-message">
        {message}
      </p>
    )}
  </div>
</section>


);
}

export default Newsletter;
