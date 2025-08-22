import React, { useState, useEffect, useMemo } from 'react'
import FormularioNota from './components/FormularioNota'
import ListaNotas from './components/ListaNotas'
import BarraFiltros from './components/BarraFiltros'
import './App.css'

function App() {
  const [notas, setNotas] = useState([])
  const [filtroTexto, setFiltroTexto] = useState('')
  const [filtroEtiqueta, setFiltroEtiqueta] = useState('')

  // Cargar notas desde localStorage al iniciar
  useEffect(() => {
    const notasGuardadas = localStorage.getItem('notas')
    if (notasGuardadas) {
      setNotas(JSON.parse(notasGuardadas))
    }
  }, [])

  // Guardar notas en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem('notas', JSON.stringify(notas))
  }, [notas])

  // Obtener todas las etiquetas únicas para el filtro
  const etiquetasUnicas = useMemo(() => {
    const etiquetas = []
    notas.forEach(nota => {
      if (nota.etiquetas) {
        nota.etiquetas.forEach(etiqueta => {
          if (!etiquetas.includes(etiqueta.trim())) {
            etiquetas.push(etiqueta.trim())
          }
        })
      }
    })
    return etiquetas.sort()
  }, [notas])

  // Filtrar notas según texto y etiqueta
  const notasFiltradas = useMemo(() => {
    let filtradas = notas

    // Filtrar por texto (título o contenido)
    if (filtroTexto) {
      const textoLower = filtroTexto.toLowerCase()
      filtradas = filtradas.filter(nota => 
        nota.titulo.toLowerCase().includes(textoLower) ||
        (nota.contenido && nota.contenido.toLowerCase().includes(textoLower))
      )
    }

    // Filtrar por etiqueta
    if (filtroEtiqueta) {
      filtradas = filtradas.filter(nota => 
        nota.etiquetas && nota.etiquetas.some(etiqueta => 
          etiqueta.trim().toLowerCase() === filtroEtiqueta.toLowerCase()
        )
      )
    }

    // Ordenar: notas fijadas primero, luego por fecha de creación
    return filtradas.sort((a, b) => {
      if (a.fijada && !b.fijada) return -1
      if (!a.fijada && b.fijada) return 1
      return new Date(b.fechaCreacion) - new Date(a.fechaCreacion)
    })
  }, [notas, filtroTexto, filtroEtiqueta])

  const agregarNota = (nuevaNota) => {
    const nota = {
      id: Date.now(),
      titulo: nuevaNota.titulo,
      contenido: nuevaNota.contenido || '',
      etiquetas: nuevaNota.etiquetas ? nuevaNota.etiquetas.split(',').map(e => e.trim()).filter(e => e) : [],
      fijada: false,
      fechaCreacion: new Date().toISOString()
    }
    setNotas(prevNotas => [nota, ...prevNotas])
  }

  const eliminarNota = (id) => {
    setNotas(prevNotas => prevNotas.filter(nota => nota.id !== id))
  }

  const fijarNota = (id) => {
    setNotas(prevNotas => 
      prevNotas.map(nota => 
        nota.id === id ? { ...nota, fijada: !nota.fijada } : nota
      )
    )
  }

  return (
    <div className="app">
      <div className="container">
        <header className="app-header">
          <h1>📝 App de Notas</h1>
          <p>Gestiona tus notas de manera simple y eficiente</p>
        </header>

        <main>
          <FormularioNota onAgregarNota={agregarNota} />
          
          <BarraFiltros 
            filtroTexto={filtroTexto}
            setFiltroTexto={setFiltroTexto}
            filtroEtiqueta={filtroEtiqueta}
            setFiltroEtiqueta={setFiltroEtiqueta}
            etiquetasUnicas={etiquetasUnicas}
          />

          <ListaNotas 
            notas={notasFiltradas}
            onEliminarNota={eliminarNota}
            onFijarNota={fijarNota}
          />
        </main>
      </div>
    </div>
  )
}

export default App
