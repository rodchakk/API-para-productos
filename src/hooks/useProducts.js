import { useEffect, useState } from "react";

export function useProducts(API_URL) {
  const [products, setProducts] = useState([]);

  // 📥 Leer productos iniciales
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${API_URL}?offset=0&limit=20`);
        if (!res.ok) throw new Error(`GET ${res.status}`);
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        console.error("Error cargando productos:", e);
      }
    })();
  }, [API_URL]);

  // ➕ Crear producto
  const addProduct = async (product) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    });

    if (!res.ok) throw new Error(`POST ${res.status}`);

    const created = await res.json();
    setProducts((prev) => [...prev, created]);
    return created;
  };

  // ✏️ Actualizar producto
  const updateProduct = async (id, updated) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    if (!res.ok) throw new Error(`PUT ${res.status}`);

    const updatedProduct = await res.json();
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? updatedProduct : p))
    );
    return updatedProduct;
  };

  // 🗑️ Eliminar producto
  const deleteProduct = async (id) => {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`DELETE ${res.status}`);

    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  return { products, addProduct, updateProduct, deleteProduct };
}
