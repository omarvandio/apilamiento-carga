# Prompt Final - Juego de Cubos 2D (Actualizado 27/01/2026)

## 🎮 Descripción General del Proyecto

**Juego de Cubos 2D** es una aplicación React + TypeScript que implementa un juego de lógica con cubos en un tablero interactivo. El sistema permite seleccionar cubos disponibles y colocarlos en posiciones destino a través de dos tableros sincronizados (tablero principal y mini-tablero selector).

### Características Principales:
- ✅ 125 cubos pre-inicializados (C1-C125)
- ✅ Tablero 5×5 con profundidad máxima de 5
- ✅ Dos tableros destino sincronizados (Board principal + CubeSelector mini)
- ✅ Sistema de selección de cubo + posición destino unificado
- ✅ Diferenciación visual: cubos lógicos (azul semi-transparente) vs físicos (púrpura sólido)
- ✅ Interfaz responsive para desktop, tablet y mobile
- ✅ Estado global centralizado con Zustand

---

## 🏗️ Arquitectura del Proyecto

### 1. **Estructura de Capas**

#### Capa 1: Lógica del Juego (`src/game/rules.ts`)
- Validaciones de colocación: `canPlaceCube()`
- Validaciones de remoción: `canRemoveCube()`
- Detección de cubos en columnas: `getCubesInColumn()`
- Manejo de cubos enterrados: `getCubesAbove()`, `findValidTemporaryPositions()`

**Reglas clave:**
- Un cubo existe en una única posición (x, y, z)
- Altura válida: z=0 (base) u otro cubo debajo
- No se permiten cubos flotando

#### Capa 2: Estado Global (`src/store/gameStore.ts`)
- **Framework**: Zustand 4.4.0
- **Estado principal**:
  - `cubes`: Array de 125 cubos con propiedades {id, position, logical, physical}
  - `commands`: Cola de instrucciones pendientes {type, cubeId, position}
  - `boardSize`: {width: 5, height: 5, depth: 5}
- **Acciones**:
  - `initializeCubes()`: Crea 125 cubos con IDs C1-C125
  - `queuePlaceCommand()`: Encola comando PLACE
  - `queueRemoveCommand()`: Encola comando REMOVE
  - `executeAllCommands()`: Ejecuta todos los comandos pendientes
  - `clearCommands()`: Limpia la cola

#### Capa 3: UI en React (`src/components/`)
- `App.tsx`: Orquestador principal con estado `selectedCubeId`
- `Board.tsx`: Tablero principal destino (5×5)
- `CubeSelector.tsx`: Selector con lista de cubos + mini-tablero
- `CommandPanel.tsx`: Panel de comandos
- `StatusIndicator.tsx`: Indicador de estado
- `CubeBlock.tsx`: Componente individual de cubo (deprecated)

---

## 🔄 Flujo de Ejecución ACTUAL (Actualizado)

### Selección y Colocación Unificada:

```
1. Usuario selecciona cubo disponible (CubeSelector)
   ↓
2. setSelectedCubeId(cubo) → Estado global sincroniza AMBOS tableros
   ↓
3. AMBOS TABLEROS SE HABILITAN INMEDIATAMENTE:
   - Board: Muestra "Colocando: C123 - Click en celda destino"
   - CubeSelector: Muestra "Colocando: C123 - Click en celda destino"
   ↓
4. Usuario hace click en celda destino (en CUALQUIER tablero):
   - Board: Llama onCubeSelect(cubeId, position)
   - CubeSelector: Llama handleDestinationSelect(x, y)
   ↓
5. App.tsx ejecuta handleCubeSelect():
   - queuePlaceCommand(cubeId, position) → Cubo en cola
   - setSelectedCubeId(null) → Resetea ambos tableros
   ↓
6. Usuario presiona GO (CommandPanel):
   - executeAllCommands() → Cubo pasa a physical: true
   - Se renderiza en ambos tableros como púrpura sólido
```

---

## 📊 Componentes Sincronizados

