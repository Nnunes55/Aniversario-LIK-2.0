
// ======================================
// BOB PERSEGUINDO O SAPO
// ======================================

// Carregar os sprites
const bobSprite = new Image();
bobSprite.src = "assets/characters/sprintes/Bob.png";

const sapoSprite = new Image();
sapoSprite.src = "assets/characters/sprintes/Sapo.png";

bobSprite.onerror = () => {
  console.error("Erro ao carregar Bob:", bobSprite.src);
};

sapoSprite.onerror = () => {
  console.error("Erro ao carregar Sapo:", sapoSprite.src);
};

// Configuração dos personagens

const chase = {
  bob: {
    x: 170,
    y: 220,
    size: 58,
    speed: 105,
    frames: 4,
    frame: 0,
    timer: 0,
    frameDuration: 110
  },

  sapo: {
    x: 320,
    y: 180,
    size: 42,
    speed: 145,
    frames: 2,
    frame: 0,
    timer: 0,
    frameDuration: 160,
    targetX: 450,
    targetY: 250,
    directionTimer: 0
  }
};


 // ======================================
 // SOM DOS LATIDOS DO BOB
 // ======================================

const bobBark = new Audio("assets/sounds/bob-latido.mp3");

bobBark.volume = 0.45;
bobBark.preload = "auto";
bobBark.loop = false;

let barkTimer = 0;
let nextBarkTime = 4000;

// Sorteia o intervalo do próximo latido
function scheduleNextBark() {
  nextBarkTime = 1500 + Math.random() * 2500;
  barkTimer = 0;
}

// Atualiza os latidos
function updateBobBark(deltaTime) {
  if (currentRoom !== "quintalBob") {
    stopBobBark();
    return;
  }

  barkTimer += deltaTime;

  if (barkTimer >= nextBarkTime) {
    // Evita sobrepor dois latidos
    if (bobBark.paused || bobBark.ended) {
      bobBark.currentTime = 0;

      bobBark.play().catch(error => {
        console.warn("Não foi possível reproduzir o latido:", error);
      });
    }

    scheduleNextBark();
  }
}

// Para imediatamente ao sair do quintal
function stopBobBark() {
  bobBark.pause();
  bobBark.currentTime = 0;
  barkTimer = 0;
}


// Limites seguros dentro do quintal
const chaseBounds = {
  left: 75,
  right: 565,
  top: 110,
  bottom: 335
};

// Sorteia um número
function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

// Escolhe um novo destino para o sapo
function chooseSapoDestination() {
  const sapo = chase.sapo;

  sapo.targetX = randomBetween(
    chaseBounds.left,
    chaseBounds.right
  );

  sapo.targetY = randomBetween(
    chaseBounds.top,
    chaseBounds.bottom
  );
}


function chooseSafeSapoDestination() {
  const sapo = chase.sapo;
  const bob = chase.bob;

  const margin = 35;
  const minDistance = 150;

  let bestX = sapo.x;
  let bestY = sapo.y;
  let bestScore = -Infinity;

  // Testa vários lugares aleatórios pelo quintal
  for (let i = 0; i < 30; i++) {
    const x = randomBetween(
      chaseBounds.left + margin,
      chaseBounds.right - margin
    );

    const y = randomBetween(
      chaseBounds.top + margin,
      chaseBounds.bottom - margin
    );

    const distanceFromBob = Math.hypot(
      x - bob.x,
      y - bob.y
    );

    const distanceFromSapo = Math.hypot(
      x - sapo.x,
      y - sapo.y
    );

    // Prefere lugares distantes de Bob
    // e que façam o sapo se movimentar
    const score = distanceFromBob +
      Math.min(distanceFromSapo, 180) * 0.35;

    if (
      distanceFromBob >= minDistance &&
      score > bestScore
    ) {
      bestScore = score;
      bestX = x;
      bestY = y;
    }
  }

  // Caso não encontre uma posição ideal,
  // utiliza o melhor destino disponível
  if (bestScore === -Infinity) {
    bestX = randomBetween(
      chaseBounds.left + margin,
      chaseBounds.right - margin
    );

    bestY = randomBetween(
      chaseBounds.top + margin,
      chaseBounds.bottom - margin
    );
  }

  sapo.targetX = bestX;
  sapo.targetY = bestY;
  sapo.directionTimer = 0;
}


// Distância entre dois pontos
function chaseDistance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

