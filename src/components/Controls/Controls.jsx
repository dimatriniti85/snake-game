import React from 'react';
import './Controls.css';

const Controls = ({
                      gameState,
                      onStart,
                      onPause,
                      onReset,
                      onChangeDirection
                  }) => {
    return (
        <div className="controls">
            <div className="control-buttons">
                <button
                    className="control-btn start-btn"
                    onClick={onStart}
                    disabled={gameState === 'RUNNING'}
                >
                    ▶️ Старт
                </button>
                <button
                    className="control-btn pause-btn"
                    onClick={onPause}
                    disabled={gameState !== 'RUNNING' && gameState !== 'PAUSED'}
                >
                    ⏸️ {gameState === 'PAUSED' ? 'Продолжить' : 'Пауза'}
                </button>
                <button
                    className="control-btn reset-btn"
                    onClick={onReset}
                >
                    🔄 Заново
                </button>
            </div>

            <div className="mobile-controls">
                <div className="direction-buttons">
                    <button
                        className="dir-btn up"
                        onClick={() => onChangeDirection('UP')}
                    >
                        ↑
                    </button>
                    <div className="horizontal-buttons">
                        <button
                            className="dir-btn left"
                            onClick={() => onChangeDirection('LEFT')}
                        >
                            ←
                        </button>
                        <button
                            className="dir-btn right"
                            onClick={() => onChangeDirection('RIGHT')}
                        >
                            →
                        </button>
                    </div>
                    <button
                        className="dir-btn down"
                        onClick={() => onChangeDirection('DOWN')}
                    >
                        ↓
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Controls;