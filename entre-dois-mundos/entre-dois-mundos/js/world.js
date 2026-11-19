
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const TILE = 32;

const player = {
  x: 64,
  y: 160,
  width: 16,
  height: 24,
  speed: 2.5
};

const keys = new Set();

let gameStarted = false;
let animationId = null;

// Obstáculos do escritório
const obstacles = [
  // Paredes externas
  { x: 0, y: 0, width: 640, height: 32 },
  { x: 0, y: 352, width: 640, height: 32 },
  { x: 0, y: 0, width: 32, height: 384 },
  { x: 608, y: 0, width: 32, height: 384 },

  // Mesas
  { x: 112, y: 96, width: 96, height: 48 },
  { x: 320, y: 96, width: 96, height: 48 },
  { x: 112, y: 224, width: 96, height: 48 },
  { x: 320, y: 224, width: 96, height: 48 },

  // Armários
  { x: 480, y: 64, width: 64, height: 32 },
  { x: 480, y: 288, width: 64, height: 32 }
];

// Detecta colisão entre dois retângulos
function collides(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

// Desenha o chão
function drawFloor() {
  for (let y = 0; y < canvas.height; y += TILE) {
    for (let x = 0; x < canvas.width; x += TILE) {
      ctx.fillStyle =
        ((x / TILE + y / TILE) % 2 === 0)
          ? "#b99b78"
          : "#ae8e6c";

      ctx.fillRect(x, y, TILE, TILE);

      ctx.fillStyle = "#9c7c60";
      ctx.fillRect(x, y + 29, TILE, 3);
    }
  }
}

// Desenha paredes
function drawWalls() {
  ctx.fillStyle = "#554c67";
  ctx.fillRect(0, 0, 640, 32);
  ctx.fillRect(0, 352, 640, 32);
  ctx.fillRect(0, 0, 32, 384);
  ctx.fillRect(608, 0, 32, 384);

  ctx.fillStyle = "#80718d";

  for (let x = 0; x < 640; x += 32) {
    ctx.fillRect(x, 4, 20, 5);
  }
}

// Desenha uma mesa
function drawDesk(x, y) {
  // Pernas
  ctx.fillStyle = "#68452f";
  ctx.fillRect(x + 5, y + 35, 8, 14);
  ctx.fillRect(x + 83, y + 35, 8, 14);

  // Tampo
  ctx.fillStyle = "#80583d";
  ctx.fillRect(x, y, 96, 36);

  ctx.fillStyle = "#a77851";
  ctx.fillRect(x + 3, y + 3, 90, 6);

  // Monitor
  ctx.fillStyle = "#38364e";
  ctx.fillRect(x + 36, y + 7, 26, 20);

  ctx.fillStyle = "#8bc6c5";
  ctx.fillRect(x + 39, y + 10, 20, 13);

  // Base do monitor
  ctx.fillStyle = "#49435c";
  ctx.fillRect(x + 46, y + 27, 7, 5);
}

// Desenha um armário
function drawCabinet(x, y) {
  ctx.fillStyle = "#674d70";
  ctx.fillRect(x, y, 64, 32);

  ctx.fillStyle = "#9474a1";
  ctx.fillRect(x + 4, y + 4, 56, 24);

  ctx.fillStyle = "#55405f";
  ctx.fillRect(x + 30, y + 4, 3, 24);
}

// Desenha uma planta
function drawPlant(x, y) {
  ctx.fillStyle = "#79523a";
  ctx.fillRect(x + 7, y + 18, 18, 15);

  ctx.fillStyle = "#347b55";
  ctx.fillRect(x + 12, y + 5, 8, 16);
  ctx.fillRect(x + 2, y + 10, 12, 8);
  ctx.fillRect(x + 18, y + 8, 12, 8);

  ctx.fillStyle = "#5ca66b";
  ctx.fillRect(x + 13, y, 6, 9);
}

// Desenha o escritório inteiro
function drawMap() {
  drawFloor();
  drawWalls();

  drawDesk(112, 96);
  drawDesk(320, 96);
  drawDesk(112, 224);
  drawDesk(320, 224);

  drawCabinet(480, 64);
  drawCabinet(480, 288);

  drawPlant(48, 48);
  drawPlant(544, 160);

  // Porta de entrada
  ctx.fillStyle = "#44324e";
  ctx.fillRect(32, 160, 8, 64);

  ctx.fillStyle = "#d9b76f";
  ctx.fillRect(34, 186, 4, 4);
}

// Desenha o personagem
function drawPlayer() {
  const x = Math.round(player.x);
  const y = Math.round(player.y);

  // Sombra
  ctx.fillStyle = "#594a4b";
  ctx.fillRect(x + 2, y + 21, 13, 4);

  // Cabelo
  ctx.fillStyle = "#51372e";
  ctx.fillRect(x + 3, y, 10, 7);

  // Rosto
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x + 4, y + 5, 8, 7);

  // Olhos
  ctx.fillStyle = "#382c36";
  ctx.fillRect(x + 5, y + 8, 2, 2);
  ctx.fillRect(x + 10, y + 8, 2, 2);

  // Camiseta
  ctx.fillStyle = "#5579b9";
  ctx.fillRect(x + 2, y + 12, 12, 8);

  // Braços
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x, y + 13, 3, 7);
  ctx.fillRect(x + 13, y + 13, 3, 7);

  // Calças
  ctx.fillStyle = "#353b5b";
  ctx.fillRect(x + 3, y + 20, 4, 4);
  ctx.fillRect(x + 9, y + 20, 4, 4);

  // Sapatos
  ctx.fillStyle = "#292433";
  ctx.fillRect(x + 2, y + 23, 5, 2);
  ctx.fillRect(x + 9, y + 23, 5, 2);
}

