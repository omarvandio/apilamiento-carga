# 🚀 Quick Start - Juego de Cubos

## 📥 Instalación Rápida

### 1. Instalar dependencias (primera vez)
```powershell
cd "c:\Users\opacoticona\Downloads\Nueva carpeta (27)"
npm install
```

### 2. Iniciar servidor de desarrollo
```powershell
npm run dev
```

Esto abrirá: **http://localhost:5173**

---

## 🎮 Cómo Jugar

### Opción A: Interfaz Visual
1. Abre la aplicación en el navegador (después de `npm run dev`)
2. Ve al **Panel de Comandos** en la derecha
3. Selecciona tipo: **PLACE** (colocar) o **REMOVE** (remover)
4. Ingresa:
   - **Cube ID**: Nombre del cubo (ej: "cuboA")
   - **X, Y, Z**: Coordenadas (0-4 en cada eje)
5. Haz click en **"Agregar Comando"**
6. Repite los pasos 3-5 para más comandos
7. Haz click en **"▶ GO (Ejecutar)"** para ejecutar todos

### Opción B: Código (Para Desarrolladores)
```bash
# Abre la consola del navegador (F12)
# Copia y pega:

import { useGameStore } from './store/gameStore';

const store = useGameStore.getState();

// Colocar un cubo
store.queuePlaceCommand('A', { x: 0, y: 0, z: 0 });
store.queuePlaceCommand('B', { x: 0, y: 0, z: 1 });

// Remover un cubo (automáticamente reubica los de arriba)
store.queueRemoveCommand('A', { x: 0, y: 0, z: 0 });

// Ejecutar todo
store.executeAllCommands();

// Ver estado
console.log(store.cubes);
```

---

## 🔨 Comandos Disponibles

```bash
npm run dev              # 🚀 Servidor de desarrollo (puertos 5173+)
npm run build            # 📦 Compilar para producción
npm run preview          # 👁️  Ver build compilado
npm run type-check       # ✅ Verificar tipos TypeScript
npm run lint             # 🔍 Linting de código
```

---

## 📁 Estructura Mínima para Entender

```
src/
├── types/index.ts       ← Tipos (Cube, Command, Position)
├── game/rules.ts        ← Validaciones (canPlaceCube, etc)
├── store/gameStore.ts   ← Estado con Zustand
├── components/
│   ├── App.tsx          ← Componente principal
│   ├── Board.tsx        ← Tablero visual
│   └── CommandPanel.tsx ← Entrada de comandos
└── main.tsx             ← Punto de entrada
```

---

## 🎯 Primeros Pasos

### ¿Quiero entender el proyecto?
1. Leer `README.md` (descripción completa)
2. Leer `.github/copilot-instructions.md` (arquitectura)
3. Ver ejemplos en `src/examples.ts`

### ¿Quiero comenzar a código?
1. Revisar `DEVELOPER_CHECKLIST.md`
2. Editar archivo en `src/`
3. Cambios se reflejan en `npm run dev` automáticamente

### ¿Tengo error?
1. Ver error en consola (F12 en navegador)
2. Ejecutar `npm run type-check`
3. Consultar `DEVELOPER_CHECKLIST.md` sección "Debugging Común"

---

## 💡 Tips Útiles

### 🔥 Hot Reload
Los cambios se reflejan automáticamente mientras `npm run dev` corre.

### 🎨 React DevTools
Instala extensión "React Developer Tools" en Chrome/Edge para inspeccionar componentes.

### 🐛 DevTools Zustand
Abre la consola del navegador y usa:
```javascript
useGameStore.getState()  // Ver estado actual
useGameStore.subscribe(state => console.log(state)) // Escuchar cambios
```

### ⚡ TypeScript
Si ves errores rojos en VSCode:
```bash
npm run type-check
```

---

## 🎮 Ejemplos Rápidos

### Ejemplo 1: Apilamiento Simple
```
PLACE cubeA @ (0, 0, 0)   ← Coloca en base
PLACE cubeB @ (0, 0, 1)   ← Apila encima
Presionar GO
```

### Ejemplo 2: Reubicación Automática
```
PLACE A @ (0, 0, 0)       ← Base
PLACE B @ (0, 0, 1)       ← Arriba
PLACE C @ (0, 0, 2)       ← Más arriba
REMOVE A @ (0, 0, 0)      ← ¡Sistema mueve B y C!
Presionar GO
```

### Ejemplo 3: Múltiples Columnas
```
PLACE A @ (0, 0, 0)
PLACE B @ (1, 0, 0)       ← Columna diferente
PLACE C @ (0, 0, 1)       ← Arriba de A
REMOVE A @ (0, 0, 0)      ← C se mueve a (1, 0, 1)
Presionar GO
```

---

## ❌ Operaciones Bloqueadas

Estas operaciones **serán rechazadas**:

❌ Cubo flotando
```
PLACE cubeA @ (0, 0, 5)  ← No hay nada debajo
```

❌ Posición fuera del tablero
```
PLACE cubeA @ (10, 10, 0)  ← Fuera del rango 0-4
```

❌ Remover cubo inexistente
```
REMOVE phantom @ (0, 0, 0)  ← No existe
```

❌ Duplicados
```
PLACE A @ (0, 0, 0)
PLACE A @ (0, 0, 0)  ← Ya existe
```

---

## 🆘 Troubleshooting

### "npm: No se reconoce el comando"
→ Instala Node.js desde https://nodejs.org/

### "localhost:5173 no responde"
```bash
# Cancela el proceso actual (Ctrl+C)
npm run dev  # Inicia de nuevo
```

### "Tipos rojos en VSCode"
```bash
npm install
npm run type-check
```

### "Página en blanco"
1. Abre F12 → Consola
2. Busca errores rojo en consola
3. Revisa que `npm run dev` dice "Local: http://localhost:5173"

---

## 📚 Documentación Completa

| Archivo | Propósito |
|---------|-----------|
| `README.md` | Descripción del juego |
| `.github/copilot-instructions.md` | Guía para agentes IA |
| `PROJECT_SUMMARY.md` | Resumen de lo creado |
| `DEVELOPER_CHECKLIST.md` | Checklist detallado |
| `SETUP.md` | Configuración del proyecto |

---

## 🎬 En Acción (Ejemplo Completo)

```powershell
# 1. Navega al directorio
cd "c:\Users\opacoticona\Downloads\Nueva carpeta (27)"

# 2. Instala (solo la primera vez)
npm install

# 3. Inicia servidor
npm run dev

# 4. Abre navegador → http://localhost:5173

# 5. Usa la interfaz para:
#    - Hacer click en selecciona tipo (PLACE)
#    - Ingresa cubo "A" y posición (0,0,0)
#    - Click "Agregar Comando"
#    - Click "GO (Ejecutar)"
#    - ¡Ves el cubo aparecer en el tablero!
```

---

## ✨ Lo Siguiente

- [ ] `npm run dev` funciona
- [ ] Puedes ver la UI en http://localhost:5173
- [ ] Puedes colocar y remover cubos
- [ ] Entiendes cómo funciona el flujo

**Entonces:**
1. Lee `README.md` para entender mejor
2. Explora `src/` para ver código
3. Modifica algo pequeño para aprender
4. Abre Devtools (F12) para debuggear

---

**¡Feliz desarrollo!** 🚀

Última actualización: 27/01/2026