### Board.tsx (Tablero Principal Destino)
**Props:**
```tsx
interface BoardProps {
  cubes: CubeType[];
  boardSize: { width: number; height: number; depth: number };
  selectedCubeId?: string | null;  // ← Sincronizado desde App
  onCubeSelect?: (cubeId: string, position: Position) => void;
  onCubeClick: (cubeId: string) => void;
}
```

**HTML IDs:**
```html
<div class="board" id="tablero-destino-principal">
  <!-- Título: "📊 Tablero Destino Principal" -->
  <table class="board-table" id="tabla-destino-principal">
    <!-- Tabla 5×5 del tablero -->
  </table>
</div>
```

**Comportamiento:**
- Solo funciona como tablero DESTINO
- Solo permite click cuando `selectedCubeId` es válido
- Cursor: `pointer` cuando hay cubo seleccionado, `default` sin selección
- Muestra dos mensajes:
  - Con cubo: "Colocando: **C123** - Click en celda destino" (fondo púrpura)
  - Sin cubo: "Selecciona un cubo en 'Cubos Disponibles' para ver el tablero" (fondo gris)

**CSS clases:**
- `.board-cell--physical`: Púrpura sólido (ejecutado)
- `.board-cell--logical`: Azul semi-transparente (pendiente)
- `.selection-info.placement-info`: Banner púrpura activo
- `.selection-info.empty-info`: Banner gris inactivo

### CubeSelector.tsx (Selector + Mini-tablero)
**Props:**
```tsx
interface CubeSelectorProps {
  cubes: CubeType[];
  boardSize: { width: number; height: number; depth: number };
  selectedCubeId?: string | null;        // ← Sincronizado desde App
  onCubeSelect: (cubeId, position) => void;
  onCubeButtonSelect: (cubeId: string) => void;  // ← Para seleccionar cubo
}
```

**HTML IDs:**
```html
<div class="cube-selector" id="selector-cubos">
  <!-- Selector principal -->
  
  <div class="cube-list" id="lista-cubos-disponibles">
    <!-- Lista scrollable de cubos disponibles -->
  </div>
  
  <div class="selector-section" id="tablero-final-selector">
    <!-- Sección del tablero final -->
    <table class="board-table mini" id="tabla-final-selector">
      <!-- Mini-tablero 5×5 -->
    </table>
  </div>
  
  <div class="selector-section stats-section" id="stats-cubos">
    <!-- Estadísticas: Activos, Total, Disponibles -->
  </div>
</div>
```

**Secciones:**
1. **Grid Info**: Muestra "Grilla: 5×5 | Altura máx: 5"
2. **Cubos Disponibles**: Grid scrollable (max-height: 200px) de botones
   - Filtra cubos: `!logical && !physical`
   - Click en botón: `onCubeButtonSelect()` → sincroniza App
   - Resaltado: Clase `.selected` cuando está seleccionado
3. **Tablero Final (Mini)**:
   - Mini-tablero 5×5 idéntico al Board
   - Mensaje dinámico (placement-info o empty-info)
   - Responde a `selectedCubeId` desde props
4. **Estadísticas**: Cubos Activos, Total, Disponibles

**CSS:**
- `.destination-info.placement-info`: Banner púrpura (cubo seleccionado)
- `.destination-info.empty-info`: Banner gris (sin selección)
- `.board-table.mini`: Mini-tablero responsive

---

## 🎯 Estado Global en App.tsx

```tsx
const App: React.FC = () => {
  const [selectedCubeId, setSelectedCubeId] = useState<string | null>(null);
  
  // Sincroniza automáticamente a:
  // 1. Board.tsx (prop selectedCubeId)
  // 2. CubeSelector.tsx (prop selectedCubeId)
  
  const handleCubeSelect = (cubeId: string, position: Position) => {
    queuePlaceCommand(cubeId, position);  // Encola en store
    setSelectedCubeId(null);               // Resetea ambos tableros
  };
```

---

## 🎨 Sistema de Colores

