# 🧩 Visualización: Cubo Rubik + Tajadas

## Vista General del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                    JUEGO DE CUBOS 3D                            │
└─────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────┐   ┌──────────────────────────┐
│   TABLA PRINCIPAL                │   │  PANEL DE DETALLES       │
│   (Cubo Rubik 5×5×5)             │   │  (Tajada Vertical)       │
│                                  │   │                          │
│   VISTA SUPERIOR (Nivel Z único) │   │  VISTA LATERAL           │
│                                  │   │  (Múltiples niveles Z)   │
│                                  │   │                          │
│       1    2    3    4    5      │   │  Y (Filas) Nv.0 Nv.1... │
│    ┌──┬──┬──┬──┬──┐             │   │  ┌──────┬───┬───┬───┐    │
│  1 │  │  │  │  │  │  ←─click    │   │  │ 0    │   │C1 │   │    │
│    ├──┼──┼──┼──┼──┤   col 3     │   │  ├──────┼───┼───┼───┤    │
│  2 │  │  │  │  │  │             │   │  │ 1    │C2 │   │   │    │
│    ├──┼──┼──┼──┼──┤             │   │  ├──────┼───┼───┼───┤    │
│  3 │  │  │  │  │  │             │   │  │ 2    │   │   │   │    │
│    ├──┼──┼──┼──┼──┤             │   │  ├──────┼───┼───┼───┤    │
│  4 │  │  │  │  │  │             │   │  │ 3    │   │C3 │   │    │
│    ├──┼──┼──┼──┼──┤             │   │  ├──────┼───┼───┼───┤    │
│  5 │  │  │  │  │  │             │   │  │ 4    │   │   │   │    │
│    └──┴──┴──┴──┴──┘             │   │  └──────┴───┴───┴───┘    │
│      ↑Filas (Y)                 │   │                          │
│   Columnas (X)                  │   │   ↑ Posición lateral     │
│   Muestra solo 1 nivel Z        │   │   → Niveles Z            │
│                                 │   │                          │
└──────────────────────────────────┘   └──────────────────────────┘
```

## Analógico al Cubo Rubik Real

```
┌─────────────────────────────────┐
│     CUBO RUBIK 3D REAL          │
│                                 │
│            ↑ Z (Altura)         │
│            │ Nivel 4            │
│            │ Nivel 3            │
│            │ Nivel 2            │
│            │ Nivel 1            │
│            └─ Nivel 0           │
│                                 │
│  X → Columnas (1-5)             │
│  Y ↙ Filas (1-5)                │
│                                 │
│  Si miras desde ARRIBA:         │
│  → Ves una tabla 5×5 (X,Y)      │
│  → Solo ves un nivel Z          │
│                                 │
│  Si cortas una REBANADA:        │
│  → Click columna = Tajada lat.  │
│     (ves todas las Y×Z)         │
│  → Click fila = Tajada front.   │
│     (ves todas las X×Z)         │
└─────────────────────────────────┘
```

## Flujo de Uso Práctico

```
1. Usuario abre aplicación
   ↓
   Ve tabla 5×5 (vista superior)
   Muestra cubos en un nivel Z específico
   
2. Usuario hace CLICK EN COLUMNA 3
   ↓
   Sistema crea una "tajada" vertical
   Mostrando: todas las filas (0-4) × todos los niveles (0-4)
   En esa columna X=2
   
   Tabla:
   ┌──────────────┬────────┬────────┬────────┬────────┬────────┐
   │ Y (Filas)    │ Nv. 0  │ Nv. 1  │ Nv. 2  │ Nv. 3  │ Nv. 4  │
   │              │ Nivel0 │ Nivel1 │ Nivel2 │ Nivel3 │ Nivel4 │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 0 (F)        │        │        │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 1 (F)        │ CUBE   │        │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 2 (F)        │        │ CUBE   │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 3 (F)        │        │        │        │ CUBE   │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 4 (F)        │        │        │        │        │        │
   └──────────────┴────────┴────────┴────────┴────────┴────────┘
   
   El usuario entiende:
   - "Estoy viendo una rebanada vertical en Columna 3"
   - "Los números a la izquierda (0-4) son Filas"
   - "Los números arriba (Nv.0 a Nv.4) son Niveles de altura"
   - "Aquí hay 4 cubos stacked"

