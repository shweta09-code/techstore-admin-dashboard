import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const SettingsContext = createContext();

const defaultSettings = {
  profile: {
    name: "Admin",
    email: "admin@techstore.com",
    phone: "+91 9876543210",
    role: "Administrator",
    image:
      "https://i.pravatar.cc/150?img=12",
  },

  appearance: {
    darkMode: false,
  },

  notifications: {
    email: true,
    push: true,
  },
};

export function SettingsProvider({
  children,
}) {
  const [settings, setSettings] =
    useState(defaultSettings);

  useEffect(() => {
    const saved = localStorage.getItem(
      "settings"
    );

    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "settings",
      JSON.stringify(settings)
    );
  }, [settings]);

  const updateProfile = (profile) => {
    setSettings((prev) => ({
      ...prev,
      profile,
    }));
  };

  const toggleDarkMode = () => {
    setSettings((prev) => ({
      ...prev,
      appearance: {
        darkMode:
          !prev.appearance.darkMode,
      },
    }));
  };

  const updateNotifications =
    (notifications) => {
      setSettings((prev) => ({
        ...prev,
        notifications,
      }));
    };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateProfile,
        toggleDarkMode,
        updateNotifications,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () =>
  useContext(SettingsContext);
