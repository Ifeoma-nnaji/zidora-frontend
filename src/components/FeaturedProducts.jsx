import "./FeaturedProducts.css";

function FeaturedProducts({ setCart }) {
  const products = [
    {
      id: 1,
      name: "Palm Kernel Oil",
      price: "£35.00",
      image: "/images/palm-kernel-oil.jpg",
      slug: "palm-kernel-oil"
    },
    {
      id: 2,
      name: "Ojukwu Oil",
      price: "£60.00",
      image: "/images/Ojukwu-oil.jpeg",
      slug: "ojukwu-oil"
    },
    {
      id: 3,
      name: "Raw Shea Butter",
      price: "£25.00",
      image: "/images/raw-shea-butter.jpg",
      slug: "raw-shea-butter"
    },
    {
      id: 4,
      name: "African Black Soap",
      price: "£15.00",
      image: "/images/african-black-soap.jpg",
      slug: "african-black-soap"
    },
    {
      id: 5,
      name: "Traditional Neck Beads",
      price: "£130.00",
      image: "/images/neck-beads.jpg",
      slug: "traditional-neck-beads"
    },
    {
      id: 6,
      name: "Wooden Plate with Cover",
      price: "£100.00",
      image: "/images/wooden-plate-with-cover.jpg",
      slug: "wooden-plate-with-cover"
    }
  ];

  function handleAddToCart(product) {
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.slug === product.slug
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.slug === product.slug
            ? {
                ...item,
                quantity: item.quantity + 1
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
    });
  }

  return (
    <section className="featured-products">
      <h2>Featured Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <div
            className="product-card"
            key={product.id}
          >
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h3>{product.name}</h3>

            <p className="price">
              {product.price}
            </p>

            <button
              onClick={() =>
                handleAddToCart(product)
              }
            >
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;