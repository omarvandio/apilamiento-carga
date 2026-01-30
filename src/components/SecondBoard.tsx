// Segundo tablero 3×2×4 niveles
import React from 'react';
import { useGameStore } from '../store/gameStore';
import { getCubesInColumn } from '../game/rules';
import '../styles/board.css';

interface SecondBoardProps {
  onCubeSelect?: (cubeId: string, position: { x: number; y: number; z: number }) => void;
  onCubeClick?: (cubeId: string, position: { x: number; y: number }) => void;
  onEmptyCellClick?: (position: { x: number; y: number }) => void;
  mode: 'PLACE' | 'REMOVE' | 'MOVE';
  selectedOriginCell?: { x: number; y: number } | null;
  selectedDestinationCell?: { x: number; y: number } | null;
}

const SecondBoard: React.FC<SecondBoardProps> = ({
  onCubeSelect,
  onCubeClick,
  onEmptyCellClick,
  mode,
  selectedOriginCell = null,
  selectedDestinationCell = null,
}) => {
  const { secondBoardCubes, secondBoardSize } = useGameStore();
  const queuePlaceCommand = useGameStore((state) => state.queuePlaceCommand);



  const handleDestinationClick = (x: number, y: number) => {
    console.log('🖱️ Click en SecondBoard (3×2×4):', { x, y, mode });

    if (mode === 'PLACE') {
      // Calcular posición z (altura de la columna)
      const cubesInColumn = getCubesInColumn(secondBoardCubes, x, y);
      const z = cubesInColumn.length;

      // Validar altura máxima (4 niveles: 0, 1, 2, 3)
      if (z >= secondBoardSize.depth) {
        console.warn('⚠️ Altura máxima alcanzada en esta columna');
        return;
      }

      console.log('📍 Posición calculada:', { x, y, z });

      // Encontrar un cubo disponible del segundo tablero (S1-S24)
      const availableCube = secondBoardCubes.find(c => !c.logical && !c.physical);
      if (!availableCube) {
        console.warn('⚠️ No hay cubos disponibles');
        return;
      }

      console.log('📦 Cubo disponible:', availableCube.id);

      // Llamar a queuePlaceCommand con boardType='second'
      queuePlaceCommand(availableCube.id, { x, y, z }, 'second');

      if (onCubeSelect) {
        onCubeSelect(availableCube.id, { x, y, z });
      }
    }
  };

  const handleCubeClick = (cubeId: string, x: number, y: number) => {
    if ((mode === 'REMOVE' || mode === 'MOVE') && onCubeClick) {
      console.log('🖱️ Click en cubo:', cubeId, { x, y, mode });
      onCubeClick(cubeId, { x, y });
    }
  };

  const renderCell = (x: number, y: number) => {

    // Ordenar explícitamente por Z para asegurar que tomamos el de más arriba
    const cubesInColumn = getCubesInColumn(secondBoardCubes, x, y).sort((a, b) => a.position.z - b.position.z);

    // Tomar siempre el cubo superior, sea físico o lógico
    const topCube = cubesInColumn.length > 0 ? cubesInColumn[cubesInColumn.length - 1] : null;

    // Determinar si es lógico o físico
    const isPhysical = topCube ? topCube.physical : false;
    const isLogical = topCube ? (!topCube.physical && topCube.logical) : false;

    // DEBUG: Verificar por qué no se ve el estilo lógico
    if (topCube && !isPhysical) {
      console.log(`🔍 [SecondBoard] Celda [${x},${y}] renderizando cubo fantasma:`, {
        id: topCube.id,
        physical: topCube.physical,
        logical: topCube.logical,
        isLogicalCalculated: isLogical
      });
    }

    const isRemovable = mode === 'REMOVE' && topCube && isPhysical;

    // Agregar clases de selección
    let cellClassName = 'board-cell';

    // Clases de estado del cubo (IMPORTANTE: Esto da el color)
    if (isPhysical) {
      cellClassName += ' board-cell--physical';
    } else if (isLogical) {
      cellClassName += ' board-cell--logical';
    }

    if (mode === 'PLACE') {
      cellClassName += ' board-cell--placeable';
    }
    if (isRemovable && isPhysical) {
      cellClassName += ' board-cell--removable';
    }
    if (mode === 'MOVE' && topCube && isPhysical) {
      cellClassName += ' board-cell--movable';
    }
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
          console.log('🔵 [SecondBoard] Click en CELDA:', { x, y, mode, topCube: topCube?.id, selectedOriginCell });
          if (mode === 'PLACE') {
            console.log('  → Modo PLACE, llamando handleDestinationClick');
            handleDestinationClick(x, y);
          } else if ((mode === 'REMOVE' || mode === 'MOVE') && topCube) {
            // Si hay cubo, seleccionarlo como origen o destino
            console.log('  → Modo', mode, 'con cubo, llamando handleCubeClick');
            handleCubeClick(topCube.id, x, y);
          } else if ((mode === 'REMOVE' || mode === 'MOVE') && !topCube && onEmptyCellClick) {
            // Celda vacía: siempre notificar (el origen puede estar en otro tablero)
            console.log('  → Modo', mode, 'celda vacía, llamando onEmptyCellClick');
            onEmptyCellClick({ x, y });
          }
        }}
        title={`(${x},${y}) - Cubos: ${cubesInColumn.length}`}
        style={{
          cursor: mode !== 'PLACE' && !topCube && !selectedOriginCell ? 'default' : 'pointer',
          // Respaldo visual por si falla la clase CSS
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
      </td>
    );
  };

  return (
    <div className="board" id="tablero-destino-principal-2">
      <h2>📊 Segundo Tablero 2</h2>
      <div className="board-info">
        <span>ID: #tablero-destino-principal-2 | Grilla: {secondBoardSize.width}×{secondBoardSize.height} | Altura máx: {secondBoardSize.depth}</span>
      </div>

      <div className="board-table-wrapper">
        <table className="board-table" id="tabla-destino-principal-2">
          <thead>
            <tr className="board-header-row">
              <th className="board-header-cell corner-cell">F \ C</th>
              {Array.from({ length: secondBoardSize.width }).map((_, x) => (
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
            {Array.from({ length: secondBoardSize.height }).map((_, y) => (
              <tr key={`row-${y}`} className="board-row">
                <th
                  className="board-header-cell row-header board-header-clickable"
                  title={`Fila ${y + 1}`}
                >
                  F{y + 1}
                </th>
                {Array.from({ length: secondBoardSize.width }).map((_, x) =>
                  renderCell(x, y)
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="board-legend">
        <p>📐 Dimensiones: {secondBoardSize.width}×{secondBoardSize.height} columnas</p>
        <p>📏 Altura máxima: {secondBoardSize.depth} niveles (z=0 a z={secondBoardSize.depth - 1})</p>
      </div>
    </div>
  );
};

export default SecondBoard;
