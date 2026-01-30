# Mejora: Numeración de Niveles en Panel de Detalles

## 📊 Estructura Visual - Cubo Rubik + Tajada

### Tabla Principal (`tabla-destino-principal`) = Cubo 3D Rubik
```
        VISTA SUPERIOR (Tablero)
        
        1    2    3    4    5   ← Columnas (X)
    ┌─────┬─────┬─────┬─────┬─────┐
  1 │  C1 │     │  C2 │     │     │
    ├─────┼─────┼─────┼─────┼─────┤
  2 │     │  C3 │     │  C4 │     │
    ├─────┼─────┼─────┼─────┼─────┤
  3 │     │     │     │     │  C5 │
    ├─────┼─────┼─────┼─────┼─────┤
  4 │  C6 │     │     │     │     │
    ├─────┼─────┼─────┼─────┼─────┤
  5 │     │     │  C7 │     │  C8 │
    └─────┴─────┴─────┴─────┴─────┘
    ↑
 Filas (Y)
    
Esto es una TAJADA HORIZONTAL del cubo Rubik en un nivel Z específico.
Muestra solo cubos que están en ese nivel de altura.
```

### Panel de Detalles = Tajada Vertical (Columna o Fila)

**Cuando haces click en COLUMNA 3:**
```
Detalles - Columna 3
(Tajada vertical en X=2, mostrando variación en Y y Z)

        Y (Filas)    Nv. 0    Nv. 1    Nv. 2    Nv. 3    Nv. 4
                     Nivel 0  Nivel 1  Nivel 2  Nivel 3  Nivel 4
                     ↓        ↓        ↓        ↓        ↓
        ┌──────────┬──────┬──────┬──────┬──────┬──────┐
        │ F    0   │  C1  │      │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ F    1   │      │  C2  │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ F    2   │      │      │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ F    3   │      │      │  C3  │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ F    4   │      │      │      │      │      │
        └──────────┴──────┴──────┴──────┴──────┴──────┘

Vista lateral: Muestra qué cubos están en cada (Y, Z) para X=2 (Columna 3)
F = Fila (posición Y)
Nv. = Nivel (altura Z)
```

**Cuando haces click en FILA 2:**
```
Detalles - Fila 2
(Tajada vertical en Y=1, mostrando variación en X y Z)

        X (Cols)    Nv. 0    Nv. 1    Nv. 2    Nv. 3    Nv. 4
                     Nivel 0  Nivel 1  Nivel 2  Nivel 3  Nivel 4
                     ↓        ↓        ↓        ↓        ↓
        ┌──────────┬──────┬──────┬──────┬──────┬──────┐
        │ C    0   │      │  C4  │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ C    1   │  C5  │      │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ C    2   │      │  C6  │      │      │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ C    3   │      │      │      │  C7  │      │
        ├──────────┼──────┼──────┼──────┼──────┼──────┤
        │ C    4   │      │      │      │      │  C8  │
        └──────────┴──────┴──────┴──────┴──────┴──────┘

Vista lateral: Muestra qué cubos están en cada (X, Z) para Y=1 (Fila 2)
C = Columna (posición X)
Nv. = Nivel (altura Z)
```

## 🔍 Explicación de Coordinadas

### Sistema de Coordinadas 3D
```
        Z (Altura - Niveles)
        ↑  Nivel 4
        │  Nivel 3
        │  Nivel 2
        │  Nivel 1
        └─ Nivel 0 (BASE)
        
X (Columnas: 0-4) → →
Y (Filas: 0-4) ↙ ↙
```

### Tabla Principal
- **Eje X**: Columnas (1-5 en interfaz, 0-4 internamente)
- **Eje Y**: Filas (1-5 en interfaz, 0-4 internamente)
- **Eje Z**: Nivel (altura) - Solo muestra cubos en un Z específico
- Representa un "rebanada" horizontal del cubo

### Panel de Detalles - COLUMNA
- **Click en**: Columna X (ej: columna 3 = x=2)
- **Muestra**: Todas las posiciones (Y, Z) en esa columna
- **Eje vertical del grid**: Y (Filas de 0-4)
- **Eje horizontal del grid**: Z (Niveles de 0-4)
- Representa una "rebanada" vertical de lado

