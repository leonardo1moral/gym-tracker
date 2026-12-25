import { useState, useEffect } from 'react'

const TIEMPO_DESCANSO = 180 // 3 minutos en segundos

function CronometroDescanso() {
  const [segundos, setSegundos] = useState(TIEMPO_DESCANSO)
  const [activo, setActivo] = useState(false)

  useEffect(() => {
    if (!activo) return

    const intervalo = setInterval(() => {
      setSegundos((prev) => {
        if (prev <= 1) {
          setActivo(false)
          if (navigator.vibrate) navigator.vibrate([200, 100, 200]) // Vibra en el cel
          return 0
        }
        return prev - 1
      })
    }, 1000)

    // Limpieza obligatoria en React para no dejar timers duplicados
    return () => clearInterval(intervalo)
  }, [activo])

  const formatearTiempo = (totalSegundos) => {
    const mins = Math.floor(totalSegundos / 60)
    const secs = totalSegundos % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const toggle = () => {
    if (segundos === 0) setSegundos(TIEMPO_DESCANSO)
    setActivo(!activo)
  }

  const reiniciar = () => {
    setActivo(false)
    setSegundos(TIEMPO_DESCANSO)
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span
        style={{
          fontFamily: 'monospace',
          fontSize: '14px',
          minWidth: '42px',
          color: segundos === 0 ? '#4ade80' : activo ? '#facc15' : '#ccc'
        }}
      >
        {formatearTiempo(segundos)}
      </span>
      <button onClick={toggle} style={{ padding: '4px 8px', fontSize: '12px' }}>
        {activo ? 'Pausa' : segundos === 0 ? 'Listo!' : 'Descanso'}
      </button>
      {segundos !== TIEMPO_DESCANSO && (
        <button onClick={reiniciar} style={{ padding: '4px 6px', fontSize: '12px' }} title="Reiniciar">
          ↺
        </button>
      )}
    </div>
  )
}

export default CronometroDescanso