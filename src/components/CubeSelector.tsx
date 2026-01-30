// Selector de Cubos - Inicio y Destino

import React from 'react';
import { Cube as CubeType, Position } from '../types';
import { getCubesInColumn } from '../game/rules';
import '../styles/cube-selector.css';

interface CubeSelectorProps {
  cubes: CubeType[];
  boardSize: { width: number; height: number; depth: number };
  selectedCubeId?: string | null;
  onCubeSelect: (cubeId: string, position: Position) => void;
  onCubeButtonSelect: (cubeId: string) => void;
}

const CubeSelector: React.FC<CubeSelectorProps> = ({ cubes, boardSize, selectedCubeId: externalSelectedCubeId, onCubeSelect, onCubeButtonSelect }) => {
  // Usar cubo seleccionado desde props (sincronizado con App)
  const selectedCubeId = externalSelectedCubeId || null;

  // Contar cubos activos viendo de arriba hacia abajo
  const physicalCubes = cubes.filter(c => c.physical);
  const activeCubesCount = physicalCubes.length;
  const totalCapacity = boardSize.width * boardSize.height * boardSize.depth;
  const availableSlots = totalCapacity - activeCubesCount;

  // Obtener lista única de cubos (lógicos y físicos)
  // Filtrar solo cubos que NO están en uso (no son logical ni physical)
  const allCubeIds = Array.from(new Set(cubes.filter(c => !c.logical && !c.physical).map(c => c.id))).sort();

  const handleDestinationSelect = (x: number, y: number) => {
    console.log('🖱️ Click en mini tablero CubeSelector:', { x, y, selectedCubeId });

    if (!selectedCubeId) {
      console.log('  ⚠️ No hay cubo seleccionado, ignorando click');
      return;
    }

    // Obtener altura de la columna destino
    const columnCubes = getCubesInColumn(cubes, x, y);
    const z = columnCubes.length; // Siguiente posición disponible

    const position: Position = { x, y, z };

    console.log('  → Llamando onCubeSelect desde CubeSelector mini tablero');
    // Llamar al callback con cubo ID y posición destino
    onCubeSelect(selectedCubeId, position);
  };

  /*   const renderMiniBoard = () => {
      return (
        <div className="board-table-wrapper mini">
          <table className="board-table mini" id="tabla-final-selector">
            <tbody>
              {Array.from({ length: boardSize.height }).map((_, y) => (
                <tr key={`mini-row-${y}`} className="board-row">
                  {Array.from({ length: boardSize.width }).map((_, x) => {
                    const columnCubes = getCubesInColumn(cubes, x, y);
                    const topPhysicalCube = columnCubes.find(c => c.physical);
                    const topLogicalCube = columnCubes.find(c => c.logical && !c.physical);
                    const topCube = topPhysicalCube || topLogicalCube;
                    const heightCount = columnCubes.length;
                    const isPhysical = topCube && topCube.physical;
                    const isLogical = topCube && !topCube.physical && topCube.logical;
  
                    let cellClass = 'board-cell mini-board-cell';
                    if (isPhysical) {
                      cellClass += ' board-cell--physical';
                    } else if (isLogical) {
                      cellClass += ' board-cell--logical';
                    }
  
                    return (
                      <td
                        key={`mini-cell-${x}-${y}`}
                        className={cellClass}
                        onClick={() => handleDestinationSelect(x, y)}
                        title={`(${x},${y}) - Altura: ${heightCount}`}
                      >
                        {topCube && (
                          <>
                            <span className="cell-cube-id">{topCube.id}</span>
                            {heightCount > 1 && (
                              <span className="cell-stack-badge">+{heightCount - 1}</span>
                            )}
                          </>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }; */

  return (
    <div className="cube-selector" id="selector-cubos">
      <h3>🎯 Selector de Cubos</h3>

      {/* Información de Grilla */}
      <div className="grid-info">
        <span>ID: #selector-cubos | Grilla: {boardSize.width}×{boardSize.height} | Altura máx: {boardSize.depth}</span>
        <span className="capacity-info">
          Total: {boardSize.width * boardSize.height * boardSize.depth} | Disponibles: {boardSize.width * boardSize.height * boardSize.depth - cubes.length}
        </span>
      </div>

      {/* Sección de Cubos Disponibles */}
      <div className="selector-section">
        <label className="selector-label">
          📦 Cubos Disponibles:
        </label>
        <div className="cube-list" id="lista-cubos-disponibles">
          {allCubeIds.length === 0 ? (
            <div className="empty-message">Sin cubos</div>
          ) : (
            allCubeIds.map((cubeId) => {
              return (
                <button
                  key={cubeId}
                  className={`cube-button ${selectedCubeId === cubeId ? 'selected' : ''}`}
                  onClick={() => onCubeButtonSelect(selectedCubeId === cubeId ? '' : cubeId)}
                  title={`${cubeId} - Disponible`}
                >
                  <span className="cube-button-id">{cubeId}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Sección de Destino */}
      <div className="selector-section" id="tablero-final-selector">
        <label className="selector-label">
          🎮 Tablero Final (Selecciona Destino):
        </label>
        {selectedCubeId && (
          <div className="destination-info placement-info">
            Colocando: <strong>{selectedCubeId}</strong> - Click en celda destino
          </div>
        )}
        {!selectedCubeId && (
          <div className="destination-info empty-info">
            Selecciona un cubo en "Cubos Disponibles" para ver el tablero
          </div>
        )}
        {/* {renderMiniBoard()} */}
      </div>

      {/* Sección de Estadísticas */}
      <div className="selector-section stats-section" id="stats-cubos">
        <div className="stat-item">
          <span className="stat-label">Cubos Activos:</span>
          <span className="stat-value">{activeCubesCount}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total:</span>
          <span className="stat-value">{totalCapacity}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Disponibles:</span>
          <span className="stat-value available">{availableSlots}</span>
        </div>
      </div>
    </div>
  );
};

export default CubeSelector;
