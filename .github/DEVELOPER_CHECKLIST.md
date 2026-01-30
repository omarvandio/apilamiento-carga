# ✅ Checklist de Desarrollo - Juego de Cubos

## 🎯 Antes de Empezar

- [ ] Leer `README.md` para entender el juego
- [ ] Revisar `.github/copilot-instructions.md` para el flujo
- [ ] Ejecutar `npm install` para instalar dependencias
- [ ] Ejecutar `npm run dev` para iniciar el servidor

---

## 🏗️ Si Vas a Modificar Lógica del Juego

### Entender la estructura actual

- [ ] Leer `src/types/index.ts` - Tipos principales
- [ ] Leer `src/game/rules.ts` - Validaciones
- [ ] Leer `src/store/gameStore.ts` - Estado

### Patrones a seguir

- [ ] Las funciones de validación retornan `string | null`
- [ ] Las posiciones siempre son objetos `{ x, y, z }`
- [ ] Las acciones del store son atómicas
- [ ] Los cubos tienen flags `logical` y `physical`

### Después de cambios

```bash
npm run type-check   # Verificar tipos
npm run lint         # Linting
npm run dev          # Probar en tiempo real
```

---

## 🎨 Si Vas a Modificar la UI

### Archivos a tocar

- [ ] `src/components/` - Componentes React
- [ ] `src/styles/` - Estilos CSS
- [ ] `index.html` - HTML principal

### Checklist de componentes

Si creas un nuevo componente:

- [ ] Usar componentes funcionales con `React.FC`
- [ ] Props fuertemente tipadas
- [ ] JSDoc comentarios
- [ ] Importar estilos CSS correspondientes
- [ ] Exportar desde `src/components/`

### Checklist de estilos

Si modificas CSS:

- [ ] Mantener responsividad (mobile-first)
- [ ] Usar variables de color consistentes
- [ ] Testear en desktop y móvil
- [ ] Asegurar contraste de colores

---

## 🔧 Si Vas a Agregar una Nueva Feature

### Flujo recomendado

1. **Diseño**
   - [ ] Sketch de la UI
   - [ ] Tipos en `src/types/index.ts`

2. **Lógica**
   - [ ] Función en `src/game/rules.ts`
   - [ ] Tests mentales de edge cases

3. **Estado**
   - [ ] Agregar a `GameState` en types
   - [ ] Acción en `src/store/gameStore.ts`

4. **UI**
   - [ ] Componente en `src/components/`
   - [ ] Estilos en `src/styles/`
   - [ ] Integrar en `App.tsx`

5. **Testing**
   - [ ] Verificar tipos: `npm run type-check`
   - [ ] Probar en el navegador
   - [ ] Revisar ejemplos en `src/examples.ts`

---

## 🐛 Debugging Común

### "El cubo no se apila correctamente"
- [ ] Verificar `getCubesInColumn()` ordena por z
- [ ] Confirmar `position.z` es consistente
- [ ] Revisar `canPlaceCube()` lógica

### "GO no ejecuta comandos"
- [ ] Revisar `executeAllCommands()` en store
- [ ] Confirmar `cube.physical = true` se asigna
- [ ] Verificar que no hay errores en consola

### "Cubo flotando después de remover"
- [ ] Validar `getCubesAbove()` detecta dependencias
- [ ] Confirmar `findValidTemporaryPositions()` trabaja
- [ ] Revisar reasignación en `queueRemoveCommand()`

### "Tipos no se resuelven"
```bash
# Limpiar y reinstalar
rm -r node_modules
npm install
npm run type-check
```

---

## 📋 Antes de Hacer Commit

- [ ] `npm run type-check` sin errores
- [ ] `npm run lint` sin advertencias
- [ ] `npm run dev` abre sin errores
- [ ] Cambios documentados en comentarios
- [ ] No hay código muerto (variables sin usar)

---

## 🚀 Para Desplegar a Producción

1. [ ] Todos los tests pasan
2. [ ] Build local exitoso:
   ```bash
   npm run build
   npm run preview
   ```
3. [ ] Revisar `dist/` para archivos correctos
4. [ ] Actualizar versión en `package.json`
5. [ ] Crear commit con mensaje descriptivo

---

## 📚 Archivos de Referencia Rápida

| Necesito... | Ir a... |
|------------|---------|
| Agregar validación | `src/game/rules.ts` |
| Cambiar estado | `src/store/gameStore.ts` |
| Crear componente | `src/components/` |
| Modificar estilos | `src/styles/` |
| Ver ejemplos | `src/examples.ts` |
| Entender arquitectura | `.github/copilot-instructions.md` |
| Tipos y interfaces | `src/types/index.ts` |

---

## 🔍 Convenciones Importantes

### Nombres de funciones
```typescript
// ✅ Correcto
canPlaceCube()
getCubesInColumn()
findValidTemporaryPositions()

// ❌ Evitar
place_cube()
getCubesincol()
findPositions()
```

### Nombres de tipos
```typescript
// ✅ Correcto
interface Position { x: number; y: number; z: number }
interface Cube { id: string; position: Position }

// ❌ Evitar
interface pos { x: number }
interface CB { ... }
```

### Manejo de errores
```typescript
// ✅ Correcto
function canPlaceCube(...): string | null {
  if (error) return 'Descripción del error';
  return null; // Éxito
}

// ❌ Evitar
function canPlaceCube(...): boolean {
  // Pierde información del error
}
```

---

## 🎯 Objetivos de Calidad

- [ ] Tipado 100% - Sin `any`
- [ ] Documentación - Comentarios JSDoc
- [ ] Validación - Todas las entradas validadas
- [ ] Responsividad - Funciona en móvil y desktop
- [ ] Performance - Sin renders innecesarios
- [ ] Accesibilidad - Colores contrastantes

---

## 📞 Ayuda Rápida

### Si está roto:
1. Lee el error en la consola (terminal o DevTools)
2. Busca la línea en el código
3. Revisa el checklist de debugging arriba
4. Consulta `.github/copilot-instructions.md`

### Si no sabes cómo hacer algo:
1. Busca patrón similar en el código
2. Lee los ejemplos en `src/examples.ts`
3. Consulta `README.md`
4. Revisa comentarios JSDoc

---

## ✨ Pro Tips

💡 **Hot Module Replacement**
- Cambios en CSS se recargan automáticamente
- Cambios en componentes se reflejan en tiempo real con `npm run dev`

💡 **DevTools React**
- Instala extensión React Developer Tools
- Inspecciona estado con Zustand DevTools

💡 **TypeScript Strict**
- `tsconfig.json` tiene `strict: true`
- Errores de tipo deben resolverse, no ignorarse

💡 **Vite Speed**
- Es mucho más rápido que Webpack
- Los cambios se reflejan en <100ms

---

**Última actualización:** 27/01/2026  
**Versión del Proyecto:** 1.0.0  

🚀 ¡Feliz desarrollo!
