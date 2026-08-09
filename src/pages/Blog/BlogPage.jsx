import Navbar from "../../components/Navbar";
import "./BlogPage.css";

function BlogPage({ cart }) {
return (
<> <Navbar cart={cart} />


  <div className="blog-page">
    <h1>Wellness Journal</h1>

    <div className="blog-grid">

      <article className="blog-card">
        <img
          src="/images/herbs.jpg"
          alt="Benefits of Moringa"
        />

        <h2>Benefits of Moringa</h2>

        <p>
          Discover why Moringa is known as one of
          nature's most nutrient-rich plants.
        </p>
      </article>

      <article className="blog-card">
        <img
          src="/images/oils.jpg"
          alt="Black Seed Oil Guide"
        />

        <h2>How to Use Black Seed Oil</h2>

        <p>
          Learn practical ways to incorporate black
          seed oil into your wellness routine.
        </p>
      </article>

      <article className="blog-card">
        <img
          src="/images/teas.jpg"
          alt="Herbal Tea"
        />

        <h2>Herbal Teas for Relaxation</h2>

        <p>
          Explore natural herbal teas that may help
          promote calm and relaxation.
        </p>
      </article>

    </div>
  </div>
</>


);
}

export default BlogPage;
