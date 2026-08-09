import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import HomePage from "./pages/Home/HomePage";
import ShopPage from "./pages/shop/ShopPage";
import CategoryPage from "./pages/category/CategoryPage";
import ProductPage from "./pages/Product/ProductPage";
import CartPage from "./pages/Cart/CartPage";
import AboutPage from "./pages/About/AboutPage";
import BlogPage from "./pages/Blog/BlogPage";
import PaymentPage from "./pages/Payment/PaymentPage";
import CheckoutPage from "./pages/Checkout/CheckoutPage";
import OrderSuccessPage from "./pages/OrderSuccess/OrderSuccessPage";
import ContactPage from "./pages/Contact/ContactPage";
import FAQPage from "./pages/FAQ/FAQPage";
import ShippingPolicyPage from "./pages/ShippingPolicy/ShippingPolicyPage";
import ReturnsPolicyPage from "./pages/ReturnsPolicy/ReturnsPolicyPage";
import LoginPage from "./pages/Login/LoginPage";
import RegisterPage from "./pages/Register/RegisterPage";
import WhatsAppChat from "./components/WhatsAppChat";

function App() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      return JSON.parse(savedCart);
    }

    return [];
  });

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  return (
    <>
      <Routes>

        <Route
          path="/"
          element={
            <HomePage
              cart={cart}
              setCart={setCart}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/shop"
          element={
            <ShopPage
              cart={cart}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/shop/:categoryName"
          element={
            <CategoryPage
              cart={cart}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/product/:productName"
          element={
            <ProductPage
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <CartPage
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              setCart={setCart}
            />
          }
        />

        <Route
  path="/payment"
  element={
    <PaymentPage
      cart={cart}
      setCart={setCart}
    />
  }
/>

        <Route
          path="/order-success"
          element={
            <OrderSuccessPage />
          }
        />

        <Route
          path="/about"
          element={
            <AboutPage
              cart={cart}
            />
          }
        />

        <Route
          path="/blog"
          element={
            <BlogPage
              cart={cart}
            />
          }
        />

        <Route
          path="/contact"
          element={
            <ContactPage
              cart={cart}
            />
          }
        />

        <Route
          path="/faq"
          element={
            <FAQPage
              cart={cart}
            />
          }
        />

        <Route
          path="/shipping-policy"
          element={
            <ShippingPolicyPage
              cart={cart}
            />
          }
        />

        <Route
          path="/returns-policy"
          element={
            <ReturnsPolicyPage
              cart={cart}
            />
          }
        />

        <Route
          path="/login"
          element={
            <LoginPage
              cart={cart}
            />
          }
        />

        <Route
          path="/register"
          element={
            <RegisterPage
              cart={cart}
            />
          }
        />

      </Routes>

      <WhatsAppChat />

    </>
  );
}

export default App;