let audioContext = null;
let stepTimer = 0;

let nearCar = false;
let dialogueOpen = false;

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
let lastFrameTime = 0;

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

const npcs = [
  { x: 220, y: 145, shirt: "#6389b9", hair: "#49352e" },
  { x: 390, y: 145, shirt: "#a66d91", hair: "#332c35" },
  { x: 550, y: 130, shirt: "#648d70", hair: "#806044" }
];

function drawNPC(npc) {
  const x = npc.x;
  const y = npc.y;

  // Sombra
  ctx.fillStyle = "#655b57";
  ctx.fillRect(x + 2, y + 21, 13, 4);

  // Cabelo
  ctx.fillStyle = npc.hair;
  ctx.fillRect(x + 3, y, 10, 7);

  // Rosto
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x + 4, y + 5, 8, 7);

  // Olhos
  ctx.fillStyle = "#382c36";
  ctx.fillRect(x + 5, y + 8, 2, 2);
  ctx.fillRect(x + 10, y + 8, 2, 2);

  // Corpo
  ctx.fillStyle = npc.shirt;
  ctx.fillRect(x + 2, y + 12, 12, 9);

  // Braços
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x, y + 13, 3, 7);
  ctx.fillRect(x + 13, y + 13, 3, 7);

  // Pernas
  ctx.fillStyle = "#353b5b";
  ctx.fillRect(x + 3, y + 21, 4, 4);
  ctx.fillRect(x + 9, y + 21, 4, 4);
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
        for (let y = 205; y < 310; y += 22) {
        ctx.fillStyle = "#eee9d8";
        ctx.fillRect(365, y, 38, 14);
    }

  // Carro onde Likeily está esperando
  drawCar(430, 205);

  // Placa de chegada
  ctx.fillStyle = "#33364f";
  ctx.fillRect(205, 55, 170, 30);

  // Passageiros aguardando no aeroporto
  npcs.forEach(drawNPC);  

  ctx.fillStyle = "#ffffff";
  ctx.font = "10px monospace";
  ctx.fillText("DESEMBARQUE", 220, 74);
}

function checkCarProximity() {
  const playerCenterX = player.x + player.width / 2;
  const playerCenterY = player.y + player.height / 2;

  const car = {
    x: 430,
    y: 205,
    width: 112,
    height: 64
  };

  const closestX = Math.max(
    car.x,
    Math.min(playerCenterX, car.x + car.width)
  );

  const closestY = Math.max(
    car.y,
    Math.min(playerCenterY, car.y + car.height)
  );

  const distance = Math.hypot(
    playerCenterX - closestX,
    playerCenterY - closestY
  );

  nearCar = distance < 38;
}

function drawInteractionPrompt() {
  if (!nearCar || dialogueOpen) return;

  const x = 430;
  const y = 165;

  // Fundo do aviso
  ctx.fillStyle = "#302747";
  ctx.fillRect(x - 12, y, 136, 28);

  // Borda
  ctx.strokeStyle = "#f4c2dd";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 12, y, 136, 28);

  // Texto
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "center";
  ctx.fillText("APERTE ESPAÇO", x + 56, y + 18);
  ctx.textAlign = "left";
}

function drawDialogue() {
  if (!dialogueOpen) return;

  // Caixa de diálogo
  ctx.fillStyle = "#28213f";
  ctx.fillRect(45, 270, 550, 70);

  ctx.strokeStyle = "#f4c2dd";
  ctx.lineWidth = 3;
  ctx.strokeRect(45, 270, 550, 70);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 11px monospace";
  ctx.fillText("UMA LEMBRANÇA ESPECIAL", 60, 291);

  ctx.font = "11px monospace";
  ctx.fillText("Você chegou... e ela estava ali,", 60, 310);
  ctx.fillText("esperando por você no carro. ♥", 60, 326);

  ctx.fillStyle = "#f4c2dd";
  ctx.font = "9px monospace";
  ctx.fillText("APERTE ESPAÇO PARA FECHAR", 390, 330);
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
  ctx.fillStyle = window.selectedCharacter === "likeily"
  ? "#57352e"
  : "#51372e";
  ctx.fillRect(x + 3, y, 10, 7);

  // Rosto
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x + 4, y + 5, 8, 7);

  // Olhos
  ctx.fillStyle = "#382c36";
  ctx.fillRect(x + 5, y + 8, 2, 2);
  ctx.fillRect(x + 10, y + 8, 2, 2);

  // Camiseta
  ctx.fillStyle = window.selectedCharacter === "likeily"
  ? "#d78db2"
  : "#5579b9";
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

