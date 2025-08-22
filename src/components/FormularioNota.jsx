import React, { useState } from 'react'
import './FormularioNota.css'

function NoteForm({ onAgregarNota }) {
  const [formData, setFormData] = useState({
    titulo: '',
    contenido: '',
    etiquetas: ''
  })
  const [errores, setErrores] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Limpiar error del campo cuando el usuario empiece a escribir
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validarFormulario = () => {
    const nuevosErrores = {}
    
    if (!formData.titulo.trim()) {
      nuevosErrores.titulo = 'El título es obligatorio'
    }
    
    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (validarFormulario()) {
      onAgregarNota(formData)
      
      // Limpiar formulario
      setFormData({
        titulo: '',
        contenido: '',
        etiquetas: ''
      })
      setErrores({})
    }
  }

  return (
    <div className="note-form-container">
      <h2>Nueva Nota</h2>
      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label htmlFor="titulo">Título *</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            className={`form-control ${errores.titulo ? 'error' : ''}`}
            placeholder="Ingresa el título de la nota"
          />
          {errores.titulo && <span className="error-message">{errores.titulo}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="contenido">Contenido</label>
          <textarea
            id="contenido"
            name="contenido"
            value={formData.contenido}
            onChange={handleChange}
            className="form-control"
            rows="4"
            placeholder="Escribe el contenido de la nota (opcional)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="etiquetas">Etiquetas</label>
          <input
            type="text"
            id="etiquetas"
            name="etiquetas"
            value={formData.etiquetas}
            onChange={handleChange}
            className="form-control"
            placeholder="etiqueta1, etiqueta2, etiqueta3 (separadas por coma)"
          />
          <small className="form-help">
            Separa las etiquetas con comas
          </small>
        </div>

        <button type="submit" className="btn btn-primary">
          Agregar Nota
        </button>
      </form>
    </div>
  )
}

export default NoteForm
