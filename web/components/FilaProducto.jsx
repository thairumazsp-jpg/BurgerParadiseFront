import React from 'react';

/**
 * COMPONENTE ATÓMICO: Celda o fila individual.
 * Optimiza la renderización aislando el estado de cada tupla.
 */
export default function FilaProducto({ producto, onEliminar }) {
  // Formateador de moneda colombiana estandarizado
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(value);
  };

  return (
    <tr className="hover:bg-slate-50/80 transition-colors">
      <td className="px-6 py-4 font-mono text-xs text-slate-400">#{producto.id.toString().slice(-6)}</td>
      <td className="px-6 py-4 font-semibold text-slate-800">{producto.nombre}</td>
      <td className="px-6 py-4 font-medium text-slate-600">{formatCurrency(producto.precio)}</td>
      <td className="px-6 py-4">
        <span className={`px-2 py-1 rounded-md text-xs font-bold ${
          producto.stock <= 5 
            ? 'bg-red-100 text-red-700' 
            : 'bg-green-100 text-green-700'
        }`}>
          {producto.stock} unidades
        </span>
      </td>
      <td className="px-6 py-4 text-center">
        <button
          onClick={() => onEliminar(producto.id)}
          className="text-red-500 hover:text-red-700 p-1 font-medium hover:underline transition-all"
          title="Eliminar del sistema"
        >
          🗑️ Eliminar
        </button>
      </td>
    </tr>
  );
}