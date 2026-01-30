import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Cube, Command, GameState, Position, BoardConfig } from '../types';
import {
  canPlaceCube,
  canRemoveCube,
} from '../game/rules';

interface GameStore extends GameState {
  // Arreglo de tableros dinámicos
  boards: BoardConfig[];

  // Tablero de salidas
  outputBoardCubes: Cube[];

  // Acciones de gestión de tableros
  addBoard: (name: string, size: { width: number; height: number; depth: number }) => void;
  removeBoard: (boardId: string) => void;
  resetBoards: () => void;

  // Acciones de comandos (actualizadas para usar boardId)
  queuePlaceCommand: (cubeId: string, position: Position, boardId: string) => boolean;
  queueRemoveCommand: (cubeId: string, boardId: string, destinationBoardId?: string, destinationPosition?: { x: number; y: number }) => boolean;
  clearCommands: () => void;

  // Ejecución
  executeAllCommands: () => void;
  undo: () => void;
  isCommandQueueEmpty: () => boolean;
  getCommandError: (command: Command) => string | null;

  // Getters helpers para compatibilidad o facilidad de uso
  getBoard: (boardId: string) => BoardConfig | undefined;
}

// Función para inicializar cubos del tablero principal (3×6×7) - Legacy convertida
const initializeMainBoard = (): BoardConfig => {
  const cubes: Cube[] = [];
  let cubeIndex = 1;

  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 6; y++) {
      for (let z = 0; z < 7; z++) {
        cubes.push({
          id: `C${cubeIndex}`,
          position: { x, y, z },
          logical: false,
          physical: false,
        });
        cubeIndex++;
      }
    }
  }

  return {
    id: 'main',
    name: 'Tablero Principal',
    size: { width: 3, height: 6, depth: 7 },
    cubes
  };
};

// Función para inicializar cubos del segundo tablero (3×2×4) - Legacy convertida
const initializeSecondBoard = (): BoardConfig => {
  const cubes: Cube[] = [];
  let cubeIndex = 1;

  for (let x = 0; x < 3; x++) {
    for (let y = 0; y < 2; y++) {
      for (let z = 0; z < 4; z++) {
        cubes.push({
          id: `S${cubeIndex}`,
          position: { x, y, z },
          logical: false,
          physical: false,
        });
        cubeIndex++;
      }
    }
  }

  return {
    id: 'second',
    name: 'Segundo Tablero',
    size: { width: 3, height: 2, depth: 4 },
    cubes
  };
};

