import { useSettings } from "../../context/SettingsContext";

function NotificationCard() {
  const { settings, updateNotifications } =
    useSettings();

  const notifications =
    settings.notifications;

  const handleToggle = (key) => {
    updateNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="mb-6 text-2xl font-bold">
        Notifications
      </h2>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">
              Email Notifications
            </h3>

            <p className="text-sm text-gray-500">
              Receive order updates via email
            </p>
          </div>

          <button
            onClick={() =>
              handleToggle("email")
            }
            className={`rounded-full px-5 py-2 font-medium ${
              notifications.email
                ? "bg-green-600 text-white"
                : "bg-gray-300"
            }`}
          >
            {notifications.email
              ? "ON"
              : "OFF"}
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold">
              Push Notifications
            </h3>

            <p className="text-sm text-gray-500">
              Receive browser alerts
            </p>
          </div>

          <button
            onClick={() =>
              handleToggle("push")
            }
            className={`rounded-full px-5 py-2 font-medium ${
              notifications.push
                ? "bg-green-600 text-white"
                : "bg-gray-300"
            }`}
          >
            {notifications.push
              ? "ON"
              : "OFF"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default NotificationCard;