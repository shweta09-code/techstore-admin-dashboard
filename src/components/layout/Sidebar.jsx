import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaBoxOpen,
  FaShoppingCart,
  FaUsers,
  FaChartBar,
  FaFileAlt,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <FaChartPie /> },
    { name: "Products", path: "/products", icon: <FaBoxOpen /> },
    { name: "Orders", path: "/orders", icon: <FaShoppingCart /> },
    { name: "Settings", path: "/settings", icon: <FaCog /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col">
      <div className="p-6 text-2xl font-bold border-b border-slate-700">
        TechStore
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </nav>

    <button
  onClick={() => {
    logout();
    navigate("/login");
  }}
  className="m-4 flex items-center gap-3 rounded-lg bg-red-600 px-4 py-3 hover:bg-red-700"
>
  <FaSignOutAlt />
  Logout
</button>
    </aside>
  );
}

export default Sidebar;