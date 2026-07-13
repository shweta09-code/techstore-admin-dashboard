
import { FaUserCircle, FaCog } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <header className="flex h-16 items-center justify-end border-b bg-white px-6 shadow-sm">
      <div className="flex items-center gap-6">
        <FaCog
          className="cursor-pointer text-2xl text-gray-600 transition hover:rotate-90 hover:text-blue-600"
          onClick={() => navigate("/settings")}
        />

        <FaUserCircle
          className="cursor-pointer text-3xl text-gray-600 transition hover:text-blue-600"
        />
      </div>
    </header>
  );
}

export default Navbar;