// Movimenta em direção ao destino
function moveChaseCharacter(character, targetX, targetY, step) {
  const dx = targetX - character.x;
  const dy = targetY - character.y;

  const distance = Math.hypot(dx, dy);

  if (distance < 0.001) return;

  const movement = Math.min(step, distance);

  character.x += (dx / distance) * movement;
  character.y += (dy / distance) * movement;

  character.x = Math.max(
    chaseBounds.left,
    Math.min(chaseBounds.right, character.x)
  );

  character.y = Math.max(
    chaseBounds.top,
    Math.min(chaseBounds.bottom, character.y)
  );
}

// Atualiza a perseguição


function updateChase(deltaTime) {
  const bob = chase.bob;
  const sapo = chase.sapo;

  const seconds = Math.min(deltaTime, 50) / 1000;

  const SAFE_DISTANCE = 85;
  const ESCAPE_DISTANCE = 150;
  const WALL_MARGIN = 45;

  sapo.directionTimer += deltaTime;

  let dx = sapo.x - bob.x;
  let dy = sapo.y - bob.y;
  let distance = Math.hypot(dx, dy);

  // Escolhe outro destino periodicamente
  const distanceToTarget = Math.hypot(
    sapo.targetX - sapo.x,
    sapo.targetY - sapo.y
  );

  if (
    distanceToTarget < 18 ||
    sapo.directionTimer > 2200
  ) {
    chooseSafeSapoDestination();
  }

  // Detecta proximidade das paredes
  const nearWall =
    sapo.x < chaseBounds.left + WALL_MARGIN ||
    sapo.x > chaseBounds.right - WALL_MARGIN ||
    sapo.y < chaseBounds.top + WALL_MARGIN ||
    sapo.y > chaseBounds.bottom - WALL_MARGIN;

  // Se Bob estiver perto e o sapo chegar
  // a uma parede, escolhe outra rota
  if (nearWall && distance < ESCAPE_DISTANCE) {
    chooseSafeSapoDestination();
  }

  // Direção para o destino escolhido
  let targetDX = sapo.targetX - sapo.x;
  let targetDY = sapo.targetY - sapo.y;

  const targetLength = Math.hypot(targetDX, targetDY);

  if (targetLength > 0) {
    targetDX /= targetLength;
    targetDY /= targetLength;
  }

  // Direção oposta ao Bob
  let escapeDX = distance > 0 ? dx / distance : 1;
  let escapeDY = distance > 0 ? dy / distance : 0;

  // Perto das paredes, prioriza o destino seguro
  // Em espaço aberto, prioriza fugir do Bob
  let escapeWeight = 0;

  if (distance < ESCAPE_DISTANCE) {
    escapeWeight = nearWall ? 0.15 : 0.65;
  }

  let moveX =
    targetDX * (1 - escapeWeight) +
    escapeDX * escapeWeight;

  let moveY =
    targetDY * (1 - escapeWeight) +
    escapeDY * escapeWeight;

  const moveLength = Math.hypot(moveX, moveY);

  if (moveLength > 0) {
    moveX /= moveLength;
    moveY /= moveLength;
  }

  // Movimenta o sapo
  const sapoStep = sapo.speed * seconds;

  sapo.x += moveX * sapoStep;
  sapo.y += moveY * sapoStep;

  // Impede sair do quintal
  sapo.x = Math.max(
    chaseBounds.left,
    Math.min(chaseBounds.right, sapo.x)
  );

  sapo.y = Math.max(
    chaseBounds.top,
    Math.min(chaseBounds.bottom, sapo.y)
  );

  // Bob persegue o sapo
  dx = sapo.x - bob.x;
  dy = sapo.y - bob.y;
  distance = Math.hypot(dx, dy);

  if (distance > SAFE_DISTANCE) {
    const allowedStep = Math.min(
      bob.speed * seconds,
      distance - SAFE_DISTANCE
    );

    bob.x += (dx / distance) * allowedStep;
    bob.y += (dy / distance) * allowedStep;
  }

  // Mantém Bob dentro do quintal
  bob.x = Math.max(
    chaseBounds.left,
    Math.min(chaseBounds.right, bob.x)
  );

  bob.y = Math.max(
    chaseBounds.top,
    Math.min(chaseBounds.bottom, bob.y)
  );

  // Mantém a animação dos sprites
  for (const character of [bob, sapo]) {
    character.timer += deltaTime;

    while (character.timer >= character.frameDuration) {
      character.frame =
        (character.frame + 1) % character.frames;

      character.timer -= character.frameDuration;
    }
  }
}



