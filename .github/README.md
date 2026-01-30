# 🧊 Juego de Cubos - React + TypeScript

Un juego interactivo de lógica con cubos apilados en 3D, construido con React y TypeScript.

## 🎯 Descripción

Este proyecto implementa un juego de lógica donde los cubos se apilan en un tablero 3D lógico. El jugador envía instrucciones de colocación y retiro, que se validan y ejecutan únicamente cuando presiona el botón **GO**.

## 🧩 Características principales

### ✅ Lógica del juego
- **Dos fases de ejecución**: Lógica → Física
  - **Lógica**: El cubo se registra en el estado del juego
  - **Física**: Al presionar GO, el cubo se visualiza en pantalla

- **Validaciones estrictas**:
  - Un cubo solo puede colocarse en una posición válida (base o sobre otro cubo)
  - No puede existir un cubo flotando
  - Los cubos enterrados se reubican automáticamente al ser removidos

- **Gestión inteligente de dependencias**:
  - Detección de cubos que están encima de un bloque objetivo
  - Búsqueda automática de posiciones válidas temporales
  - Movimiento cascada para liberar un cubo enterrado

### 🎨 Interfaz de usuario
- **Tablero visual**: Representación en columnas de cubos
- **Panel de comandos**: Entrada de instrucciones con validación
- **Indicadores visuales**:
  - Cubos lógicos (transparentes/punteados)
  - Cubos físicos (completamente visibles)
- **Estado en tiempo real**: Contador de cubos y comandos pendientes

### ⚙️ Arquitectura técnica
- **React 18** con TypeScript
- **Zustand** para gestión de estado global
- **Vite** como bundler
- **CSS Modules** para estilos componentizados

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes React
│   ├── App.tsx         # Componente principal
│   ├── Board.tsx       # Tablero visual
│   ├── CubeBlock.tsx   # Cubo individual
│   ├── CommandPanel.tsx # Panel de comandos
│   └── StatusIndicator.tsx # Estado del juego
├── game/               # Lógica del juego
│   └── rules.ts        # Validaciones y reglas
├── store/              # Estado global
│   └── gameStore.ts    # Store de Zustand
├── types/              # Definiciones TypeScript
│   └── index.ts        # Tipos principales
├── styles/             # Estilos CSS
│   ├── app.css
│   ├── board.css
│   ├── cube.css
│   ├── command-panel.css
│   └── status.css
└── main.tsx            # Punto de entrada
```

## 🚀 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm build
```

## 📖 Cómo jugar

1. **Agregar comando**: Usa el panel de comandos para:
   - Seleccionar tipo: PLACE (colocar) o REMOVE (remover)
   - Indicar el ID del cubo
   - Especificar la posición (x, y, z)

2. **Validación**: El sistema valida automáticamente:
   - ¿Es una posición válida?
   - ¿Hay flotamiento?
   - ¿Hay cubos enterrados?

3. **Ejecutar**: Presiona el botón **GO** para ejecutar todos los comandos
   - Los cubos lógicos se convierten en físicos
   - Se animan visualmente en el tablero

## 🎮 Ejemplo de uso

```
PLACE cubeA @ (1, 2, 0)  // Primer cubo en esa columna
PLACE cubeB @ (1, 2, 1)  // Sobre cubeA
REMOVE cubeA @ (1, 2, 0) // cubeB se mueve automáticamente
```

## 🔧 Desarrollo

### Tipos principales (`src/types/index.ts`)
- `Cube`: Representa un cubo con posición y estado
- `Command`: Instrucción a ejecutar
- `Position`: Coordenada (x, y, z)

### Reglas (`src/game/rules.ts`)
Funciones de validación:
- `canPlaceCube()`: Valida colocación
- `canRemoveCube()`: Valida retiro
- `getCubesAbove()`: Obtiene cubos dependientes
- `findValidTemporaryPositions()`: Encuentra posiciones para reubicar

### Store (`src/store/gameStore.ts`)
Acciones principales:
- `queuePlaceCommand()`: Encola comando de colocación
- `queueRemoveCommand()`: Encola comando de retiro
- `executeAllCommands()`: Ejecuta física
- `clearCommands()`: Limpia cola

## 🧪 Testing

Casos de prueba importantes:
1. ✓ Colocar cubo en posición vacía
2. ✓ Colocar cubo sobre otro
3. ✓ Prevenir cubo flotando
4. ✓ Remover cubo libre
5. ✓ Remover cubo enterrado (auto-reubicación)
6. ✓ Prevenir posiciones inválidas

## 🎨 Personalización

### Cambiar tamaño del tablero
En `src/store/gameStore.ts`:
```typescript
boardSize: { width: 5, height: 5, depth: 5 }
```

### Temas y colores
Los estilos CSS pueden personalizarse en `src/styles/`:
- Gradientes: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Colores primarios: `#667eea`, `#764ba2`

## 📚 Conceptos avanzados

### Detección de cubos enterrados
Cuando intentas remover un cubo con otros encima:
1. Sistema detecta cubos dependientes
2. Busca posiciones válidas en otras columnas
3. Los mueve automáticamente
4. Libera el cubo objetivo

### Command Queue
Los comandos se encolan y ejecutan atómicamente:
- Todos fallan si hay un error
- O todos se ejecutan con GO
- Se guarda el historial completo

## 🐛 Debugging

Habilita logs en la consola:
```typescript
console.log('Cubos:', cubes);
console.log('Comandos:', commands);
console.log('Error:', getCommandError(command));
```

## 📝 Licencia

Libre para uso educativo

## 👨‍💻 Autor

Desarrollado como proyecto React avanzado con TypeScript
