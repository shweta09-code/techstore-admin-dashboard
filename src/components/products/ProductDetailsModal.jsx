function ProductDetailsModal({
  open,
  product,
  onClose,
}) {
  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-6 text-2xl font-bold">
          Product Details
        </h2>

        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-60 w-60 rounded-lg object-cover"
        />

        <div className="mt-6 space-y-3">

          <div className="flex justify-between">
            <span className="font-semibold">Product</span>
            <span>{product.title}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Brand</span>
            <span>{product.brand}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Category</span>
            <span>{product.category}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Price</span>
            <span>₹{product.price}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Stock</span>
            <span>{product.stock}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">Status</span>

            <span
              className={`font-semibold ${
                product.stock > 10
                  ? "text-green-600"
                  : product.stock > 0
                  ? "text-yellow-500"
                  : "text-red-600"
              }`}
            >
              {product.stock > 10
                ? "In Stock"
                : product.stock > 0
                ? "Low Stock"
                : "Out of Stock"}
            </span>

          </div>

        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700"
        >
          Close
        </button>

      </div>
    </div>
  );
}

export default ProductDetailsModal;