export const useGameStore = create(
  persist<GameStore>(
    (set, get) => ({
      boards: [initializeMainBoard(), initializeSecondBoard()],
      cubes: [], // Legacy field (ignorada)
      commands: [],
      history: [],
      boardSize: { width: 0, height: 0, depth: 0 }, // Legacy field
      outputBoardCubes: [], // Tablero de salidas

      getBoard: (boardId: string) => get().boards.find(b => b.id === boardId),

      addBoard: (name, size) => {
        const newId = `board-${Date.now()}`;

        // Inicializar cubos vacíos para el nuevo tablero
        const cubes: Cube[] = [];
        let cubeIndex = 1;
        // Generar IDs únicos para este tablero (ej: B3-1, B3-2...)
        const prefix = `B${get().boards.length + 1}-`;

        for (let x = 0; x < size.width; x++) {
          for (let y = 0; y < size.height; y++) {
            for (let z = 0; z < size.depth; z++) {
              cubes.push({
                id: `${prefix}${cubeIndex}`,
                position: { x, y, z },
                logical: false,
                physical: false,
              });
              cubeIndex++;
            }
          }
        }

        const newBoard: BoardConfig = {
          id: newId,
          name,
          size,
          cubes
        };

        set((state) => ({ boards: [...state.boards, newBoard] }));
      },

      removeBoard: (boardId) => {
        // No permitir borrar 'main' para asegurar funcionamiento básico
        if (boardId === 'main') return;
        set((state) => ({ boards: state.boards.filter(b => b.id !== boardId) }));
      },

      resetBoards: () => {
        // Limpiamos persistencia y estado
        localStorage.removeItem('cube-game-storage');
        set({ boards: [initializeMainBoard(), initializeSecondBoard()], outputBoardCubes: [], commands: [], history: [] });
      },

      queuePlaceCommand: (cubeId: string, position: Position, boardId: string) => {
        const state = get();
        const board = state.boards.find(b => b.id === boardId);

        if (!board) {
          console.error('❌ Tablero no encontrado:', boardId);
          return false;
        }

        const cubes = board.cubes;
        const boardSize = board.size;

        // Verificar duplicados
        const existingCube = cubes.find(c => c.id === cubeId && (c.logical || c.physical));
        if (existingCube) return false;

        // Validar colocación
        const error = canPlaceCube(cubes, position, boardSize);
        if (error) {
          console.error('❌ Error al colocar cubo:', error);
          return false;
        }

        // Buscar cubo en el array inicializado
        const existingCubeInArray = cubes.find(c => c.id === cubeId);
        if (!existingCubeInArray) return false;

        set((state) => {
          // Actualizar el tablero específico en el array boards
          const updatedBoards = state.boards.map(b => {
            if (b.id !== boardId) return b;

            const updatedCubes = b.cubes.map(c =>
              c.id === cubeId
                ? { ...c, position, logical: true, physical: false }
                : c
            );
            return { ...b, cubes: updatedCubes };
          });

          return {
            boards: updatedBoards,
            commands: [
              ...state.commands,
              {
                type: 'PLACE',
                cubeId,
                position,
                targetPosition: position,
                boardId, // Nuevo campo obligatorio
                boardType: boardId, // Legacy alias
              }
            ]
          };
        });

        return true;
      },

      queueRemoveCommand: (cubeId: string, boardId: string, destinationBoardId?: string, destinationPosition?: { x: number; y: number }) => {
        const state = get();

        // 1. Identificar tablero y cubos de origen
        let cubes: Cube[] = [];
        let boardConfig: BoardConfig | undefined;

        if (boardId === 'output') {
          cubes = state.outputBoardCubes;
        } else {
          boardConfig = state.boards.find(b => b.id === boardId);
          if (!boardConfig) {
            console.error('❌ Tablero origen no encontrado:', boardId);
            return false;
          }
          cubes = boardConfig.cubes;
        }

        // Buscar el cubo por ID en los cubos físicos
        const cubeToRemove = cubes.find((c) => c.id === cubeId && c.physical === true);

        if (!cubeToRemove) {
          console.error('❌ Cubo no encontrado o no está colocado físicamente:', cubeId);
          return false;
        }

        console.log('🔍 Intentando remover cubo:', {
          cubeId: cubeToRemove.id,
          position: cubeToRemove.position,
          desde: boardId,
        });

        const finalDestinationId = destinationBoardId || 'output';

        // Generar nuevo estado
        set((state) => {
          // 1. Remover del origen
          let updatedBoards = [...state.boards];
          let updatedOutputBoard = [...state.outputBoardCubes];

          if (boardId === 'output') {
            updatedOutputBoard = updatedOutputBoard.filter(c => c.id !== cubeId);
          } else {
            updatedBoards = updatedBoards.map(b => {
              if (b.id !== boardId) return b;
              return {
                ...b,
                cubes: b.cubes.map(c => c.id === cubeId ? { ...c, logical: false, physical: true } : c)
              };
            });
          }


          // 2. Lógica de "Fantasma" en Destino
          if (destinationPosition && finalDestinationId !== 'output') {
            const destBoard = updatedBoards.find(b => b.id === finalDestinationId);
            if (destBoard) {
              const { x, y } = destinationPosition;
              // Calcular Z basado en cubos FISICOS actuales del destino
              const z = destBoard.cubes.filter(c => c.physical && c.position.x === x && c.position.y === y).length;

              const ghostCube = {
                ...cubeToRemove, // Usar mismo ID
                position: { x, y, z },
                logical: true,
                physical: false // Fantasma
              };

              updatedBoards = updatedBoards.map(b => {
                if (b.id !== finalDestinationId) return b;
                return { ...b, cubes: [...b.cubes, ghostCube] };
              });
            }
          } else if (finalDestinationId === 'output') {
            // Si va a output, lo agregamos "mentalmente"
            const preMovedCube = { ...cubeToRemove, logical: true, physical: false };
            updatedOutputBoard = [...updatedOutputBoard, preMovedCube];
          }

          return {
            boards: updatedBoards,
            outputBoardCubes: updatedOutputBoard,
            commands: [
              ...state.commands,
              {
                type: 'REMOVE',
                cubeId,
                position: cubeToRemove.position,
                destinationPosition: destinationPosition ? { ...destinationPosition, z: 0 } : undefined,
                boardId, // Origen
                destinationBoardId: finalDestinationId, // Destino
                // Legacy mapping
                boardType: (boardId === 'main' || boardId === 'second' || boardId === 'output') ? boardId : 'main',
                destinationBoard: (finalDestinationId === 'main' || finalDestinationId === 'second' || finalDestinationId === 'output') ? finalDestinationId : 'output'
              }
            ]
          };
        });

        return true;
      },

      clearCommands: () => {
        set((state) => ({
          commands: [],
          // Limpiar fantasmas en todos los tableros
          boards: state.boards.map(b => ({
            ...b,
            cubes: b.cubes.filter(c => c.physical === true)
          })),
          outputBoardCubes: [],
        }));
      },

      executeAllCommands: () => {
        const { commands, boards, outputBoardCubes, history } = get();

        console.log('🚀 ===== EJECUTANDO COMANDOS (GO) =====');

        let currentBoards = boards.map(b => ({ ...b, cubes: [...b.cubes] }));
        let currentOutput = [...outputBoardCubes];

        commands.forEach((command, index) => {
          console.log(`Ejecutando ${index + 1}: ${command.type}`);

          if (command.type === 'PLACE') {
            const boardIndex = currentBoards.findIndex(b => b.id === command.boardId);
            if (boardIndex >= 0) {
              currentBoards[boardIndex].cubes = currentBoards[boardIndex].cubes.map(c =>
                c.id === command.cubeId ? { ...c, physical: true, logical: true } : c
              );
            }
          } else if (command.type === 'REMOVE') {
            const originId = command.boardId;
            const destId = command.destinationBoardId || 'output';

            let cubeToMove: Cube | undefined;

            // 1. Sacar del origen
            if (originId === 'output') {
              cubeToMove = currentOutput.find(c => c.id === command.cubeId);
              currentOutput = currentOutput.filter(c => c.id !== command.cubeId);
            } else {
              const originBoardIndex = currentBoards.findIndex(b => b.id === originId);
              if (originBoardIndex >= 0) {
                const originCubes = currentBoards[originBoardIndex].cubes;
                cubeToMove = originCubes.find(c => c.id === command.cubeId);
                currentBoards[originBoardIndex].cubes = originCubes.filter(c => c.id !== command.cubeId);
              }
            }

            // 2. Poner en destino
            if (cubeToMove) {
              let finalPos = command.position;

              if (destId === 'output') {
                currentOutput.push({ ...cubeToMove, physical: true, logical: true });
              } else {
                const destBoardIndex = currentBoards.findIndex(b => b.id === destId);
                if (destBoardIndex >= 0) {
                  if (command.destinationPosition) {
                    const { x, y } = command.destinationPosition;
                    const z = currentBoards[destBoardIndex].cubes.filter(c => c.physical && c.position.x === x && c.position.y === y).length;
                    finalPos = { x, y, z };
                  }

                  const movedCube = { ...cubeToMove, position: finalPos, physical: true, logical: true };

                  // Reemplazar fantasma si existe
                  const existingIdx = currentBoards[destBoardIndex].cubes.findIndex(c => c.id === movedCube.id);
                  if (existingIdx >= 0) {
                    currentBoards[destBoardIndex].cubes[existingIdx] = movedCube;
                  } else {
                    currentBoards[destBoardIndex].cubes.push(movedCube);
                  }
                }
              }
            }
          }
        });

        set({
          boards: currentBoards,
          outputBoardCubes: currentOutput,
          commands: [],
          history: [...history, ...commands]
        });

        console.log('✅ Ejecución completada. Tableros actualizados:', currentBoards.length);
      },

      undo: () => {
        const { history } = get();
        if (history.length === 0) return;
        const lastCommands = history.slice(0, -1);
        set({ history: lastCommands, commands: [] });
        get().clearCommands();
      },

      isCommandQueueEmpty: () => get().commands.length === 0,

      getCommandError: (command: Command) => {
        return null;
      },
    }),
    {
      name: 'cube-game-storage',
      partialize: (state) => ({ boards: state.boards, history: state.history }), // Solo persistir tableros e historial
    }
  )
);
