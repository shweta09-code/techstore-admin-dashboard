import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { useProducts } from "../../context/ProductContext";

function InventoryChart() {
  const { products } = useProducts();

  const categories = {};

  products.forEach((product) => {
    if (!categories[product.category]) {
      categories[product.category] = 0;
    }

    categories[product.category] +=
      product.price * product.stock;
  });

  const data = Object.keys(categories).map((key) => ({
    category: key,
    value: categories[key],
  }));

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold">
        Inventory Value
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 10,
            bottom: 10,
          }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E5E7EB"
          />

          <XAxis
            dataKey="category"
            tick={{ fill: "#374151", fontSize: 13 }}
          />

          <YAxis
            tick={{ fill: "#374151", fontSize: 13 }}
            tickFormatter={(value) => {
              if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
              if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
              return `₹${value}`;
            }}
          />

          <Tooltip
            formatter={(value) => [
              `₹${Number(value).toLocaleString("en-IN")}`,
              "Inventory Value",
            ]}
            contentStyle={{
              borderRadius: "10px",
              border: "none",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            }}
          />

          <Bar
            dataKey="value"
            fill="#2563EB"
            radius={[8, 8, 0, 0]}
            barSize={45}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default InventoryChart;