// Desenha um sprite

function drawChaseSprite(image, character) {
  if (!image.complete || image.naturalWidth === 0) {
    return;
  }

  // Quantidade de frames de cada personagem
  const totalFrames = character.frames;

  // Considera frames organizados horizontalmente
  const frameWidth = image.naturalWidth / totalFrames;
  const frameHeight = image.naturalHeight;

  // Seleciona o frame atual
  const sourceX = character.frame * frameWidth;

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    image,
    sourceX,
    0,
    frameWidth,
    frameHeight,
    Math.round(character.x - character.size / 2),
    Math.round(character.y - character.size),
    character.size,
    character.size
  );
}


// Desenha Bob e sapo
function drawChase() {
  const characters = [
    {
      image: bobSprite,
      character: chase.bob
    },
    {
      image: sapoSprite,
      character: chase.sapo
    }
  ];

  // Quem estiver mais abaixo aparece na frente
  characters.sort(
    (a, b) => a.character.y - b.character.y
  );

  characters.forEach(item => {
    drawChaseSprite(item.image, item.character);
  });
}

// ======================================
// ENTRE DOIS MUNDOS
// CASA DA LIKEILY
// ======================================

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

ctx.imageSmoothingEnabled = false;

const W = canvas.width;
const H = canvas.height;
const TILE = 32;

// ======================================
// PERSONAGEM
// ======================================

const player = {
  x: 300,
  y: 290,
  width: 16,
  height: 24,
  speed: 3.0
};

const keys = new Set();

let gameStarted = false;
let animationId = null;
let lastFrameTime = 0;

let walking = false;
let walkFrame = 0;
let stepTimer = 0;
let audioContext = null;

// ======================================
// SPRITE DA LIKEILY
// ======================================

const likeilySprite = new Image();

likeilySprite.onload = () => {
  console.log(
    "Sprite da Likeily carregado!",
    likeilySprite.naturalWidth,
    likeilySprite.naturalHeight
  );
};

likeilySprite.onerror = () => {
  console.error(
    "Erro ao carregar Likeily:",
    likeilySprite.src
  );
};

// Mantém o nome da sua pasta: sprintes
likeilySprite.src =
  "assets/characters/sprintes/likeily.png";

// ======================================
// AMBIENTES DA CASA
// ======================================

const ROOMS = {
  frente: {
    name: "QUINTAL DA FRENTE",
    floor: ["#c6b69b", "#bdad91"],
    walls: "#9b8f89"
  },

  sala: {
    name: "SALA",
    floor: ["#d9c5aa", "#ceb99e"],
    walls: "#67566b"
  },

  quartoLik: {
    name: "QUARTO DA LIKEILY",
    floor: ["#e9c9d5", "#e2bfcd"],
    walls: "#b97891"
  },

  quartoMae: {
    name: "QUARTO DA MÃE",
    floor: ["#e7d5b7", "#dcc9ab"],
    walls: "#b78a64"
  },

  cozinha: {
    name: "COZINHA",
    floor: ["#cbd8c5", "#bed0b8"],
    walls: "#649878"
  },

  lavanderia: {
    name: "LAVANDERIA",
    floor: ["#c6d7df", "#b9ced9"],
    walls: "#9b86ad"
  },

  quintalBob: {
    name: "QUINTAL DO BOB",
    floor: ["#91b888", "#83ad7a"],
    walls: "#7a9d9b"
  },

  banheiro1: {
    name: "BANHEIRO 1",
    floor: ["#b7cbd6", "#a9c0cf"],
    walls: "#7b89b4"
  },

  banheiro2: {
    name: "BANHEIRO 2",
    floor: ["#c2d5e2", "#b1cadb"],
    walls: "#7b89b4"
  }
};

// ======================================
// PORTAS E CONEXÕES
// ======================================

// side = lado da tela onde fica a porta
// at = posição da abertura
// to = próximo cômodo
// spawn = posição do jogador ao entrar

