import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../../components/Navbar";
import api from "../../api/api";

import "./ProductPage.css";

function ProductPage({
  cart,
  setCart
}) {

  const { productName } =
    useParams();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const fetchProducts =
      async () => {

        try {

          const response =
            await api.get(
              "/products"
            );

          const foundProduct =
            response.data.find(
              (item) =>
                item.slug ===
                productName
            );

          setProduct(
            foundProduct
          );

        } catch (error) {

          console.error(
            error
          );

        } finally {

          setLoading(false);

        }

      };

    fetchProducts();

  }, [productName]);

  function handleAddToCart() {

    setCart(
      (currentCart) => {

        const existingProduct =
          currentCart.find(
            (item) =>
              item.slug ===
              product.slug
          );

        if (
          existingProduct
        ) {

          return currentCart.map(
            (item) =>
              item.slug ===
              product.slug
                ? {
                    ...item,
                    quantity:
                      item.quantity +
                      1
                  }
                : item
          );

        }

        return [
          ...currentCart,
          {
            ...product,
            quantity: 1
          }
        ];

      }
    );

  }

  if (loading) {

    return (
      <>
        <Navbar
          cart={cart}
        />

        <div className="product-page">
          <h1>
            Loading...
          </h1>
        </div>
      </>
    );

  }

  if (!product) {

    return (
      <>
        <Navbar
          cart={cart}
        />

        <div className="product-page">
          <h1>
            Product Not Found
          </h1>
        </div>
      </>
    );

  }

  return (
    <>
      <Navbar
        cart={cart}
      />

      <div className="product-page">

        <div className="product-container">

          <div className="product-image-section">

            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

          </div>

          <div className="product-details">

            <h1>
              {product.name}
            </h1>

            <p className="product-price">
              ₦{product.price}
            </p>

            <p className="product-description">
              {
                product.description
              }
            </p>

            <button
              className="add-to-cart-btn"
              onClick={
                handleAddToCart
              }
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default ProductPage;