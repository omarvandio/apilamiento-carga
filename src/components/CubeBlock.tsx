// Componente individual de cubo - Vista 2D

import React from 'react';
import { Cube as CubeType } from '../types';
import '../styles/cube.css';

interface CubeBlockProps {
  cube: CubeType;
  zIndex: number;
  onClick: () => void;
}

const CubeBlock: React.FC<CubeBlockProps> = ({ cube, zIndex, onClick }) => {
  const statusClass = cube.physical ? 'cube-physical' : 'cube-logical';
  const level = zIndex + 1; // Nivel 1, 2, 3, etc.

  return (
    <div
      className={`cube ${statusClass}`}
      style={{
        opacity: cube.physical ? 1 : 0.6,
        zIndex: zIndex,
        padding: '10px 8px',
      }}
      onClick={onClick}
      title={`${cube.id} | Nivel: ${level} | Pos: (${cube.position.x},${cube.position.y},${cube.position.z})`}
    >
      <div className="cube-content">
        <div className="cube-id">{cube.id}</div>
        <div className="cube-level">Lvl {level}</div>
      </div>
    </div>
  );
};

export default CubeBlock;
