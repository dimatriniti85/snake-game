import React, { useEffect, useRef } from 'react';
import { GRID_SIZE, CANVAS_SIZE } from '../../utils/constants';
import { drawSnake, drawFood } from '../../utils/helpers';
import './GameBoard.css';

const GameBoard = ({ snake, food, gameState }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        // Очистка canvas
        ctx.fillStyle = '#0f3460';
        ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

        // Рисование сетки
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        for (let x = 0; x < CANVAS_SIZE; x += GRID_SIZE) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, CANVAS_SIZE);
            ctx.stroke();
        }
        for (let y = 0; y < CANVAS_SIZE; y += GRID_SIZE) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(CANVAS_SIZE, y);
            ctx.stroke();
        }

        // Рисование змейки и еды
        if (snake.length > 0) {
            drawSnake(ctx, snake, GRID_SIZE);
            drawFood(ctx, food, GRID_SIZE);
        }

        // Сообщение о паузе
        if (gameState === 'PAUSED') {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
            ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
            ctx.fillStyle = 'white';
            ctx.font = '24px Arial';
            ctx.textAlign = 'center';
            ctx.fillText('ПАУЗА', CANVAS_SIZE / 2, CANVAS_SIZE / 2);
        }

    }, [snake, food, gameState]);

    return (
        <div className="game-board">
            <canvas
                ref={canvasRef}
                width={CANVAS_SIZE}
                height={CANVAS_SIZE}
                className="game-canvas"
            />
        </div>
    );
};

export default GameBoard;