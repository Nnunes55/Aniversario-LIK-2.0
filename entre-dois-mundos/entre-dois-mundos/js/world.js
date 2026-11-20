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


const likeilySprite = new Image();

likeilySprite.onload = () => {
  console.log(
    "Sprite da Likeily carregado!",
    likeilySprite.naturalWidth,
    likeilySprite.naturalHeight
  );
};

likeilySprite.onerror = () => {
  console.error("Erro ao carregar:", likeilySprite.src);
};

likeilySprite.src = new URL(
  "../assets/characters/sprintes/likeily.png",
  document.currentScript.src
).href;

ctx.imageSmoothingEnabled = false;

likeilySprite.onerror = () => {
  console.error("Erro ao carregar o sprite da Likeily!");
};

// O spritesheet tem dois quadros lado a lado
const LIKEILY_FRAMES = 2;

// Não suavizar os pixels
ctx.imageSmoothingEnabled = false;


const TILE = 32;

const player = {
  x: 64,
  y: 160,
  width: 16,
  height: 24,
  speed: 1.2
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



function drawCustomNPCs() {
  ctx.imageSmoothingEnabled = false;

  customNPCs.forEach(npc => {
    const sprite = npc.sprite;

    if (!sprite.complete || !sprite.naturalWidth) {
      return;
    }

    // Tamanho visual de cada NPC
    const width = 120;
    const height = 120;

    // Primeiro quadro de cada spritesheet
    const frameWidth = sprite.naturalHeight;
    const frameHeight = sprite.naturalHeight;

    ctx.drawImage(
      sprite,
      0,
      0,
      frameWidth,
      frameHeight,
      npc.x,
      npc.y,
      width,
      height
    );
  });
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
  drawCustomNPCs();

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


function drawDefaultPlayer() {
  const x = Math.round(player.x) - 4;
  const y = Math.round(player.y) - 6;

  const isLikeily = window.selectedCharacter === "likeily";

  const skin = "#f0b58e";
  const hair = isLikeily ? "#57352e" : "#392820";
  const shirt = isLikeily ? "#d78db2" : "#5579b9";
  const shirtLight = isLikeily ? "#f0b1d0" : "#789bd4";
  const pants = isLikeily ? "#55466b" : "#353b5b";

  const legOffset = walking
    ? (walkFrame === 0 ? 2 : -2)
    : 0;

  // Sombra no chão
  ctx.fillStyle = "rgba(30, 25, 40, 0.35)";
  ctx.fillRect(x + 4, y + 29, 17, 4);

  // Cabelo comprido da Likeily, atrás do corpo
  if (isLikeily) {
    ctx.fillStyle = hair;
    ctx.fillRect(x + 3, y + 5, 19, 21);
    ctx.fillStyle = "#795043";
    ctx.fillRect(x + 4, y + 10, 3, 13);
  }

  // Pernas
  ctx.fillStyle = pants;
  ctx.fillRect(x + 6, y + 23, 6, 7 + legOffset);
  ctx.fillRect(x + 14, y + 23, 6, 7 - legOffset);

  // Sapatos
  ctx.fillStyle = "#292433";
  ctx.fillRect(x + 5, y + 29 + legOffset, 8, 3);
  ctx.fillRect(x + 13, y + 29 - legOffset, 8, 3);

  // Braços
  ctx.fillStyle = skin;
  ctx.fillRect(x + 2, y + 15 - legOffset, 4, 9);
  ctx.fillRect(x + 20, y + 15 + legOffset, 4, 9);

  // Camiseta
  ctx.fillStyle = shirt;
  ctx.fillRect(x + 5, y + 14, 16, 12);

  // Iluminação da roupa
  ctx.fillStyle = shirtLight;
  ctx.fillRect(x + 7, y + 15, 3, 8);

  // Gola
  ctx.fillStyle = "#e9c9b5";
  ctx.fillRect(x + 10, y + 13, 6, 3);

  // Rosto
  ctx.fillStyle = skin;
  ctx.fillRect(x + 6, y + 4, 14, 12);

  // Orelhas
  ctx.fillStyle = "#d99b7c";
  ctx.fillRect(x + 4, y + 9, 2, 4);
  ctx.fillRect(x + 20, y + 9, 2, 4);

  // Cabelo
  ctx.fillStyle = hair;
  ctx.fillRect(x + 5, y + 1, 16, 6);
  ctx.fillRect(x + 4, y + 4, 4, 7);

  // Brilho no cabelo
  ctx.fillStyle = isLikeily ? "#946759" : "#654638";
  ctx.fillRect(x + 9, y + 2, 7, 2);

  // Olhos
  ctx.fillStyle = "#302631";
  ctx.fillRect(x + 9, y + 10, 2, 2);
  ctx.fillRect(x + 16, y + 10, 2, 2);

  if (isLikeily) {
    // Mechas laterais
    ctx.fillStyle = hair;
    ctx.fillRect(x + 4, y + 6, 4, 16);
    ctx.fillRect(x + 19, y + 6, 4, 16);

    // Bochechas
    ctx.fillStyle = "#e58d91";
    ctx.fillRect(x + 7, y + 12, 2, 2);
    ctx.fillRect(x + 18, y + 12, 2, 2);
  } else {
    // Barba do Nathan
    ctx.fillStyle = "#392820";
    ctx.fillRect(x + 7, y + 13, 12, 4);
    ctx.fillRect(x + 9, y + 17, 8, 2);

    // Bigode
    ctx.fillRect(x + 10, y + 12, 6, 2);

    // Sobrancelhas
    ctx.fillRect(x + 8, y + 8, 4, 1);
    ctx.fillRect(x + 15, y + 8, 4, 1);
  }
}

function drawPlayer() {
  const isLikeily = window.selectedCharacter === "likeily";

  // Se Nathan foi escolhido, mantém o personagem antigo
  if (!isLikeily) {
    drawDefaultPlayer();
    return;
  }

  // Aguarda o sprite carregar
  if (!likeilySprite.complete || !likeilySprite.naturalWidth) {
    drawDefaultPlayer();
    return;
  }

  // Cada quadro ocupa metade da largura da imagem
  const frameWidth = likeilySprite.naturalWidth / LIKEILY_FRAMES;
  const frameHeight = likeilySprite.naturalHeight;

  // Alterna entre os dois quadros quando estiver andando
  const frame = walking ? walkFrame % LIKEILY_FRAMES : 0;

  // Tamanho visual do personagem no mapa
  const drawWidth = 150;
  const drawHeight = 150;

  // Centraliza o sprite sobre a posição original do jogador
  const drawX = Math.round(player.x + player.width / 2 - drawWidth / 2);
  const drawY = Math.round(player.y + player.height - drawHeight);

  ctx.drawImage(
    likeilySprite,

    // Recorte do quadro no spritesheet
    frame * frameWidth,
    0,
    frameWidth,
    frameHeight,

    // Posição e tamanho na tela
    drawX,
    drawY,
    drawWidth,
    drawHeight
  );
}



const npcSprites = [];

for (let i = 1; i <= 3; i++) {
  const sprite = new Image();

  sprite.onload = () => {
    console.log(`NPC${i} carregado com sucesso!`);
  };

  sprite.onerror = () => {
    console.error(`Erro ao carregar NPC${i}:`, sprite.src);
  };

  sprite.src = `assets/characters/sprintes/NPC${i}.png`;

  npcSprites.push(sprite);
}

const customNPCs = [
  { x: 220, y: 100, sprite: npcSprites[0] },
  { x: 390, y: 80, sprite: npcSprites[1] },
  { x: 500, y: 70, sprite: npcSprites[2] }
];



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

  console.log("Personagem escolhido:", window.selectedCharacter);
  console.log("Sprite da Likeily:", likeilySprite.src);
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