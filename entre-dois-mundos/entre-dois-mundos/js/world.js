let audioContext = null;
let stepTimer = 0;

function setupFootsteps() {
  if (!audioContext) {
    audioContext = new (
      window.AudioContext || window.webkitAudioContext
    )();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
}

function playFootstep() {
  if (!audioContext || audioContext.state !== "running") return;

  const duration = 0.07;
  const bufferSize = Math.floor(audioContext.sampleRate * duration);

  const buffer = audioContext.createBuffer(
    1,
    bufferSize,
    audioContext.sampleRate
  );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const volume = audioContext.createGain();

  source.buffer = buffer;
  filter.type = "lowpass";
  filter.frequency.value = 450;

  volume.gain.setValueAtTime(0.0001, audioContext.currentTime);
  volume.gain.exponentialRampToValueAtTime(
    0.12,
    audioContext.currentTime + 0.01
  );
  volume.gain.exponentialRampToValueAtTime(
    0.0001,
    audioContext.currentTime + duration
  );

  source.connect(filter);
  filter.connect(volume);
  volume.connect(audioContext.destination);

  source.start();
}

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
  // Limites do mapa
  { x: 0, y: 0, width: 640, height: 32 },
  { x: 0, y: 352, width: 640, height: 32 },
  { x: 0, y: 0, width: 32, height: 384 },
  { x: 608, y: 0, width: 32, height: 384 },

  // Bancos do aeroporto
  { x: 112, y: 105, width: 96, height: 30 },
  { x: 272, y: 105, width: 96, height: 30 },

  // Pilares
  { x: 80, y: 48, width: 24, height: 24 },
  { x: 400, y: 48, width: 24, height: 24 },

  // Carro no estacionamento
  { x: 430, y: 205, width: 112, height: 64 }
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
  // Piso interno do aeroporto
  ctx.fillStyle = "#c6b49b";
  ctx.fillRect(32, 32, 576, 160);

  // Piso externo / estacionamento
  ctx.fillStyle = "#55566c";
  ctx.fillRect(32, 192, 576, 160);

  // Piso quadriculado do terminal
  for (let y = 32; y < 192; y += 32) {
    for (let x = 32; x < 608; x += 32) {
      ctx.fillStyle =
        ((x + y) / 32) % 2 === 0 ? "#d7c5a9" : "#c6b49b";
      ctx.fillRect(x, y, 32, 32);
    }
  }

  // Paredes do terminal
  ctx.fillStyle = "#514765";
  ctx.fillRect(0, 0, 640, 32);
  ctx.fillRect(0, 0, 32, 384);
  ctx.fillRect(608, 0, 32, 384);

  // Vidraças do aeroporto
  ctx.fillStyle = "#6e9ba9";
  ctx.fillRect(32, 32, 576, 10);

  ctx.fillStyle = "#a8d6d9";
  for (let x = 48; x < 600; x += 64) {
    ctx.fillRect(x, 45, 4, 115);
  }

  // Bancos de espera
  drawAirportBench(112, 105);
  drawAirportBench(272, 105);

  // Pilares
  drawAirportPillar(80, 48);
  drawAirportPillar(400, 48);

  // Faixas de estacionamento
  ctx.fillStyle = "#e5d28d";
  ctx.fillRect(420, 190, 132, 3);
  ctx.fillRect(420, 282, 132, 3);

  // Faixa de pedestres
  for (let x = 48; x < 180; x += 24) {
    ctx.fillStyle = "#eee9d8";
    ctx.fillRect(x, 250, 14, 35);
  }

  // Carro onde Likeily está esperando
  drawCar(430, 205);

  // Placa de chegada
  ctx.fillStyle = "#33364f";
  ctx.fillRect(205, 55, 170, 30);

  ctx.fillStyle = "#ffffff";
  ctx.font = "10px monospace";
  ctx.fillText("DESEMBARQUE", 220, 74);
}

