import React from 'react';
//import React from 'react';
import { useGameLogic } from './hooks/useGameLogic';
import { useLocalStorage } from './hooks/useLocalStorage';
import GameBoard from './components/GameBoard/GameBoard';
import GameInfo from './components/GameInfo/GameInfo';
import Controls from './components/Controls/Controls';
import GameOver from './components/GameOver/GameOver';
import { GAME_STATES } from './utils/constants';
import './App.css';

function App() {
    const {
        gameState,
        snake,
        food,
        direction,
        score,
        speed,
        startGame,
        pauseGame,
        resetGame,
        changeDirection
    } = useGameLogic();

    const [highScore] = useLocalStorage('snakeHighScore', 0);

    return (
        <div className="App">
            <div className="game-container">
                <h1>🐍 Змейка на React</h1>

                <GameInfo
                    score={score}
                    speed={speed}
                    gameState={gameState}
                />

                <div className="game-area">
                    <GameBoard
                        snake={snake}
                        food={food}
                        gameState={gameState}
                    />

                    {gameState === GAME_STATES.GAME_OVER && (
                        <GameOver
                            score={score}
                            highScore={highScore}
                            onRestart={resetGame}
                        />
                    )}
                </div>

                <Controls
                    gameState={gameState}
                    onStart={startGame}
                    onPause={pauseGame}
                    onReset={resetGame}
                    onChangeDirection={changeDirection}
                />

                <div className="instructions">
                    <p>🎮 Управление: Стрелки или WASD | Пробел - пауза</p>
                    <p>🍎 Собирайте еду, растите и ставьте рекорды!</p>
                </div>
            </div>
        </div>
    );
}

export default App;