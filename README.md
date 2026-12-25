# Gym Tracker (App Personal de Entrenamientos)

Aplicación web progresiva (PWA) desarrollada con **React + Vite** para gestionar rutinas de entrenamiento, catálogo personal de ejercicios, series, pesos, repeticiones y descansos. Funciona de manera 100% local en el navegador sin necesidad de servidor ni base de datos externa.

---

## Funcionalidades principales

- **Gestión de rutinas:** Crear y eliminar rutinas diarias (ej: *Rutina Martes*).
- **Catálogo propio de ejercicios:** Crear y editar ejercicios organizados por sector (**Brazo**, **Pecho**, **Espalda**, **Piernas**), definiendo:
  - Nombre del ejercicio.
  - Sector muscular.
  - Escala de incremento de peso en kg (ej: subir/bajar de a `2` kg).
  - Imagen opcional (guardada localmente en formato base64).
- **Asignación rápida por sectores:** Al agregar un ejercicio a una rutina se abre un menú con pestañas por grupo muscular para elegir desde el catálogo sin volver a escribirlo.
- **Control de series:** Ajustar la cantidad de series por ejercicio entre **1 y 4** mediante botones `-` y `+`.
- **Vista de monitoreo por ejercicio:**
  - Muestra el nombre y la imagen destacada del ejercicio.
  - Control de **peso (kg)** restringido únicamente a los botones `-` y `+` según la escala configurada en el catálogo (sin flechas nativas ni edición manual).
  - Registro de **repeticiones** por serie.
  - **Cronómetro de descanso independiente** de 3 minutos (`3:00`) para cada serie, con pausa, reinicio y vibración al finalizar (en dispositivos compatibles).
- **Persistencia local:** Todos los datos se guardan automáticamente en `localStorage`.

---

## Estructura del proyecto

```text
gym-tracker/
├── index.html                        # HTML base donde React monta la aplicación
├── vite.config.js                    # Configuración de Vite y plugin PWA
└── src/
    ├── main.jsx                      # Punto de entrada que renderiza <App/>
    ├── App.css                       # Estilos globales (tema oscuro, layout móvil)
    ├── App.jsx                       # Estado global, persistencia y navegación entre vistas
    └── components/
        ├── CatalogoEjercicios.jsx    # Vista para crear y editar ejercicios del catálogo
        ├── RutinaCard.jsx            # Tarjeta de rutina con menú de selección por sectores
        ├── EjercicioItem.jsx         # Tarjeta de ejercicio dentro de una rutina
        ├── MonitorearEjercicio.jsx   # Vista de seguimiento de series, peso, reps y descanso
        └── CronometroDescanso.jsx    # Temporizador regresivo independiente de 3 minutos


El proyecto sigue el flujo unidireccional de React: App.jsx mantiene los datos, los pasa hacia abajo a los componentes hijos mediante props, y los hijos avisan hacia arriba cuando el usuario realiza una acción (crear, editar, eliminar o actualizar).

1. src/App.jsx (Coordinador principal)
    Mantiene los estados principales:

        rutinas: lista de rutinas creadas y sus ejercicios asignados.

        catalogo: lista maestra de ejercicios creados por el usuario.

        viendoCatalogo: booleano que decide si se muestra la vista del catálogo.

        monitoreando: guarda { rutinaId, ejercicioId } para abrir la vista de monitoreo o null para volver a la lista de rutinas.

Usa useEffect para sincronizar automáticamente rutinas (gym_rutinas) y catalogo (gym_catalogo) con localStorage cada vez que cambian.

Contiene todas las funciones que modifican los datos (crearRutina, eliminarRutina, agregarAlCatalogo, editarEnCatalogo, agregarEjercicio, eliminarEjercicio, cambiarCantidadSeries, actualizarSerie).

Al editar un ejercicio en el catálogo, editarEnCatalogo también actualiza los datos (nombre, sector, incremento e imagen) en las rutinas que ya lo tengan agregado.

2. src/components/CatalogoEjercicios.jsx
Permite dar de alta nuevos ejercicios o cargar uno existente en el formulario al presionar Editar.

Convierte las imágenes seleccionadas a texto base64 usando FileReader para poder almacenarlas dentro de localStorage sin servidor.

Agrupa y muestra los ejercicios existentes por sector.

3. src/components/RutinaCard.jsx
Renderiza una rutina individual con su título y botón Eliminar.

Mapea sus ejercicios usando <EjercicioItem />.

Maneja el estado local del menú desplegable + Agregar ejercicio, filtrando el catalogo según la pestaña de sector seleccionada (Brazo, Pecho, Espalda, Piernas).

4. src/components/EjercicioItem.jsx
Representa un ejercicio dentro de una rutina.

Permite ajustar la cantidad de series (de 1 a 4) llamando a onCambiarSeries.

Tiene los botones Monitorear ejercicio (cambia el estado monitoreando en App.jsx) y Quitar (elimina ese ejercicio de la rutina).

5. src/components/MonitorearEjercicio.jsx
Recibe la rutina y el ejercicio seleccionados.

Muestra el título y la imagen del ejercicio (si tiene una cargada).

Por cada serie renderiza:

Controles - y + de peso que suman o restan el valor ejercicio.incremento.

Input numérico para las repeticiones.

Un componente <CronometroDescanso /> propio.

6. src/components/CronometroDescanso.jsx
Componente completamente autónomo con su propio estado (segundos y activo).

Al iniciarse, usa setInterval dentro de useEffect para descontar segundo a segundo desde 180 (3:00).

Al llegar a 0:00, se detiene automáticamente y ejecuta navigator.vibrate(...) si el dispositivo lo soporta.