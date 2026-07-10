import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Settings from "./pages/Settings";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import ProductDetails from "./pages/ProductDetails";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />

      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />


      <Route path="/products" element={<ProtectedRoute><Products /></ProtectedRoute>} />

      <Route path="/products/add" element={<ProtectedRoute><AddProduct /></ProtectedRoute>} />

      <Route path="/products/:id" element={ <ProtectedRoute><ProductDetails /></ProtectedRoute> } />

      <Route path="/products/edit/:id" element={<EditProduct />} />

      <Route path="/orders" element={ <ProtectedRoute><Orders /> </ProtectedRoute>} />


      <Route path="/settings" element={ <ProtectedRoute><Settings /> </ProtectedRoute>} />

      <Route path="*" element={ <ProtectedRoute><NotFound /> </ProtectedRoute>} />
    </Routes>
  );
}

export default App;