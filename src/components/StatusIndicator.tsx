// Indicador de estado del juego

import React from 'react';
import '../styles/status.css';

interface StatusIndicatorProps {
  cubesCount: number;
  commandsCount: number;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ cubesCount, commandsCount }) => {
  return (
    <div className="status-indicator">
      <h3>Estado</h3>
      <div className="status-item">
        <span className="status-label">Cubos en el tablero:</span>
        <span className="status-value">{cubesCount}</span>
      </div>
      <div className="status-item">
        <span className="status-label">Comandos pendientes:</span>
        <span className="status-value command-count">{commandsCount}</span>
      </div>
      <div className="status-message">
        {commandsCount === 0 ? (
          <p>✓ Listo para nuevos comandos</p>
        ) : (
          <p>⏳ Presiona GO para ejecutar {commandsCount} comando{commandsCount !== 1 ? 's' : ''}</p>
        )}
      </div>
    </div>
  );
};

export default StatusIndicator;
