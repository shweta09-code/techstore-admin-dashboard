import { useEffect, useState } from "react";
import { useProducts } from "../../context/ProductContext";

function AddProductModal({
  open,
  onClose,
  editingProduct,
}) {
  const { addProduct ,updateProduct} = useProducts();

  const [formData, setFormData] = useState({
    title: "",
    brand: "",
    category: "Laptop",
    price: "",
    stock: "",
    image: "",
  });
 
  useEffect(() => {
  if (editingProduct) {
    setFormData(editingProduct);
  } else {
    setFormData({
      title: "",
      brand: "",
      category: "Laptop",
      price: "",
      stock: "",
      image: "",
    });
  }
}, [editingProduct]);

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  const productData = {
    ...formData,
    price: Number(formData.price),
    stock: Number(formData.stock),
  };

  if (editingProduct) {
    updateProduct(productData);
  } else {
    addProduct(productData);
  }

  onClose();
};

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
<h2 className="mb-6 text-2xl font-bold">
  {editingProduct ? "Edit Product" : "Add Product"}
</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Product Name"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            placeholder="Brand"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          >
            <option value="Laptop">Laptop</option>
            <option value="Mobile">Mobile</option>
            <option value="Tablet">Tablet</option>
            <option value="Accessories">Accessories</option>
          </select>

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="Price"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Stock"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
            required
          />

          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Image URL"
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <div className="flex justify-end gap-4 pt-4">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-gray-300 px-5 py-2 hover:bg-gray-400"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              {editingProduct ? "Update Product" : "Save Product"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddProductModal;