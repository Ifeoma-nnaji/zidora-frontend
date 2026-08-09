import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar";
import api from "../../api/api";

import "./CategoryPage.css";

function CategoryPage() {
  const { categoryName } =
    useParams();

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

          const filteredProducts =
            response.data.filter(
              (product) =>
                product.category
                  .toLowerCase()
                  .replace(/\s+/g, "-") ===
                categoryName
            );

          setProducts(
            filteredProducts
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

  }, [categoryName]);

  return (
    <>
      <Navbar />

      <div className="category-page">

        <h1 className="category-title">
          {categoryName
            .replace(/-/g, " ")}
        </h1>

        <p className="category-description">
          Browse all products in this category.
        </p>

        {loading ? (
          <h2>
            Loading...
          </h2>
        ) : (
          <div className="products-grid">

            {products.map(
              (product) => (
                <Link
                  key={product.id}
                  to={`/product/${product.slug}`}
                  className="product-link"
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
          products.length ===
            0 && (
            <h2>
              No products found in
              this category.
            </h2>
          )}

      </div>
    </>
  );
}

export default CategoryPage;