3. Usuario cierra panel, hace CLICK EN FILA 2
   ↓
   Sistema crea otra "tajada" vertical
   Mostrando: todas las columnas (0-4) × todos los niveles (0-4)
   En esa fila Y=1
   
   Tabla:
   ┌──────────────┬────────┬────────┬────────┬────────┬────────┐
   │ X (Cols)     │ Nv. 0  │ Nv. 1  │ Nv. 2  │ Nv. 3  │ Nv. 4  │
   │              │ Nivel0 │ Nivel1 │ Nivel2 │ Nivel3 │ Nivel4 │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 0 (C)        │        │ CUBE   │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 1 (C)        │ CUBE   │        │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 2 (C)        │        │ CUBE   │        │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 3 (C)        │        │        │ CUBE   │        │        │
   ├──────────────┼────────┼────────┼────────┼────────┼────────┤
   │ 4 (C)        │        │        │        │        │        │
   └──────────────┴────────┴────────┴────────┴────────┴────────┘
   
   El usuario entiende:
   - "Estoy viendo una rebanada vertical en Fila 2"
   - "Los números a la izquierda (0-4) son Columnas"
   - "Los números arriba (Nv.0 a Nv.4) son Niveles de altura"
   - "Aquí hay 4 cubos distribuidos en diferentes alturas"
```

## Leyenda de Colores

```
┌─────────────────────────────────────────────────────────┐
│  TABLA PRINCIPAL (tabla-destino-principal)              │
├─────────────────────────────────────────────────────────┤
│ Gris (#d4d4d4)    = Headers (números de filas/columnas)│
│ Blanco            = Celda vacía (sin cubo)             │
│ Púrpura (#667eea) = Cubo físico (ejecutado, sólido)    │
│ Púrpura semitrans = Cubo lógico (pendiente, opacity)   │
└─────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────┐
│  PANEL DE DETALLES (layer-details-modal)               │
├──────────────────────────────────────────────────────────┤
│ Gris (#d4d4d4)    = Headers (números, etiquetas)       │
│ Azul (#667eea)    = Números grandes (0-4, Nv.)        │
│ Gris              = Etiquetas pequeñas (F/C, labels)   │
│ Gris claro        = Celda vacía (sin cubo)             │
│ Púrpura (#667eea) = Cubo (con ID en monospace)         │
│ Blanco            = Fondo de tabla                     │
└──────────────────────────────────────────────────────────┘
```

## Conceptos Clave Explicados

### 📊 "tabla-destino-principal" = Cubo Rubik Completo
- Representa el **Cubo 3D entero** (5×5×5)
- Muestra una **vista superior** (mirando desde arriba)
- Solo es visible **1 nivel Z** a la vez
- Si haces scroll o cambias nivel, cambia qué Z se muestra
- Grid: 5 filas × 5 columnas (X,Y)

### 🔍 Panel de Detalles = Rebanada/Tajada del Cubo
- Es como **cortar el cubo con un cuchillo**
- Puede ser **vertical** (columna) o **vertical** (fila)
- Muestra **múltiples niveles Z** (toda la altura)
- Grid: 5 filas × 5 columnas (Y×Z o X×Z)

### 🎯 Numeración de Niveles (Nv.)
- "Nv. 0" = Nivel inferior (altura Z=0)
- "Nv. 1" = Segundo nivel (altura Z=1)
- "Nv. 2" = Tercero (altura Z=2)
- "Nv. 3" = Cuarto (altura Z=3)
- "Nv. 4" = Techo (altura Z=4)

### 📍 Etiquetas de Posición
- **F** = Fila (posición en eje Y)
- **C** = Columna (posición en eje X)
- **Y (Filas)** = Header cuando ves columna
- **X (Cols)** = Header cuando ves fila

---

**Conclusión:** Ahora la interfaz es completamente intuitiva. El usuario entiende que está viendo un cubo 3D desde diferentes ángulos! 🧩✨
