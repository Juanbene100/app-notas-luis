import React from 'react'
import './BarraFiltros.css'

function FilterBar({ 
  filtroTexto, 
  setFiltroTexto, 
  filtroEtiqueta, 
  setFiltroEtiqueta, 
  etiquetasUnicas 
}) {
  const limpiarFiltros = () => {
    setFiltroTexto('')
    setFiltroEtiqueta('')
  }

  const hayFiltrosActivos = filtroTexto || filtroEtiqueta

  return (
    <div className="filter-bar">
      <div className="filters">
        <div className="filter-group">
          <label htmlFor="filtroTexto">Buscar por texto</label>
          <input
            type="text"
            id="filtroTexto"
            value={filtroTexto}
            onChange={(e) => setFiltroTexto(e.target.value)}
            className="form-control"
            placeholder="Buscar en título o contenido..."
          />
        </div>

        <div className="filter-group">
          <label htmlFor="filtroEtiqueta">Filtrar por etiqueta</label>
          <select
            id="filtroEtiqueta"
            value={filtroEtiqueta}
            onChange={(e) => setFiltroEtiqueta(e.target.value)}
            className="form-control"
          >
            <option value="">Todas las etiquetas</option>
            {etiquetasUnicas.map(etiqueta => (
              <option key={etiqueta} value={etiqueta}>
                {etiqueta}
              </option>
            ))}
          </select>
        </div>

        {hayFiltrosActivos && (
          <div className="filter-actions">
            <button 
              onClick={limpiarFiltros}
              className="btn btn-secondary"
            >
              Limpiar filtros
            </button>
          </div>
        )}
      </div>

      {hayFiltrosActivos && (
        <div className="active-filters">
          <span>Filtros activos:</span>
          {filtroTexto && (
            <span className="filter-tag">
              Texto: "{filtroTexto}"
            </span>
          )}
          {filtroEtiqueta && (
            <span className="filter-tag">
              Etiqueta: "{filtroEtiqueta}"
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default FilterBar
