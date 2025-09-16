import React, { useState } from "react";

const CategoryProducts = ({ category, goBack }) => {
  // Example product data for each category
  const productsData = {
    Headphones: [
      { id: 1, name: "Sony WH-1000XM5", price: 300, stock: 5 },
      { id: 2, name: "Bose QC45", price: 280, stock: 3 },
      { id: 3, name: "JBL Tune 760NC", price: 120, stock: 0 },
    ],
    Laptops: [
      { id: 4, name: "MacBook Air M2", price: 1200, stock: 2 },
      { id: 5, name: "Dell XPS 13", price: 1100, stock: 4 },
    ],
    Phones: [
      { id: 6, name: "iPhone 15", price: 999, stock: 3 },
      { id: 7, name: "Samsung Galaxy S23", price: 950, stock: 0 },
    ],
    Tablets: [
      { id: 8, name: "iPad Air", price: 700, stock: 5 },
    ],
  };

  // Get products for the selected category
  const [products, setProducts] = useState(productsData[category] || []);

  // Handle buying a product
  const handleBuy = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id && p.stock > 0 ? { ...p, stock: p.stock - 1 } : p
      )
    );
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={goBack} style={{ marginBottom: "20px" }}>⬅ Back</button>
      <h2>{category}</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              width: "200px",
              textAlign: "center",
            }}
          >
            <h3>{product.name}</h3>
            <p>💲{product.price}</p>
            <p>
              {product.stock > 0
                ? `Stock: ${product.stock}`
                : "❌ Out of Stock"}
            </p>
            <button
              onClick={() => handleBuy(product.id)}
              disabled={product.stock === 0}
              style={{
                backgroundColor: product.stock > 0 ? "#4CAF50" : "#aaa",
                color: "#fff",
                padding: "8px",
                border: "none",
                borderRadius: "5px",
                cursor: product.stock > 0 ? "pointer" : "not-allowed",
              }}
            >
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryProducts;
