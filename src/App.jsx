import { useState } from "react";
import { useProducts } from "./hooks/useProducts";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const API_URL = "https://api.escuelajs.co/api/v1/products";

function App() {
  const { products, addProduct, updateProduct, deleteProduct } = useProducts(API_URL);
  const [editing, setEditing] = useState(null);

  const handleSave = async (payload) => {
    try {
      if (editing) {
        await updateProduct(editing.id, payload);
        toast.info("✅ Producto actualizado");
        setEditing(null);
      } else {
        await addProduct(payload);
        toast.success("🎉 Producto creado");
      }
    } catch (e) {
      console.error(e);
      toast.error("❌ No se pudo guardar el producto");
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Gestión de Productos</h1>
        <p className="text-muted">
          {editing ? "Edita el producto seleccionado" : "Crea un nuevo producto para la lista"}
        </p>
      </div>

      {/* Formulario */}
      <ProductForm
        initialData={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />

      {/* Tabla */}
      <div className="card shadow-sm">
        <div className="card-body">
          <h5 className="card-title mb-3">Lista de productos</h5>
          <ProductTable
            products={products}
            onEdit={(p) => setEditing(p)}
            onDelete={async (id) => {
              try {
                await deleteProduct(id);
                toast.warn("🗑️ Producto eliminado");
              } catch (e) {
                console.error(e);
                toast.error("❌ No se pudo eliminar");
              }
            }}
          />
        </div>
      </div>

      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
