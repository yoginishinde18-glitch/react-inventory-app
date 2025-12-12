import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import ProductEdit from "./pages/ProductEdit";
import initialData from "./data/products.json";

export default function App() {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("products_v1");
    return saved ? JSON.parse(saved) : initialData;
  });

  useEffect(() => {
    localStorage.setItem("products_v1", JSON.stringify(products));
  }, [products]);

  const handleAdd = (newProduct) => {
    const nextId =
      products.length > 0
        ? Math.max(...products.map((p) => p.id)) + 1
        : 1;

    setProducts([
      { id: nextId, ...newProduct, quantity: Number(newProduct.quantity), price: Number(newProduct.price) },
      ...products,
    ]);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const handleUpdate = (updated) => {
    setProducts(
      products.map((p) => (p.id === updated.id ? updated : p))
    );
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={
            <Products products={products} onDelete={handleDelete} />
          }
        />

        <Route
          path="/add-product"
          element={<AddProduct onAdd={handleAdd} />}
        />

        <Route
          path="/products/:id/edit"
          element={
            <ProductEdit products={products} onUpdate={handleUpdate} />
          }
        />
      </Routes>
    </>
  );
}
