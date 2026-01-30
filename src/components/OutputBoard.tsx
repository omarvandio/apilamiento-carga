// Tablero de salidas - cubos removidos

import React from 'react';
import { Cube } from '../types';
import '../styles/output-board.css';

interface OutputBoardProps {
  cubes: Cube[];
  onCubeClick: (cubeId: string) => void;
  mode: 'PLACE' | 'REMOVE' | 'MOVE';
}

const OutputBoard: React.FC<OutputBoardProps> = ({ cubes, onCubeClick, mode }) => {
  // Filtrar solo cubos que están en el tablero de salidas
  const outputCubes = cubes.filter((c) => c.logical || c.physical);

  const handleCubeClick = (cubeId: string) => {
    if (mode === 'REMOVE' && onCubeClick) {
      console.log('🖱️ Click en cubo de OutputBoard:', cubeId);
      onCubeClick(cubeId);
    }
  };

  return (
    <div className="output-board" id="tablero-salidas">
      <h3>📤 Tablero de Salidas</h3>
      <div className="output-grid">
        {outputCubes.length === 0 ? (
          <p className="empty-message">No hay cubos removidos</p>
        ) : (
          outputCubes.map((cube) => (
            <div
              key={cube.id}
              className={`output-cube ${cube.physical ? 'physical' : 'logical'} ${mode === 'REMOVE' ? 'removable' : ''}`}
              title={`Cubo ${cube.id}${mode === 'REMOVE' ? ' - Click para eliminar' : ''}`}
              onClick={() => handleCubeClick(cube.id)}
              style={{ cursor: mode === 'REMOVE' ? 'pointer' : 'default' }}
            >
              <span>{cube.id}</span>
            </div>
          ))
        )}
      </div>
      <div className="output-info">
        <small>Cubos removidos: {outputCubes.length}</small>
      </div>
    </div>
  );
};

export default OutputBoard;
