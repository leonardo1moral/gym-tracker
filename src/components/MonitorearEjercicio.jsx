import CronometroDescanso from './CronometroDescanso'

function MonitorearEjercicio({ rutina, ejercicio, onVolver, onActualizarSerie }) {
  const paso = ejercicio.incremento || 1

  return (
    <div className="app-container">
      <button onClick={onVolver} style={{ marginBottom: '16px' }}>
        ← Volver a rutinas
      </button>

      <h1 style={{ margin: '0 0 12px 0', fontSize: '24px' }}>{ejercicio.nombre}</h1>

      {ejercicio.imagen && (
        <img
          src={ejercicio.imagen}
          alt={ejercicio.nombre}
          className="ejercicio-banner"
        />
      )}

      <div className="stack">
        {ejercicio.series.map((serie) => (
          <div key={serie.numero} className="serie-card">
            <div className="serie-top">
              <strong>Serie {serie.numero}</strong>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
                <div className="field">
                  <span>Peso (kg)</span>
                  <div className="peso-control">
                    <button
                      className="btn-small"
                      onClick={() =>
                        onActualizarSerie(
                          rutina.id,
                          ejercicio.id,
                          serie.numero,
                          'peso',
                          Math.max(0, Number((serie.peso - paso).toFixed(2)))
                        )
                      }
                    >
                      -
                    </button>
                    <span className="peso-valor">{serie.peso}</span>
                    <button
                      className="btn-small"
                      onClick={() =>
                        onActualizarSerie(
                          rutina.id,
                          ejercicio.id,
                          serie.numero,
                          'peso',
                          Number((serie.peso + paso).toFixed(2))
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>

                <label className="field">
                  Reps
                  <input
                    type="number"
                    min="0"
                    className="input-num"
                    value={serie.reps}
                    onChange={(e) =>
                      onActualizarSerie(rutina.id, ejercicio.id, serie.numero, 'reps', Number(e.target.value))
                    }
                  />
                </label>
              </div>
            </div>

            <div className="serie-footer">
              <span className="series-label">Descanso:</span>
              <CronometroDescanso />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MonitorearEjercicio