function DeleteModal({
  open,
  product,
  onClose,
  onDelete,
}) {
  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-xl bg-white p-6">

        <h2 className="text-2xl font-bold text-red-600">
          Delete Product
        </h2>

        <p className="mt-4">
          Are you sure you want to delete
        </p>

        <h3 className="mt-2 text-lg font-semibold">
          {product.title}
        </h3>

        <div className="mt-6 flex justify-end gap-4">

          <button
            onClick={onClose}
            className="rounded bg-gray-300 px-5 py-2"
          >
            Cancel
          </button>

          <button
            onClick={onDelete}
            className="rounded bg-red-600 px-5 py-2 text-white"
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteModal;