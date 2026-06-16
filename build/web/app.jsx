import React, { useState } from 'react';

/**
 * COMPONENTE: Formulario de captura controlado.
 * Realiza las validaciones de tipos de datos requeridas por las historias de usuario.
 */
export default function FormularioProducto({ onGuardar }) {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState('');
  const [stock, setStock] = useState('');

  // Manejador del envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // CRITERIO 1 & 4: Validaciones de seguridad en el Front-End
    if (!nombre.trim() || !precio || !stock) {
      alert('Por favor, diligencie todos los campos obligatorios del formulario.');
      return;
    }

    if (Number(precio) <= 0 || Number(stock) < 0) {
      alert('El precio y el stock deben ser valores numéricos positivos.');
      return;
    }

    // Ejecuta la función del componente padre pasando el objeto estructurado
    onGuardar({
      nombre: nombre.trim(),
      precio: Number(precio),
      stock: Number(stock)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-600 mb-1">Nombre del Alimento / Combo *</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej. Hamburguesa Doble Carne con Queso"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Precio Unitario ($ COP) *</label>
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            placeholder="Ej. 15000"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Cantidad en Stock *</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="Ej. 50"
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:outline-none transition-all"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-4 bg-orange-600 hover:bg-orange-700 text-white font-bold py-2.5 px-4 rounded-lg shadow transition-all transform active:scale-95"
      >
        💾 Guardar en Inventario
      </button>
    </form>
  );
}
