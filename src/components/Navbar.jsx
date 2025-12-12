import React from "react";
import { NavLink } from "react-router-dom";

export default function Navbar(){
  return (
    <nav className="bg-white shadow-sm p-4">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="text-xl font-semibold">SmartInventory</div>
        <div className="flex gap-4">
          <NavLink to="/" className={({isActive}) => isActive ? "text-blue-600" : "text-gray-700"}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? "text-blue-600" : "text-gray-700"}>Products</NavLink>
          <NavLink to="/add-product" className={({isActive}) => isActive ? "text-blue-600" : "text-gray-700"}>Add Product</NavLink>
        </div>
      </div>
    </nav>
  );
}