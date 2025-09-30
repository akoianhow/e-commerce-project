import Header from "../../components/Header";
import "./HomePage.css";
import axios from "axios";
import { useEffect, useState } from "react";
import ProductsGrid from "./ProductsGrid";
export default function HomePage({ cart, setCarts }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    axios.get("api/products").then((response) => {
      setProducts(response.data);
    });
  }, []);

  return (
    <>
      <title>ECommerce Project</title>
      <link rel="icon" type="image/svg+xml" href="./home-favicon.png" />

      <Header cart={cart} />

      <div className="home-page">
        <ProductsGrid products={products} />
      </div>
    </>
  );
}
