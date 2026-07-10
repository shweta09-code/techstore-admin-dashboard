import { useState } from "react";

function ChangePasswordModal({
  open,
  onClose,
}) {
  const [formData, setFormData] =
    useState({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });

  if (!open) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      formData.newPassword !==
      formData.confirmPassword
    ) {
      alert(
        "Passwords do not match."
      );
      return;
    }

    alert(
      "Password changed successfully!"
    );

    setFormData({
      current: "",
      newPassword: "",
      confirmPassword: "",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">

        <h2 className="mb-6 text-2xl font-bold">
          Change Password
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="password"
            name="current"
            placeholder="Current Password"
            value={formData.current}
            onChange={handleChange}
            className="w-full rounded border p-3"
            required
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            className="w-full rounded border p-3"
            required
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={
              formData.confirmPassword
            }
            onChange={handleChange}
            className="w-full rounded border p-3"
            required
          />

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
              className="rounded bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
            >
              Update Password
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default ChangePasswordModal;