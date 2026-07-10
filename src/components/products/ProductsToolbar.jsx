import SearchBar from "./SearchBar";

function ProductsToolbar({
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
    onAddProduct,
}) {
    return (
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Left */}
            <h1 className="text-3xl font-bold">
                Products
            </h1>

            {/* Right */}
            <div className="flex flex-col gap-3 md:flex-row">
                <button
                    onClick={onAddProduct}
                    className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
                >
                    + Add Product
                </button>

                <SearchBar
                    search={search}
                    setSearch={setSearch}
                />

                <select
                    value={category}
                    onChange={(e) =>
                        setCategory(e.target.value)
                    }
                    className="rounded-lg border px-4 py-2"
                >
                    <option value="All">
                        All Categories
                    </option>

                    <option value="Laptop">
                        Laptop
                    </option>

                    <option value="Mobile">
                        Mobile
                    </option>

                    <option value="Tablet">
                        Tablet
                    </option>

                    <option value="Accessories">
                        Accessories
                    </option>
                </select>
                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="rounded-lg border px-4 py-2"
                >
                    <option value="">Sort By</option>
                    <option value="priceLow">Price: Low → High</option>
                    <option value="priceHigh">Price: High → Low</option>
                    <option value="nameAsc">Name: A → Z</option>
                    <option value="nameDesc">Name: Z → A</option>
                </select>
            </div>
        </div>
    );
}

export default ProductsToolbar;