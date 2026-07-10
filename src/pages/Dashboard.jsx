import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCards from "../components/dashboard/DashboardCards";
import InventoryChart from "../components/dashboard/InventoryChart";
import CategoryChart from "../components/dashboard/CategoryChart";

function Dashboard() {
  return (
    <DashboardLayout>
      <h1 className="mb-8 text-3xl font-bold">
        Dashboard
      </h1>

      <DashboardCards />

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <InventoryChart />
        <CategoryChart />
      </div>
    </DashboardLayout>
  );
}

export default Dashboard;