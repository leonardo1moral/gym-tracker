import { useState } from 'react'
import EjercicioItem from './EjercicioItem'

const SECTORES = ['Brazo', 'Pecho', 'Espalda', 'Piernas']

function RutinaCard({
  rutina,
  catalogo,
  onEliminarRutina,
  onAgregarEjercicio,
  onEliminarEjercicio,
  onCambiarSeries,
  onMonitorear
}) {
  const [mostrandoMenu, setMostrandoMenu] = useState(false)
  const [sectorActivo, setSectorActivo] = useState('Pecho')

  const ejerciciosDelSector = catalogo.filter((ej) => ej.sector === sectorActivo)

  return (
    <div className="card">
      <div className="card-header">
        <h2>{rutina.nombre}</h2>
        <button className="btn-danger" onClick={onEliminarRutina}>
          Eliminar
        </button>
      </div>

      {rutina.ejercicios.length === 0 ? (
        <p className="empty-text">Rutina vacía.</p>
      ) : (
        <div className="stack" style={{ gap: '10px', marginBottom: '12px' }}>
          {rutina.ejercicios.map((ej) => (
            <EjercicioItem
              key={ej.id}
              ejercicio={ej}
              onCambiarSeries={(delta) => onCambiarSeries(rutina.id, ej.id, delta)}
              onMonitorear={() => onMonitorear(rutina.id, ej.id)}
              onEliminar={() => onEliminarEjercicio(ej.id)}
            />
          ))}
        </div>
      )}

      {mostrandoMenu ? (
        <div className="menu-catalogo">
          <div className="card-header" style={{ marginBottom: '8px' }}>
            <strong style={{ fontSize: '13px' }}>Elegí un ejercicio:</strong>
            <button className="btn-small" onClick={() => setMostrandoMenu(false)}>
              Cerrar
            </button>
          </div>

          <div className="tabs">
            {SECTORES.map((sec) => (
              <button
                key={sec}
                className={`btn-small ${sectorActivo === sec ? 'btn-primary' : ''}`}
                onClick={() => setSectorActivo(sec)}
              >
                {sec}
              </button>
            ))}
          </div>

          {ejerciciosDelSector.length === 0 ? (
            <p className="empty-text">
              No hay ejercicios en {sectorActivo}. Agregalos desde "+ Catálogo".
            </p>
          ) : (
            <div className="stack" style={{ gap: '6px' }}>
              {ejerciciosDelSector.map((ej) => (
                <button
                  key={ej.id}
                  className="ejercicio-option"
                  onClick={() => {
                    onAgregarEjercicio(rutina.id, ej)
                    setMostrandoMenu(false)
                  }}
                >
                  {ej.imagen && <img src={ej.imagen} alt={ej.nombre} className="thumb" />}
                  <span>
                    {ej.nombre} <small style={{ color: '#94a3b8' }}>(+{ej.incremento} kg)</small>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <button className="btn-full" onClick={() => setMostrandoMenu(true)} style={{ marginTop: '6px' }}>
          + Agregar ejercicio
        </button>
      )}
    </div>
  )
}

export default RutinaCard