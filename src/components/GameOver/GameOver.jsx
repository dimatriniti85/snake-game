import React from 'react';
import './GameOver.css';

const GameOver = ({ score, onRestart, highScore }) => {
    return (
        <div className="game-over-overlay">
            <div className="game-over-modal">
                <h2>💀 Игра окончена!</h2>
                <div className="final-stats">
                    <p>Ваш счет: <span className="final-score">{score}</span></p>
                    {score === highScore && (
                        <p className="new-record">🎉 Новый рекорд!</p>
                    )}
                    <p>Рекорд: <span className="high-score">{highScore}</span></p>
                </div>
                <button className="restart-btn" onClick={onRestart}>
                    🎯 Играть снова
                </button>
            </div>
        </div>
    );
};

export default GameOver;