import { useState, useEffect } from 'react'
import RutinaCard from './components/RutinaCard'
import MonitorearEjercicio from './components/MonitorearEjercicio'
import CatalogoEjercicios from './components/CatalogoEjercicios'
import './App.css'

function App() {
  const [rutinas, setRutinas] = useState(() => {
    const guardadas = localStorage.getItem('gym_rutinas')
    if (!guardadas) return []
    const parsed = JSON.parse(guardadas)
    return parsed.map((r) => ({
      ...r,
      ejercicios: r.ejercicios.map((ej) => ({
        ...ej,
        series: ej.series || [{ numero: 1, peso: 0, reps: 0 }]
      }))
    }))
  })

  const [catalogo, setCatalogo] = useState(() => {
    const guardado = localStorage.getItem('gym_catalogo')
    return guardado ? JSON.parse(guardado) : []
  })

  const [nombreRutina, setNombreRutina] = useState('')
  const [monitoreando, setMonitoreando] = useState(null)
  const [viendoCatalogo, setViendoCatalogo] = useState(false)

  useEffect(() => {
    localStorage.setItem('gym_rutinas', JSON.stringify(rutinas))
  }, [rutinas])

  useEffect(() => {
    localStorage.setItem('gym_catalogo', JSON.stringify(catalogo))
  }, [catalogo])

  const crearRutina = (e) => {
    e.preventDefault()
    if (!nombreRutina.trim()) return
    setRutinas([...rutinas, { id: Date.now(), nombre: nombreRutina.trim(), ejercicios: [] }])
    setNombreRutina('')
  }

  const eliminarRutina = (rutinaId) => {
    setRutinas(rutinas.filter((r) => r.id !== rutinaId))
  }

  const agregarAlCatalogo = (ejercicio) => {
    setCatalogo([...catalogo, ejercicio])
  }

  // 👇 ESTA ES LA FUNCIÓN NUEVA DEL PASO 4
  const editarEnCatalogo = (catalogoId, datosActualizados) => {
    const original = catalogo.find((ej) => ej.id === catalogoId)

    setCatalogo(
      catalogo.map((ej) => (ej.id === catalogoId ? { ...ej, ...datosActualizados } : ej))
    )

    // Actualiza también los ejercicios que ya estaban agregados en tus rutinas
    if (original) {
      setRutinas(
        rutinas.map((r) => ({
          ...r,
          ejercicios: r.ejercicios.map((ej) =>
            ej.nombre === original.nombre
              ? { ...ej, ...datosActualizados }
              : ej
          )
        }))
      )
    }
  }

  const agregarEjercicio = (rutinaId, ejercicioCatalogo) => {
    const nuevoEjercicio = {
      id: Date.now(),
      nombre: ejercicioCatalogo.nombre,
      sector: ejercicioCatalogo.sector,
      incremento: ejercicioCatalogo.incremento,
      imagen: ejercicioCatalogo.imagen,
      series: [{ numero: 1, peso: 0, reps: 0 }]
    }
    setRutinas(
      rutinas.map((r) =>
        r.id === rutinaId ? { ...r, ejercicios: [...r.ejercicios, nuevoEjercicio] } : r
      )
    )
  }

  const eliminarEjercicio = (rutinaId, ejercicioId) => {
    setRutinas(
      rutinas.map((r) =>
        r.id === rutinaId
          ? { ...r, ejercicios: r.ejercicios.filter((ej) => ej.id !== ejercicioId) }
          : r
      )
    )
  }

  const cambiarCantidadSeries = (rutinaId, ejercicioId, delta) => {
    setRutinas(
      rutinas.map((r) => {
        if (r.id !== rutinaId) return r
        return {
          ...r,
          ejercicios: r.ejercicios.map((ej) => {
            if (ej.id !== ejercicioId) return ej
            const nuevaCantidad = ej.series.length + delta
            if (nuevaCantidad < 1 || nuevaCantidad > 4) return ej
            const nuevasSeries =
              delta > 0
                ? [...ej.series, { numero: nuevaCantidad, peso: 0, reps: 0 }]
                : ej.series.slice(0, -1)
            return { ...ej, series: nuevasSeries }
          })
        }
      })
    )
  }

  const actualizarSerie = (rutinaId, ejercicioId, numeroSerie, campo, valor) => {
    setRutinas(
      rutinas.map((r) => {
        if (r.id !== rutinaId) return r
        return {
          ...r,
          ejercicios: r.ejercicios.map((ej) => {
            if (ej.id !== ejercicioId) return ej
            return {
              ...ej,
              series: ej.series.map((s) =>
                s.numero === numeroSerie ? { ...s, [campo]: valor } : s
              )
            }
          })
        }
      })
    )
  }

  if (viendoCatalogo) {
    return (
      <CatalogoEjercicios
        catalogo={catalogo}
        onAgregarAlCatalogo={agregarAlCatalogo}
        onEditarEnCatalogo={editarEnCatalogo}
        onVolver={() => setViendoCatalogo(false)}
      />
    )
  }

  if (monitoreando) {
    const rutinaActual = rutinas.find((r) => r.id === monitoreando.rutinaId)
    const ejercicioActual = rutinaActual?.ejercicios.find((ej) => ej.id === monitoreando.ejercicioId)

    if (!ejercicioActual) {
      setMonitoreando(null)
      return null
    }

    return (
      <MonitorearEjercicio
        rutina={rutinaActual}
        ejercicio={ejercicioActual}
        onVolver={() => setMonitoreando(null)}
        onActualizarSerie={actualizarSerie}
      />
    )
  }

  return (
    <div className="app-container">
      <div className="header">
        <h1>Menu Principal</h1>
        <button className="btn-primary" onClick={() => setViendoCatalogo(true)}>
          + Catálogo
        </button>
      </div>

      <form onSubmit={crearRutina} className="form-row">
        <input
          type="text"
          placeholder="Ej: Rutina Martes"
          value={nombreRutina}
          onChange={(e) => setNombreRutina(e.target.value)}
        />
        <button type="submit" className="btn-primary">
          Crear
        </button>
      </form>

      {rutinas.length === 0 ? (
        <p className="empty-text">Todavía no creaste ninguna rutina.</p>
      ) : (
        <div className="stack">
          {rutinas.map((rutina) => (
            <RutinaCard
              key={rutina.id}
              rutina={rutina}
              catalogo={catalogo}
              onEliminarRutina={() => eliminarRutina(rutina.id)}
              onAgregarEjercicio={agregarEjercicio}
              onEliminarEjercicio={(ejId) => eliminarEjercicio(rutina.id, ejId)}
              onCambiarSeries={cambiarCantidadSeries}
              onMonitorear={(rutinaId, ejercicioId) => setMonitoreando({ rutinaId, ejercicioId })}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default App