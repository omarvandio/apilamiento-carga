# Copilot Instructions - Juego de Cubos

## 🎮 Descripción del proyecto

Este es un **juego de lógica 3D** con React + TypeScript donde cubos se apilan en un tablero lógico. El sistema valida colocaciones y remociones con **dos fases: lógica y física**, ejecutadas únicamente con el botón GO.

## 🏗️ Arquitectura de tres capas

### 1. **Lógica del juego** (`src/game/rules.ts`)
- Validaciones estrictas: `canPlaceCube()`, `canRemoveCube()`
- Detección de cubos enterrados: `getCubesAbove()`, `findValidTemporaryPositions()`
- Manejo de columnas: `getCubesInColumn()`, `getTopCubeInColumn()`

**Reglas clave:**
- Un cubo solo existe en una posición (x, y, z)
- Altura válida: z=0 (base) u otro cubo debajo
- Si un cubo tiene cubos encima, estos se reubican antes de removerlo
- No se permiten cubos flotando

### 2. **Estado global** (`src/store/gameStore.ts`)
- **Zustand** para gestión centralizada
- Dos arrays clave:
  - `cubes`: Almacena estado lógico + físico de cada cubo
  - `commands`: Cola de instrucciones pendientes
- **Acciones atómicas:** `queuePlaceCommand()`, `queueRemoveCommand()`, `executeAllCommands()`

### 3. **UI en React** (`src/components/`)
- `Board.tsx`: Renderiza 5×5 columnas de cubos
- `CommandPanel.tsx`: Entrada de instrucciones (PLACE/REMOVE)
- `StatusIndicator.tsx`: Contador de cubos y comandos
- `App.tsx`: Orquestador principal

## 🔄 Flujo de ejecución

```
Usuario input (CommandPanel)
    ↓
Validación (rules.ts)
    ↓
Cubo lógico creado (store)
    ↓
Click GO
    ↓
executeAllCommands() en Zustand
    ↓
Cubos físicos visibles (React re-render)
```

## 📝 Patrones clave

### Validación antes de encolar
```typescript
const error = canPlaceCube(cubes, position, boardSize);
if (error) return false; // Prevenir comando inválido
```

### Manejo de cubos enterrados
```typescript
const cubesAbove = getCubesAbove(cubes, position);
if (cubesAbove.length > 0) {
  // Buscar posiciones temporales
  const tempPos = findValidTemporaryPositions(...);
  // Actualizar mapeo
}
```

### Separación lógica/física
```typescript
cube.logical = true;  // En cola de comandos
cube.physical = false; // No renderizado aún
// Al presionar GO:
cube.physical = true; // Ahora visible
```

## 🚀 Flujos de desarrollo comunes

### Agregar nueva validación
1. Editar `src/game/rules.ts` con nueva función `canX()`
2. Importar en `src/store/gameStore.ts`
3. Usar en `queuePlaceCommand()` o `queueRemoveCommand()`

### Agregar nuevo comando
1. Añadir tipo a `Command` en `src/types/index.ts`
2. Implementar lógica en `src/game/rules.ts`
3. Manejar en `executeAllCommands()` (store)
4. UI en `CommandPanel.tsx`

### Mejorar visualización
1. Modificar CSS en `src/styles/`
2. Ajustar componentes en `src/components/`
3. Probar responsividad (grid 1fr 400px → stack en móvil)

## ⚡ Comandos útiles

```bash
npm install        # Primero si no instalaste deps
npm run dev        # Servidor de desarrollo (Vite)
npm run build      # Compilar producción
npm run lint       # Verificar TypeScript
npm run type-check # Validar tipos sin emitir
```

## 🎯 Archivos críticos para entender

| Archivo | Propósito |
|---------|-----------|
| `src/types/index.ts` | Definición de tipos (`Cube`, `Command`, `Position`) |
| `src/game/rules.ts` | Toda lógica de validación y reglas |
| `src/store/gameStore.ts` | Estado centralizado (Zustand) |
| `src/components/App.tsx` | Orquestación principal |
| `src/components/Board.tsx` | Renderizado del tablero (5×5 columnas) |

## 💡 Convenciones del proyecto

- **Nombres de funciones**: `canX()` para validaciones, `getX()` para consultas
- **Cubos lógicos**: Semi-transparentes (opacity 0.5) hasta GO
- **Posiciones**: Siempre objeto `{ x, y, z }` (nunca string)
- **Errores**: Retornar `string | null` (null = éxito)
- **Estado**: Mutaciones solo en Zustand, nunca en componentes

## 🐛 Debugging frecuente

**Cubo aparece pero no se stacked correctamente:**
- Verificar `getCubesInColumn()` está ordenando por z
- Validar que `position.z` coincide con altura real

**GO no ejecuta comandos:**
- Revisar `executeAllCommands()` en store
- Chequear que `cube.physical = true` está siendo seteado

**Cubo flotando después de remover:**
- Validar `canRemoveCube()` y `getCubesAbove()` funcionan
- Verificar `findValidTemporaryPositions()` encuentra slots

## 🔮 Extensiones futuras

- **Animaciones**: Transiciones CSS al ejecutar GO
- **Historial**: Guardar/reproducir secuencias de comandos
- **Tutorial**: Modo paso a paso para niños
- **Persistencia**: localStorage para guardar tablero
- **Multiplayer**: Turnos alternados

---

**Última actualización:** 27/01/2026
