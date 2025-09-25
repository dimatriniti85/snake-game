import { useState, useEffect, useCallback, useRef } from 'react';
import {
    GRID_SIZE,
    CANVAS_SIZE,
    INITIAL_SPEED,
    DIRECTIONS,
    GAME_STATES
} from '../utils/constants';
import { generateFood, checkCollision } from '../utils/helpers';

export const useGameLogic = () => {
    const [gameState, setGameState] = useState(GAME_STATES.NOT_STARTED);
    const [snake, setSnake] = useState([]);
    const [food, setFood] = useState({ x: 0, y: 0 });
    const [direction, setDirection] = useState(DIRECTIONS.RIGHT);
    const [nextDirection, setNextDirection] = useState(DIRECTIONS.RIGHT);
    const [score, setScore] = useState(0);
    const [speed, setSpeed] = useState(INITIAL_SPEED);

    const directionRef = useRef(direction);
    const gameLoopRef = useRef();

    // Инициализация игры
    const initializeGame = useCallback(() => {
        const initialSnake = [
            { x: 5, y: 10 },
            { x: 4, y: 10 },
            { x: 3, y: 10 }
        ];

        setSnake(initialSnake);
        setFood(generateFood(initialSnake, GRID_SIZE, CANVAS_SIZE));
        setDirection(DIRECTIONS.RIGHT);
        setNextDirection(DIRECTIONS.RIGHT);
        setScore(0);
        setSpeed(INITIAL_SPEED);
        directionRef.current = DIRECTIONS.RIGHT;
    }, []);

    // Движение змейки
    const moveSnake = useCallback(() => {
        if (gameState !== GAME_STATES.RUNNING) return;

        setSnake(prevSnake => {
            const newSnake = [...prevSnake];
            const head = { ...newSnake[0] };

            // Обновляем направление
            directionRef.current = nextDirection;
            setDirection(nextDirection);

            // Двигаем голову
            switch (nextDirection) {
                case DIRECTIONS.UP:
                    head.y -= 1;
                    break;
                case DIRECTIONS.DOWN:
                    head.y += 1;
                    break;
                case DIRECTIONS.LEFT:
                    head.x -= 1;
                    break;
                case DIRECTIONS.RIGHT:
                    head.x += 1;
                    break;
            }

            // Телепортация через стены
            if (head.x < 0) head.x = (CANVAS_SIZE / GRID_SIZE) - 1;
            if (head.x >= CANVAS_SIZE / GRID_SIZE) head.x = 0;
            if (head.y < 0) head.y = (CANVAS_SIZE / GRID_SIZE) - 1;
            if (head.y >= CANVAS_SIZE / GRID_SIZE) head.y = 0;

            // Проверка столкновения с собой
            if (checkCollision(head, newSnake)) {
                setGameState(GAME_STATES.GAME_OVER);
                return prevSnake;
            }

            newSnake.unshift(head);

            // Проверка съедания еды
            if (head.x === food.x && head.y === food.y) {
                setScore(prevScore => {
                    const newScore = prevScore + 10;
                    // Увеличиваем скорость каждые 50 очков
                    if (newScore % 50 === 0 && speed > 50) {
                        setSpeed(prevSpeed => prevSpeed - 10);
                    }
                    return newScore;
                });
                setFood(generateFood(newSnake, GRID_SIZE, CANVAS_SIZE));
            } else {
                newSnake.pop();
            }

            return newSnake;
        });
    }, [gameState, nextDirection, food, speed]);

    // Изменение направления
    const changeDirection = useCallback((newDirection) => {
        const oppositeDirections = {
            [DIRECTIONS.UP]: DIRECTIONS.DOWN,
            [DIRECTIONS.DOWN]: DIRECTIONS.UP,
            [DIRECTIONS.LEFT]: DIRECTIONS.RIGHT,
            [DIRECTIONS.RIGHT]: DIRECTIONS.LEFT
        };

        // Запрещаем разворот на 180 градусов
        if (newDirection !== oppositeDirections[directionRef.current]) {
            setNextDirection(newDirection);
        }
    }, []);

    // Управление игрой
    const startGame = useCallback(() => {
        if (gameState === GAME_STATES.GAME_OVER) {
            initializeGame();
        }
        setGameState(GAME_STATES.RUNNING);
    }, [gameState, initializeGame]);

    const pauseGame = useCallback(() => {
        setGameState(prevState =>
            prevState === GAME_STATES.RUNNING ? GAME_STATES.PAUSED : GAME_STATES.RUNNING
        );
    }, []);

    const resetGame = useCallback(() => {
        setGameState(GAME_STATES.NOT_STARTED);
        initializeGame();
    }, [initializeGame]);

    // Игровой цикл
    useEffect(() => {
        if (gameState === GAME_STATES.RUNNING) {
            gameLoopRef.current = setInterval(moveSnake, speed);
        } else {
            clearInterval(gameLoopRef.current);
        }

        return () => clearInterval(gameLoopRef.current);
    }, [gameState, speed, moveSnake]);

    // Обработка клавиатуры
    useEffect(() => {
        const handleKeyPress = (event) => {
            if (event.code === 'Space') {
                event.preventDefault();
                if (gameState === GAME_STATES.RUNNING) {
                    pauseGame();
                } else {
                    startGame();
                }
                return;
            }

            if (gameState !== GAME_STATES.RUNNING) return;

            switch (event.code) {
                case 'ArrowUp':
                case 'KeyW':
                    event.preventDefault();
                    changeDirection(DIRECTIONS.UP);
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    event.preventDefault();
                    changeDirection(DIRECTIONS.DOWN);
                    break;
                case 'ArrowLeft':
                case 'KeyA':
                    event.preventDefault();
                    changeDirection(DIRECTIONS.LEFT);
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    event.preventDefault();
                    changeDirection(DIRECTIONS.RIGHT);
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [gameState, changeDirection, startGame, pauseGame]);

    return {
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
    };
};