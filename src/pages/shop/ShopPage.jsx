import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import Navbar from "../../components/Navbar";
import api from "../../api/api";

import "./ShopPage.css";

function ShopPage({
  cart,
  searchTerm,
  setSearchTerm
}) {

  const [products, setProducts] =
    useState([]);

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

          setProducts(
            response.data
          );

        } catch (error) {

          console.error(
            "Error fetching products:",
            error
          );

        } finally {

          setLoading(false);

        }

      };

    fetchProducts();

  }, []);

  const filteredProducts =
    products.filter(
      (product) =>
        product.name
          .toLowerCase()
          .includes(
            searchTerm
              .toLowerCase()
              .trim()
          )
    );

  return (
    <>
      <Navbar
        cart={cart}
        searchTerm={searchTerm}
        setSearchTerm={
          setSearchTerm
        }
      />

      <div className="shop-page">

        <h1>
          Shop All Products
        </h1>

        {searchTerm && (
          <p className="search-results">
            Showing results for:
            <strong>
              {" "}
              {searchTerm}
            </strong>
          </p>
        )}

        {loading ? (
          <h2>
            Loading products...
          </h2>
        ) : (
          <div className="products-grid">

            {filteredProducts.map(
              (product) => (
                <Link
                  to={`/product/${product.slug}`}
                  className="product-link"
                  key={product.id}
                >
                  <div className="product-card">

                    <img
                      src={product.image}
                      alt={
                        product.name
                      }
                      className="product-image"
                    />

                    <h3>
                      {product.name}
                    </h3>

                    <p className="price">
                      ₦{product.price}
                    </p>

                  </div>
                </Link>
              )
            )}

          </div>
        )}

        {!loading &&
          filteredProducts.length ===
            0 && (
            <h2>
              No products found.
            </h2>
          )}

      </div>
    </>
  );
}

export default ShopPage;