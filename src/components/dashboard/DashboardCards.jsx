import { useProducts } from "../../context/ProductContext";
import {
  FaBoxOpen,
  FaTriangleExclamation,
  FaLayerGroup,
  FaIndianRupeeSign,
} from "react-icons/fa6";

// Format currency in Indian style
const formatCurrency = (value) => {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }

  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)} L`;
  }

  return `₹${value.toLocaleString("en-IN")}`;
};

function DashboardCards() {
  const { products } = useProducts();

  const totalProducts = products.length;

  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.stock,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock <= 10
  ).length;

  const totalCategories = new Set(
    products.map((p) => p.category)
  ).size;

  const cards = [
    {
      title: "Products",
      value: totalProducts,
      icon: <FaBoxOpen />,
      color: "bg-blue-500",
    },
    {
      title: "Inventory Value",
      value: formatCurrency(totalValue),
      icon: <FaIndianRupeeSign />,
      color: "bg-green-500",
    },
    {
      title: "Low Stock",
      value: lowStock,
      icon: <FaTriangleExclamation />,
      color: "bg-red-500",
    },
    {
      title: "Categories",
      value: totalCategories,
      icon: <FaLayerGroup />,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-xl bg-white p-6 shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">{card.title}</p>

              <h2 className="mt-2 text-3xl font-bold">
                {card.value}
              </h2>
            </div>

            <div
              className={`${card.color} rounded-full p-4 text-2xl text-white`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardCards;