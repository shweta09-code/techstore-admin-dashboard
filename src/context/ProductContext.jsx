import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { products as dummyProducts } from "../data/products";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedProducts = localStorage.getItem("products");

    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    } else {
      setProducts(dummyProducts);
      localStorage.setItem(
        "products",
        JSON.stringify(dummyProducts)
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        "products",
        JSON.stringify(products)
      );
    }
  }, [products, loading]);

  const addProduct = (newProduct) => {
    setProducts((prev) => [
      {
        id: Date.now(),
        ...newProduct,
      },
      ...prev,
    ]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id
          ? updatedProduct
          : product
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) =>
      prev.filter((product) => product.id !== id)
    );
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () =>
  useContext(ProductContext);