| Estado | Color | Clase CSS | Uso |
|--------|-------|-----------|-----|
| Cubo Lógico (Pendiente) | Azul Semi-Transparente | `.board-cell--logical` | Cubo en cola, no ejecutado |
| Cubo Físico (Ejecutado) | Púrpura Sólido | `.board-cell--physical` | Cubo ejecutado, visible |
| Cubo Seleccionado | Verde | `.board-cell--selected` | Destino confirmado (deprecated) |
| Banner Activo | Púrpura Gradiente | `.selection-info.placement-info` | "Colocando: C123..." |
| Banner Inactivo | Gris | `.selection-info.empty-info` | "Selecciona un cubo..." |

---

## 📱 Diseño Responsivo

### Breakpoints:
- **Desktop** (> 768px): Celdas 50×50px
- **Tablet** (768px - 480px): Celdas 40×40px
- **Mobile** (< 480px): Celdas 35×35px

### Layout:
```
┌─────────────────────────────────────┐
│         Juego de Cubos 2D           │
├─────────────────────────────────────┤
│  Board (Destino)  │  Selector Panel │
│      5×5 Grid     │  - Grid Info    │
│                   │  - Cubos Disp.  │
│                   │  - Mini-Tablero │
│                   │  - Stats        │
│                   │  - Command Panel│
└─────────────────────────────────────┘
```

---

## 🔐 Tipos TypeScript

### Position
```tsx
type Position = {
  x: number;  // 0-4
  y: number;  // 0-4
  z: number;  // 0-4 (altura/profundidad)
};
```

### Cube
```tsx
type Cube = {
  id: string;           // C1, C2, ..., C125
  position: Position;
  logical: boolean;     // En cola de comandos
  physical: boolean;    // Ejecutado, visible
};
```

### Command
```tsx
type Command = {
  type: 'PLACE' | 'REMOVE';
  cubeId: string;
  position: Position;
};
```

---

## 🚀 Comandos del Proyecto

```bash
# Instalación de dependencias
npm install

# Iniciar servidor de desarrollo (http://localhost:5173)
npm run dev

# Compilar para producción
npm run build

# Verificar tipos TypeScript
npm run type-check

# Linting
npm run lint
```

---

## 📋 Archivos Críticos

| Archivo | Propósito | Estado |
|---------|-----------|--------|
| `src/types/index.ts` | Definición de tipos (Position, Cube, Command) | ✅ Estable |
| `src/game/rules.ts` | Lógica de validación y reglas | ✅ Estable |
| `src/store/gameStore.ts` | Estado centralizado (Zustand) | ✅ Estable |
| `src/components/App.tsx` | Orquestador principal | ✅ Sincronizado |
| `src/components/Board.tsx` | Tablero principal destino | ✅ Finalizado |
| `src/components/CubeSelector.tsx` | Selector + mini-tablero | ✅ Finalizado |
| `src/components/CommandPanel.tsx` | Panel de comandos | ✅ Funcional |
| `src/components/StatusIndicator.tsx` | Indicador de estado | ✅ Funcional |
| `src/styles/board.css` | Estilos del tablero | ✅ Completo |
| `src/styles/cube-selector.css` | Estilos del selector | ✅ Completo |
| `src/styles/app.css` | Estilos generales | ✅ Responsive |

---

## 🔄 Flujo de Datos (Diagrama)

```
CubeSelector Buttons
    ↓ (onClick)
    └─→ onCubeButtonSelect(cubeId)
         ↓
         App.tsx: setSelectedCubeId(cubeId)
         ↓
         ┌─────────────────────────────────┐
         ├─→ Board.tsx (prop)              │
         │   └─→ renderCell() se habilita  │
         │                                  │
         └─→ CubeSelector.tsx (prop)       │
             └─→ renderMiniBoard() activo  │
         └─────────────────────────────────┘

Board Click / CubeSelector Mini Click
    ↓ (onClick en celda)
    └─→ onCubeSelect(cubeId, position)
         ↓
         App.tsx: handleCubeSelect()
         ├─→ gameStore.queuePlaceCommand()
         └─→ setSelectedCubeId(null) [Reset]

Click GO (CommandPanel)
    ↓
    gameStore.executeAllCommands()
    ├─→ cube.physical = true
    └─→ renderCell() muestra púrpura sólido
```

