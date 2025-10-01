import "./OrdersPage.css";
import axios from "axios";
import Header from "../../components/Header";
import { useEffect, useState } from "react";
import OrdersGrid from "./OrdersGrid";
export default function OrdersPage({ cart }) {
  const [orders, setOrders] = useState([]);
  useEffect(() => {
    // axios.get("api/orders?expand=products").then((response) => {
    //   setOrders(response.data);
    // });

    const getOrdersData = async () => {
      const response = await axios.get("api/orders?expand=products");
      setOrders(response.data);
    };
    getOrdersData();
  }, []);
  return (
    <>
      <title>Orders</title>
      <link rel="icon" type="image/svg+xml" href="./orders-favicon.png" />

      <Header cart={cart} />

      <div className="orders-page">
        <div className="page-title">Your Orders</div>

        <OrdersGrid orders={orders} />
      </div>
    </>
  );
}
