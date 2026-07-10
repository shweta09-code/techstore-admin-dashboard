import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { orders as dummyOrders } from "../data/orders";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedOrders = localStorage.getItem("orders");

    if (storedOrders) {
      setOrders(JSON.parse(storedOrders));
    } else {
      setOrders(dummyOrders);
      localStorage.setItem(
        "orders",
        JSON.stringify(dummyOrders)
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        "orders",
        JSON.stringify(orders)
      );
    }
  }, [orders, loading]);

  const addOrder = (newOrder) => {
    setOrders((prev) => [
      {
        id: `ORD${Date.now()}`,
        ...newOrder,
      },
      ...prev,
    ]);
  };

  const updateOrder = (updatedOrder) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === updatedOrder.id
          ? updatedOrder
          : order
      )
    );
  };

  const deleteOrder = (id) => {
    setOrders((prev) =>
      prev.filter((order) => order.id !== id)
    );
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        addOrder,
        updateOrder,
        deleteOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export const useOrders = () =>
  useContext(OrderContext);