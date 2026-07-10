import { useEffect, useState } from "react";
import { useOrders } from "../../context/OrderContext";

function EditOrderModal({
  open,
  order,
  onClose,
}) {
  const { updateOrder } = useOrders();

  const [formData, setFormData] =
    useState({
      status: "",
      payment: "",
    });

  useEffect(() => {
    if (order) {
      setFormData({
        status: order.status,
        payment: order.payment,
      });
    }
  }, [order]);

  if (!open || !order) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    updateOrder({
      ...order,
      ...formData,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-6 text-2xl font-bold">
          Edit Order
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="mb-2 block font-semibold">
              Order Status
            </label>

            <select
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value,
                })
              }
              className="w-full rounded border p-3"
            >
              <option>
                Processing
              </option>

              <option>
                Shipped
              </option>

              <option>
                Delivered
              </option>

              <option>
                Cancelled
              </option>

            </select>

          </div>

          <div>

            <label className="mb-2 block font-semibold">
              Payment
            </label>

            <select
              value={formData.payment}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  payment: e.target.value,
                })
              }
              className="w-full rounded border p-3"
            >
              <option>Paid</option>

              <option>Pending</option>

            </select>

          </div>

          <div className="flex justify-end gap-4">

            <button
              type="button"
              onClick={onClose}
              className="rounded bg-gray-300 px-5 py-2"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded bg-blue-600 px-5 py-2 text-white"
            >
              Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditOrderModal;