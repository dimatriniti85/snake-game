export const generateFood = (snake, gridSize, canvasSize) => {
    let newFood;
    let onSnake;

    const gridCells = canvasSize / gridSize;

    do {
        onSnake = false;
        newFood = {
            x: Math.floor(Math.random() * gridCells),
            y: Math.floor(Math.random() * gridCells)
        };

        for (let segment of snake) {
            if (segment.x === newFood.x && segment.y === newFood.y) {
                onSnake = true;
                break;
            }
        }
    } while (onSnake);

    return newFood;
};

export const checkCollision = (head, snake) => {
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            return true;
        }
    }
    return false;
};

export const drawSnake = (ctx, snake, gridSize) => {
    snake.forEach((segment, index) => {
        if (index === 0) {
            // Голова
            ctx.fillStyle = '#00ff88';
            ctx.fillRect(
                segment.x * gridSize,
                segment.y * gridSize,
                gridSize,
                gridSize
            );

            // Глаза
            ctx.fillStyle = '#000';
            const eyeSize = 3;
            ctx.fillRect(
                (segment.x + 0.7) * gridSize,
                (segment.y + 0.2) * gridSize,
                eyeSize,
                eyeSize
            );
            ctx.fillRect(
                (segment.x + 0.7) * gridSize,
                (segment.y + 0.7) * gridSize,
                eyeSize,
                eyeSize
            );
        } else {
            // Тело
            const gradient = ctx.createLinearGradient(
                segment.x * gridSize, segment.y * gridSize,
                (segment.x + 1) * gridSize, (segment.y + 1) * gridSize
            );
            gradient.addColorStop(0, '#00ccff');
            gradient.addColorStop(1, '#0099cc');
            ctx.fillStyle = gradient;
            ctx.fillRect(
                segment.x * gridSize,
                segment.y * gridSize,
                gridSize,
                gridSize
            );
        }
    });
};

export const drawFood = (ctx, food, gridSize) => {
    ctx.fillStyle = '#ff4444';
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize/2,
        food.y * gridSize + gridSize/2,
        gridSize/2 - 2,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.fillStyle = '#ff8888';
    ctx.beginPath();
    ctx.arc(
        food.x * gridSize + gridSize/3,
        food.y * gridSize + gridSize/3,
        gridSize/6,
        0,
        Math.PI * 2
    );
    ctx.fill();
};