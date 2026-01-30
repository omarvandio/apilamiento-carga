# 🎮 Visualizador 3D Rubik - Nueva Característica

## 📋 Descripción

Se agregó un **visualizador 3D tipo Rubik** que permite:
- Ver el cubo completo en 3D con perspectiva
- Rotar interactivamente con botones (arriba, abajo, izquierda, derecha)
- Identificar cubos ocupados vs vacíos
- Ver IDs de cubos colocados
- Reset a vista inicial

---

## 🎯 Características

### 1. **Visualización 3D**
- Cubo de 5×5×5 (configurable según boardSize)
- Cubos ocupados en **púrpura degradado** con ID visible
- Cubos vacíos en **gris transparente**
- Efectos de sombra y hover interactivo
- Perspectiva 3D realista (perspective: 1200px)

### 2. **Controles con Mouse** 🖱️
```
Arrastra el cubo en cualquier dirección:
  - Arrastrar horizontalmente (←→) → Rota en eje Y
  - Arrastrar verticalmente (↑↓) → Rota en eje X
  
Cursor cambia:
  - 🤚 Grab = puedes arrastar
  - ✋ Grabbing = estás arrastrando
  
Reset = Vuelve a la vista inicial (-20°, -30°)
```

**Movimiento suave:**
- Sensibilidad: 0.5 píxel por grado
- Actualización en tiempo real mientras arrastras
- Sin lag ni saltos

### 3. **Información en Vivo**
- Dimensiones del cubo: `5×5×5`
- Cubos ocupados vs total
- Leyenda de colores

---

## 🏗️ Estructura Técnica

### Archivo: `src/components/Cube3DViewer.tsx`

**Props:**
```typescript
interface Cube3DViewerProps {
  cubes: CubeType[];          // Array de cubos del juego
  boardSize: {                // Dimensiones del tablero
    width: number;
    height: number;
    depth: number;
  };
}
```

**Estado Interno:**
```typescript
type RotationState = {
  rotateX: number;  // Rotación en eje X (-180 a 180)
  rotateY: number;  // Rotación en eje Y (-180 a 180)
};
```

### Archivo: `src/styles/cube3d.css`

**Clases principales:**
- `.cube3d-container` - Contenedor principal
- `.cube3d-controls` - Panel de controles
- `.cube3d-stage` - Escena 3D con perspectiva
- `.cube3d-scene` - Objeto 3D rotable
- `.cube-unit` - Unidad individual del cubo
- `.cube-unit--filled` - Cubo ocupado
- `.cube-unit--empty` - Cubo vacío

### Integración en `App.tsx`

```tsx
import Cube3DViewer from './Cube3DViewer';

// Dentro de <section className="board-section">
<Cube3DViewer cubes={cubes} boardSize={boardSize} />
```

---

## 🎨 Visualización

### Vista Frontal Inicial
```
        [Cubo 3D con algunos cubos ocupados]
        
      Controles de rotación
      ↑ ← Reset →
      ↓
      
  Dimensiones: 5×5×5
  Cubos ocupados: X / 125
```

### Información Sincronizada
- Obtiene datos directamente de `cubes` (state global)
- Solo muestra cubos con `physical = true`
- Busca posición (x, y, z) en mapa para rapidez O(1)
- Se actualiza automáticamente al cambiar cubos

---

## 🔧 Cómo Funciona

### 1. Generación de Cubos
```typescript
for (let x = 0; x < boardSize.width; x++) {
  for (let y = 0; y < boardSize.height; y++) {
    for (let z = 0; z < boardSize.depth; z++) {
      // Calcular posición 3D
      const posX = (x - boardSize.width / 2) * 50 + 25;
      const posY = (boardSize.height / 2 - y) * 50 - 25;
      const posZ = (z - boardSize.depth / 2) * 50 + 25;
      
      // Renderizar cubo en esa posición
    }
  }
}
```

### 2. Sistema de Rotación
```typescript
<div 
  className="cube3d-scene"
  style={{
    transform: `rotateX(${rotation.rotateX}deg) rotateY(${rotation.rotateY}deg)`,
  }}
>
```
- CSS `transform-style: preserve-3d` mantiene perspectiva
- **Mouse Down:** Captura posición inicial
- **Mouse Move:** Calcula delta (cambio) y rota
- **Mouse Up / Leave:** Detiene el arrastre

