🧊 PROMPT: Juego de Cubos – React + TypeScript

Actúa como un desarrollador senior de videojuegos y frontend experto en React y TypeScript.
Debes crear un juego de lógica basado en cubos apilados con reglas estrictas de entrada y salida.

🎯 Objetivo del juego

Crear un tablero 3D lógico (no gráfico 3D real) donde los cubos se apilan usando coordenadas (x, y, z).
El jugador no mueve cubos directamente, sino que envía instrucciones, y el sistema valida y ejecuta los movimientos solo cuando se presiona GO.

🧩 Reglas del juego
1️⃣ Tablero

El tablero es una grilla 3D lógica.

Cada cubo tiene:

id: string
position: { x: number; y: number; z: number }
logical: boolean
physical: boolean

2️⃣ Ingreso de cubos

Un cubo puede ingresar si:

Es el primer cubo en esa columna (z = 0)

O se coloca encima de otro cubo

No puede existir un cubo flotando.

📌 El ingreso ocurre en dos fases:

Lógica: el cubo se registra como ocupado solo a nivel lógico.

Física: al presionar GO, el cubo aparece visualmente.

📥 Ejemplo de instrucción:

PLACE cubeA ON TOP OF (1,2,4)

3️⃣ Retiro de cubos

📤 Instrucción:

REMOVE cube FROM (x,y,z)

Caso A – Cubo libre (arriba)

Se elimina primero en forma lógica.

Con GO, desaparece físicamente.

Caso B – Cubo enterrado

No puede salir directamente.

El sistema debe:

Detectar cubos encima.

Moverlos lógicamente a posiciones válidas temporales.

Liberar el cubo objetivo.

Marcarlo como eliminado lógicamente.

Al presionar GO:

El cubo desaparece físicamente.

Los cubos superiores se reubican físicamente.

⚙️ Arquitectura técnica
Frontend

React + TypeScript

Estado global con:

useReducer o Zustand

Renderizado 2D (vista tipo isométrica o columnas)

Lógica del juego

Separar:

Estado lógico

Estado físico

Implementar un command queue:

type Command =
  | { type: 'PLACE'; target: Position }
  | { type: 'REMOVE'; target: Position }


El botón GO ejecuta todas las instrucciones pendientes.

🖥️ UI requerida

Tablero visual con columnas de cubos

Panel de comandos:

Lista de instrucciones pendientes

Botón GO

Indicadores visuales:

Cubos lógicos (fantasma / transparentes)

Cubos físicos (visibles)

🧪 Validaciones

No permitir movimientos inválidos

Mostrar mensajes claros:

“Este cubo está enterrado”

“No se puede colocar un cubo flotando”

Mantener consistencia entre estado lógico y físico

🏆 Bonus (opcional)

Animaciones al ejecutar GO

Historial de movimientos

Modo tutorial para niños

📦 Resultado esperado

Código limpio y tipado

Componentes reutilizables

Lógica desacoplada del render

Proyecto listo para escalar