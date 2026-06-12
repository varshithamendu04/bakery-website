import React from 'react';

const Shop = () => {
  const products = [
    { id: 1, name: "Artisan Bread Box Set", price: "$28.00", img: "https://images.unsplash.com/photo-1586444248902-2f64eddc13df?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Sweet Pastry Selection", price: "$24.00", img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Organic Breakfast Bundle", price: "$35.00", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <div className="shop-page">
      <div className="shop-hero-intro" data-aos="fade-up">
        <h1>Nationwide Shipping & Local Store Pickups</h1>
        <p>Enjoy our premium kitchen creations delivered fresh straight to your doorstep.</p>
      </div>
      <div className="product-marketplace-grid">
        {products.map((prod) => (
          <div className="product-card" key={prod.id} data-aos="zoom-in-up">
            <img src={prod.img} alt={prod.name} />
            <h3>{prod.name}</h3>
            <span className="product-price">{prod.price}</span>
            <button className="add-to-cart-btn" onClick={() => alert(`${prod.name} added to simulation cart!`)}>
              Add To Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Shop;