---

## 🛠️ Cambios Recientes (Iteración Final)

### v2.0 - Sincronización Completa (27/01/2026)

#### Cambios en Board.tsx:
- ✅ Props refactorizadas: `selectedCubeId` como parámetro externo
- ✅ Removido estado local `selectedCubeId` (ahora desde App.tsx)
- ✅ Solo funciona como tablero DESTINO
- ✅ Mensaje dinámico: placement-info vs empty-info
- ✅ Click solo activo cuando `selectedCubeId` válido
- ✅ Cursor visual indica si es clickeable

#### Cambios en CubeSelector.tsx:
- ✅ Removido `useState` para `selectedCubeId`
- ✅ Ahora recibe como prop: `selectedCubeId`
- ✅ Agregado: `onCubeButtonSelect` prop
- ✅ Mini-tablero sincronizado con Board
- ✅ Ambos responden INMEDIATAMENTE al cambio de cubo

#### Cambios en App.tsx:
- ✅ Centralizado `selectedCubeId` en estado de App
- ✅ Ambos componentes reciben misma prop
- ✅ `handleCubeSelect` resetea después de colocar
- ✅ Flujo sincronizado en ambos tableros

## 📐 Tabla Principal con Headers Numerados

El tablero principal (`#tabla-destino-principal`) incluye headers numerados para facilitar la identificación de posiciones:

### Estructura HTML:
```html
<table class="board-table" id="tabla-destino-principal">
  <thead>
    <tr class="board-header-row">
      <th class="board-header-cell corner-cell"></th>
      <!-- Números de columnas: 1, 2, 3, 4, 5 -->
      <th class="board-header-cell">1</th>
      <th class="board-header-cell">2</th>
      <th class="board-header-cell">3</th>
      <th class="board-header-cell">4</th>
      <th class="board-header-cell">5</th>
    </tr>
  </thead>
  <tbody>
    <!-- Filas con números de filas: 1, 2, 3, 4, 5 -->
    <tr class="board-row">
      <th class="board-header-cell row-header">1</th>
      <!-- Celdas de datos (5×5) -->
    </tr>
    <!-- ... más filas ... -->
  </tbody>
</table>
```

