function OrderToolbar({
  search,
  setSearch,
  status,
  setStatus,
  payment,
  setPayment,
  sort,
  setSort,
}) {
  return (
    <div className="mb-6 flex flex-wrap gap-4">

      <input
        type="text"
        placeholder="Search Order..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="rounded-lg border p-3"
      />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg border p-3"
      >
        <option value="All">All Status</option>
        <option value="Processing">Processing</option>
        <option value="Shipped">Shipped</option>
        <option value="Delivered">Delivered</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <select
        value={payment}
        onChange={(e) => setPayment(e.target.value)}
        className="rounded-lg border p-3"
      >
        <option value="All">All Payments</option>
        <option value="Paid">Paid</option>
        <option value="Pending">Pending</option>
      </select>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="rounded-lg border p-3"
      >
        <option value="">Sort</option>
        <option value="latest">Latest</option>
        <option value="oldest">Oldest</option>
        <option value="amountHigh">Amount High</option>
        <option value="amountLow">Amount Low</option>
      </select>

    </div>
  );
}

export default OrderToolbar;