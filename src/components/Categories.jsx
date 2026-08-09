import { Link } from "react-router-dom";
import "./Categories.css";

function Categories() {
  return (
    <section className="categories">
      <h2>Shop By Category</h2>

      <div className="categories-grid">

        <Link
          to="/shop/wellness-herbs"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/soursop-leaves.jpg"
              alt="Wellness Herbs"
            />
            <h3>Wellness Herbs</h3>
          </div>
        </Link>

        <Link
          to="/shop/essential-oils"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/palm-kernel-oil.jpg"
              alt="Essential Oils"
            />
            <h3>Essential Oils</h3>
          </div>
        </Link>

        <Link
          to="/shop/natural-skincare"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/african-black-soap.jpg"
              alt="Natural Skincare"
            />
            <h3>Natural Skincare</h3>
          </div>
        </Link>

        <Link
          to="/shop/local-accessories"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/ozo-accessories.jpg"
              alt="Local Accessories"
            />
            <h3>Local Accessories</h3>
          </div>
        </Link>

        <Link
          to="/shop/beads"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/neck-beads.jpg"
              alt="Beads"
            />
            <h3>Beads</h3>
          </div>
        </Link>

        <Link
          to="/shop/wooden-kitchenware"
          className="category-link"
        >
          <div className="category-card">
            <img
              src="/images/square-wooden-plate.jpg"
              alt="Wooden Kitchenware"
            />
            <h3>Wooden Kitchenware</h3>
          </div>
        </Link>

      </div>
    </section>
  );
}

export default Categories;