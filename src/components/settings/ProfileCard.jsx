import { useEffect, useState } from "react";
import { useSettings } from "../../context/SettingsContext";

function ProfileCard() {
  const { settings, updateProfile } = useSettings();

  const [profile, setProfile] = useState(
    settings.profile
  );

  useEffect(() => {
    setProfile(settings.profile);
  }, [settings]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    updateProfile(profile);
    alert("Profile updated successfully!");
  };

  return (
    <div className="rounded-xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        Profile
      </h2>

      <div className="mb-6 flex justify-center">

        <img
          src={profile.image}
          alt="Profile"
          className="h-28 w-28 rounded-full border object-cover"
        />

      </div>

      <div className="space-y-4">

        <input
          type="text"
          name="image"
          placeholder="Profile Image URL"
          value={profile.image}
          onChange={handleChange}
          className="w-full rounded border p-3"
        />

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={profile.name}
          onChange={handleChange}
          className="w-full rounded border p-3"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={profile.email}
          onChange={handleChange}
          className="w-full rounded border p-3"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={profile.phone}
          onChange={handleChange}
          className="w-full rounded border p-3"
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={profile.role}
          onChange={handleChange}
          className="w-full rounded border p-3"
        />

      </div>

      <button
        onClick={handleSave}
        className="mt-6 w-full rounded-lg bg-blue-600 py-3 text-white hover:bg-blue-700"
      >
        Save Changes
      </button>

    </div>
  );
}

export default ProfileCard;