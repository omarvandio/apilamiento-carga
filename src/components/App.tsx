// Componente principal de la aplicación

import React, { useState } from 'react';
import { useGameStore } from '../store/gameStore';
import DynamicBoard from './DynamicBoard';
import Cube3DViewer from './Cube3DViewer';
import CommandPanel from './CommandPanel';
import StatusIndicator from './StatusIndicator';
import CubeSelector from './CubeSelector';
import OutputBoard from './OutputBoard';
import { logger } from '../utils/logger';
import '../styles/app.css';

const App: React.FC = () => {
  const {
    boards,
    commands,
    outputBoardCubes,
    addBoard,
    removeBoard,
    resetBoards,
    queuePlaceCommand,
    queueRemoveCommand,
    clearCommands,
    executeAllCommands,
    isCommandQueueEmpty,
  } = useGameStore();

  const [selectedCubeId, setSelectedCubeId] = useState<string | null>(null);
  const [mode, setMode] = useState<'PLACE' | 'REMOVE' | 'MOVE'>('PLACE');

  // Estado para visualización 3D
  const [active3DBoardId, setActive3DBoardId] = useState<string | null>(null);

  // Estado para creación de tablero
  const [showAddBoard, setShowAddBoard] = useState(false);
  const [newBoardName, setNewBoardName] = useState('Nuevo Tablero');
  const [newBoardSize, setNewBoardSize] = useState({ width: 3, height: 3, depth: 3 });

  // Estado para selección dinámica de origen/destino con posiciones específicas
  const [removeSelection, setRemoveSelection] = useState<{
    originBoard: string | null;
    originCubeId: string | null;
    originPosition: { x: number; y: number } | null;
    destinationBoard: string | null;
    destinationPosition: { x: number; y: number } | null;
  }>({
    originBoard: null,
    originCubeId: null,
    originPosition: null,
    destinationBoard: null,
    destinationPosition: null,
  });

  const handleAddCommand = (type: 'PLACE' | 'REMOVE', cubeId: string, position: { x: number; y: number; z: number }) => {
    // Nota: Este método legacy asumía 'main'. Lo redirigimos al primer tablero si existe.
    if (boards.length > 0) {
      if (type === 'PLACE') {
        queuePlaceCommand(cubeId, position, boards[0].id);
      } else {
        queueRemoveCommand(cubeId, boards[0].id);
      }
    }
  };

  const handleCubeSelect = (cubeId: string, position: { x: number; y: number; z: number }) => {
    // Legacy support para el selector antiguo que apunta al main board
    if (mode === 'PLACE' && boards.length > 0) {
      queuePlaceCommand(cubeId, position, boards[0].id);
      setSelectedCubeId(null);
    }
  };

  const handleCubeClick = (cubeId: string, position: { x: number; y: number }, boardId: string) => {
    console.log('🎯 [App] handleCubeClick:', { cubeId, position, boardId, mode });

    if (mode === 'REMOVE') {
      if (boardId === 'output') {
        queueRemoveCommand(cubeId, boardId);
        return;
      }

      if (!removeSelection.originBoard) {
        setRemoveSelection({
          originBoard: boardId,
          originCubeId: cubeId,
          originPosition: position,
          destinationBoard: null,
          destinationPosition: null,
        });
      } else {
        setRemoveSelection({
          ...removeSelection,
          destinationBoard: boardId,
          destinationPosition: position,
        });
      }
    } else if (mode === 'MOVE') {
      if (boardId === 'output') return;
      if (!removeSelection.originBoard) {
        setRemoveSelection({
          originBoard: boardId,
          originCubeId: cubeId,
          originPosition: position,
          destinationBoard: null,
          destinationPosition: null,
        });
      } else if (!removeSelection.destinationBoard) {
        setRemoveSelection({
          ...removeSelection,
          destinationBoard: boardId,
          destinationPosition: position,
        });
      }
    }
  };

  const handleBoardEmptyClick = (position: { x: number; y: number }, boardId: string) => {
    console.log('📋 [App] handleBoardEmptyClick:', { boardId, position, mode });

    if (mode === 'REMOVE') {
      if (boardId === 'output') {
        if (removeSelection.originBoard && !removeSelection.destinationBoard) {
          setRemoveSelection({
            ...removeSelection,
            destinationBoard: 'output',
            destinationPosition: null,
          });
        }
        return;
      }
      if (!removeSelection.originBoard) return;
      if (removeSelection.originBoard && !removeSelection.destinationBoard) {
        setRemoveSelection({
          ...removeSelection,
          destinationBoard: boardId,
          destinationPosition: position,
        });
      }
    } else if (mode === 'MOVE') {
      if (boardId === 'output') return;
      if (!removeSelection.originBoard) return;
      if (removeSelection.originBoard && !removeSelection.destinationBoard) {
        setRemoveSelection({
          ...removeSelection,
          destinationBoard: boardId,
          destinationPosition: position,
        });
      }
    }
  };

  const handleOutputBoardClick = () => {
    if ((mode === 'REMOVE' || mode === 'MOVE') && removeSelection.originBoard && !removeSelection.destinationBoard) {
      console.log('📤 Tablero Salidas seleccionado como destino');
      setRemoveSelection({
        ...removeSelection,
        destinationBoard: 'output',
        destinationPosition: null,
      });
    }
  };

  const handleProgramRemove = () => {
    if (removeSelection.originBoard && removeSelection.originCubeId && removeSelection.destinationBoard) {
      console.log('📋 Programando operación:', mode, removeSelection);
      queueRemoveCommand(
        removeSelection.originCubeId,
        removeSelection.originBoard,
        removeSelection.destinationBoard,
        removeSelection.destinationPosition || undefined
      );
      setRemoveSelection({
        originBoard: null,
        originCubeId: null,
        originPosition: null,
        destinationBoard: null,
        destinationPosition: null,
      });
    }
  };

  const handleCancelRemove = () => {
    setRemoveSelection({
      originBoard: null,
      originCubeId: null,
      originPosition: null,
      destinationBoard: null,
      destinationPosition: null,
    });
  };

  const handleCreateBoard = (e: React.FormEvent) => {
    e.preventDefault();
    addBoard(newBoardName, newBoardSize);
    setShowAddBoard(false);
    setNewBoardName('Nuevo Tablero');
  };

  // Encontrar tablero activo para 3D
  const active3DBoard = active3DBoardId ? boards.find(b => b.id === active3DBoardId) : null;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🏗️ Sistema de Apilamiento Lógico</h1>
        <p>Gestión visual de pilas, movimientos y estados</p>

        {/* Selector de modo */}
        <div className="mode-selector">
          <button className={mode === 'PLACE' ? 'active' : ''} onClick={() => setMode('PLACE')}>➕ Colocar</button>
          <button className={mode === 'MOVE' ? 'active' : ''} onClick={() => setMode('MOVE')}>🔄 Mover</button>
          <button className={mode === 'REMOVE' ? 'active' : ''} onClick={() => setMode('REMOVE')}>➖ Remover</button>
          <button
            onClick={() => setShowAddBoard(!showAddBoard)}
            className="add-board-btn"
            style={{ backgroundColor: '#4CAF50', marginLeft: '10px', color: '#FFFFFF' }}
          >
            📋 Nuevo Tablero
          </button>
          <button className="log-download-btn" onClick={() => logger.downloadLogs()} title="Descargar logs">📥 Logs</button>
        </div>

        {showAddBoard && (
          <form onSubmit={handleCreateBoard} className="add-board-form" style={{
            background: 'white', padding: '10px', borderRadius: '5px', marginTop: '10px',
            display: 'flex', gap: '10px', alignItems: 'center', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
          }}>
            <input type="text" placeholder="Nombre" value={newBoardName} onChange={e => setNewBoardName(e.target.value)} style={{ padding: '5px' }} required />
            <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
              <label>W:</label> <input type="number" min="1" max="10" value={newBoardSize.width} onChange={e => setNewBoardSize({ ...newBoardSize, width: +e.target.value })} style={{ width: '40px' }} />
              <label>H:</label> <input type="number" min="1" max="10" value={newBoardSize.height} onChange={e => setNewBoardSize({ ...newBoardSize, height: +e.target.value })} style={{ width: '40px' }} />
              <label>D:</label> <input type="number" min="1" max="10" value={newBoardSize.depth} onChange={e => setNewBoardSize({ ...newBoardSize, depth: +e.target.value })} style={{ width: '40px' }} />
            </div>
            <button type="submit" style={{ background: '#667eea', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Crear</button>
          </form>
        )}
      </header>

      <main className="app-main">
        {/* LADO IZQUIERDO: Remover/Salidas */}
        <aside className="left-section">
          <div className="board-wrapper" onClick={handleOutputBoardClick}>
            <OutputBoard
              cubes={outputBoardCubes}
              onCubeClick={(cubeId) => handleCubeClick(cubeId, { x: 0, y: 0 }, 'output')}
              mode={mode}
            />
            {removeSelection.destinationBoard === 'output' && (
              <div className="selection-badge destination-badge">2️⃣ Destino (Salidas)</div>
            )}
          </div>

          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button onClick={resetBoards} style={{ fontSize: '0.8rem', color: '#666', background: 'none', border: '1px dashed #ccc', padding: '5px' }}>
              ⚠️ Resetear Todo
            </button>
          </div>
        </aside>

        {/* CENTRO: Tableros Dinámicos */}
        <section className="board-section">
          <div className="boards-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
            {boards.map(board => (
              <div className="board-wrapper" key={board.id}>
                <DynamicBoard
                  boardConfig={board}
                  mode={mode}
                  onCubeSelect={handleCubeSelect}
                  onCubeClick={(cubeId, pos) => handleCubeClick(cubeId, pos, board.id)}
                  onEmptyCellClick={(pos) => handleBoardEmptyClick(pos, board.id)}
                  selectedOriginCell={removeSelection.originBoard === board.id ? removeSelection.originPosition : null}
                  selectedDestinationCell={removeSelection.destinationBoard === board.id ? removeSelection.destinationPosition : null}
                  onDeleteBoard={removeBoard}
                  onOpen3D={setActive3DBoardId}
                />

                {removeSelection.originBoard === board.id && removeSelection.originPosition && (
                  <div className="selection-badge origin-badge">1️⃣ Origen</div>
                )}
                {removeSelection.destinationBoard === board.id && removeSelection.destinationPosition && (
                  <div className="selection-badge destination-badge">2️⃣ Destino</div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Panel de operación */}
        {(mode === 'REMOVE' || mode === 'MOVE') && (removeSelection.originBoard || removeSelection.destinationBoard) && (
          <div className="remove-control-panel">
            <div className="remove-status">
              {removeSelection.originBoard && (
                <div className="status-item">
                  <span className="status-label">1️⃣ Origen:</span>
                  <strong>{boards.find(b => b.id === removeSelection.originBoard)?.name || 'Salidas'}</strong>
                  <span className="status-cube">{removeSelection.originCubeId}</span>
                </div>
              )}
              {removeSelection.destinationBoard && (
                <div className="status-item">
                  <span className="status-label">2️⃣ Destino:</span>
                  <strong>{boards.find(b => b.id === removeSelection.destinationBoard)?.name || 'Salidas'}</strong>
                </div>
              )}
            </div>
            <div className="remove-actions">
              {removeSelection.originBoard && removeSelection.destinationBoard && (
                <button className="btn-program" onClick={handleProgramRemove}>
                  {mode === 'MOVE' ? '⚡ Programar Movimiento' : '📋 Programar Remoción'}
                </button>
              )}
              <button className="btn-cancel" onClick={handleCancelRemove}>❌ Cancelar</button>
            </div>
          </div>
        )}

        {/* LADO DERECHO: Comandos */}
        <aside className="right-section">
          {boards.length > 0 && <CubeSelector
            cubes={boards[0].cubes}
            boardSize={boards[0].size}
            selectedCubeId={selectedCubeId}
            onCubeSelect={handleCubeSelect}
            onCubeButtonSelect={setSelectedCubeId}
          />}

          <CommandPanel
            commands={commands}
            onAddCommand={handleAddCommand}
            onClearCommands={clearCommands}
            onExecuteAll={executeAllCommands}
            isQueueEmpty={isCommandQueueEmpty()}
          />
          <StatusIndicator cubesCount={boards.reduce((acc, b) => acc + b.cubes.length, 0)} commandsCount={commands.length} />
        </aside>

        {/* MODAL VISTA 3D */}
        {active3DBoard && (
          <div className="modal-overlay" onClick={() => setActive3DBoardId(null)} style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 1000,
            display: 'flex', justifyContent: 'center', alignItems: 'flex-start', // flex-start para permitir scroll desde arriba
            overflowY: 'auto', // Scroll en el overlay completo
            padding: '40px 0' // Espacio arriba/abajo
          }}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{
              background: 'white', padding: '20px', borderRadius: '10px',
              width: '80%', maxWidth: '900px',
              // maxHeight eliminado para permitir crecer
              display: 'flex', flexDirection: 'column', position: 'relative',
              margin: 'auto' // Centrado
            }}>
              <button onClick={() => setActive3DBoardId(null)} style={{
                position: 'absolute', top: '10px', right: '10px',
                fontSize: '1.5rem', background: 'none', border: 'none', cursor: 'pointer'
              }}>×</button>

              <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Vista 3D: {active3DBoard.name}</h2>

              <div style={{ flex: 1, minHeight: '500px', border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden' }}>
                <Cube3DViewer
                  cubes={active3DBoard.cubes}
                  boardSize={active3DBoard.size}
                  mode={mode}
                  onCubeClick={(id) => {
                    const cube = active3DBoard.cubes.find(c => c.id === id);
                    if (cube) handleCubeClick(id, { x: cube.position.x, y: cube.position.y }, active3DBoard.id);
                    // Opcional: Cerrar modal al seleccionar? No por ahora.
                  }}
                />
              </div>
              <p style={{ textAlign: 'center', marginTop: '10px', color: '#666' }}>
                Interactúa con el cubo: Click izquierdo rotar, Derecho desplazar, Rueda zoom
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
