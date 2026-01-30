// Componente del Tablero - Vista 2D usando tabla HTML

import React, { useState } from 'react';
import { Cube as CubeType, Position } from '../types';
import { getCubesInColumn } from '../game/rules';
import '../styles/board.css';

interface BoardProps {
  cubes: CubeType[];
  boardSize: { width: number; height: number; depth: number };
  selectedCubeId?: string | null;
  onCubeSelect?: (cubeId: string, position: Position) => void;
  onCubeClick: (cubeId: string, position: { x: number; y: number }) => void;
  onEmptyCellClick?: (position: { x: number; y: number }) => void;
  mode?: 'PLACE' | 'REMOVE' | 'MOVE';
  selectedOriginCell?: { x: number; y: number } | null;
  selectedDestinationCell?: { x: number; y: number } | null;
}

type LayerDetails = {
  type: 'column' | 'row';
  index: number;
  // Grid 2D: [y/x][z] -> cubeId o null
  grid: Array<Array<string | null>>;
  labels: string[]; // Etiquetas de columnas (0-4 para filas, 0-4 para columnas)
} | null;

const Board: React.FC<BoardProps> = ({
  cubes,
  boardSize,
  selectedCubeId: externalSelectedCubeId,
  onCubeSelect,
  onCubeClick,
  onEmptyCellClick,
  mode = 'PLACE',
  selectedOriginCell = null,
  selectedDestinationCell = null,
}) => {
  // Usar directamente el cubo seleccionado desde props (sincronizado con selector)
  const selectedCubeId = externalSelectedCubeId || null;

  // State para mostrar detalles de niveles
  const [layerDetails, setLayerDetails] = useState<LayerDetails>(null);

  const handleDestinationClick = (x: number, y: number) => {
    console.log('🖱️ Click en Board tablero principal:', { x, y, selectedCubeId });

    if (!selectedCubeId) {
      console.log('  ⚠️ No hay cubo seleccionado, ignorando click');
      return;
    }

    // Obtener altura de la columna destino
    const columnCubes = getCubesInColumn(cubes, x, y);
    const z = columnCubes.length;

    const position: Position = { x, y, z };

    console.log('  → Llamando onCubeSelect desde Board');
    // Llamar al callback con cubo ID y posición destino
    if (onCubeSelect) {
      onCubeSelect(selectedCubeId, position);
    }
  };

  const handleColumnHeaderClick = (x: number) => {
    // Crear grid [z][y] - filas por Z (niveles), columnas por Y (filas)
    const grid: Array<Array<string | null>> = Array(boardSize.height)
      .fill(null)
      .map(() => Array(boardSize.height).fill(null));

    for (let z = 0; z < boardSize.height; z++) {
      for (let y = 0; y < boardSize.height; y++) {
        const cube = cubes.find(
          (c) =>
            c.logical &&
            c.position.x === x &&
            c.position.y === y &&
            c.position.z === z
        );
        if (cube) {
          grid[z][y] = cube.id;
        }
      }
    }

    setLayerDetails({
      type: 'column',
      index: x,
      grid,
      labels: Array.from({ length: boardSize.height }, (_, i) => String(i)),
    });
  };

  const handleRowHeaderClick = (y: number) => {
    // Crear grid [z][x] - filas por Z (niveles), columnas por X (columnas)
    const grid: Array<Array<string | null>> = Array(boardSize.height)
      .fill(null)
      .map(() => Array(boardSize.width).fill(null));

    for (let z = 0; z < boardSize.height; z++) {
      for (let x = 0; x < boardSize.width; x++) {
        const cube = cubes.find(
          (c) =>
            c.logical &&
            c.position.x === x &&
            c.position.y === y &&
            c.position.z === z
        );
        if (cube) {
          grid[z][x] = cube.id;
        }
      }
    }

    setLayerDetails({
      type: 'row',
      index: y,
      grid,
      labels: Array.from({ length: boardSize.width }, (_, i) => String(i)),
    });
  };
  const renderCell = (x: number, y: number) => {
    const columnCubes = getCubesInColumn(cubes, x, y);

    // Separar cubos lógicos y físicos
    const logicalCubes = columnCubes.filter(c => c.logical && !c.physical);
    const physicalCubes = columnCubes.filter(c => c.physical);

    const topLogical = logicalCubes.length > 0 ? logicalCubes[logicalCubes.length - 1] : null;
    const topPhysical = physicalCubes.length > 0 ? physicalCubes[physicalCubes.length - 1] : null;

    // Mostrar primero físico, luego lógico
    const topCube = topPhysical || topLogical;
    const isLogical = topCube && !topCube.physical;
    const isPhysical = topCube && topCube.physical;

    let cellClassName = 'board-cell';
    if (isPhysical) {
      cellClassName += ' board-cell--physical';
    } else if (isLogical) {
      cellClassName += ' board-cell--logical';
    }

    // Agregar clase si es removible (modo REMOVE y tiene cubo físico)
    if (mode === 'REMOVE' && topCube && isPhysical) {
      cellClassName += ' board-cell--removable';
    }

    // Agregar clase si es movible (modo MOVE y tiene cubo físico)
    if (mode === 'MOVE' && topCube && isPhysical) {
      cellClassName += ' board-cell--movable';
    }

    // Agregar clases de selección específicas a esta celda
    if (selectedOriginCell && selectedOriginCell.x === x && selectedOriginCell.y === y) {
      cellClassName += ' cell-selected-origin';
    }
    if (selectedDestinationCell && selectedDestinationCell.x === x && selectedDestinationCell.y === y) {
      cellClassName += ' cell-selected-destination';
    }

    const handleClick = () => {
      console.log('🟠 [Board1] Click en celda:', { x, y, mode, topCube: topCube?.id, isPhysical, selectedOriginCell });

      if (mode === 'PLACE' && selectedCubeId) {
        console.log('  → Modo PLACE, llamando handleDestinationClick');
        handleDestinationClick(x, y);
      } else if (mode === 'REMOVE') {
        if (topCube && isPhysical) {
          // Hay un cubo físico: seleccionar como origen o destino
          console.log('🗑️ [Board1] Click en cubo (REMOVE):', {
            cubeId: topCube.id,
            position: topCube.position,
            columnPosition: { x, y },
          });
          onCubeClick(topCube.id, { x, y });
        } else if (onEmptyCellClick) {
          // Celda vacía: marcar como destino (el origen puede estar en otro tablero)
          console.log('📍 [Board1] Click en celda vacía como destino:', { x, y });
          onEmptyCellClick({ x, y });
        } else {
          console.log('  → Click ignorado en REMOVE:', { hasCube: !!topCube, isPhysical, hasOnEmptyCellClick: !!onEmptyCellClick });
        }
      } else if (mode === 'MOVE') {
        if (topCube && isPhysical) {
          // Hay un cubo físico: seleccionar como origen o destino
          console.log('🔄 [Board1] Click en cubo (MOVE):', {
            cubeId: topCube.id,
            position: topCube.position,
            columnPosition: { x, y },
          });
          onCubeClick(topCube.id, { x, y });
        } else if (onEmptyCellClick) {
          // Celda vacía: marcar como destino (el origen puede estar en otro tablero)
          console.log('📍 [Board1] Click en celda vacía como destino MOVE:', { x, y });
          onEmptyCellClick({ x, y });
        } else {
          console.log('  → Click ignorado en MOVE:', { hasCube: !!topCube, isPhysical, hasOnEmptyCellClick: !!onEmptyCellClick });
        }
      } else {
        console.log('  → Click ignorado. Condiciones:', { mode, selectedCubeId, hasCube: !!topCube });
      }
    };

    const getCursor = () => {
      if (mode === 'PLACE' && selectedCubeId) return 'pointer';
      if (mode === 'REMOVE' && topCube && isPhysical) return 'pointer';
      if (mode === 'REMOVE' && selectedOriginCell && !topCube) return 'pointer'; // Celda vacía como destino
      if (mode === 'MOVE' && topCube && isPhysical) return 'pointer'; // Cubo como origen
      if (mode === 'MOVE' && selectedOriginCell && !topCube) return 'pointer'; // Celda vacía como destino
      return 'default';
    };

    return (
      <td
        key={`cell-${x}-${y}`}
        className={cellClassName}
        onClick={handleClick}
        title={`(${x},${y}) - Cubos: ${columnCubes.length}`}
        style={{ cursor: getCursor() }}
      >
        {topCube && (
          <>
            <span className="cell-cube-id">{topCube.id}</span>
            {columnCubes.length > 1 && (
              <span className="cell-stack-badge">+{columnCubes.length - 1}</span>
            )}
          </>
        )}
      </td>
    );
  };

  return (
    <div className="board" id="tablero-destino-principal-1">
      <h2>📊 Tablero Destino Principal 1</h2>
      <div className="board-info">
        <span>ID: #tablero-destino-principal-1 | Grilla: {boardSize.width}×{boardSize.height} | Altura máx: {boardSize.depth}</span>
      </div>

      {/* Modal de Detalles de Niveles */}
      {layerDetails && (
        <div className="layer-details-modal" id="layer-details-modal">
          <div className="layer-details-content">
            <div className="layer-details-header">
              <h3>
                {layerDetails.type === 'column'
                  ? `📊 Detalles - Columna ${layerDetails.index + 1}`
                  : `📊 Detalles - Fila ${layerDetails.index + 1}`}
              </h3>
              <button
                className="close-btn"
                onClick={() => setLayerDetails(null)}
              >
                ✕
              </button>
            </div>

            <div className="layer-details-table-wrapper">
              <table className="layer-details-table">
                <thead>
                  <tr>
                    <th className="grid-corner-cell">#</th>
                    {layerDetails.labels.map((_, idx) => (
                      <th key={`z-${idx}`} className="grid-header-cell">
                        {layerDetails.type === 'column' ? `F${idx + 1}` : `C${idx + 1}`}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {layerDetails.grid.map((row, rowIdx) => (
                    <tr key={`grid-row-${rowIdx}`}>
                      <td className="grid-row-label">
                        N{rowIdx + 1}
                      </td>
                      {row.map((cubeId, colIdx) => (
                        <td
                          key={`grid-cell-${rowIdx}-${colIdx}`}
                          className={`grid-cell ${cubeId ? 'grid-cell--filled' : 'grid-cell--empty'}`}
                        >
                          {cubeId || ''}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedCubeId ? (
        <>
          <div className="selection-info placement-info">
            Colocando: <strong>{selectedCubeId}</strong> - Click en celda destino
          </div>
          <div className="board-table-wrapper">
            <table className="board-table" id="tabla-destino-principal-1">
              <thead>
                <tr className="board-header-row">
                  <th className="board-header-cell corner-cell">F \ C</th>
                  {Array.from({ length: boardSize.width }).map((_, x) => (
                    <th
                      key={`col-header-${x}`}
                      className="board-header-cell board-header-clickable"
                      onClick={() => handleColumnHeaderClick(x)}
                      title={`Click para ver niveles de columna ${x + 1}`}
                    >
                      C{x + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: boardSize.height }).map((_, y) => (
                  <tr key={`row-${y}`} className="board-row">
                    <th
                      className="board-header-cell row-header board-header-clickable"
                      onClick={() => handleRowHeaderClick(y)}
                      title={`Click para ver niveles de fila ${y + 1}`}
                    >
                      F{y + 1}
                    </th>
                    {Array.from({ length: boardSize.width }).map((_, x) =>
                      renderCell(x, y)
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="selection-info empty-info">
            Selecciona un cubo en "Cubos Disponibles" para ver el tablero
          </div>
          <div className="board-table-wrapper">
            <table className="board-table" id="tabla-destino-principal-1">
              <thead>
                <tr className="board-header-row">
                  <th className="board-header-cell corner-cell">F \ C</th>
                  {Array.from({ length: boardSize.width }).map((_, x) => (
                    <th
                      key={`col-header-${x}`}
                      className="board-header-cell board-header-clickable"
                      onClick={() => handleColumnHeaderClick(x)}
                      title={`Click para ver niveles de columna ${x + 1}`}
                    >
                      C{x + 1}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: boardSize.height }).map((_, y) => (
                  <tr key={`row-${y}`} className="board-row">
                    <th
                      className="board-header-cell row-header board-header-clickable"
                      onClick={() => handleRowHeaderClick(y)}
                      title={`Click para ver niveles de fila ${y + 1}`}
                    >
                      F{y + 1}
                    </th>
                    {Array.from({ length: boardSize.width }).map((_, x) =>
                      renderCell(x, y)
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default Board;
