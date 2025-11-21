import React from "react";

const ProductList = ({ products }) => {
  return (
    <div style={styles.container}>
      {products.map((product) => (
        <div key={product.id} style={styles.card}>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <p><strong>Price:</strong> ₹{product.price}</p>
          <p><strong>Quantity:</strong> {product.quantity}</p>
        </div>
      ))}
    </div>
  );
};

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px",
  },
  card: {
    padding: "20px",
    borderRadius: "10px",
    background: "#f0f0f0",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
};

export default ProductList;