### Características:
- ✅ Fila header superior (columnas numeradas 1-5)
- ✅ Columna header lateral (filas numeradas 1-5)
- ✅ Celda esquina (sin número)
- ✅ Color gris claro (#d4d4d4)
- ✅ Responsive: Se ajusta en tablet y mobile
- ✅ No afecta funcionalidad: Solo visual

### Estilos:
- `.board-header-row`: Fila de encabezados (gris #d4d4d4)
- `.board-header-cell`: Celda de encabezado
- `.corner-cell`: Esquina superior izquierda (gris #c8c8c8)
- `.row-header`: Encabezado de fila (gris #c8c8c8)

### Responsive:
- **Desktop**: Headers 50×50px
- **Tablet**: Headers 40×40px
- **Mobile**: Headers 35×35px

---

Para facilitar la identificación y debugging, todos los componentes principales tienen IDs únicos:

### Tablero Principal Destino (Board.tsx)
```html
#tablero-destino-principal    → Div principal del tablero
#tabla-destino-principal      → Tabla HTML 5×5
```

### Selector de Cubos (CubeSelector.tsx)
```html
#selector-cubos               → Div principal del selector
#lista-cubos-disponibles      → Grid de cubos disponibles
#tablero-final-selector       → Sección del tablero final
#tabla-final-selector         → Tabla HTML mini 5×5
#stats-cubos                  → Sección de estadísticas
```

### Ejemplos de uso en DevTools:
```javascript
// Acceder al tablero principal
document.getElementById('tablero-destino-principal')

// Acceder a la tabla principal
document.getElementById('tabla-destino-principal')

// Acceder al mini-tablero del selector
document.getElementById('tabla-final-selector')

// Acceder a la lista de cubos disponibles
document.getElementById('lista-cubos-disponibles')

// Acceder a estadísticas
document.getElementById('stats-cubos')
```

---

### Selección Sincronizada
```tsx
// App.tsx
const [selectedCubeId, setSelectedCubeId] = useState<string | null>(null);

<Board selectedCubeId={selectedCubeId} />
<CubeSelector selectedCubeId={selectedCubeId} />
```

### Manejo de Destino
```tsx
// Ambos tableros
const handleDestinationClick = (x: number, y: number) => {
  if (!selectedCubeId) return;
  const z = getCubesInColumn(cubes, x, y).length;
  onCubeSelect(selectedCubeId, { x, y, z });
};
```

### Diferenciación Visual
```tsx
// renderCell
let className = 'board-cell';
if (isPhysical) className += ' board-cell--physical';  // Púrpura
else if (isLogical) className += ' board-cell--logical'; // Azul
```

---

## 📈 Próximas Características

- [ ] Animaciones de colocación (transiciones CSS)
- [ ] Historial de comandos (undo/redo)
- [ ] Tutorial interactivo
- [ ] Persistencia (localStorage)
- [ ] Multiplayer (turnos alternados)
- [ ] Validación de objetivos/puzzles
- [ ] Sonidos y efectos visuales

---

## 🐛 Problemas Resueltos

### ✅ Sincronización de Tableros
**Problema**: El tablero principal no respondía al primer click cuando se seleccionaba cubo en selector.
**Solución**: Refactorizar ambos componentes a recibir `selectedCubeId` desde App.tsx en lugar de mantener estado local.

### ✅ Respuesta Inmediata
**Problema**: Delays en la habilitación del tablero destino.
**Solución**: Usar prop-based state que se actualiza en tiempo real, sin delays de setTimeout.

### ✅ Unificación de Comportamiento
**Problema**: Board y CubeSelector tenían lógica diferente.
**Solución**: Extraer estado a App.tsx, ambos reciben mismos props, mismo comportamiento.

---

## 📞 Convenciones del Proyecto

- **Nombres de funciones**: `can*()` para validaciones, `get*()` para consultas, `handle*()` para eventos
- **Nombres de componentes**: PascalCase (Board, CubeSelector)
- **Props obligatorias**: No llevar `?` en interface
- **Props opcionales**: Llevar `?` (ej: `selectedCubeId?`)
- **Estado local**: Minimizado, preferir props
- **Cubos visibles**: Siempre tienen cubo "top" (físico o lógico)

---

## 🎓 Guía de Desarrollo

### Para agregar nueva validación:
1. Crear función `canX()` en `src/game/rules.ts`
2. Importar en `src/store/gameStore.ts`
3. Usar en `queuePlaceCommand()` o `queueRemoveCommand()`

### Para mejorar visualización:
1. Modificar CSS en `src/styles/`
2. Ajustar componentes React si necesario
3. Probar en todos los breakpoints

### Para sincronizar nuevo componente:
1. Pasar `selectedCubeId` como prop
2. Usar callback `onCubeSelect` para confirmar destino
3. No mantener estado local de selección

---

## 🔍 Estado Actual del Proyecto

**Versión**: 2.0 (Sincronización Completa)
**Fecha**: 27 de Enero de 2026
**Status**: ✅ FUNCIONAL Y ESTABLE

### Checklist Final:
- ✅ Arquitectura de 3 capas implementada
- ✅ 125 cubos inicializados
- ✅ Ambos tableros sincronizados
- ✅ Sistema de colores diferenciado
- ✅ Interfaz responsive
- ✅ TypeScript strict mode
- ✅ Zustand para estado global
- ✅ Vite dev server con HMR
- ✅ Sin errores de compilación
- ✅ Documentación actualizada

---

## 🔗 Referencias Relacionadas

- Documentación original: `/promnt.md`
- Instrucciones Copilot: `/.github/copilot-instructions.md`
- Checklist de desarrollo: `/DEVELOPER_CHECKLIST.md`

---

**Última Actualización**: 27/01/2026 - 14:30  
**Responsable**: GitHub Copilot  
**Versión del Documento**: 2.0
