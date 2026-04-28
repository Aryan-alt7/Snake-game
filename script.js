let boardHeight = 750;
let boardWidth = 750;
let ctx;


//snake
let snake = [{x : 10, y : 10}];
let dx = 1;
let dy = 0;


let food;
scorecard = document.getElementById("scorecard");


let score = 0;


let gameInterval;
let gameRunning = true;


window.onload = function() {
    board = document.getElementById('board');
    board.height = boardHeight;
    board.width = boardWidth;
    ctx = board.getContext("2d");

    startGame();
} 


function drawSnake() {
    snake.forEach(part => {
        ctx.fillStyle = "yellow";
        ctx.fillRect(part.x*25, part.y*25, 25, 25);
    });
}

function moveSnake() {
    const head = {
        x : snake[0].x + dx,
        y : snake[0].y + dy
    };
    snake.unshift(head); //new head

    //check for food

    if(head.x === food.x && head.y === food.y) {
        food = {
            x : Math.floor(Math.random()*30),
            y : Math.floor(Math.random()*30)
        };
        score++;
    }
    else {
        snake.pop();
    }
}

function startGame() {
    document.addEventListener("keydown", changeDirection);
    gameInterval = setInterval(gameLoop, 100);

    food = {
        x : Math.floor(Math.random()*30),
        y : Math.floor(Math.random()*30)
    };
}


function gameLoop() {
    if(!gameRunning) return;
    scorecard.textContent = `Score : ${score}`;
    ctx.clearRect(0, 0, board.width, board.height);
    moveSnake();
    drawSnake();
    drawFood();
    checkCollisions();
}

function changeDirection(e) {
    if(e.key === "ArrowUp" && dy === 0) {
        dx = 0;
        dy = -1;
    }
    if(e.key === "ArrowDown" && dy === 0) {
        dx = 0;
        dy = 1;
    }
    
    if(e.key === "ArrowLeft" && dx === 0) {
        dx = -1;
        dy = 0;
    }
    
    if(e.key === "ArrowRight" && dx === 0) {
        dx = 1;
        dy = 0;
    }
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(food.x*25, food.y*25, 25, 25);
}

function checkCollisions() {
    let head = snake[0];

    if( head.x < 0 ||
        head.y < 0 ||
        head.x >= 30 ||
        head.y >= 30
    ){
        gameOver();
    }

    //self collisions
    for(let i = 1; i < snake.length; i++) {
        if(snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
        }
    }
}

function gameOver() {
    gameRunning = false;
    clearInterval(gameInterval); //stop game

    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.fillText("GAME OVER", 250, 350);
    ctx.font = "25px Arial";
    ctx.fillText(`Score : ${score}`, 300, 400);
    ctx.fillText("PRESS R TO RESTART", 220, 450);
}

document.addEventListener("keydown", e=> {
    if(e.key === "r" || e.key === "R"){
        gameRunning = true;
        location.reload();  
    }  
})