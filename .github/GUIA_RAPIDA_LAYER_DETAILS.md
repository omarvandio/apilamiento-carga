# 🎮 GUÍA RÁPIDA - Layer Details Modal

## ¿QUÉ ES?

Un **modal interactivo** que se abre al hacer click en los **números de columnas y filas** del tablero principal para ver todos los cubos en ese selector, organizados por **nivel vertical (Z)**.

---

## PASO 1: ABRIR EL TABLERO

```
1. Ve a: http://localhost:5173
2. Verás el "Tablero Destino Principal"
3. Los números 1-5 en la parte superior (columnas) 
   y izquierda (filas) ahora son **CLICKEABLES** ⚡
```

---

## PASO 2: HACER CLICK EN UN HEADER

### Opción A: Click en Columna
```
┌─────┬─┬─┬─┬─┬─┐
│     │1│2│3│4│5│  
│     │ │ │↕│ │ │  ← Click aquí (número 3)
└─────┴─┴─┴─┴─┴─┘

Qué pasa:
1. El número se pone más oscuro (hover effect)
2. Se abre un modal
3. Muestra: "Detalles - Columna 3"
4. Lista todos los cubos que hay en columna 3
   (en TODAS las filas y TODOS los niveles)
```

### Opción B: Click en Fila
```
┌─────┬─┬─┬─┬─┬─┐
│     │ │ │ │ │ │
│ 2   │ │ │ │ │ │  ← Click aquí (número 2)
│     │ │ │ │ │ │
└─────┴─┴─┴─┴─┴─┘

Qué pasa:
1. El número se pone más oscuro
2. Se abre un modal
3. Muestra: "Detalles - Fila 2"
4. Lista todos los cubos que hay en fila 2
   (en TODAS las columnas y TODOS los niveles)
```

---

## PASO 3: LEER EL MODAL

### Layout del Modal:
```
╔══════════════════════════════════╗
║  Detalles - Columna 3        ✕  ║  ← Título + Botón cerrar
╠═════════╤═══════════════════════╣
║  Nivel  │    Cubo ID            ║  ← Encabezados de tabla
╠═════════╪═══════════════════════╣
║    0    │      C45              ║  ← Nivel 0 = Base
║    1    │      C12              ║  ← Nivel 1 = Sobre 1 cubo
║    2    │      C89              ║  ← Nivel 2 = Sobre 2 cubos
║    3    │      C67              ║  ← Nivel 3 = Sobre 3 cubos
╚═════════╧═══════════════════════╝
```

### Significado de Niveles:
- **Z=0**: Cubo en la BASE del tablero (touching the ground)
- **Z=1**: Cubo sobre 1 cubo (height = 1)
- **Z=2**: Cubo sobre 2 cubos (height = 2)
- **Z=N**: Cubo a altura N (apilados)

### Ejemplo Real:
```
Si ves:
┌─────────┐
│ Nivel 0 │ C45   ← Un cubo en la base
├─────────┤
│ Nivel 1 │ C12   ← Otro cubo sobre el primero
├─────────┤
│ Nivel 2 │ C89   ← Tercero en la cima
└─────────┘

Significa que en esta columna hay 3 cubos apilados:
- Abajo (z=0): C45
- Medio (z=1): C12
- Arriba (z=2): C89

Visualmente sería:
┌────┐  ← C89 (nivel 2)
│    │
├────┤  ← C12 (nivel 1)
│    │
├────┤  ← C45 (nivel 0)
│    │
└────┘
```

---

## PASO 4: CERRAR EL MODAL

### Opción A: Botón ✕
```
Click en la X de la esquina superior derecha

╔════════════════════════════════╗
║  Detalles - Columna 3      ✕  ║  ← CLICK AQUÍ
╚════════════════════════════════╝
```

### Opción B: Click Fuera
```
Click en el área gris/oscura fuera del modal

┌──────────────────────────────────┐
│  [Área oscura - Click aquí]      │
│  ┌──────────────────────────┐    │
│  │   Modal                  │    │
│  │                          │    │
│  │ [Detalles de Columna]    │    │
│  └──────────────────────────┘    │
│  [Área oscura - Click aquí]      │
└──────────────────────────────────┘
```

---

## EJEMPLO COMPLETO DE USO

