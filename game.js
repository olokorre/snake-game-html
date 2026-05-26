const screen = document.querySelector("#screen");
const context = screen.getContext("2d");
let snake = [[60, 20], [50, 20], [40, 20]];

let apple = undefined;
let dir = [10, 0];
let lastKey = "ArrowRight";
let changingDirection = false;
let gameloop = undefined;

const KEYS = ["ArrowRight", "ArrowDown", "ArrowUp", "ArrowLeft"];

function invalidMoviment(keyPressed) {
    if (!lastKey) {
        return false;
    }
    if (keyPressed == "ArrowRight" && lastKey == "ArrowLeft") {
        return true;
    }
    if (keyPressed == "ArrowLeft" && lastKey == "ArrowRight") {
        return true;
    }
    if (keyPressed == "ArrowUp" && lastKey == "ArrowDown") {
        return true;
    }
    if (keyPressed == "ArrowDown" && lastKey == "ArrowUp") {
        return true;
    }
    return false;
}

function isDeath(snake) {
    const [x, y] = snake[0];
    const wallColision = x >= screen.width - 9
        || y >= screen.height - 9
        || x <= -1
        || y <= -1;
    const bodyColigion = snake.slice(1).some(part => {
        return part[0] === x && part[1] === y;
    });
    return wallColision || bodyColigion;
}

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function spawnApple() {
    const x = getRandomInt(screen.width / 10) * 10;
    const y = getRandomInt(screen.height / 10) * 10;
    return [x, y];
}

function processEat(snake) {
    const [ax, ay] = apple;
    const [sx, sy] = snake[0];
    if (ax == sx && ay == sy) {
        const [lx, ly] = snake[snake.length - 1];
        snake.push([lx, ly]);
        apple = undefined;
    }
}

function renderGameStatus(snake) {
    const status = document.querySelector("#status");
    if (gameloop === undefined) {
        status.innerHTML = "Fim de Jogo!<br>Pressione R para iniciar";
    } else {
        status.innerHTML = "Em jogo";
        status.innerHTML += `<br>Tamanho: ${snake.length}`;
        status.innerHTML += `<br>Cabeça: (${snake[0][0] / 10}, ${snake[0][1] / 10})`;
        if (apple) {
            status.innerHTML += `<br>Maça: (${apple[0] / 10}, ${apple[1] / 10})`;
        }
    }
}

function init() {
    snake = [[60, 20], [50, 20], [40, 20]];
    dir = [10, 0];
    lastKey = "ArrowRight";
    changingDirection = false;
    apple = undefined;
    gameloop = setInterval(() => {
        if (!apple) {
            apple = spawnApple();
        }
        processEat(snake);
        if (isDeath(snake)) {
            clearInterval(gameloop);
            gameloop = undefined;
        }
        renderGameStatus(snake);
        context.clearRect(0, 0, screen.width, screen.height);
        const [dx, dy] = dir;
        let [x, y] = [snake[0][0] + dx, snake[0][1] + dy];
        for (let i = snake.length - 1; i > 0; i--) {
            snake[i] = snake[i - 1];
        }
        snake[0] = [x, y];
        changingDirection = false;
        if (apple) {
            context.fillStyle = "green";
            context.fillRect(apple[0], apple[1], 10, 10);
        }
        for (let i = 0; i < snake.length; i++) {
            const ratio = i / (snake.length - 1 || 1);
            const red = 255;
            const green = Math.floor(165 * ratio);
            context.fillStyle = `rgb(${red}, ${green}, 0)`;
            context.fillRect(snake[i][0], snake[i][1], 10, 10);
        }
    }, 150);
}

addEventListener("keydown", (event) => {
    if (event.key == "r" && gameloop === undefined) {
        init();
        return;
    }
    if (!KEYS.includes(event.key)) {
        return;
    }
    if (invalidMoviment(event.key)) {
        return;
    }
    if (changingDirection) {
        return;
    }
    switch (event.key) {
        case "ArrowRight":
            dir = [10, 0];
            break;
        case "ArrowDown":
            dir = [0, 10];
            break;
        case "ArrowUp":
            dir = [0, -10];
            break;
        case "ArrowLeft":
            dir = [-10, 0];
            break;
    }
    changingDirection = true;
    lastKey = event.key;
});
