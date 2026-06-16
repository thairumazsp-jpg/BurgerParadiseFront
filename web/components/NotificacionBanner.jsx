import React from 'react';

/**
 * COMPONENTE ATÓMICO: Proyecta alertas de feedback visual interactivo.
 */
export default function NotificacionBanner({ mensaje, tipo }) {
  const estilosTipo = tipo === 'exito' 
    ? 'bg-emerald-500 text-white' 
    : 'bg-amber-500 text-white';

  return (
    <div className={`fixed top-4 right-4 z-50 px-6 py-3 rounded-xl shadow-lg font-semibold flex items-center gap-2 animate-slideIn ${estilosTipo}`}>
      <span>📢</span> {mensaje}
    </div>
  );
}