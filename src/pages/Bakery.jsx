import React from 'react';

const Bakery = () => {
  const menuItems = [
    { name: "Traditional Baguette", price: "$4.50", desc: "Crisp crust, airy interior.", img: "https://images.unsplash.com/photo-1598143185453-70fd7c06c01e?auto=format&fit=crop&w=400&q=80" },
    { name: "Almond Croissant", price: "$5.25", desc: "Twice baked with rich frangipane.", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&q=80" },
    { name: "Cranberry Walnut Loaf", price: "$7.00", desc: "Tangy sourdough paired with toasted nuts.", img: "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=400&q=80" },
    { name: "Chocolate Ganache Tart", price: "$6.50", desc: "Silky Belgian chocolate fill crust.", img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=400&q=80" },
  ];

  return (
    <div className="menu-page">
      <div className="section-header" data-aos="fade-down">
        <h1>The Bakery Menu</h1>
        <p>Fresh batches brought out dynamically every hour.</p>
      </div>
      <div className="menu-grid">
        {menuItems.map((item, idx) => (
          <div className="menu-item-card" key={idx} data-aos="fade-up" data-aos-delay={idx * 100}>
            <div className="menu-card-img-wrapper">
              <img src={item.img} alt={item.name} />
            </div>
            <div className="menu-card-details">
              <div className="menu-meta-row">
                <h3>{item.name}</h3>
                <span className="menu-price">{item.price}</span>
              </div>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bakery;