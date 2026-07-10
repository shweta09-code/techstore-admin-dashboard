import { FaLock } from "react-icons/fa";

function SecurityCard({
  openPasswordModal,
}) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Security
      </h2>

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-4">

          <div className="rounded-full bg-blue-100 p-4 text-blue-600">
            <FaLock size={20} />
          </div>

          <div>

            <h3 className="font-semibold">
              Password
            </h3>

            <p className="text-gray-500">
              Change your account password.
            </p>

          </div>

        </div>

        <button
          onClick={openPasswordModal}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Change Password
        </button>

      </div>

    </div>
  );
}

export default SecurityCard;