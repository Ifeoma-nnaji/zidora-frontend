import "./Testimonials.css";

function Testimonials() {
return ( <section className="testimonials"> <h2>
What Our Customers Say </h2>


  <p className="testimonial-subtitle">
    Trusted by customers who
    value natural wellness.
  </p>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <img
        src="/images/skaincare-testmony.jpg"
        alt="Sarah"
        className="customer-image"
      />

      <div className="stars">
        ★★★★★
      </div>

      <p>
        The Moringa Leaves have
        become part of my daily
        wellness routine. The
        quality is excellent.
      </p>

      <h4>Sarah, London</h4>

      <span className="verified">
        Verified Customer
      </span>
    </div>

    <div className="testimonial-card">
      <img
        src="/images/david.jpeg"
        alt="David"
        className="customer-image"
      />

      <div className="stars">
        ★★★★★
      </div>

      <p>
        Fast delivery and premium
        products. I highly recommend
        Zidora Naturals.
      </p>

      <h4>David, Manchester</h4>

      <span className="verified">
        Verified Customer
      </span>
    </div>

    <div className="testimonial-card">
      <img
        src="/images/marble-grac.jpg"
        alt="Grace"
        className="customer-image"
      />

      <div className="stars">
        ★★★★★
      </div>

      <p>
        The Hair Growth Oil has
        made a noticeable difference.
        I'll definitely order again.
      </p>

      <h4>Grace, Birmingham</h4>

      <span className="verified">
        Verified Customer
      </span>
    </div>

  </div>
</section>


);
}

export default Testimonials;
