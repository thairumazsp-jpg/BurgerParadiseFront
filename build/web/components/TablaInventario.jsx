import React from 'react';
import FilaProducto from './FilaProducto';

/**
 * COMPONENTE: Tabla de visualización del inventario.
 * Procesa iterativamente el mapeo de arreglos de datos.
 */
export default function TablaInventario({ listaProductos, onEliminar }) {
  if (listaProductos.length === 0) {
    return (
      <div className="text-center py-8 text-slate-400 font-medium">
        ⚠️ No hay productos registrados en el inventario actual.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left border-collapse bg-white">
        <thead>
          <tr className="bg-slate-100 text-slate-600 text-xs uppercase tracking-wider font-semibold border-b border-slate-200">
            <th className="px-6 py-3.5">ID Único</th>
            <th className="px-6 py-3.5">Descripción de Alimento</th>
            <th className="px-6 py-3.5">Precio ($)</th>
            <th className="px-6 py-3.5">Existencias</th>
            <th className="px-6 py-3.5 text-center">Acciones</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
          {listaProductos.map((producto) => (
            // CRITERIO 1: Uso obligatorio de la propiedad key estandarizada
            <FilaProducto 
              key={producto.id} 
              producto={producto} 
              onEliminar={onEliminar} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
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
