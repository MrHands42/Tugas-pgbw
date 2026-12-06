const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = { x: 100, y: 100, width: 40, height: 40, speed: 5, color: "cyan" };
const coin = { x: 500, y: 300, width: 30, height: 30, color: "orange" };

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") player.x += player.speed;
    if (event.key === "ArrowLeft")  player.x -= player.speed;
    if (event.key === "ArrowUp")    player.y -= player.speed;
    if (event.key === "ArrowDown")  player.y += player.speed;

    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
    if (player.y + player.height > canvas.height) player.y = canvas.height - player.height;
});

function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function update() {
    if (isColliding(player, coin)) {
        coin.x = Math.random() * (canvas.width - coin.width);
        coin.y = Math.random() * (canvas.height - coin.height);
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.width, player.height);

    ctx.fillStyle = coin.color;
    ctx.fillRect(coin.x, coin.y, coin.width, coin.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

gameLoop();