// Lógica de validación y reglas del juego

import { Cube, Position, ValidationError } from '../types';

/**
 * Valida si una posición está dentro del tablero
 */
export const isValidPosition = (pos: Position, boardSize: { width: number; height: number; depth: number }): boolean => {
  return (
    pos.x >= 0 && pos.x < boardSize.width &&
    pos.y >= 0 && pos.y < boardSize.height &&
    pos.z >= 0 && pos.z < boardSize.depth
  );
};

/**
 * Obtiene todos los cubos en una columna (x, y)
 */
export const getCubesInColumn = (cubes: Cube[], x: number, y: number): Cube[] => {
  return cubes
    .filter(cube => cube.position.x === x && cube.position.y === y && cube.logical)
    .sort((a, b) => a.position.z - b.position.z);
};

/**
 * Obtiene el cubo superior de una columna
 */
export const getTopCubeInColumn = (cubes: Cube[], x: number, y: number): Cube | null => {
  const columCubes = getCubesInColumn(cubes, x, y);
  return columCubes.length > 0 ? columCubes[columCubes.length - 1] : null;
};

/**
 * Valida si un cubo puede ser colocado en una posición
 */
export const canPlaceCube = (
  cubes: Cube[],
  position: Position,
  boardSize: { width: number; height: number; depth: number }
): ValidationError => {
  // Validar que está en el tablero
  if (!isValidPosition(position, boardSize)) {
    return 'La posición está fuera del tablero';
  }

  // Si z = 0, es el primer cubo en la columna
  if (position.z === 0) {
    const topCube = getTopCubeInColumn(cubes, position.x, position.y);
    if (topCube === null) {
      return null; // Válido
    }
  }

  // Si z > 0, debe haber un cubo debajo exactamente
  if (position.z > 0) {
    const cubeBelowExists = cubes.some(
      cube =>
        cube.position.x === position.x &&
        cube.position.y === position.y &&
        cube.position.z === position.z - 1 &&
        cube.logical
    );

    if (!cubeBelowExists) {
      return 'No puede haber un cubo flotando. Debe haber un cubo debajo';
    }
  }

  // Validar que no hay cubo en esa posición
  const cubeExists = cubes.some(
    cube =>
      cube.position.x === position.x &&
      cube.position.y === position.y &&
      cube.position.z === position.z &&
      cube.logical
  );

  if (cubeExists) {
    return 'Ya existe un cubo en esa posición';
  }

  return null;
};

/**
 * Valida si un cubo puede ser removido
 */
export const canRemoveCube = (
  cubes: Cube[],
  position: Position
): ValidationError => {
  const cube = cubes.find(
    c =>
      c.position.x === position.x &&
      c.position.y === position.y &&
      c.position.z === position.z &&
      c.logical
  );

  if (!cube) {
    return 'No existe cubo en esa posición';
  }

  return null;
};

/**
 * Obtiene los cubos que están encima de una posición
 */
export const getCubesAbove = (cubes: Cube[], position: Position): Cube[] => {
  return cubes.filter(
    cube =>
      cube.position.x === position.x &&
      cube.position.y === position.y &&
      cube.position.z > position.z &&
      cube.logical
  );
};

/**
 * Encuentra posiciones válidas para reubicar cubos temporalmente
 */
export const findValidTemporaryPositions = (
  cubes: Cube[],
  cubesAbove: Cube[],
  boardSize: { width: number; height: number; depth: number }
): Position[] => {
  const positions: Position[] = [];

  // Buscar columnas vacías cercanas
  for (let x = 0; x < boardSize.width; x++) {
    for (let y = 0; y < boardSize.height; y++) {
      const topCube = getTopCubeInColumn(cubes, x, y);
      const nextZ = topCube ? topCube.position.z + 1 : 0;

      if (nextZ < boardSize.depth) {
        positions.push({ x, y, z: nextZ });
      }
    }
  }

  return positions.slice(0, cubesAbove.length);
};
