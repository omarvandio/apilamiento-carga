# Prompt para Generación de Sistema de Apilamiento Lógico

**Rol:** Eres un Ingeniero de Software Senior experto en React, Algoritmos y Estructuras de Datos 3D.

**Objetivo:** Construir una aplicación web llamada **"Sistema de Apilamiento Lógico"**. Esta aplicación permite gestionar múltiples tableros de NxMxP dimensiones donde los usuarios pueden apilar "cubos" lógicos, planificar movimientos y ejecutarlos físicamente bajo reglas estrictas de gravedad y dependencia.

## 🛠️ Tech Stack
- **Core:** React 18+ (Hooks), TypeScript (Strict Mode), Vite.
- **Estado:** Zustand (para gestión global, persistencia en LocalStorage y patrón Command/Action).
- **Estilos:** CSS Vanilla (Uso de CSS Variables, Flexbox/Grid) y **CSS 3D Transforms** para el visor tridimensional. **NO** usar librerías de UI externas (MUI, Tailwind) a menos que sea estrictamente necesario; preferir estilos custom ligeros y performantes.
- **Iconos:** Emojis o SVG simples.

## 🧠 Lógica de Negocio (Core)

### 1. Modelo de Datos
El estado global debe manejar:
- **`boards`**: Array de objetos tablero. Cada tablero tiene:
  - `id` (string), `name` (string), `size` {width, height, depth}.
  - `cubes`: Array de objetos `Cube`.
- **`Cube`**: { `id` (string), `position` {x, y, z}, `physical` (bool), `logical` (bool) }.
  - `physical`: El cubo está confirmado y ocupa espacio real.
  - `logical`: El cubo es una "previsualización" o "fantasma" de una acción futura.
- **`commands`**: Cola de acciones pendientes (`PLACE`, `REMOVE`, `MOVE`).

### 2. Motor de Física Simplificada (Gravedad)
- El tablero funciona como una matriz de columnas (X, Y).
- **Regla de Gravedad:** Un cubo NO puede flotar. Su posición `Z` debe ser siempre `Z = (cantidad de cubos físicos debajo)`.
- Al insertar un cubo en (X, Y), el sistema debe calcular automáticamente la primera `Z` disponible.

### 3. Sistema de Planificación vs. Ejecución
- **Fase 1 (Planificación):** El usuario interactúa con la UI. Se generan comandos y se muestran cubos "fantasma" (semitransparentes). El estado físico no cambia.
- **Fase 2 (Ejecución):** Al hacer clic en "GO/Ejecutar", se procesa la cola de comandos secuencialmente, convirtiendo los estados lógicos a físicos y actualizando la base de datos (Zustand store).

### 4. Reglas de Movimiento
- **LIFO (Last-In, First-Out):** Solo se pueden mover o eliminar cubos que estén en la cima de su columna (mayor Z).
- **Reubicación:** Si se apilan cubos unos sobre otros, mover el de abajo está prohibido o requiere mover primero los de arriba (implementar validación).

## 💻 Requerimientos de UI/UX

### Layout Principal
Diseño de 3 columnas (o adaptable):
1.  **Izquierda (Salidas/Control):** Panel de "Salida" (buffer fuera de los tableros) y controles globales (Reset).
2.  **Centro (Workspace):** Grid de **Tableros Dinámicos**.
    - Cada tablero muestra una vista cenital (2D) de la cuadrícula.
    - Click en celda vacía -> Comando PLACE.
    - Click en cubo existente -> Comando REMOVE/Selección para MOVE.
    - **Header del Tablero:** Debe tener botones para Eliminar Tablero (si no es el principal) y **Abrir Vista 3D**.
3.  **Derecha (Herramientas):** Selector de Cubos (paleta de colores/IDs), Panel de Comandos (lista de acciones pendientes) y Botón "GO".

### Visualizador 3D (Feature Crítica)
- Implementar un componente `Cube3DViewer` que se abra en un **Modal**.
- Debe renderizar el estado actual de un tablero específico usando **CSS 3D Transforms** (rotateX, rotateY, translateZ).
- **Interactividad:**
  - Rotación orbital arrastrando el mouse.
  - **Zoom inteligente:** Rueda del mouse (scroll) hace zoom SOLO si se ha hecho clic (foco) en el visor; de lo contrario, hace scroll en la página.
  - Visualización clara de ejes X, Y, Z.

## 📝 Flujo de Desarrollo Sugerido

1.  **Setup & Store:** Configurar Zustand con la estructura de datos y métodos (`addBoard`, `queueCommand`, `executeAll`).
2.  **Game Logic:** Implementar `rules.ts` con funciones puras (`canPlaceCube`, `calculateDropZ`).
3.  **Componente 2D:** Crear `DynamicBoard` que renderice la grilla HTML `<table>` o CSS Grid.
4.  **Interacción:** Conectar eventos de clic a la generación de comandos en la store.
5.  **Vista 3D:** Crear el modal y el pipeline de renderizado CSS 3D.
6.  **Refinamiento:** Agregar validaciones visuales (colores para selección origen/destino) y persistencia (`persist` middleware de Zustand).

**Nota Final:** El código debe ser modular, limpio y bien documentado. Priorizar la experiencia de usuario (UX) fluida y reactiva.
