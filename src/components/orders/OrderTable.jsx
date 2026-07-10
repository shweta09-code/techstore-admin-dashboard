import {
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function OrderTable({
  orders,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">

      <table className="min-w-full">

        <thead className="bg-slate-100">

          <tr>

            <th className="px-4 py-3 text-left">
              Order ID
            </th>

            <th className="px-4 py-3 text-left">
              Customer
            </th>

            <th className="px-4 py-3 text-left">
              Product
            </th>

            <th className="px-4 py-3 text-left">
              Amount
            </th>

            <th className="px-4 py-3 text-left">
              Payment
            </th>

            <th className="px-4 py-3 text-left">
              Status
            </th>

            <th className="px-4 py-3 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {orders.map((order) => (

            <tr
              key={order.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="px-4 py-3 font-medium">
                {order.id}
              </td>

              <td className="px-4 py-3">
                {order.customer}
              </td>

              <td className="px-4 py-3">
                {order.product}
              </td>

              <td className="px-4 py-3 font-semibold">
                ₹{order.amount.toLocaleString()}
              </td>

              <td className="px-4 py-3">

                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    order.payment === "Paid"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.payment}
                </span>

              </td>

              <td className="px-4 py-3">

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

              </td>

              <td className="px-4 py-3">

                <div className="flex justify-center gap-4">

                  <button
                    onClick={() => onView(order)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <FaEye />
                  </button>

                  <button
                    onClick={() => onEdit(order)}
                    className="text-green-600 hover:text-green-800"
                  >
                    <FaEdit />
                  </button>

                  <button
                    onClick={() => onDelete(order.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <FaTrash />
                  </button>

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default OrderTable;