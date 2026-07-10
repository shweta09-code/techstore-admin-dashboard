import {
  FaEye,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

function ProductTable({
  products,
  onEdit,
  onDelete,
  onView,
}) {
  return (
    <div className="overflow-x-auto rounded-xl bg-white shadow">
      <table className="min-w-full">

        <thead className="bg-slate-100">
          <tr>
            <th className="px-4 py-3 text-left">
              Image
            </th>

            <th className="px-4 py-3 text-left">
              Product
            </th>

            <th className="px-4 py-3 text-left">
              Brand
            </th>

            <th className="px-4 py-3 text-left">
              Category
            </th>

            <th className="px-4 py-3 text-left">
              Price
            </th>

            <th className="px-4 py-3 text-left">
              Stock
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

          {products.map((product) => (

            <tr
              key={product.id}
              className="border-b hover:bg-gray-50"
            >

              <td className="px-4 py-3">
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-14 w-14 rounded-lg object-cover"
                />
              </td>

              <td className="px-4 py-3">
                {product.title}
              </td>

              <td className="px-4 py-3">
                {product.brand}
              </td>

              <td className="px-4 py-3">
                {product.category}
              </td>

              <td className="px-4 py-3">
                ₹{product.price}
              </td>

              <td className="px-4 py-3">
                {product.stock}
              </td>

              <td className="px-4 py-3">

                <span
                  className={`rounded-full px-3 py-1 text-sm ${
                    product.stock > 10
                      ? "bg-green-100 text-green-700"
                      : product.stock > 0
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {product.stock > 10
                    ? "In Stock"
                    : product.stock > 0
                    ? "Low Stock"
                    : "Out of Stock"}
                </span>

              </td>

              <td className="px-4 py-3">

                <div className="flex justify-center gap-4">

                  <FaEye
  onClick={() => onView(product)}
  className="cursor-pointer text-blue-600 hover:text-blue-800"
/>

                  <FaEdit
                    onClick={() => onEdit(product)}
                    className="cursor-pointer text-green-600"
                  />

                  <FaTrash
                    onClick={() => onDelete(product)}
                    className="cursor-pointer text-red-600"
                  />

                </div>

              </td>

            </tr>

          ))}

        </tbody>

      </table>
    </div>
  );
}

export default ProductTable;