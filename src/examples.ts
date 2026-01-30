// Ejemplo de uso del juego - Demo interactivo

import { useGameStore } from './store/gameStore';

/**
 * Escenario de ejemplo: Apilar 3 cubos y remover el del fondo
 * 
 * Pasos:
 * 1. Colocar cuboA en (0, 0, 0)
 * 2. Colocar cuboB en (0, 0, 1)
 * 3. Colocar cuboC en (0, 0, 2)
 * 4. Remover cuboA - sistema debe reubicar B y C
 * 5. Presionar GO para ejecutar
 */

export function runDemoScenario() {
  const store = useGameStore.getState();

  console.log('=== DEMO: Jugando con cubos ===');

  // Fase 1: Encolar comandos
  console.log('\n1️⃣ Encolando PLACE cuboA @ (0,0,0)');
  const placed1 = store.queuePlaceCommand('cuboA', { x: 0, y: 0, z: 0 });
  console.log(`   ✓ Éxito: ${placed1}`);

  console.log('\n2️⃣ Encolando PLACE cuboB @ (0,0,1)');
  const placed2 = store.queuePlaceCommand('cuboB', { x: 0, y: 0, z: 1 });
  console.log(`   ✓ Éxito: ${placed2}`);

  console.log('\n3️⃣ Encolando PLACE cuboC @ (0,0,2)');
  const placed3 = store.queuePlaceCommand('cuboC', { x: 0, y: 0, z: 2 });
  console.log(`   ✓ Éxito: ${placed3}`);

  console.log('\n📊 Estado después de encolar:');
  console.log(`   Cubos: ${store.cubes.length}`);
  console.log(`   Comandos pendientes: ${store.commands.length}`);

  // Mostrar comandos
  store.commands.forEach((cmd, i) => {
    console.log(`   [${i}] ${cmd.type} ${cmd.cubeId} @ (${cmd.targetPosition?.x},${cmd.targetPosition?.y},${cmd.targetPosition?.z})`);
  });

  // Fase 2: Remover cubo del fondo
  console.log('\n4️⃣ Encolando REMOVE cuboA @ (0,0,0) - ¡Tiene cubos encima!');
  const removed = store.queueRemoveCommand('cuboA');
  console.log(`   ✓ Éxito: ${removed} (cuboB y cuboC se reubicaron)`);

  console.log('\n📊 Estado final antes de GO:');
  console.log(`   Cubos: ${store.cubes.length}`);
  console.log(`   Comandos pendientes: ${store.commands.length}`);
  store.cubes.forEach((c) => {
    console.log(`   - ${c.id}: lógico=${c.logical}, físico=${c.physical} @ (${c.position.x},${c.position.y},${c.position.z})`);
  });

  // Fase 3: Ejecutar
  console.log('\n⏱️ Presionando GO...');
  store.executeAllCommands();

  console.log('\n✅ Ejecución completada');
  console.log(`   Cubos: ${store.cubes.length}`);
  console.log(`   Comandos pendientes: ${store.commands.length}`);
  console.log(`   Historial: ${store.history.length}`);
}

/**
 * Escenario fallido: Intentar operación inválida
 */
export function runFailedScenario() {
  const store = useGameStore.getState();

  console.log('\n=== DEMO: Escenario fallido ===');

  // Limpiar primero
  store.clearCommands();

  console.log('\n❌ Intentando colocar cubo flotando...');
  const placed = store.queuePlaceCommand('cuboX', { x: 2, y: 2, z: 5 });
  console.log(`   Resultado: ${placed ? '✓ Éxito' : '✗ Fallido'}`);
  console.log(`   Comandos encolados: ${store.commands.length}`);

  console.log('\n✓ Colocando cubo en base válida...');
  const placed2 = store.queuePlaceCommand('cuboY', { x: 2, y: 2, z: 0 });
  console.log(`   Resultado: ${placed2 ? '✓ Éxito' : '✗ Fallido'}`);

  console.log('\n❌ Intentando remover cubo que no existe...');
  const removed = store.queueRemoveCommand('cuboInexistente');
  console.log(`   Resultado: ${removed ? '✓ Éxito' : '✗ Fallido'}`);
  console.log(`   Comandos encolados: ${store.commands.length}`);
}

/**
 * Escenario complejo: Múltiples columnas
 */
export function runComplexScenario() {
  const store = useGameStore.getState();

  console.log('\n=== DEMO: Escenario complejo ===');

  // Limpiar
  store.clearCommands();

  const operations = [
    { type: 'PLACE' as const, id: 'A', pos: { x: 0, y: 0, z: 0 } },
    { type: 'PLACE' as const, id: 'B', pos: { x: 1, y: 0, z: 0 } },
    { type: 'PLACE' as const, id: 'C', pos: { x: 0, y: 0, z: 1 } },
    { type: 'PLACE' as const, id: 'D', pos: { x: 1, y: 0, z: 1 } },
    { type: 'REMOVE' as const, id: 'A', pos: { x: 0, y: 0, z: 0 } },
  ];

  operations.forEach((op, i) => {
    const success = op.type === 'PLACE'
      ? store.queuePlaceCommand(op.id, op.pos)
      : store.queueRemoveCommand(op.id);

    console.log(`[${i + 1}] ${op.type} ${op.id}: ${success ? '✓' : '✗'}`);
  });

  console.log(`\n📋 Comando queue: ${store.commands.length}`);
  store.executeAllCommands();
  console.log(`✅ Ejecución completada`);
}