// Verifica se o personagem pode ocupar determinada posição
function canMoveTo(x, y) {
  const hitbox = {
    x: x + 3,
    y: y + 5,
    width: 10,
    height: 18
  };

  return !obstacles.some(obstacle => collides(hitbox, obstacle));
}

// Atualiza a movimentação
function updatePlayer() {
  let dx = 0;
  let dy = 0;

  if (keys.has("ArrowLeft") || keys.has("a")) dx--;
  if (keys.has("ArrowRight") || keys.has("d")) dx++;
  if (keys.has("ArrowUp") || keys.has("w")) dy--;
  if (keys.has("ArrowDown") || keys.has("s")) dy++;

  // Normaliza a diagonal para manter a mesma velocidade
  if (dx !== 0 && dy !== 0) {
    dx *= 0.707;
    dy *= 0.707;
  }

  const nextX = player.x + dx * player.speed;
  const nextY = player.y + dy * player.speed;

  // Movimento horizontal
  if (canMoveTo(nextX, player.y)) {
    player.x = nextX;
  }

  // Movimento vertical
  if (canMoveTo(player.x, nextY)) {
    player.y = nextY;
  }
}

// Loop principal
function gameLoop() {
  if (!gameStarted) return;

  updatePlayer();

  drawMap();
  drawPlayer();

  animationId = requestAnimationFrame(gameLoop);
}

// Inicia o mundo
function startWorld() {
  document.getElementById("intro-screen").classList.remove("active");
  document.getElementById("story-screen").classList.remove("active");
  document.getElementById("ending-screen").classList.remove("active");

  document.getElementById("world-screen").classList.add("active");

  player.x = 64;
  player.y = 160;

  gameStarted = true;

  if (animationId) {
    cancelAnimationFrame(animationId);
  }

  gameLoop();
}

// Controles do teclado
document.addEventListener("keydown", event => {
  const key = event.key.toLowerCase();

  if (
    ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(key)
  ) {
    event.preventDefault();
    keys.add(event.key.startsWith("Arrow") ? event.key : key);
  }
});

document.addEventListener("keyup", event => {
  const key = event.key.toLowerCase();

  keys.delete(event.key.startsWith("Arrow") ? event.key : key);
});

window.addEventListener("blur", () => keys.clear());

// Disponibiliza a função para o game.js
window.startWorld = startWorld;
