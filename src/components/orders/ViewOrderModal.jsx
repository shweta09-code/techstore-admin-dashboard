function ViewOrderModal({
  open,
  order,
  onClose,
}) {
  if (!open || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-6 text-2xl font-bold">
          Order Details
        </h2>

        <div className="space-y-4">

          <div className="flex justify-between">
            <span className="font-semibold">
              Order ID
            </span>

            <span>{order.id}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Customer
            </span>

            <span>{order.customer}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Product
            </span>

            <span>{order.product}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Quantity
            </span>

            <span>{order.quantity}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Amount
            </span>

            <span>
              ₹{order.amount.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Payment
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm ${
                order.payment === "Paid"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {order.payment}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Status
            </span>

            <span
              className={`rounded-full px-3 py-1 text-sm ${
                order.status === "Delivered"
                  ? "bg-green-100 text-green-700"
                  : order.status === "Shipped"
                  ? "bg-blue-100 text-blue-700"
                  : order.status === "Processing"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {order.status}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-semibold">
              Order Date
            </span>

            <span>{order.date}</span>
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

export default ViewOrderModal;