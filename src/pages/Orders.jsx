import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import { useOrders } from "../context/OrderContext";

import OrderToolbar from "../components/orders/OrderToolbar";
import OrderTable from "../components/orders/OrderTable";
import OrderPagination from "../components/orders/OrderPagination";
import ViewOrderModal from "../components/orders/ViewOrderModal";
import EditOrderModal from "../components/orders/EditOrderModal";

function Orders() {
  const {
    orders,
    loading,
    deleteOrder,
  } = useOrders();

  // Search & Filters
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [payment, setPayment] = useState("All");
  const [sort, setSort] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  // View Modal
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [viewOrder, setViewOrder] = useState(null);

  // Edit Modal
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, status, payment, sort]);

  if (loading) {
    return (
      <DashboardLayout>
        <h1>Loading...</h1>
      </DashboardLayout>
    );
  }

  const filteredOrders = [...orders]
    .filter((order) => {
      const matchesSearch =
        order.customer
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        order.product
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        order.id
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesStatus =
        status === "All" ||
        order.status === status;

      const matchesPayment =
        payment === "All" ||
        order.payment === payment;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesPayment
      );
    })
    .sort((a, b) => {
      switch (sort) {
        case "latest":
          return (
            new Date(b.date) -
            new Date(a.date)
          );

        case "oldest":
          return (
            new Date(a.date) -
            new Date(b.date)
          );

        case "amountHigh":
          return b.amount - a.amount;

        case "amountLow":
          return a.amount - b.amount;

        default:
          return 0;
      }
    });

  const totalPages = Math.ceil(
    filteredOrders.length / ordersPerPage
  );

  const startIndex =
    (currentPage - 1) * ordersPerPage;

  const currentOrders =
    filteredOrders.slice(
      startIndex,
      startIndex + ordersPerPage
    );

  return (
    <DashboardLayout>
      <h1 className="mb-6 text-3xl font-bold">
        Orders
      </h1>

      <OrderToolbar
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
        payment={payment}
        setPayment={setPayment}
        sort={sort}
        setSort={setSort}
      />

      <OrderTable
        orders={currentOrders}
        onView={(order) => {
          setViewOrder(order);
          setIsViewOpen(true);
        }}
        onEdit={(order) => {
          setEditingOrder(order);
          setIsEditOpen(true);
        }}
        onDelete={deleteOrder}
      />

      <OrderPagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

      {/* View Modal */}
      <ViewOrderModal
        open={isViewOpen}
        order={viewOrder}
        onClose={() => {
          setIsViewOpen(false);
          setViewOrder(null);
        }}
      />

      {/* Edit Modal */}
      <EditOrderModal
        open={isEditOpen}
        order={editingOrder}
        onClose={() => {
          setIsEditOpen(false);
          setEditingOrder(null);
        }}
      />
    </DashboardLayout>
  );
}

export default Orders;