// Desenha o personagem
let walking = false;
let walkFrame = 0;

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

  const armOffset = walking ? (walkFrame ? 2 : -2) : 0;

  ctx.fillRect(x, y + 13 + armOffset, 3, 7);
  ctx.fillRect(x + 13, y + 13 - armOffset, 3, 7);

  // Pernas animadas
  ctx.fillStyle = "#353b5b";

  if (walking && walkFrame === 0) {
    ctx.fillRect(x + 3, y + 20, 4, 5);
    ctx.fillRect(x + 9, y + 20, 4, 2);
  } else if (walking && walkFrame === 1) {
    ctx.fillRect(x + 3, y + 20, 4, 2);
    ctx.fillRect(x + 9, y + 20, 4, 5);
  } else {
    ctx.fillRect(x + 3, y + 20, 4, 4);
    ctx.fillRect(x + 9, y + 20, 4, 4);
  }

  // Sapatos
  ctx.fillStyle = "#292433";

  if (walking && walkFrame === 0) {
    ctx.fillRect(x + 2, y + 24, 6, 2);
    ctx.fillRect(x + 9, y + 22, 5, 2);
  } else if (walking && walkFrame === 1) {
    ctx.fillRect(x + 2, y + 22, 5, 2);
    ctx.fillRect(x + 8, y + 24, 6, 2);
  } else {
    ctx.fillRect(x + 2, y + 24, 5, 2);
    ctx.fillRect(x + 9, y + 24, 5, 2);
  }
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
function updatePlayer(deltaTime) {
  let dx = 0;
  let dy = 0;

  if (keys.has("ArrowLeft") || keys.has("a")) dx--;
  if (keys.has("ArrowRight") || keys.has("d")) dx++;
  if (keys.has("ArrowUp") || keys.has("w")) dy--;
  if (keys.has("ArrowDown") || keys.has("s")) dy++;

  if (dx !== 0 && dy !== 0) {
    dx *= 0.707;
    dy *= 0.707;
  }

  const nextX = player.x + dx * player.speed;
  const nextY = player.y + dy * player.speed;

  if (canMoveTo(nextX, player.y)) {
    player.x = nextX;
  }

  if (canMoveTo(player.x, nextY)) {
    player.y = nextY;
  }

  walking = dx !== 0 || dy !== 0;

  if (walking) {
    stepTimer += deltaTime;

    if (stepTimer >= 230) {
      walkFrame = walkFrame === 0 ? 1 : 0;
      playFootstep();
      stepTimer = 0;
    }
  } else {
    stepTimer = 0;
    walkFrame = 2;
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

  setupFootsteps();
  gameStarted = true;
  lastFrameTime = 0;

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

function drawAirportBench(x, y) {
  ctx.fillStyle = "#614a43";
  ctx.fillRect(x, y + 22, 96, 8);

  ctx.fillStyle = "#98736a";
  ctx.fillRect(x, y, 96, 20);

  ctx.fillStyle = "#473a40";
  ctx.fillRect(x + 8, y + 27, 6, 12);
  ctx.fillRect(x + 82, y + 27, 6, 12);
}

function drawAirportPillar(x, y) {
  ctx.fillStyle = "#77758d";
  ctx.fillRect(x, y, 24, 24);

  ctx.fillStyle = "#aaa5bc";
  ctx.fillRect(x + 4, y + 4, 16, 16);
}

function drawCar(x, y) {
  // Sombra
  ctx.fillStyle = "#333344";
  ctx.fillRect(x + 8, y + 48, 100, 12);

  // Rodas
  ctx.fillStyle = "#242431";
  ctx.fillRect(x + 16, y + 42, 20, 16);
  ctx.fillRect(x + 78, y + 42, 20, 16);

  // Carroceria
  ctx.fillStyle = "#a85e88";
  ctx.fillRect(x, y + 15, 112, 34);

  ctx.fillStyle = "#d78db2";
  ctx.fillRect(x + 15, y, 82, 28);

  // Vidros
  ctx.fillStyle = "#8bc6d2";
  ctx.fillRect(x + 22, y + 4, 30, 20);
  ctx.fillRect(x + 57, y + 4, 30, 20);

  // Faróis
  ctx.fillStyle = "#ffe7a3";
  ctx.fillRect(x + 106, y + 24, 6, 9);

  // Coração no carro
  ctx.fillStyle = "#ffe0eb";
  ctx.font = "16px serif";
  ctx.fillText("♥", x + 48, y + 43);
}