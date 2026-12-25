function EjercicioItem({ ejercicio, onCambiarSeries, onMonitorear, onEliminar }) {
  return (
    <div className="ejercicio-item">
      <div className="ejercicio-top">
        <span className="ejercicio-nombre">{ejercicio.nombre}</span>

        <div className="series-control">
          <span className="series-label">Series:</span>
          <button
            className="btn-small"
            onClick={() => onCambiarSeries(-1)}
            disabled={ejercicio.series.length <= 1}
          >
            -
          </button>
          <span style={{ minWidth: '16px', textAlign: 'center' }}>
            {ejercicio.series.length}
          </span>
          <button
            className="btn-small"
            onClick={() => onCambiarSeries(1)}
            disabled={ejercicio.series.length >= 4}
          >
            +
          </button>
        </div>
      </div>

      <div className="ejercicio-actions">
        <button className="btn-primary" onClick={onMonitorear} style={{ flex: 1 }}>
          Monitorear ejercicio
        </button>
        <button className="btn-danger" onClick={onEliminar} title="Eliminar ejercicio">
          Quitar
        </button>
      </div>
    </div>
  )
}

export default EjercicioItem