```
ESCENARIO: Quiero ver qué cubos hay en la columna 2

1. Abre http://localhost:5173
   ✓ Ves el tablero

2. Coloca algunos cubos en columna 2:
   - Click C45 en selector
   - Click en cualquier celda de columna 2
   - Repite con más cubos

3. Hace click en el número "2" (header superior)
   ✓ Se abre modal

4. Ves algo como:
   ┌───────┬────────┐
   │ Nivel │ Cubo   │
   ├───────┼────────┤
   │   0   │  C45   │
   │   1   │  C12   │
   │   2   │  C78   │
   └───────┴────────┘

5. Click ✕ para cerrar
   ✓ Modal desaparece
```

---

## EFECTOS VISUALES

### Headers Normal:
```
Color gris claro: #d4d4d4
Cursor: default (flecha normal)

┌─┬─┬─┬─┬─┐
│1│2│3│4│5│
└─┴─┴─┴─┴─┘
```

### Headers al Pasar Mouse (Hover):
```
Color más oscuro: #c0c0c0
Crece un poquito: 5% más grande
Cursor: pointer (manita)
Sombra interior visible

┌─┬─┬─┬─┬─┐
│1│2│3│4│5│  ← El número 3 está más oscuro
└─┴─┴─┴─┴─┘
```

### Headers al Hacer Click:
```
Se presiona: 2% más pequeño
Efecto presión del botón

┌─┬─┬─┬─┬─┐
│1│2│3│4│5│  ← El número 3 está presionado
└─┴─┴─┴─┴─┘
```

---

## CASOS ESPECIALES

### ¿Qué pasa si no hay cubos en la columna/fila?

```
╔═════════════════════════════════╗
║ Detalles - Columna 1        ✕  ║
╠═════════╤═══════════════════════╣
║  Nivel  │    Cubo ID            ║
╠═════════╪═══════════════════════╣
║                                 ║
║  Sin cubos en esta columna      ║
║                                 ║
╚═════════╧═══════════════════════╝
```

---

## PREGUNTAS FRECUENTES

### ¿El modal bloquea el tablero?
**Sí.** Mientras esté abierto, no puedes interactuar con nada más. Debes cerrar primero.

### ¿Se actualiza automáticamente?
**Sí.** Si abres un modal, colocas nuevos cubos, y vuelves a abrir otro, verás los datos actualizados.

### ¿Funciona en móvil?
**Sí.** El modal se adapta al tamaño de pantalla. En móvil ocupa más espacio pero sigue siendo usable.

### ¿Puedo ver cubos lógicos y físicos?
**Sí.** El modal muestra TODOS los cubos (lógicos y físicos). La tabla no distingue, pero el ID es igual.

### ¿Qué es Z?
Es la **altura vertical**. Z=0 es el suelo, Z=1 es sobre un cubo, Z=2 es sobre dos, etc.

---

## ATAJOS

```
┌─────────────────────────────────────────────────┐
│ ACCIONES RÁPIDAS                                │
├─────────────────────────────────────────────────┤
│ Click en "1"  → Ver cubos de columna 1          │
│ Click en "2"  → Ver cubos de columna 2          │
│ Click en "3"  → Ver cubos de columna 3          │
│ ...                                              │
│ Click en columna lateral "1" → Ver fila 1       │
│ Click en columna lateral "2" → Ver fila 2       │
│ ...                                              │
│ Click ✕ → Cerrar modal                          │
│ Click oscuro → Cerrar modal                     │
└─────────────────────────────────────────────────┘
```

---

## 🎯 RESUMEN

| Acción | Resultado |
|--------|-----------|
| Click header columna | Abre modal con cubos de esa columna |
| Click header fila | Abre modal con cubos de esa fila |
| Ves tabla de niveles | Z=0,1,2... con IDs de cubos |
| Click ✕ o área oscura | Modal se cierra |
| Hover en header | Se oscurece y crece 5% |

---

## 📸 VISTA GENERAL

```
ANTES (sin feature):
- Headers solo eran números estáticos
- No podías ver cuántos cubos en cada columna
- Necesitabas inspeccionar el código

AHORA (con feature):
- Headers son interactivos (cursor pointer)
- Click para ver detalles completos
- Modal bonito con tabla clara
- Animaciones suaves
- Responsive en cualquier dispositivo
```

---

¡Listo! Ahora puedes usar el Layer Details Modal para inspeccionar tu tablero. 🎉
