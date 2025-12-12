import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function ProductEdit({ products, onUpdate }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  // If product not found
  if (!product) return <div className="p-6">Product not found</div>;

  const [form, setForm] = useState({
    id: product.id,
    name: product.name,
    quantity: product.quantity,
    price: product.price,
    category: product.category
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate({
      ...form,
      quantity: Number(form.quantity),
      price: Number(form.price)
    });
    navigate("/products");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">

        <input
          className="border p-2 rounded"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          type="number"
          className="border p-2 rounded"
          value={form.quantity}
          onChange={(e) => setForm({ ...form, quantity: e.target.value })}
        />

        <select
          className="border p-2 rounded"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          <option value="">Select Category</option>
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="grocery">Grocery</option>
        </select>

        <input
          type="number"
          className="border p-2 rounded"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <button
          className="bg-blue-600 text-white px-4 py-2 rounded"
          type="submit"
        >
          Update
        </button>
      </form>
    </div>
  );
}
