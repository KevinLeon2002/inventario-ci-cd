import { useState } from "react";
import "./App.css";

function App() {
  const [sku, setSku] = useState("");
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!sku.trim()) {
      setError("SKU es obligatorio");
      return;
    }
    if (!nombre.trim()) {
      setError("Nombre es obligatorio");
      return;
    }

    const nuevoProducto = { sku, nombre, descripcion };
    setProductos([...productos, nuevoProducto]);

    setSku("");
    setNombre("");
    setDescripcion("");
    setError("");
  };

  return (
    <div className="container">
      <h1>Sistema de Gestión de Productos</h1>

      <form className="formulario" onSubmit={handleSubmit}>
        {error && <p className="error-mensaje">{error}</p>}

        <div className="form-group">
          <label htmlFor="sku">SKU *</label>
          <input
            id="sku"
            type="text"
            placeholder="Ej: HDMI-001"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="nombre">Nombre *</label>
          <input
            id="nombre"
            type="text"
            placeholder="Ej: Cable HDMI"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="descripcion">Descripción</label>
          <textarea
            id="descripcion"
            placeholder="Descripción del producto"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
          />
        </div>

        <button className="btn-primary" type="submit">
          Crear producto
        </button>
      </form>

      <h2>Lista de productos</h2>

      {productos.length === 0 ? (
        <p>No hay productos aún</p>
      ) : (
        <ul>
          {productos.map((p, idx) => (
            <li key={idx}>
              <strong>{p.sku}</strong> - {p.nombre} <br />
              {p.descripcion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
