// Panel de comandos

import React, { useState } from 'react';
import { Command, Position } from '../types';
import '../styles/command-panel.css';

interface CommandPanelProps {
  commands: Command[];
  onAddCommand: (type: 'PLACE' | 'REMOVE', cubeId: string, position: Position) => void;
  onClearCommands: () => void;
  onExecuteAll: () => void;
  isQueueEmpty: boolean;
}

const CommandPanel: React.FC<CommandPanelProps> = ({
  commands,
  onAddCommand,
  onClearCommands,
  onExecuteAll,
  isQueueEmpty,
}) => {
  const [commandType, setCommandType] = useState<'PLACE' | 'REMOVE'>('PLACE');
  const [cubeId, setCubeId] = useState('');
  const [position, setPosition] = useState({ x: 0, y: 0, z: 0 });

  const handleAddCommand = () => {
    if (cubeId.trim()) {
      onAddCommand(commandType, cubeId, position);
      setCubeId('');
    }
  };

  return (
    <div className="command-panel">
      <h3>Panel de Comandos</h3>

      {/*       <div className="input-section">
        <label>
          Tipo:
          <select value={commandType} onChange={(e) => setCommandType(e.target.value as 'PLACE' | 'REMOVE')}>
            <option value="PLACE">PLACE (Colocar)</option>
            <option value="REMOVE">REMOVE (Remover)</option>
          </select>
        </label>

        <label>
          Cubo ID:
          <input
            type="text"
            value={cubeId}
            onChange={(e) => setCubeId(e.target.value)}
            placeholder="ej: cubeA"
          />
        </label>

        <label>
          X:
          <input
            type="number"
            min="0"
            max="4"
            value={position.x}
            onChange={(e) => setPosition({ ...position, x: parseInt(e.target.value) })}
          />
        </label>

        <label>
          Y:
          <input
            type="number"
            min="0"
            max="4"
            value={position.y}
            onChange={(e) => setPosition({ ...position, y: parseInt(e.target.value) })}
          />
        </label>

        <label>
          Z:
          <input
            type="number"
            min="0"
            max="4"
            value={position.z}
            onChange={(e) => setPosition({ ...position, z: parseInt(e.target.value) })}
          />
        </label>

        <button onClick={handleAddCommand}>Agregar Comando</button>
      </div>
*/
        <div className="commands-list">
          <h4>Comandos Pendientes ({commands.length})</h4>
          {commands.length === 0 ? (
            <p className="empty-message">No hay comandos pendientes</p>
          ) : (
            <ul>
              {commands.map((cmd, idx) => (
                <li key={idx}>
                  {cmd.type} {cmd.cubeId} @ ({cmd.position?.x || cmd.targetPosition?.x}, {cmd.position?.y || cmd.targetPosition?.y}, {cmd.position?.z || cmd.targetPosition?.z})
                </li>
              ))}
            </ul>
          )}
        </div>}

      <div className="button-group">
        <button onClick={onExecuteAll} disabled={isQueueEmpty} className="btn-go">
          ▶ GO (Ejecutar)
        </button>
        <button onClick={onClearCommands} disabled={isQueueEmpty} className="btn-clear">
          ✕ Limpiar
        </button>
      </div>
    </div>
  );
};

export default CommandPanel;
