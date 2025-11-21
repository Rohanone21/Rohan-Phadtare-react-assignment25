import React, { useEffect, useState } from "react";
import { getProducts } from "../api/productsApi";
import Spinner from "../components/Spinner";
import ErrorAlert from "../components/ErrorAlert";
import ProductList from "../components/ProductList";

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load data. Please try again.");
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Books</h1>

      {loading && <Spinner />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && <ProductList products={products} />}
    </div>
  );
};

export default HomePage;
