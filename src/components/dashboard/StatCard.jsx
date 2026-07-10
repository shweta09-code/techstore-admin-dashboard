import { motion } from "framer-motion";

function StatCard({ title, value, growth, color }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="rounded-xl bg-white p-6 shadow"
    >
      <div
        className={`mb-4 h-3 w-20 rounded ${color}`}
      ></div>

      <h3 className="text-gray-500">
        {title}
      </h3>

      <h1 className="mt-2 text-3xl font-bold">
        {value}
      </h1>

      <p className="mt-2 text-green-600">
        {growth}
      </p>
    </motion.div>
  );
}

export default StatCard;