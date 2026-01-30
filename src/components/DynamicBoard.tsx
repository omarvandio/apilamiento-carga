import React from 'react';
import { useGameStore } from '../store/gameStore';
import { getCubesInColumn } from '../game/rules';
import { BoardConfig } from '../types';
import '../styles/board.css';

interface DynamicBoardProps {
    boardConfig: BoardConfig;
    mode: 'PLACE' | 'REMOVE' | 'MOVE';
    onCubeSelect?: (cubeId: string, position: { x: number; y: number; z: number }) => void;
    onCubeClick?: (cubeId: string, position: { x: number; y: number }, boardId: string) => void;
    onEmptyCellClick?: (position: { x: number; y: number }, boardId: string) => void;
    selectedOriginCell?: { x: number; y: number } | null;
    selectedDestinationCell?: { x: number; y: number } | null;
    onDeleteBoard?: (boardId: string) => void;
    onOpen3D?: (boardId: string) => void;
}

const DynamicBoard: React.FC<DynamicBoardProps> = ({
    boardConfig,
    mode,
    onCubeSelect,
    onCubeClick,
    onEmptyCellClick,
    selectedOriginCell = null,
    selectedDestinationCell = null,
    onDeleteBoard,
    onOpen3D
}) => {
    const { id, name, size, cubes } = boardConfig;
    const queuePlaceCommand = useGameStore((state) => state.queuePlaceCommand);

    const handleDestinationClick = (x: number, y: number) => {
        // ... (código existente)
        if (mode === 'PLACE') {
            // Calcular posición z (altura de la columna)
            // Nota: getCubesInColumn filtra solo lógicos (visibles). Para calcular altura física real, 
            // deberíamos contar. Pero la regla es apilar.
            // Usamos el helper existing
            const cubesInColumn = getCubesInColumn(cubes, x, y);
            const z = cubesInColumn.length;

            // Validar altura máxima
            if (z >= size.depth) {
                console.warn('⚠️ Altura máxima alcanzada en esta columna');
                return;
            }

            // Encontrar un cubo disponible de este tablero específico
            const availableCube = cubes.find(c => !c.logical && !c.physical);
            if (!availableCube) {
                console.warn('⚠️ No hay cubos disponibles en este tablero');
                return;
            }

            queuePlaceCommand(availableCube.id, { x, y, z }, id);

            if (onCubeSelect) {
                onCubeSelect(availableCube.id, { x, y, z });
            }
        }
    };

    // ... (rest of helper functions same as original file, skipping to render for brevity in replacement check, but actually we are keeping them. 
    // Wait, the REPLACE BLOCKS must be contiguous. I will replace from start of file down to the return statement to be safe)

    // Better strategy: Replace interface + header JSX block separately if possible, or just the whole file top half.
    // Let's replace from line 6 to 34 (props + start of component) and 150-170 (JSX header).
    // Actually, I'll allow multiple chunks.

    // No, I will replace the Props interface and the JSX header in one go? No, they are far apart.
    // I will use two chunks.

    // Chunk 1: Interface and Component destructuring
    // Chunk 2: JSX Header

    // ... (Wait, `replace_file_content` supports multiple chunks? No, I must use `multi_replace_file_content` or single `replace_file_content`. The tool def says `replace_file_content` is for SINGLE CONTIGUOUS block. I should use `multi_replace_file_content`.)

    // I will use `replace_file_content` to rewrite the whole file, it's safer given the previous error.
    // Or I will try to target just the JSX header first, and then the props if needed? No, props are needed for `onOpen3D`.

    // Let's try `multi_replace_file_content`.


    const handleCubeClick = (cubeId: string, x: number, y: number) => {
        if ((mode === 'REMOVE' || mode === 'MOVE') && onCubeClick) {
            onCubeClick(cubeId, { x, y }, id);
        }
    };

    const renderCell = (x: number, y: number) => {
        // Ordenar explícitamente por Z para asegurar que tomamos el de más arriba
        const cubesInColumn = getCubesInColumn(cubes, x, y).sort((a, b) => a.position.z - b.position.z);

        // Tomar siempre el cubo superior, sea físico o lógico
        const topCube = cubesInColumn.length > 0 ? cubesInColumn[cubesInColumn.length - 1] : null;

        // Determinar si es lógico o físico
        const isPhysical = topCube ? topCube.physical : false;
        const isLogical = topCube ? (!topCube.physical && topCube.logical) : false;
        const isRemovable = mode === 'REMOVE' && topCube && isPhysical;

        // Agregar clases de selección
        let cellClassName = 'board-cell';

        // Clases de estado del cubo
        if (isPhysical) {
            cellClassName += ' board-cell--physical';
        } else if (isLogical) {
            cellClassName += ' board-cell--logical';
        }

        if (mode === 'PLACE') {
            cellClassName += ' board-cell--placeable';
        }
        if (isRemovable) {
            cellClassName += ' board-cell--removable';
        }
        if (mode === 'MOVE' && topCube && isPhysical) {
            cellClassName += ' board-cell--movable';
        }

        // Selección visual
        // Nota: selectedOriginCell es global, necesitamos saber si ESTE tablero es el origen
        // Se asume que el padre controla que selectedOriginCell solo se pase si corresponde a este tablero
        if (selectedOriginCell && selectedOriginCell.x === x && selectedOriginCell.y === y) {
            cellClassName += ' cell-selected-origin';
        }
        if (selectedDestinationCell && selectedDestinationCell.x === x && selectedDestinationCell.y === y) {
            cellClassName += ' cell-selected-destination';
        }

        return (
            <td
                key={`${x}-${y}`}
                className={cellClassName}
                onClick={() => {
                    if (mode === 'PLACE') {
                        handleDestinationClick(x, y);
                    } else if ((mode === 'REMOVE' || mode === 'MOVE') && topCube) {
                        handleCubeClick(topCube.id, x, y);
                    } else if ((mode === 'REMOVE' || mode === 'MOVE') && !topCube && onEmptyCellClick) {
                        onEmptyCellClick({ x, y }, id);
                    }
                }}
                title={`(${x},${y}) - Cubos: ${cubesInColumn.length}`}
                style={{
                    cursor: mode !== 'PLACE' && !topCube && !selectedOriginCell ? 'default' : 'pointer',
                    // Respaldo visual para cubos fantasma
                    backgroundColor: isLogical ? 'rgba(102, 126, 234, 0.4)' : undefined
                }}
            >
                {topCube && (
                    <>
                        <span className="cell-cube-id">{topCube.id}</span>
                        {cubesInColumn.length > 1 && (
                            <span className="cell-stack-badge">+{cubesInColumn.length - 1}</span>
                        )}
                    </>
                )}
                <div className="cell-info">
                    {!topCube && (
                        <span className="cell-empty">vacío</span>
                    )}
                </div>
            </td>
        );
    };

    return (
        <div className="board dynamic-board" id={`board-${id}`}>
            <div className="board-header-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h2 style={{ margin: 0 }}>{name}</h2>
                </div>
                {id !== 'main' && onDeleteBoard && (
                    <button
                        onClick={() => onDeleteBoard(id)}
                        className="delete-board-btn"
                        style={{
                            padding: '4px 8px',
                            background: '#ff4d4f',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '0.8rem'
                        }}
                    >
                        Eliminar
                    </button>
                )}
            </div>

            <div className="board-info">
                <span>ID: #{id} | Grilla: {size.width}×{size.height} | Altura máx: {size.depth}</span>
            </div>

            <div className="board-table-wrapper">
                <table className="board-table">
                    <thead>
                        <tr className="board-header-row">
                            <th
                                className="board-header-cell corner-cell"
                                onClick={() => onOpen3D && onOpen3D(id)}
                                title="Click para ver en 3D"
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: '#cbd5e0',
                                    color: '#2d3748',
                                    fontWeight: 'bold',
                                    fontSize: '0.9rem'
                                }}
                            >
                                🧊 3D
                            </th>
                            {Array.from({ length: size.width }).map((_, x) => (
                                <th
                                    key={`col-header-${x}`}
                                    className="board-header-cell board-header-clickable"
                                    title={`Columna ${x + 1}`}
                                >
                                    C{x + 1}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array.from({ length: size.height }).map((_, y) => (
                            <tr key={`row-${y}`} className="board-row">
                                <th
                                    className="board-header-cell row-header board-header-clickable"
                                    title={`Fila ${y + 1}`}
                                >
                                    F{y + 1}
                                </th>
                                {Array.from({ length: size.width }).map((_, x) =>
                                    renderCell(x, y)
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="board-legend">
                <p>📐 Dimensiones: {size.width}×{size.height}</p>
            </div>
        </div>
    );
};

export default DynamicBoard;
