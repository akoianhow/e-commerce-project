import { Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/HomePage";
import CheckoutPage from "./pages/checkout/CheckoutPage";
import Order from "./pages/OrdersPage";
import Tracking from "./pages/Tracking";
import PageNotFound from "./pages/PageNotFound";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [cart, setCarts] = useState([]);

  useEffect(() => {
    axios.get("api/cart-items").then((response) => {
      setCarts(response.data);
    });
  }, []);
  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} setCarts={setCarts} />} />
        <Route
          path="/checkout"
          cart={cart}
          setCarts={setCarts}
          element={<CheckoutPage />}
        />
        <Route path="/orders" element={<Order />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