### Panel de Detalles - FILA
- **Click en**: Fila Y (ej: fila 2 = y=1)
- **Muestra**: Todas las posiciones (X, Z) en esa fila
- **Eje vertical del grid**: X (Columnas de 0-4)
- **Eje horizontal del grid**: Z (Niveles de 0-4)
- Representa una "rebanada" vertical de frente

## 🎨 Cambios Visuales Implementados

### Header del Grid
**Antes:**
```
Y\Z  │ 0  │ 1  │ 2  │ 3  │ 4  │
```

**Después:**
```
Y (Filas)  │ 0    │ 1    │ 2    │ 3    │ 4    │
           │ Nv.0 │ Nv.1 │ Nv.2 │ Nv.3 │ Nv.4 │
```

### Etiquetas de Filas
**Antes:**
```
0
1
2
3
4
```

**Después:**
```
0      (F = Fila)
F      o
1      (C = Columna)
C      
2
F
...
```

### Colores y Estilos
- **Header corner**: Etiqueta de ejes (Y (Filas) o X (Cols))
- **Header column**: Número de nivel (0-4) + "Nv." label
  - Número en azul (#667eea) - Peso 800
  - "Nv." en gris - Peso 600
- **Header row**: Número de posición (0-4) + F/C label
  - Número en azul (#667eea) - Peso 800
  - F/C en gris - Peso 600
- **Grid cells**: Igual (morado si lleno, gris si vacío)

## ✅ Validación

### Compilation
- ✅ TypeScript sin errores
- ✅ Vite build exitoso
- ✅ No warnings

### Clarity Improvements
- ✅ Headers claramente etiquetados
- ✅ "Nv." indica "Nivel" para altura Z
- ✅ F/C indica Fila/Columna para posición lateral
- ✅ Numeración de 0-4 clara
- ✅ Colores azules para números (distintos de IDs de cubos morados)

## 🚀 Experiencia de Usuario Mejorada

1. Usuario ve tabla principal (cubo 5×5×5)
2. Hace click en columna o fila
3. **Ahora ve claramente:**
   - Qué eje está siendo cortado
   - Números de posición en ese eje (0-4 con etiqueta F/C)
   - Números de nivel (0-4 con etiqueta "Nv.")
   - Posición exacta de cada cubo en 3D

### Ejemplo Práctico
```
Usuario: Click en COLUMNA 3
Sistema muestra:
┌─────────────┬─────┬─────┬─────┬─────┬─────┐
│ Y (Filas)   │ 0   │ 1   │ 2   │ 3   │ 4   │
│             │ Nv.0│ Nv.1│ Nv.2│ Nv.3│ Nv.4│
├─────────────┼─────┼─────┼─────┼─────┼─────┤
│ 0  (F)      │     │     │     │     │     │
│ 1  (F)      │ C1  │ C2  │     │     │     │
│ 2  (F)      │     │     │     │     │     │
│ 3  (F)      │     │     │ C3  │     │     │
│ 4  (F)      │     │     │     │     │     │
└─────────────┴─────┴─────┴─────┴─────┴─────┘

Usuario entiende:
- Cubo C1 está en Columna 3, Fila 1, Nivel 0 (X=2, Y=1, Z=0)
- Cubo C2 está en Columna 3, Fila 1, Nivel 1 (X=2, Y=1, Z=1)
- Cubo C3 está en Columna 3, Fila 3, Nivel 2 (X=2, Y=3, Z=2)
```

## 📁 Archivos Modificados

1. **src/components/Board.tsx**
   - Headers ahora muestran "Nv. 0", "Nv. 1", etc.
   - Labels de fila muestran F (Fila) o C (Columna)
   - Etiqueta corner muestra "Y (Filas)" o "X (Cols)"

2. **src/styles/board.css**
   - Clases `.level-number`, `.level-label`
   - Clases `.row-index`, `.row-sublabel`
   - Width ajustado a 70px para acomodar etiquetas
   - Flex layout para alinear números y labels

## 🎯 Resultado Final

La interfaz ahora **es intuitiva como un cubo Rubik real**:
- Tabla principal = Vista superior del cubo
- Click en columna = Tajada vertical lateral
- Click en fila = Tajada vertical frontal
- Números de nivel = Altura en Z
- Números de posición = Posición lateral (X o Y)

¡El usuario entiende exactamente qué está viendo en 3D! 🧩
