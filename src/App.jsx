import { Routes, Route } from "react-router";
import "./App.css";
import HomePage from "./pages/home/HomePage";
import CheckoutPage from "./pages/checkout/CheckoutPage";
import Order from "./pages/orders/OrdersPage";
import Tracking from "./pages/Tracking";
import PageNotFound from "./pages/PageNotFound";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [cart, setCarts] = useState([]);

  useEffect(() => {
    // Promise version...(replaced by async/await directly below this code)
    // axios.get("api/cart-items?expand=product").then((response) => {
    //   setCarts(response.data);
    // });
    // async/await version
    const fetchAppData = async () => {
      const response = await axios.get("api/cart-items?expand=product");
      setCarts(response.data);
    };
    fetchAppData();
  }, []);
  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} setCarts={setCarts} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
        <Route path="/orders" element={<Order cart={cart} />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