const DOORS = {
  frente: [
    {
      side: "left",
      at: 208,
      to: "sala",
      spawn: { x: 570, y: 196 }
    }
  ],

  sala: [
    {
      side: "right",
      at: 208,
      to: "frente",
      spawn: { x: 55, y: 196 }
    },
    {
      side: "top",
      at: 185,
      to: "quartoLik",
      spawn: { x: 300, y: 292 }
    },
    {
      side: "top",
      at: 415,
      to: "quartoMae",
      spawn: { x: 310, y: 292 }
    },
    {
      side: "left",
      at: 125,
      to: "cozinha",
      spawn: { x: 567, y: 196 }
    },
    {
      side: "bottom",
      at: 305,
      to: "banheiro1",
      spawn: { x: 300, y: 60 }
    }
  ],

  quartoLik: [
    {
      side: "bottom",
      at: 300,
      to: "sala",
      spawn: { x: 185, y: 64 }
    }
  ],

  quartoMae: [
    {
      side: "bottom",
      at: 310,
      to: "sala",
      spawn: { x: 415, y: 64 }
    },
  ],

  cozinha: [
    {
      side: "right",
      at: 196,
      to: "sala",
      spawn: { x: 60, y: 125 }
    },
    {
      side: "left",
      at: 196,
      to: "lavanderia",
      spawn: { x: 570, y: 196 }
    }
  ],

  lavanderia: [
    {
      side: "right",
      at: 196,
      to: "cozinha",
      spawn: { x: 60, y: 196 }
    },
    {
      side: "left",
      at: 196,
      to: "quintalBob",
      spawn: { x: 570, y: 196 }
    },
    {
      side: "top",
      at: 320,
      to: "banheiro2",
      spawn: { x: 300, y: 290 }
    }
  ],

  quintalBob: [
    {
      side: "right",
      at: 196,
      to: "lavanderia",
      spawn: { x: 60, y: 196 }
    }
  ],

  banheiro1: [
    {
      side: "top",
      at: 300,
      to: "sala",
      spawn: { x: 305, y: 295 }
    }
  ],

  banheiro2: [
    {
      side: "bottom",
      at: 300,
      to: "lavanderia",
      spawn: { x: 320, y: 65 }
    }
  ]
};

let currentRoom = "frente";
let transitionCooldown = 0;

// ======================================
// SOM DOS PASSOS
// ======================================

function setupFootsteps() {
  try {
    if (!audioContext) {
      audioContext = new (
        window.AudioContext ||
        window.webkitAudioContext
      )();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }
  } catch (error) {
    console.warn("Áudio indisponível.");
  }
}

function playFootstep() {
  if (
    !audioContext ||
    audioContext.state !== "running"
  ) {
    return;
  }

  const duration = 0.055;

  const count = Math.floor(
    audioContext.sampleRate * duration
  );

  const buffer = audioContext.createBuffer(
    1,
    count,
    audioContext.sampleRate
  );

  const data = buffer.getChannelData(0);

  for (let i = 0; i < count; i++) {
    data[i] =
      (Math.random() * 2 - 1) *
      (1 - i / count);
  }

  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const gain = audioContext.createGain();

  filter.type = "lowpass";
  filter.frequency.value = 420;
  gain.gain.value = 0.09;

  source.buffer = buffer;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioContext.destination);

  source.start();
}

// ======================================
// COLISÕES E PORTAS
// ======================================

function getDoorRect(door) {
  const span = 78;

  if (door.side === "top") {
    return {
      x: door.at - span / 2,
      y: 0,
      width: span,
      height: 32
    };
  }

  if (door.side === "bottom") {
    return {
      x: door.at - span / 2,
      y: H - 32,
      width: span,
      height: 32
    };
  }

  if (door.side === "left") {
    return {
      x: 0,
      y: door.at - span / 2,
      width: 32,
      height: span
    };
  }

  return {
    x: W - 32,
    y: door.at - span / 2,
    width: 32,
    height: span
  };
}

