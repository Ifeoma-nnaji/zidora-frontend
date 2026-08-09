import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import Categories from "../../components/Categories";
import FeaturedProducts from "../../components/FeaturedProducts";
import Footer from "../../components/Footer";
import TrustSection from "../../components/TrustSection";
import Testimonials from "../../components/Testimonials";
import Newsletter from "../../components/Newsletter";
import TopBar from "../../components/TopBar";

function HomePage({
cart,
setCart,
searchTerm,
setSearchTerm
}) {
return (
<> <TopBar />


  <Navbar
    cart={cart}
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
  />

  <Hero />

  <TrustSection />

  <Categories />

  <FeaturedProducts
    cart={cart}
    setCart={setCart}
  />

  <Testimonials />

  <Newsletter />

  <Footer />
</>


);
}

export default HomePage;
