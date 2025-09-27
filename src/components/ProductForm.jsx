import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export default function ProductForm({ initialData, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    categoryId: 1,
  });

  // Cargar datos en edición
  useEffect(() => {
    if (!initialData) return;
    setForm({
      title: initialData.title ?? "",
      price: initialData.price ?? "",
      description: initialData.description ?? "",
      categoryId: initialData.categoryId ?? 1, // usamos categoryId directo
    });
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) return toast.error("El título es obligatorio");
    const priceNumber = Number(form.price);
    if (Number.isNaN(priceNumber) || priceNumber <= 0) {
      return toast.error("El precio debe ser mayor a 0");
    }

    // 🔑 Payload correcto para la API
    const payload = {
      title: form.title.trim(),
      price: priceNumber,
      description: form.description.trim() || "Sin descripción",
      categoryId: Number(form.categoryId) || 1,
      images: ["https://placeimg.com/640/480/any"], // requerido
    };

    onSave(payload);

    if (!initialData) {
      setForm({ title: "", price: "", description: "", categoryId: 1 });
    }
  };

  return (
    <div className="card shadow-sm mb-4 mx-auto" style={{ maxWidth: 600 }}>
      <div className="card-body">
        <h4 className="card-title mb-3 text-primary fw-bold">
          {initialData ? "✏️ Editar producto" : "➕ Crear producto"}
        </h4>

        <form onSubmit={handleSubmit}>
          {/* Título */}
          <div className="mb-3">
            <label className="form-label">Título</label>
            <input
              name="title"
              className="form-control"
              value={form.title}
              onChange={handleChange}
            />
          </div>

          {/* Precio */}
          <div className="mb-3">
            <label className="form-label">Precio</label>
            <input
              name="price"
              type="number"
              className="form-control"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          {/* Descripción */}
          <div className="mb-3">
            <label className="form-label">Descripción</label>
            <textarea
              name="description"
              className="form-control"
              rows={2}
              value={form.description}
              onChange={handleChange}
            />
          </div>

          {/* Categoría */}
          <div className="mb-3">
            <label className="form-label">Categoría</label>
            <select
              name="categoryId"
              className="form-select"
              value={form.categoryId}
              onChange={handleChange}
            >
              <option value="1">Clothes</option>
              <option value="2">Electronics</option>
              <option value="3">Furniture</option>
              <option value="4">Shoes</option>
              <option value="5">Others</option>
            </select>
          </div>

          {/* Botones */}
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-success">
              {initialData ? "💾 Guardar" : "➕ Crear"}
            </button>
            {initialData && (
              <button
                type="button"
                onClick={onCancel}
                className="btn btn-outline-secondary"
              >
                ❌ Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
