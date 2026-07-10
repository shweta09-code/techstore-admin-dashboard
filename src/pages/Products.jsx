import DashboardLayout from "../layouts/DashboardLayout";
import { useProducts } from "../context/ProductContext";
import { useEffect, useState } from "react";
import ProductsToolbar from "../components/products/ProductsToolbar";
import ProductTable from "../components/products/ProductTable";
import Pagination from "../components/products/Pagination";
import AddProductModal from "../components/products/AddProductModal";
import DeleteModal from "../components/products/DeleteModal";
import ProductDetailsModal from "../components/products/ProductDetailsModal";


function Products() {
  const { products, loading, deleteProduct, } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewProduct, setViewProduct] = useState(null);


  const productsPerPage = 5;
  useEffect(() => {
    setCurrentPage(1);
  }, [search, category, sort]);

  if (loading)
    return (
      <DashboardLayout>
        <h1>Loading...</h1>
      </DashboardLayout>
    );
  const filteredProducts = [...products]
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sort) {
        case "priceLow":
          return a.price - b.price;

        case "priceHigh":
          return b.price - a.price;

        case "nameAsc":
          return a.title.localeCompare(b.title);

        case "nameDesc":
          return b.title.localeCompare(a.title);

        default:
          return 0;
      }
    });
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );
  return (
    <DashboardLayout>

      <ProductsToolbar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        onAddProduct={() => setIsModalOpen(true)}
      />
      <ProductTable
        products={currentProducts}
        onView={(product) => {
          setViewProduct(product);
          setIsViewOpen(true);
        }}
        onEdit={(product) => {
          setEditingProduct(product);
          setIsModalOpen(true);
        }}
        onDelete={(product) => {
          setSelectedProduct(product);
          setIsDeleteOpen(true);
        }}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
      <AddProductModal
        open={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingProduct(null);
        }}
        editingProduct={editingProduct}
      />
      <DeleteModal
        open={isDeleteOpen}
        product={selectedProduct}
        onClose={() => {
          setIsDeleteOpen(false);
          setSelectedProduct(null);
        }}
        onDelete={() => {
          deleteProduct(selectedProduct.id);

          setIsDeleteOpen(false);
          setSelectedProduct(null);
        }}
      />
      <ProductDetailsModal
        open={isViewOpen}
        product={viewProduct}
        onClose={() => {
          setIsViewOpen(false);
          setViewProduct(null);
        }}
      />
    </DashboardLayout>
  );
}

export default Products;