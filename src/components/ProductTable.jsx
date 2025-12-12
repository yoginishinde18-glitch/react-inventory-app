import { Link } from "react-router-dom";

export default function ProductTable({ products, onDelete }) {
  return (
    <table className="w-full border">
      <thead>
        <tr className="border-b">
          <th className="p-2">Name</th>
          <th className="p-2">Price</th>
          <th className="p-2">Category</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p) => (
          <tr key={p.id} className="border-b">
            <td className="p-2">{p.name}</td>
            <td className="p-2">{p.price}</td>
            <td className="p-2">{p.category}</td>

            <td className="p-2 flex gap-3">
              {/* FIXED EDIT BUTTON */}
<Link to={`/products/${p.id}/edit`} className="text-blue-600 underline">
  Edit
</Link>

              {/* DELETE BUTTON */}
              <button
                className="text-red-500"
                onClick={() => onDelete(p.id)}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