**Fórmula de rotación:**
```typescript
const deltaX = e.clientX - mouseState.startX;  // Movimiento horizontal
const deltaY = e.clientY - mouseState.startY;  // Movimiento vertical

setRotation(prev => ({
  rotateX: prev.rotateX - deltaY * 0.5,      // Vertical rota X
  rotateY: prev.rotateY + deltaX * 0.5,      // Horizontal rota Y
}));
```

### 3. Búsqueda de Cubos
```typescript
const cubeMap = new Map(
  cubes
    .filter(c => c.physical)  // Solo cubos colocados
    .map(c => [`${c.position.x},${c.position.y},${c.position.z}`, c])
);

// Búsqueda O(1)
const cube = cubeMap.get(`${x},${y},${z}`);
```

---

## 📊 Estilos Clave

### Cubos Ocupados
```css
.cube-unit--filled {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 0 10px rgba(102, 126, 234, 0.4);
}

.cube-unit--filled:hover {
  box-shadow: 0 0 20px rgba(102, 126, 234, 0.8);
  transform: scale(1.1);
}
```

### Cubos Vacíos
```css
.cube-unit--empty {
  background: rgba(200, 200, 200, 0.2);
  opacity: 0.4;
}

.cube-unit--empty:hover {
  opacity: 0.7;
}
```

### Escena 3D
```css
.cube3d-stage {
  perspective: 1200px;
  height: 400px;
  background: linear-gradient(135deg, #e8e8ff 0%, #fff0e8 100%);
}

.cube3d-scene {
  transform-style: preserve-3d;
  transition: transform 0.3s ease;
}
```

---

## 🚀 Uso

### Visualización Automática
El componente se renderiza automáticamente debajo de la tabla `tabla-destino-principal`:

```
[tabla-destino-principal]
  ↓
[Cube3DViewer]
  ↓
[CommandPanel y otras secciones]
```

### Interacción con Mouse
1. **Rotar:** Arrastra en cualquier dirección dentro del cubo
2. **Ver detalles:** Hover sobre cubos (muestra tooltip con posición)
3. **Reset:** Click en botón "Reset Vista"
4. **Actualización:** Automática cuando se colocan/removen cubos

**Controles intuitivos:**
- 🖱️ Drag horizontal (←→) rota el cubo
- 🖱️ Drag vertical (↑↓) rota el cubo
- ⟲ Reset: Vuelve a vista inicial
- Cursor cambia a "grab" / "grabbing" para feedback visual

---

## 📱 Responsive Design

- **Desktop (>768px):** Altura 400px, cubos 48px
- **Tablet (768px-480px):** Altura 300px, cubos 32px
- **Mobile (<480px):** Altura 250px, cubos 24px

---

## 🔄 Sincronización con tabla-destino-principal

### Flujo de Datos
```
gameStore (cubes global)
    ↓
tabla-destino-principal (2D view)
    ↓
Cube3DViewer (3D view)
```

**Ambas vistas comparten:**
- Los mismos `cubes` del estado global
- El mismo `boardSize`
- Actualizaciones sincronizadas en tiempo real

---

## 🎯 Próximas Mejoras (Opcionales)

- [x] Drag & drop para rotar ✅ **COMPLETADO**
- [ ] Zoom con rueda del mouse
- [ ] Animación al colocar/remover cubos
- [ ] Mostrar planos (X, Y, Z) separados
- [ ] Modo "explosionado" (cubos separados)
- [ ] Estadísticas por nivel/columna
- [ ] Export como imagen 3D
- [ ] Modo de vista múltiple (4 vistas simultáneas)

---

## ✅ Build Status

```
✓ 57 modules transformed
✓ CSS: 17.42 kB (gzip: 3.63 kB)
✓ JS: 162.49 kB (gzip: 51.70 kB)
✓ Built in 1.30s
```

---

**Feature Status:** ✅ **COMPLETADO Y FUNCIONAL**

Nueva visualización 3D lista para usar. Agrega valor visual y facilita entender la estructura 3D del cubo. 🎮✨