function gameLoop(timestamp = 0) {
  if (!gameStarted) return;

  // Calcula o tempo entre os frames
  const deltaTime = Math.min(timestamp - lastFrameTime, 50);
  lastFrameTime = timestamp;

  // Atualiza o personagem apenas uma vez
  updatePlayer(deltaTime);

  // Verifica proximidade do carro
  checkCarProximity();

  // Desenha o cenário
  drawMap();
  drawPlayer();
  drawInteractionPrompt();
  drawDialogue();

  // Próximo frame
  animationId = requestAnimationFrame(gameLoop);
}


// Inicia o mundo


function startWorld() {
  // Esconde todas as telas
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  // Mostra somente a tela do jogo
  document.getElementById("world-screen").classList.add("active");

  // Reinicia o jogador
  player.x = 64;
  player.y = 160;

  nearCar = false;
  dialogueOpen = false;

  walking = false;
  walkFrame = 0;
  stepTimer = 0;

  keys.clear();

  setupFootsteps();

  lastFrameTime = 0;
  gameStarted = true;

  if (animationId) {
    cancelAnimationFrame(animationId);
  }

  // Centraliza a visualização no início
  window.scrollTo(0, 0);

  animationId = requestAnimationFrame(gameLoop);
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

  if (event.code === "Space") {
    event.preventDefault();

    // Evita repetir a interação enquanto segura a tecla
    if (event.repeat || !gameStarted) return;

    if (dialogueOpen) {
      dialogueOpen = false;
      return;
    }

    if (nearCar) {
      dialogueOpen = true;
    }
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
  // Sombra do veículo
  ctx.fillStyle = "#333344";
  ctx.fillRect(x + 8, y + 48, 100, 14);

  // Pneus
  ctx.fillStyle = "#242431";
  ctx.fillRect(x + 13, y + 5, 13, 17);
  ctx.fillRect(x + 13, y + 42, 13, 17);
  ctx.fillRect(x + 86, y + 5, 13, 17);
  ctx.fillRect(x + 86, y + 42, 13, 17);

  // Carroceria cinza
  ctx.fillStyle = "#777d87";
  ctx.fillRect(x + 5, y + 7, 102, 49);

  // Contorno superior
  ctx.fillStyle = "#aeb4bd";
  ctx.fillRect(x + 10, y + 4, 92, 5);

  // Capô
  ctx.fillStyle = "#aeb4bd";
  ctx.fillRect(x + 94, y + 14, 12, 34);

  // Teto
  ctx.fillStyle = "#9299a3";
  ctx.fillRect(x + 30, y + 9, 53, 45);

  // Para-brisa dianteiro
  ctx.fillStyle = "#8bc6d2";
  ctx.fillRect(x + 84, y + 13, 13, 37);

  // Vidro traseiro
  ctx.fillStyle = "#8bc6d2";
  ctx.fillRect(x + 15, y + 14, 12, 35);

  // Vidros laterais
  ctx.fillStyle = "#78aebc";
  ctx.fillRect(x + 37, y + 12, 19, 39);
  ctx.fillRect(x + 60, y + 12, 18, 39);

  // Separação das janelas
  ctx.fillStyle = "#555d69";
  ctx.fillRect(x + 57, y + 12, 3, 39);

  // Faróis dianteiros
  ctx.fillStyle = "#fff0b5";
  ctx.fillRect(x + 105, y + 14, 4, 9);
  ctx.fillRect(x + 105, y + 41, 4, 9);

  // Lanternas traseiras
  ctx.fillStyle = "#d95d72";
  ctx.fillRect(x + 5, y + 13, 5, 10);
  ctx.fillRect(x + 5, y + 42, 5, 10);

  // Retrovisores
  ctx.fillStyle = "#777d87";
  ctx.fillRect(x + 75, y, 9, 8);
  ctx.fillRect(x + 75, y + 54, 9, 8);

  // Símbolo Honda
  ctx.fillStyle = "#e5e5e5";
  ctx.font = "bold 10px monospace";
  ctx.fillText("H", x + 96, y + 34);
}