function overlaps(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function playerBox(x, y) {
  return {
    x: x + 3,
    y: y + 5,
    width: 10,
    height: 18
  };
}

function doorAt(x, y) {
  const hitbox = playerBox(x, y);

  return (DOORS[currentRoom] || []).find(
    door => overlaps(
      hitbox,
      getDoorRect(door)
    )
  );
}

function canMoveTo(x, y) {
  const box = playerBox(x, y);

  const outside =
    box.x < 32 ||
    box.y < 32 ||
    box.x + box.width > W - 32 ||
    box.y + box.height > H - 32;

  if (outside) {
    return Boolean(doorAt(x, y));
  }

  return true;
}

// ======================================
// TROCAR DE CÔMODO
// ======================================

function enterRoom(door) {
  currentRoom = door.to;

  player.x = door.spawn.x;
  player.y = door.spawn.y;

  transitionCooldown = 400;

  keys.clear();

  walking = false;
  walkFrame = 0;

  console.log(
    "Entrou em:",
    ROOMS[currentRoom].name
  );
}

if (currentRoom !== "quintalBob") {
  stopBobBark();
} else {
  scheduleNextBark();
}

// ======================================
// MOVIMENTAÇÃO
// ======================================

function updatePlayer(deltaTime) {
  if (transitionCooldown > 0) {
    transitionCooldown -= deltaTime;
  }

  let dx =
    Number(
      keys.has("d") ||
      keys.has("ArrowRight")
    ) -
    Number(
      keys.has("a") ||
      keys.has("ArrowLeft")
    );

  let dy =
    Number(
      keys.has("s") ||
      keys.has("ArrowDown")
    ) -
    Number(
      keys.has("w") ||
      keys.has("ArrowUp")
    );

  // Normaliza movimento diagonal
  if (dx !== 0 && dy !== 0) {
    dx *= Math.SQRT1_2;
    dy *= Math.SQRT1_2;
  }

  const oldX = player.x;
  const oldY = player.y;

  const step =
    player.speed *
    Math.min(deltaTime, 50) /
    16.67;

  const nextX = player.x + dx * step;
  const nextY = player.y + dy * step;

  if (canMoveTo(nextX, player.y)) {
    player.x = nextX;
  }

  if (canMoveTo(player.x, nextY)) {
    player.y = nextY;
  }

  walking =
    Math.abs(player.x - oldX) +
    Math.abs(player.y - oldY) > 0.05;

  if (walking) {
    stepTimer += deltaTime;

    if (stepTimer >= 230) {
      walkFrame = 1 - walkFrame;
      playFootstep();
      stepTimer = 0;
    }
  } else {
    stepTimer = 0;
    walkFrame = 0;
  }

  // Verifica se entrou numa porta
  if (transitionCooldown <= 0) {
    const door = doorAt(
      player.x,
      player.y
    );

    if (door) {
      enterRoom(door);
    }
  }
}

// ======================================
// DESENHAR CÔMODO
// ======================================

function drawRoom() {
  const room = ROOMS[currentRoom];

  // Piso quadriculado
  for (let y = 0; y < H; y += TILE) {
    for (let x = 0; x < W; x += TILE) {
      const colorIndex =
        (x / TILE + y / TILE) % 2;

      ctx.fillStyle =
        room.floor[colorIndex];

      ctx.fillRect(
        x,
        y,
        TILE,
        TILE
      );
    }
  }

  // Paredes
  ctx.fillStyle = room.walls;

  ctx.fillRect(0, 0, W, 32);
  ctx.fillRect(0, H - 32, W, 32);
  ctx.fillRect(0, 0, 32, H);
  ctx.fillRect(W - 32, 0, 32, H);

  // Aberturas das portas
  for (const door of DOORS[currentRoom] || []) {
    const rect = getDoorRect(door);

    ctx.fillStyle = room.floor[0];

    ctx.fillRect(
      rect.x,
      rect.y,
      rect.width,
      rect.height
    );

    // Soleira da porta
    ctx.fillStyle = "#b58b5b";

    if (
      door.side === "top" ||
      door.side === "bottom"
    ) {
      const offset =
        door.side === "top" ? 27 : 0;

      ctx.fillRect(
        rect.x,
        rect.y + offset,
        rect.width,
        5
      );
    } else {
      const offset =
        door.side === "left" ? 27 : 0;

      ctx.fillRect(
        rect.x + offset,
        rect.y,
        5,
        rect.height
      );
    }

    // Indicador da passagem
    ctx.fillStyle = "#fff0be";
    ctx.font = "bold 10px monospace";
    ctx.textAlign = "center";

    ctx.fillText(
      "↗",
      rect.x + rect.width / 2,
      rect.y + rect.height / 2 + 4
    );
  }

  ctx.textAlign = "left";

  // Nome do cômodo
  ctx.fillStyle = "rgba(31,25,48,0.82)";

  const labelWidth = Math.min(
    room.name.length * 11 + 28,
    350
  );

  ctx.fillRect(
    42,
    43,
    labelWidth,
    30
  );

  ctx.fillStyle = "#fff2df";
  ctx.font = "bold 13px monospace";

  ctx.fillText(
    room.name,
    55,
    63
  );
}

// ======================================
// PERSONAGEM PADRÃO (NATHAN)
// ======================================

function drawDefaultPlayer() {
  const x = Math.round(player.x);
  const y = Math.round(player.y);

  // Cabelo
  ctx.fillStyle = "#51372e";
  ctx.fillRect(x + 3, y, 10, 7);

  // Pele
  ctx.fillStyle = "#f0b58e";
  ctx.fillRect(x + 4, y + 5, 8, 8);

  // Olhos
  ctx.fillStyle = "#382c36";
  ctx.fillRect(x + 6, y + 9, 2, 2);

  // Camiseta
  ctx.fillStyle = "#5579b9";
  ctx.fillRect(x + 2, y + 13, 12, 8);

  // Pernas
  ctx.fillStyle = "#353b5b";

  ctx.fillRect(
    x + 3,
    y + 21,
    4,
    walkFrame ? 3 : 5
  );

  ctx.fillRect(
    x + 9,
    y + 21,
    4,
    walkFrame ? 5 : 3
  );
}

// ======================================
// DESENHAR PERSONAGEM ESCOLHIDO
// ======================================

function drawPlayer() {
  const isLikeily =
    window.selectedCharacter === "likeily";

  if (
    !isLikeily ||
    !likeilySprite.complete ||
    !likeilySprite.naturalWidth
  ) {
    drawDefaultPlayer();
    return;
  }

  // Dois quadros lado a lado
  const frameWidth =
    likeilySprite.naturalWidth / 2;

  const frameHeight =
    likeilySprite.naturalHeight;

  const frame = walking ? walkFrame : 0;

  // Tamanho visual do sprite
  const size = 180;

  ctx.imageSmoothingEnabled = false;

  // Centraliza o sprite no personagem
  const drawX =
    player.x +
    player.width / 2 -
    size / 2;

  const drawY =
    player.y +
    player.height -
    size;

  ctx.drawImage(
    likeilySprite,

    frame * frameWidth,
    0,
    frameWidth,
    frameHeight,

    Math.round(drawX),
    Math.round(drawY),
    size,
    size
  );
}

// ======================================
// LOOP PRINCIPAL
// ======================================


function gameLoop(timestamp = 0) {
  if (!gameStarted) return;

  const deltaTime = lastFrameTime
    ? Math.min(timestamp - lastFrameTime, 50)
    : 16.67;

  lastFrameTime = timestamp;

  // Atualiza o jogador
  updatePlayer(deltaTime);

  // Desenha o cômodo atual
  drawRoom();

  // Bob e sapo aparecem apenas no Quintal do Bob
  if (currentRoom === "quintalBob") {
  updateChase(deltaTime);
  drawChase();
  updateBobBark(deltaTime);
} else {
  stopBobBark();
}

  // Desenha o personagem escolhido
  drawPlayer();

  // Próximo frame
  animationId = requestAnimationFrame(gameLoop);
}


// ======================================
// INICIAR JOGO
// ======================================

function startWorld() {
  // Esconde as outras telas
  [
    "intro-screen",
    "story-screen",
    "ending-screen",
    "character-screen"
  ].forEach(id => {
    document
      .getElementById(id)
      ?.classList.remove("active");
  });

  // Mostra somente a tela do jogo
  document
    .getElementById("world-screen")
    .classList.add("active");

  // Começa no quintal da frente
  currentRoom = "frente";

  player.x = 300;
  player.y = 290;

  keys.clear();

  walking = false;
  walkFrame = 0;
  stepTimer = 0;

  transitionCooldown = 450;

  setupFootsteps();

  lastFrameTime = 0;
  gameStarted = true;

  if (animationId !== null) {
    cancelAnimationFrame(animationId);
  }

  animationId =
    requestAnimationFrame(gameLoop);
}

// ======================================
// CONTROLES
// ======================================

const movementKeys = new Set([
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "w",
  "a",
  "s",
  "d"
]);

document.addEventListener(
  "keydown",
  event => {
    const key = event.key.startsWith("Arrow")
      ? event.key
      : event.key.toLowerCase();

    if (!movementKeys.has(key)) return;

    if (
      !gameStarted ||
      !document
        .getElementById("world-screen")
        ?.classList.contains("active")
    ) {
      return;
    }

    event.preventDefault();

    keys.add(key);
  }
);

document.addEventListener(
  "keyup",
  event => {
    const key = event.key.startsWith("Arrow")
      ? event.key
      : event.key.toLowerCase();

    keys.delete(key);
  }
);

window.addEventListener(
  "blur",
  () => keys.clear()
);

// Permite iniciar pelo game.js
window.startWorld = startWorld;
