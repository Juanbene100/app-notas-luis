import React from 'react'
import './ElementoNota.css'

function NoteItem({ nota, onEliminar, onFijar }) {
  const formatearFecha = (fechaISO) => {
    const fecha = new Date(fechaISO)
    return fecha.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleEliminar = () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta nota?')) {
      onEliminar(nota.id)
    }
  }

  return (
    <div className={`note-item ${nota.fijada ? 'pinned' : ''}`}>
      <div className="note-header">
        <h3 className="note-title">{nota.titulo}</h3>
        <div className="note-actions">
          <button
            onClick={() => onFijar(nota.id)}
            className={`btn btn-icon ${nota.fijada ? 'btn-pinned' : 'btn-pin'}`}
            title={nota.fijada ? 'Desfijar nota' : 'Fijar nota'}
          >
            📌
          </button>
          <button
            onClick={handleEliminar}
            className="btn btn-icon btn-delete"
            title="Eliminar nota"
          >
            🗑️
          </button>
        </div>
      </div>

      {nota.contenido && (
        <div className="note-content">
          <p>{nota.contenido}</p>
        </div>
      )}

      {nota.etiquetas && nota.etiquetas.length > 0 && (
        <div className="note-tags">
          {nota.etiquetas.map((etiqueta, index) => (
            <span key={index} className="badge">
              {etiqueta}
            </span>
          ))}
        </div>
      )}

      <div className="note-footer">
        <span className="note-date">
          {formatearFecha(nota.fechaCreacion)}
        </span>
        {nota.fijada && (
          <span className="pinned-indicator">
            📌 Fijada
          </span>
        )}
      </div>
    </div>
  )
}

export default NoteItem
