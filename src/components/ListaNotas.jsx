import React from 'react'
import ElementoNota from './ElementoNota'
import './ListaNotas.css'

function NoteList({ notas, onEliminarNota, onFijarNota }) {
  if (notas.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <h3>No hay notas</h3>
        <p>Comienza creando tu primera nota usando el formulario de arriba.</p>
      </div>
    )
  }

  return (
    <div className="notes-section">
      <div className="notes-header">
        <h2>Mis Notas ({notas.length})</h2>
      </div>
      
      <div className="notes-grid">
        {notas.map(nota => (
          <ElementoNota
            key={nota.id}
            nota={nota}
            onEliminar={onEliminarNota}
            onFijar={onFijarNota}
          />
        ))}
      </div>
    </div>
  )
}

export default NoteList
