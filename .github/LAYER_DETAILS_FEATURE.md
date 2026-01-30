# 🆕 Feature: Layer Details Modal (Detalles de Niveles)

## Descripción

Ahora puedes hacer **click en los headers** (números de columnas y filas) de la tabla principal para ver todos los cubos en esa columna/fila organizados por nivel (Z).

## 📋 Cómo Funciona

### En el Tablero Principal:
```
┌─────┬─┬─┬─┬─┬─┐
│     │1│2│3│4│5│  ← Click aquí (headers de columnas)
├─────┼─┼─┼─┼─┼─┤
│ 1   │ │ │ │ │ │
│ 2   │ │ │ │ │ │  ← Click aquí (headers de filas)
│ 3   │ │ │ │ │ │
│ 4   │ │ │ │ │ │
│ 5   │ │ │ │ │ │
└─────┴─┴─┴─┴─┴─┘
```

### Al hacer click:
1. Se abre un modal mostrando todos los cubos en esa columna/fila
2. Los cubos se organizan por nivel (Z):
   - **Z=0**: Base del tablero
   - **Z=1**: Sobre un cubo
   - **Z=2**: Sobre dos cubos, etc.

### Modal de Detalles:
```
╔═══════════════════════════════╗
║ Detalles - Columna 3        ✕║
╠═════════╤═════════════════════╣
║  Nivel  │    Cubo ID          ║
╠═════════╪═════════════════════╣
║    0    │      C45            ║
║    1    │      C12            ║
║    2    │      C89            ║
╚═════════╧═════════════════════╝
```

## 🎨 Estilos Visuales

### Headers Interactivos:
- **Default**: Gris claro (#d4d4d4)
- **Hover**: Gris más oscuro (#c0c0c0) con efecto de zoom
- **Click**: Se presiona ligeramente (scale 0.98)
- **Tooltip**: "Click para ver niveles de [columna/fila] X"

### Modal:
- **Fondo**: Overlay semi-transparente (rgba(0,0,0,0.5))
- **Panel**: Fondo blanco con bordes redondeados
- **Header**: Gradiente púrpura (#667eea → #764ba2)
- **Animación**: Fade-in del fondo + slide-up del panel
- **Tabla**:
  - Nivel: Fondo azul claro con texto púrpura
  - Cubo ID: Monospace, texto púrpura
  - Filas: Efecto hover con fondo azul muy claro

### Cerrar Modal:
- Click en botón ✕ (esquina superior derecha)
- Click fuera del modal (en el overlay)

## 🔧 Cambios Técnicos

### En `src/components/Board.tsx`:
```tsx
// Nuevo estado para controlar el modal
const [layerDetails, setLayerDetails] = useState<LayerDetails>(null);

// Nueva interfaz
type LayerDetails = {
  type: 'column' | 'row';
  index: number;
  cubes: Array<{ cubeId: string; z: number }>;
} | null;

// Nuevas funciones
const handleColumnHeaderClick = (x: number) => {...}
const handleRowHeaderClick = (y: number) => {...}
```

### En los Headers HTML:
```tsx
<th 
  className="board-header-cell board-header-clickable"
  onClick={() => handleColumnHeaderClick(x)}
  title={`Click para ver niveles de columna ${x + 1}`}
>
  {x + 1}
</th>
```

### En `src/styles/board.css`:
- `.board-header-clickable`: Cursor pointer + hover effects
- `.layer-details-modal`: Overlay fixed con z-index 1000
- `.layer-details-content`: Panel con animación
- `.layer-details-header`: Encabezado con botón cerrar
- `.layer-details-table`: Tabla con estilos responsivos
- `.level-cell` y `.cube-id-cell`: Estilos especiales para celdas

## 📱 Responsive

El modal se adapta a todos los tamaños:
- **Desktop** (>768px): Ancho máximo 400px
- **Tablet** (768px-480px): Ancho 90vw, ajuste de fuentes
- **Mobile** (<480px): Ancho 95vw, fuentes más pequeñas

## 🎯 Casos de Uso

1. **Inspeccionar Columna**: Saber exactamente qué cubos hay en una columna y a qué altura
2. **Inspeccionar Fila**: Verificar la composición vertical de una fila
3. **Debug**: Verificar que los cubos están en los niveles correctos
4. **Validación**: Comprobar el estado del tablero sin colocar más cubos

## ✅ Funcionalidad

- ✅ Click en headers de columna (números 1-5 superiores)
- ✅ Click en headers de fila (números 1-5 laterales)
- ✅ Modal muestra cubos ordenados por nivel Z
- ✅ Botón ✕ para cerrar
- ✅ Click en overlay para cerrar
- ✅ Animaciones smooth (fade-in + slide-up)
- ✅ Responsivo en desktop, tablet y mobile
- ✅ Mensajes "Sin cubos en esta columna/fila" cuando está vacía

## 🚀 Próximos Pasos

Posibles mejoras futuras:
- Filtrar por tipo de cubo (lógico/físico)
- Botón para seleccionar un cubo del modal
- Expandir para ver coordenadas completas (x, y, z)
- Historial de cambios por nivel
