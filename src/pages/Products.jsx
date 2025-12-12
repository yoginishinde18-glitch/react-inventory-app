import { useState } from "react";
import ProductTable from "../components/ProductTable";

export default function Products({ products, onDelete }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = products.filter((p) => {
    if (filter !== "all" && p.category !== filter) return false;
    if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Products</h2>

      <input
        className="border p-2 rounded mb-4"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      <ProductTable products={filtered} onDelete={(id) => onDelete(id)} />
    </div>
  );
}
