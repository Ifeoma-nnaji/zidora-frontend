import Navbar from "../../components/Navbar";
import "./AboutPage.css";

function AboutPage({ cart }) {
return (
<> <Navbar cart={cart} />


  <div className="about-page">
    <h1>About Zidora Naturals</h1>

    <p>
      At Zidora Naturals, we believe that wellness
      begins with nature. Our mission is to provide
      high-quality herbs, herbal teas, natural oils,
      skincare products, and wellness essentials that
      support a healthier lifestyle.
    </p>

    <p>
      We carefully source our products and focus on
      quality, authenticity, and customer satisfaction.
      Our goal is to make natural wellness accessible
      to everyone.
    </p>

    <p>
      Whether you are looking for herbal remedies,
      nourishing skincare, or wellness products for
      everyday living, Zidora Naturals is here to
      support your journey.
    </p>
  </div>
</>


);
}

export default AboutPage;
