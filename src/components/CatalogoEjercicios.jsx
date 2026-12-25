import { useState } from 'react'

const SECTORES = ['Brazo', 'Pecho', 'Espalda', 'Piernas']

function CatalogoEjercicios({
  catalogo,
  onAgregarAlCatalogo,
  onEditarEnCatalogo,
  onVolver
}) {
  const [editandoId, setEditandoId] = useState(null)
  const [nombre, setNombre] = useState('')
  const [sector, setSector] = useState('Pecho')
  const [incremento, setIncremento] = useState(2)
  const [imagen, setImagen] = useState('')

  const limpiarFormulario = () => {
    setEditandoId(null)
    setNombre('')
    setSector('Pecho')
    setIncremento(2)
    setImagen('')
  }

  const iniciarEdicion = (ej) => {
    setEditandoId(ej.id)
    setNombre(ej.nombre)
    setSector(ej.sector)
    setIncremento(ej.incremento)
    setImagen(ej.imagen || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleImagen = (e) => {
    const archivo = e.target.files[0]
    if (!archivo) return
    const reader = new FileReader()
    reader.onload = () => setImagen(reader.result)
    reader.readAsDataURL(archivo)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nombre.trim()) return

    const datos = {
      nombre: nombre.trim(),
      sector,
      incremento: Number(incremento) || 1,
      imagen
    }

    if (editandoId) {
      onEditarEnCatalogo(editandoId, datos)
    } else {
      onAgregarAlCatalogo({ id: Date.now(), ...datos })
    }

    limpiarFormulario()
  }

  return (
    <div className="app-container">
      <button onClick={onVolver} style={{ marginBottom: '16px' }}>
        ← Volver a rutinas
      </button>

      <div className="header">
        <h1>Catálogo de Ejercicios</h1>
      </div>

      {/* Formulario de crear / editar ejercicio */}
      <form onSubmit={handleSubmit} className="card stack" style={{ marginBottom: '20px' }}>
        <strong style={{ fontSize: '14px' }}>
          {editandoId ? 'Editando ejercicio' : 'Nuevo ejercicio'}
        </strong>

        <input
          type="text"
          placeholder="Nombre del ejercicio (ej: Press banca)"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <div style={{ display: 'flex', gap: '8px' }}>
          <label className="field" style={{ flex: 1 }}>
            Sector
            <select value={sector} onChange={(e) => setSector(e.target.value)}>
              {SECTORES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </label>

          <label className="field" style={{ width: '120px' }}>
            Escala peso (kg)
            <input
              type="number"
              min="0.5"
              step="0.5"
              value={incremento}
              onChange={(e) => setIncremento(e.target.value)}
            />
          </label>
        </div>

        <label className="field">
          Imagen (opcional)
          <input type="file" accept="image/*" onChange={handleImagen} />
        </label>

        {imagen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src={imagen} alt="Vista previa" className="thumb-lg" />
            <button
              type="button"
              className="btn-danger"
              onClick={() => setImagen('')}
            >
              Quitar imagen
            </button>
          </div>
        )}

        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="submit" className="btn-primary" style={{ flex: 1 }}>
            {editandoId ? 'Guardar cambios' : 'Guardar ejercicio'}
          </button>
          {editandoId && (
            <button type="button" onClick={limpiarFormulario}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      {/* Lista agrupada por sector */}
      {catalogo.length === 0 ? (
        <p className="empty-text">Todavía no cargaste ejercicios en tu catálogo.</p>
      ) : (
        SECTORES.map((sec) => {
          const ejerciciosDelSector = catalogo.filter((ej) => ej.sector === sec)
          if (ejerciciosDelSector.length === 0) return null

          return (
            <div key={sec} style={{ marginBottom: '18px' }}>
              <h3 className="sector-title">{sec}</h3>
              <div className="stack" style={{ gap: '8px' }}>
                {ejerciciosDelSector.map((ej) => (
                  <div key={ej.id} className="catalogo-item">
                    <div className="catalogo-info">
                      {ej.imagen && (
                        <img src={ej.imagen} alt={ej.nombre} className="thumb" />
                      )}
                      <div>
                        <div className="ejercicio-nombre">{ej.nombre}</div>
                        <div className="series-label">Escala de a {ej.incremento} kg</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="btn-small"
                      onClick={() => iniciarEdicion(ej)}
                    >
                      Editar
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

export default CatalogoEjercicios