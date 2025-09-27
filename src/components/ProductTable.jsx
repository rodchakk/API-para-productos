function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Título</th>
            <th scope="col">Precio</th>
            <th scope="col">Descripción</th>
            <th scope="col">Categoría</th>
            <th scope="col" className="text-center">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center text-muted py-3">
                🚫 No hay productos disponibles
              </td>
            </tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title || "Sin título"}</td>
                <td>
                  {p.price
                    ? `$${Number(p.price).toFixed(2)}`
                    : "$0.00"}
                </td>
                <td className="text-truncate" style={{ maxWidth: "280px" }}>
                  {p.description || "Sin descripción"}
                </td>
                <td>{p.categoryName || "N/A"}</td>
                <td className="text-center">
                  <div className="btn-group" role="group">
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={() => onEdit(p)}
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => onDelete(p.id)}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
