import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddProduct({ onAdd }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    navigate("/products");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        <input
          name="name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 rounded"
          placeholder="Name"
          required
        />

        <input
          name="quantity"
          type="number"
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
          className="border p-2 rounded"
          placeholder="Qty"
          required
        />

        {/* FIXED CATEGORY DROPDOWN */}
        <select
          name="category"
          className="border p-2 rounded w-full"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          required
        >
          <option value="">Select Category</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="grocery">Grocery</option>
        </select>

        <input
          name="price"
          type="number"
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="border p-2 rounded"
          placeholder="Price"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>
    </div>
  );
}
