import { useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import ProfileCard from "../components/settings/ProfileCard";
import SecurityCard from "../components/settings/SecurityCard";
import NotificationCard from "../components/settings/NotificationCard";
import ChangePasswordModal from "../components/settings/ChangePasswordModal";

function Settings() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] =
    useState(false);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="text-3xl font-bold">
          Settings
        </h1>

        <ProfileCard />

        <SecurityCard
          openPasswordModal={() =>
            setIsPasswordModalOpen(true)
          }
        />

        <NotificationCard />
      </div>

      <ChangePasswordModal
        open={isPasswordModalOpen}
        onClose={() =>
          setIsPasswordModalOpen(false)
        }
      />
    </DashboardLayout>
  );
}

export default Settings;