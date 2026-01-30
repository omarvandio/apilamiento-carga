// Tipos base para el juego de cubos

export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Cube {
  id: string;
  position: Position;
  logical: boolean;  // Registrado en estado lógico
  physical: boolean; // Visible en pantalla
}

export type CommandType = 'PLACE' | 'REMOVE';

export interface BoardConfig {
  id: string;
  name: string;
  size: { width: number; height: number; depth: number };
  cubes: Cube[];
}

export interface Command {
  type: CommandType;
  cubeId: string;
  position: Position;
  targetPosition?: Position; // Para PLACE
  destinationPosition?: Position; // Para REMOVE/MOVE

  // Ahora usaremos IDs de tablero dinámicos en lugar de tipos fijos
  // boardId será el origen
  boardId: string;
  // destinationBoardId será el destino
  destinationBoardId?: string;

  // Mantenemos compatibilidad temporalmente mientras migramos
  boardType?: string;
  destinationBoard?: string;
}

export interface GameState {
  cubes: Cube[];
  commands: Command[];
  history: Command[];
  boardSize: { width: number; height: number; depth: number };
}

export type ValidationError = string | null;
