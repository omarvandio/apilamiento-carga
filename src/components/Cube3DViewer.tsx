// Componente visualizador 3D del cubo tipo Rubik

import React, { useState, useRef, useEffect } from 'react';
import { Cube as CubeType } from '../types';
import '../styles/cube3d.css';

interface Cube3DViewerProps {
  cubes: CubeType[];
  boardSize: { width: number; height: number; depth: number };
  mode?: 'PLACE' | 'REMOVE' | 'MOVE';
  onCubeClick?: (cubeId: string) => void;
}

type RotationState = {
  rotateX: number;
  rotateY: number;
  rotateZ: number;
};

type MouseState = {
  isPressed: boolean;
  startX: number;
  startY: number;
};

const Cube3DViewer: React.FC<Cube3DViewerProps> = ({ cubes, boardSize, mode = 'PLACE', onCubeClick }) => {
  const [rotation, setRotation] = useState<RotationState>({
    rotateX: 0,   // Align Z-axis upwards
    rotateY: 0,   // No horizontal rotation
    rotateZ: 0,   // No twist
  });

  const [mouseState, setMouseState] = useState<MouseState>({
    isPressed: false,
    startX: 0,
    startY: 0,
  });

  // Estado para el zoom (escala)
  const [scale, setScale] = useState(1);

  // Estado de Foco (para click-to-zoom)
  const [isFocused, setIsFocused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Crear mapa de cubos por posición para búsqueda rápida
  const cubeMap = new Map(
    cubes
      .filter(c => c.physical)
      .map(c => [`${c.position.x},${c.position.y},${c.position.z}`, c])
  );

  // Hook para manejar el evento wheel nativo
  useEffect(() => {
    const element = stageRef.current;
    if (!element) return;

    const handleWheelNative = (e: WheelEvent) => {
      // Si el elemento TIENE foco, consumimos el evento (zoom) PREVINIENDO el scroll
      if (document.activeElement === element) {
        e.preventDefault();
        const delta = e.deltaY * -0.001;
        setScale(prev => Math.min(Math.max(0.2, prev + delta), 4));
      }
      // Si NO tiene foco, no hacemos nada -> el evento burbujea y hace scroll normal
    };

    // { passive: false } es CRUCIAL para poder llamar a preventDefault
    element.addEventListener('wheel', handleWheelNative, { passive: false });

    return () => {
      element.removeEventListener('wheel', handleWheelNative);
    };
  }, []); // Solo al montar

  // Mouse down - iniciar drag y dar foco
  const handleMouseDown = (e: React.MouseEvent) => {
    // Dar foco explícitamente al hacer clic
    if (stageRef.current) stageRef.current.focus();

    setMouseState({
      isPressed: true,
      startX: e.clientX,
      startY: e.clientY,
    });
  };

  // Mouse move - rotar durante drag
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!mouseState.isPressed) return;

    const deltaX = e.clientX - mouseState.startX;
    const deltaY = e.clientY - mouseState.startY;

    setRotation(prev => ({
      rotateX: prev.rotateX - deltaY * 0.5,
      rotateY: prev.rotateY + deltaX * 0.3,
      rotateZ: prev.rotateZ + deltaX * 0.5,
    }));

    setMouseState(prev => ({
      ...prev,
      startX: e.clientX,
      startY: e.clientY,
    }));
  };

  // Mouse up - terminar drag
  const handleMouseUp = () => {
    setMouseState(prev => ({
      ...prev,
      isPressed: false,
    }));
  };

  // Reset rotación y zoom
  const resetView = () => {
    setRotation({ rotateX: 0, rotateY: 0, rotateZ: 0 });
    setScale(1);
    if (stageRef.current) stageRef.current.focus();
  };

  // Generar todas las posiciones del cubo
  const generateCubes = () => {
    const cubeElements = [];
    const cubeSize = 45;

    for (let x = 0; x < boardSize.width; x++) {
      for (let y = 0; y < boardSize.height; y++) {
        for (let z = 0; z < boardSize.depth; z++) {
          const key = `${x},${y},${z}`;
          const cube = cubeMap.get(key);
          const hasValue = !!cube;

          const posX = (x - boardSize.width / 2) * 50 + 25;
          const posY = (y - boardSize.height / 2) * 50 + 25;
          const posZ = z * 50;

          cubeElements.push(
            <div
              key={key}
              className={`cube-unit-3d ${hasValue ? 'cube-unit-3d--filled' : 'cube-unit-3d--empty'} ${mode === 'REMOVE' && hasValue ? 'cube-unit-3d--removable' : ''}`}
              style={{
                transform: `translate3d(${posX}px, ${posY}px, ${posZ}px)`,
                width: `${cubeSize}px`,
                height: `${cubeSize}px`,
                cursor: mode === 'REMOVE' && hasValue ? 'pointer' : 'default',
              }}
              title={`(${x}, ${y}, ${z}) ${hasValue ? cube?.id : 'vacío'}`}
              onClick={(e) => {
                // Click en un cubo también debería dar foco al padre si es necesario, 
                // pero handleMouseDown en el padre ya lo hace.
                if (mode === 'REMOVE' && hasValue && cube && onCubeClick) {
                  e.stopPropagation();
                  onCubeClick(cube.id);
                }
              }}
            >
              {hasValue && (
                <>
                  <div className="cube-face cube-front" style={{ backgroundColor: '#667eea' }}><span className="cube-label">{cube?.id}</span></div>
                  <div className="cube-face cube-back" style={{ backgroundColor: '#5568d3' }}></div>
                  <div className="cube-face cube-right" style={{ backgroundColor: '#764ba2' }}><span className="cube-label">{cube?.id}</span></div>
                  <div className="cube-face cube-left" style={{ backgroundColor: '#6a3c9a' }}><span className="cube-label">{cube?.id}</span></div>
                  <div className="cube-face cube-top" style={{ backgroundColor: '#8a5ac2' }}><span className="cube-label">{cube?.id}</span></div>
                  <div className="cube-face cube-bottom" style={{ backgroundColor: '#5a2c82' }}><span className="cube-label">{cube?.id}</span></div>
                </>
              )}
            </div>
          );
        }
      }
    }
    return cubeElements;
  };

  const generateAxes = () => {
    const axisLength = 200;
    return (
      <>
        <div className="axis-line axis-x" style={{ transform: `translateZ(0px) rotateY(0deg)`, width: `${axisLength}px`, height: '2px', backgroundColor: '#ff4444', position: 'absolute', left: '50%', top: '50%', transformOrigin: 'left center', opacity: 0.8 }} title="Eje X (columnas)">
          <span style={{ position: 'absolute', right: '-20px', top: '-8px', fontSize: '12px', fontWeight: 'bold', color: '#ff4444' }}>X</span>
        </div>
        <div className="axis-line axis-y" style={{ transform: `rotateZ(90deg)`, width: `${axisLength}px`, height: '2px', backgroundColor: '#44ff44', position: 'absolute', left: '50%', top: '50%', transformOrigin: 'left center', opacity: 0.8 }} title="Eje Y (filas)">
          <span style={{ position: 'absolute', right: '-20px', top: '-8px', fontSize: '12px', fontWeight: 'bold', color: '#44ff44' }}>Y</span>
        </div>
        <div className="axis-line axis-z" style={{ transform: `rotateX(90deg)`, width: `2px`, height: `${axisLength}px`, backgroundColor: '#4444ff', position: 'absolute', left: '50%', top: '50%', transformOrigin: 'center top', opacity: 0.8 }} title="Eje Z (niveles/altura)">
          <span style={{ position: 'absolute', left: '8px', top: `${axisLength + 5}px`, fontSize: '12px', fontWeight: 'bold', color: '#4444ff' }}>Z</span>
        </div>
      </>
    );
  };

  return (
    <div className="cube3d-container">
      <h2>�️ Visualizador de Apilamiento 3D</h2>

      <div className="cube3d-info-header">
        {/* Mensaje dinámico según foco */}
        <p style={{ color: isFocused ? '#667eea' : '#666', fontWeight: isFocused ? 'bold' : 'normal' }}>
          {isFocused
            ? '🔍 MUEVE LA RUEDA para hacer ZOOM (Click fuera para soltar)'
            : '👆 Haz CLICK en el cubo para rotar y activar zoom'}
        </p>
      </div>

      <div
        ref={stageRef}
        className="cube3d-stage"
        tabIndex={0} // Permite que el div reciba foco del teclado/click
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          cursor: mouseState.isPressed ? 'grabbing' : 'grab',
          // Feedback visual sutil cuando tiene foco
          boxShadow: isFocused ? '0 0 0 2px rgba(102, 126, 234, 0.5)' : 'none',
          outline: 'none', // Quitamos el outline default del browser
          transition: 'box-shadow 0.2s'
        }}
      >
        <div
          className="cube3d-scene"
          style={{
            transform: `scale3d(${scale}, ${scale}, ${scale}) rotateX(${rotation.rotateX}deg) rotateY(${rotation.rotateY}deg) rotateZ(${rotation.rotateZ}deg)`,
          }}
        >
          {generateAxes()}
          {generateCubes()}
        </div>
      </div>

      <div className="cube3d-controls">
        <button
          onClick={resetView}
          className="reset-btn"
          title="Resetear vista y zoom"
        >
          ⟲ Reset Vista
        </button>
      </div>

      <div className="cube3d-info">
        <p>
          <strong>Dimensiones:</strong> {boardSize.width}×{boardSize.height}×{boardSize.depth}
        </p>
        <p>
          <strong>Cubos ocupados:</strong> {cubes.filter(c => c.physical).length} / {boardSize.width * boardSize.height * boardSize.depth}
        </p>
        <p className="cube3d-legend">
          <span className="legend-filled">■</span> Ocupado
          <span className="legend-empty">■</span> Vacío
        </p>
        <div className="axes-legend">
          <div className="axes-legend-item">
            <div className="axes-legend-box" style={{ backgroundColor: '#ff4444' }}></div>
            <span><strong>X</strong> = Columnas (0-{boardSize.width - 1})</span>
          </div>
          <div className="axes-legend-item">
            <div className="axes-legend-box" style={{ backgroundColor: '#44ff44' }}></div>
            <span><strong>Y</strong> = Filas (0-{boardSize.height - 1})</span>
          </div>
          <div className="axes-legend-item">
            <div className="axes-legend-box" style={{ backgroundColor: '#4444ff' }}></div>
            <span><strong>Z</strong> = Niveles (0-{boardSize.depth - 1})</span>
          </div>
        </div>
      </div>
      {/* Display de coordenadas/rotación */}
      <div className="cube3d-rotation-display">
        <div className="rotation-value">
          <span className="rotation-label">X:</span>
          <span className="rotation-number">{rotation.rotateY.toFixed(1)}°</span>
        </div>
        <div className="rotation-value">
          <span className="rotation-label">Y:</span>
          <span className="rotation-number">{rotation.rotateX.toFixed(1)}°</span>
        </div>
        <div className="rotation-value">
          <span className="rotation-label">Z:</span>
          <span className="rotation-number">{rotation.rotateZ.toFixed(1)}°</span>
        </div>
        <div className="rotation-value">
          <span className="rotation-label">🔍:</span>
          <span className="rotation-number">{scale.toFixed(1)}x</span>
        </div>
      </div>

      <div className="cube3d-info-header" style={{ fontSize: '0.85rem', marginTop: '10px' }}>
        <p>💡 Arrastra hacia arriba/abajo para rotar X (inclinación) | Hacia izq/der para rotar Y y Z (horizontal + twist)</p>
      </div>
    </div>
  );
};

export default Cube3DViewer;
