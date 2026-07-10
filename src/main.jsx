import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";
import { OrderProvider } from "./context/OrderContext";
import { SettingsProvider } from "./context/SettingsContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
  <ProductProvider>
    <OrderProvider>
      <SettingsProvider>
        <App />
      </SettingsProvider>
    </OrderProvider>
  </ProductProvider>
</AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);