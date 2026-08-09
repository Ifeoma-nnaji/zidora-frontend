import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
return ( <section className="hero"> <div className="hero-overlay"> <div className="hero-content"> <h1>
Natural Wellness for
Mind, Body & Hair </h1>


      <p>
        Premium herbs, wellness
        teas, natural oils,
        skincare products and
        African spices crafted for
        a healthier lifestyle.
      </p>

      <div className="hero-buttons">
        <Link
          to="/shop"
          className="shop-btn"
        >
          Shop Now
        </Link>

        <Link
          to="/shop"
          className="explore-btn"
        >
          Explore Categories
        </Link>
      </div>

      <div className="hero-benefits">
        <span>
          ✓ Natural Ingredients
        </span>

        <span>
          ✓ Fast UK Delivery
        </span>

        <span>
          ✓ Premium Quality
        </span>
      </div>
    </div>
  </div>
</section>


);
}

export default Hero;
