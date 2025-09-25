import React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './GameInfo.css';

const GameInfo = ({ score, speed, gameState }) => {
    const [highScore, setHighScore] = useLocalStorage('snakeHighScore', 0);

    React.useEffect(() => {
        if (score > highScore) {
            setHighScore(score);
        }
    }, [score, highScore, setHighScore]);

    return (
        <div className="game-info">
            <div className="info-item">
                <span className="info-label">Очки:</span>
                <span className="info-value">{score}</span>
            </div>
            <div className="info-item">
                <span className="info-label">Рекорд:</span>
                <span className="info-value">{highScore}</span>
            </div>
            <div className="info-item">
                <span className="info-label">Скорость:</span>
                <span className="info-value">{Math.round(200 / speed)}</span>
            </div>
            <div className="info-item">
                <span className="info-label">Статус:</span>
                <span className="info-value">
          {gameState === 'RUNNING' ? 'Игра' :
              gameState === 'PAUSED' ? 'Пауза' :
                  gameState === 'GAME_OVER' ? 'Конец' : 'Готов'}
        </span>
            </div>
        </div>
    );
};

export default GameInfo;