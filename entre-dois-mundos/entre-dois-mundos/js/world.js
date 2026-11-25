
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

const jujubaSprite = new Image();

jujubaSprite.src =
  "assets/characters/sprintes/Jujuba.png";

jujubaSprite.onerror = () => {
  console.error("Erro ao carregar o sprite da Jujuba!");
};

// ======================================
// GATO Jujuba
// ======================================
const jujuba = {
  x: 220,
  y: 105,
  size: 65,
  interactionDistance: 115
};

let nearJujuba = false;
let jujubaDialogueOpen = false;

// ======================================
// SOM DO MIADO DA JUJUBA
// ======================================

const jujubaMeow = new Audio(
  "assets/sounds/jujuba-miado.mp3"
);

jujubaMeow.volume = 0.5;
jujubaMeow.loop = false;
jujubaMeow.preload = "auto";

let jujubaMeowTimeout = null;

function playJujubaMeow() {
  if (!jujubaDialogueOpen) return;
  if (currentRoom !== "quartoLik") return;

  jujubaMeow.currentTime = 0;

  jujubaMeow.play().catch(error => {
    console.warn("Erro ao reproduzir miado da Jujuba:", error);
  });
}

// Intervalo aleatório entre os miados
jujubaMeow.addEventListener("ended", () => {
  if (!jujubaDialogueOpen) return;
  if (currentRoom !== "quartoLik") return;

  const delay = 3000 + Math.random() * 3000;

  jujubaMeowTimeout = setTimeout(() => {
    jujubaMeowTimeout = null;
    playJujubaMeow();
  }, delay);
});

function stopJujubaMeow() {
  clearTimeout(jujubaMeowTimeout);
  jujubaMeowTimeout = null;

  jujubaMeow.pause();
  jujubaMeow.currentTime = 0;
}
// ======================================
// GATO JOSÉ
// ======================================

const joseSprite = new Image();
joseSprite.src = "assets/characters/sprintes/Jose.png";

// ======================================
// INTERAÇÃO COM O GATO JOSÉ
// ======================================

const joseMeow = new Audio("assets/sounds/jose-miado.mp3");

joseMeow.volume = 0.5;
joseMeow.loop = false;
joseMeow.preload = "auto";

let joseDialogueOpen = false;
let nearJose = false;
let joseMeowTimeout = null;

function playJoseMeow() {
  if (!joseDialogueOpen) return;

  joseMeow.currentTime = 0;

  joseMeow.play().catch(error => {
    console.warn("Erro ao reproduzir miado:", error);
  });
}

// Quando um miado terminar, aguarda de 3 a 6 segundos
joseMeow.addEventListener("ended", () => {
  if (!joseDialogueOpen) return;

  const delay = 3000 + Math.random() * 3000;

  joseMeowTimeout = setTimeout(() => {
    joseMeowTimeout = null;
    playJoseMeow();
  }, delay);
});

function stopJoseMeow() {
  clearTimeout(joseMeowTimeout);
  joseMeowTimeout = null;

  joseMeow.pause();
  joseMeow.currentTime = 0;
}

function toggleJoseDialogue() {
  if (joseDialogueOpen) {
    joseDialogueOpen = false;
    stopJoseMeow();
    return;
  }

  if (!nearJose || currentRoom !== "frente") return;

  joseDialogueOpen = true;
  playJoseMeow();
}

joseSprite.onerror = () => {
  console.error("Erro ao carregar o sprite do José!");
};


 // ======================================
 // NOMES DOS PERSONAGENS
 // ======================================

function drawCharacterName(name, x, y) {
  ctx.save();

  ctx.font = "bold 11px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const textWidth = ctx.measureText(name).width;
  const padding = 7;

  const boxWidth = textWidth + padding * 2;
  const boxHeight = 19;

  // Fundo do nome
  ctx.fillStyle = "rgba(35, 29, 50, 0.85)";
  ctx.fillRect(
    Math.round(x - boxWidth / 2),
    Math.round(y - boxHeight / 2),
    Math.ceil(boxWidth),
    boxHeight
  );

  // Texto
  ctx.fillStyle = "#FFF2DF";
  ctx.fillText(name, Math.round(x), Math.round(y));

  ctx.restore();
}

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
 // MESA REDONDA COM JOSÉ
 // ======================================

const joseTable = {
  x: 320,
  y: 200,
  radiusX: 52,
  radiusY: 24
};

function drawJoseTable() {
  const { x, y, radiusX, radiusY } = joseTable;

  ctx.save();
  ctx.imageSmoothingEnabled = false;

  // Sombra da mesa
  ctx.fillStyle = "rgba(35, 25, 25, 0.25)";
  ctx.beginPath();
  ctx.ellipse(x + 4, y + 30, radiusX, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pé da mesa
  ctx.fillStyle = "#704A35";
  ctx.fillRect(x - 11, y + 3, 22, 30);

  // Borda inferior
  ctx.fillStyle = "#65412E";
  ctx.beginPath();
  ctx.ellipse(x, y + 6, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tampo redondo
  ctx.fillStyle = "#B7845D";
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, 0, 0, Math.PI * 2);
  ctx.fill();

  // Detalhe de madeira
  ctx.fillStyle = "#D3A27A";
  ctx.beginPath();
  ctx.ellipse(x, y - 5, radiusX - 10, radiusY - 9, 0, 0, Math.PI * 2);
  ctx.fill();

  // Desenha José em cima da mesa
    const JOSE_WIDTH = 48;
    const JOSE_HEIGHT = 48;
  if (joseSprite.complete && joseSprite.naturalWidth > 0) {
    

    // Parte inferior do gato apoiada no tampo
    const joseX = x - JOSE_WIDTH / 2;
    const joseY = y - JOSE_HEIGHT + 5;

    ctx.drawImage(
      joseSprite,
      joseX,
      joseY,
      JOSE_WIDTH,
      JOSE_HEIGHT
    );
  }

  // Nome acima do José
  drawCharacterName(
    "José",
    x,
    y - JOSE_HEIGHT - 13
  );

  ctx.restore();
}

// ======================================
// AVISO PARA FALAR COM JOSÉ
// ======================================

function drawJoseInteractionPrompt() {
  if (!nearJose || joseDialogueOpen) return;

  const x = joseTable.x;
  const y = joseTable.y - 105;

  ctx.save();

  ctx.font = "bold 11px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "rgba(35, 29, 50, 0.95)";
  ctx.fillRect(x - 92, y - 14, 184, 28);

  ctx.strokeStyle = "#d6b8ff";
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 92, y - 14, 184, 28);

  ctx.fillStyle = "#fff2df";
  ctx.fillText("ESPAÇO - FALAR COM JOSÉ", x, y);

  ctx.restore();
}


// ======================================
// BALÃO DE FALA DO JOSÉ
// ======================================
  function wrapText(text, maxWidth) {
  const words = text.split(" ");
  const lines = [];
  let line = "";

  for (const word of words) {
    const testLine = line ? line + " " + word : word;
    const width = ctx.measureText(testLine).width;

    if (width > maxWidth && line !== "") {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }

  if (line) {
    lines.push(line);
  }

  return lines;
}

function drawJoseDialogue() {
  if (!joseDialogueOpen) return;
  if (currentRoom !== "frente") return;

  const message =
    "Olá, humana que me alimenta! Acho que o Nathan está aprontando. Veja se ele está no quarto.";

  const boxWidth = 280;
  const padding = 14;
  const lineHeight = 17;

  ctx.save();

  ctx.font = "bold 11px monospace";

  // Quebra automática do texto
  const lines = wrapText(
    message,
    boxWidth - padding * 2
  );

  // Altura automática da caixa
  const boxHeight =
    lines.length * lineHeight + padding * 2 + 18;

  // Posicionamento acima do José
  const x = joseTable.x;
  const bottom = joseTable.y - 65;

  const boxX = Math.max(
    8,
    Math.min(
      x - boxWidth / 2,
      canvas.width - boxWidth - 8
    )
  );

  const boxY = bottom - boxHeight;

  // Sombra
  ctx.fillStyle = "#382b43";
  ctx.fillRect(
    boxX + 4,
    boxY + 4,
    boxWidth,
    boxHeight
  );

  // Fundo
  ctx.fillStyle = "#fff2df";
  ctx.fillRect(
    boxX,
    boxY,
    boxWidth,
    boxHeight
  );

  // Borda
  ctx.strokeStyle = "#684d75";
  ctx.lineWidth = 3;
  ctx.strokeRect(
    boxX,
    boxY,
    boxWidth,
    boxHeight
  );

  // Pontinha do balão
  ctx.fillStyle = "#fff2df";
  ctx.fillRect(x - 6, bottom - 1, 12, 9);

  // Nome de quem está falando
  ctx.fillStyle = "#956b9e";
  ctx.font = "bold 12px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  ctx.fillText(
    "José:",
    boxX + padding,
    boxY + padding
  );

  // Mensagem
  ctx.fillStyle = "#382b43";
  ctx.font = "bold 11px monospace";

  lines.forEach((line, index) => {
    ctx.fillText(
      line,
      boxX + padding,
      boxY + padding + 18 + index * lineHeight
    );
  });

  ctx.restore();
}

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
const likeilyRoomObstacles = [
  // Cama
  { x: 63, y: 46, width: 249, height: 108 },

  // TV
  { x: 463, y: 63, width: 128, height: 70 },

  // Mesa do computador
  { x: 46, y: 194, width: 119, height: 146 },

  // Cadeira
  { x: 181, y: 228, width: 56, height: 64 },

  // Guarda-roupa
  { x: 449, y: 186, width: 142, height: 154 }
];

function canMoveTo(x, y) {
  const box = playerBox(x, y);

  // Colisão com as paredes
  const outside =
    box.x < 32 ||
    box.y < 32 ||
    box.x + box.width > W - 32 ||
    box.y + box.height > H - 32;

  if (outside) {
    return Boolean(doorAt(x, y));
  }

  // Colisão com a mesa do José
  if (currentRoom === "frente") {
    const centerX = x + player.width / 2;
    const centerY = y + player.height / 2;

    const dx =
      (centerX - joseTable.x) /
      (joseTable.radiusX + 8);

    const dy =
      (centerY - joseTable.y) /
      (joseTable.radiusY + 15);

    if (dx * dx + dy * dy < 1) {
      return false;
    }
  }

  // Colisão com os móveis da Likeily
  if (currentRoom === "quartoLik") {

    const isLikeily =
      window.selectedCharacter === "likeily";

    const furnitureHitbox = isLikeily
      ? {
          x: x + player.width / 2 - 20,
          y: y + player.height - 65,
          width: 40,
          height: 65
        }
      : playerBox(x, y);

    for (const obstacle of likeilyRoomObstacles) {
      if (overlaps(furnitureHitbox, obstacle)) {
        return false;
      }
    }
  }

  return true;
}

function updateJoseProximity() {
  if (currentRoom !== "frente") {
    nearJose = false;

    if (joseDialogueOpen) {
      joseDialogueOpen = false;
      stopJoseMeow();
    }

    return;
  }

  const isLikeily =
    window.selectedCharacter === "likeily";

  const playerCenterX =
    player.x + player.width / 2;

  const playerCenterY = isLikeily
    ? player.y + player.height - 40
    : player.y + player.height / 2;

  const distance = Math.hypot(
    playerCenterX - joseTable.x,
    playerCenterY - joseTable.y
  );

  nearJose = distance < 150;

  if (!nearJose && joseDialogueOpen) {
    joseDialogueOpen = false;
    stopJoseMeow();
  }
}
// ======================================
// TROCAR DE CÔMODO
// ======================================

function enterRoom(door) {
    joseDialogueOpen = false;
  nearJose = false;
  stopJoseMeow();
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

  // Nome do cômodo na parede superior
ctx.save();

ctx.font = "bold 13px monospace";
ctx.textAlign = "center";
ctx.textBaseline = "middle";

const labelWidth = ctx.measureText(room.name).width + 28;
const labelHeight = 24;

const labelX = (W - labelWidth) / 2;
const labelY = 4;

// Fundo da placa
ctx.fillStyle = "rgba(31, 25, 48, 0.85)";

ctx.fillRect(
  labelX,
  labelY,
  labelWidth,
  labelHeight
);

// Texto
ctx.fillStyle = "#fff2df";

ctx.fillText(
  room.name,
  W / 2,
  labelY + labelHeight / 2
);

ctx.restore();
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

function drawJujuba() {
  if (currentRoom !== "quartoLik") return;

  if (
    !jujubaSprite.complete ||
    !jujubaSprite.naturalWidth
  ) return;

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    jujubaSprite,
    jujuba.x - jujuba.size / 2,
    jujuba.y - jujuba.size / 2,
    jujuba.size,
    jujuba.size
  );

  ctx.restore();

  drawCharacterName(
  "Jujuba",
  jujuba.x,
  jujuba.y - jujuba.size / 2 - 13
);
}

function updateJujubaProximity() {
  if (currentRoom !== "quartoLik") {
    if (jujubaDialogueOpen) {
      stopJujubaMeow();
    }

    nearJujuba = false;
    jujubaDialogueOpen = false;
    return;
  }

  const playerCenterX =
    player.x + player.width / 2;

  const playerCenterY =
    player.y + player.height / 2;

  const distance = Math.hypot(
    playerCenterX - jujuba.x,
    playerCenterY - jujuba.y
  );

  nearJujuba =
    distance < jujuba.interactionDistance;

  if (!nearJujuba && jujubaDialogueOpen) {
    jujubaDialogueOpen = false;
    stopJujubaMeow();
  }
}

function drawJujubaPrompt() {
  if (
    currentRoom !== "quartoLik" ||
    !nearJujuba ||
    jujubaDialogueOpen
  ) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width = ctx.measureText(text).width + 20;
  const height = 22;

  const x = jujuba.x - width / 2;
  const y = jujuba.y + 58;

  ctx.fillStyle = "rgba(31, 25, 48, 0.90)";
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = "#fff2df";
  ctx.fillText(
    text,
    jujuba.x,
    y + height / 2
  );

  ctx.restore();
}

function drawJujubaDialogue() {
  if (
    currentRoom !== "quartoLik" ||
    !jujubaDialogueOpen
  ) return;

  ctx.save();

  const message =
    "Miau! Oi, mamãe! Você está procurando o Nathan?";

  const width = 260;
  const padding = 12;
  const lineHeight = 16;

  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  // Quebra automática de linha
  const words = message.split(" ");
  const lines = [];

  let line = "";

  for (const word of words) {
    const testLine = line
      ? line + " " + word
      : word;

    if (
      ctx.measureText(testLine).width >
      width - padding * 2 &&
      line
    ) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }

  if (line) lines.push(line);

  const height =
    lines.length * lineHeight + padding * 2;

  const x = Math.max(
    8,
    Math.min(W - width - 8, jujuba.x - width / 2)
  );

  const y = Math.max(
    32,
    jujuba.y - 50 - height
  );

  // Sombra
  ctx.fillStyle = "#382b43";
  ctx.fillRect(x + 3, y + 3, width, height);

  // Fundo
  ctx.fillStyle = "#fff2df";
  ctx.fillRect(x, y, width, height);

  // Borda
  ctx.strokeStyle = "#82658e";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, width, height);

  // Ponta do balão
  ctx.fillStyle = "#fff2df";
  ctx.beginPath();
  ctx.moveTo(jujuba.x - 6, y + height);
  ctx.lineTo(jujuba.x + 6, y + height);
  ctx.lineTo(jujuba.x, y + height + 8);
  ctx.closePath();
  ctx.fill();

  // Texto
  ctx.fillStyle = "#382b43";

  lines.forEach((text, index) => {
    ctx.fillText(
      text,
      x + padding,
      y + padding + index * lineHeight
    );
  });

  ctx.restore();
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
  updateJujubaProximity();

  // Desenha o cômodo atual
 
drawRoom();

// Quintal da Frente
// Quintal da Frente
if (currentRoom === "frente") {
  updateJoseProximity();

  drawJoseTable();

}

// Quintal do Bob
if (currentRoom === "quintalBob") {
  updateChase(deltaTime);
  drawChase();
  updateBobBark(deltaTime);

  // Nome do Bob
  drawCharacterName(
    "Bob",
    chase.bob.x,
    chase.bob.y - chase.bob.size - 13
  );

  // Nome do sapo
  drawCharacterName(
    "Sapo",
    chase.sapo.x,
    chase.sapo.y - chase.sapo.size - 13
  );
} else {
  stopBobBark();
}

// Móveis e Jujuba no quarto da Likeily
if (currentRoom === "quartoLik") {
  drawLikeilyRoomFurniture();
  drawJujuba();
}
// Personagem controlado
drawPlayer();

// Diálogo sempre por cima dos personagens
if (currentRoom === "frente" && joseDialogueOpen) {
  drawJoseDialogue();
}
// Desenha o nome do personagem escolhido
const isLikeily = window.selectedCharacter === "likeily";

const playerName = isLikeily ? "Likeily" : "Nathan";

const spriteSize = isLikeily ? 180 : 24;

// Mesmo cálculo de posicionamento vertical do drawPlayer()
const spriteTop = isLikeily
  ? player.y + player.height - spriteSize
  : player.y;

drawCharacterName(
  playerName,
  player.x + player.width / 2,
  spriteTop + (isLikeily ? 50 : -14)
);
// Interação com José
if (currentRoom === "frente") {
  drawJoseInteractionPrompt();
}

// Interação com Jujuba
drawJujubaPrompt();
drawJujubaDialogue();

// Próximo frame
animationId = requestAnimationFrame(gameLoop);
}

function drawLikeilyBed(x, y) {
  ctx.save();

  // Sombra
  ctx.fillStyle = "#b28b9e";
  ctx.fillRect(x + 5, y + 7, 245, 104);

  // Estrutura de madeira
  ctx.fillStyle = "#79513d";
  ctx.fillRect(x, y, 245, 104);

  // Cabeceira
  ctx.fillStyle = "#96694e";
  ctx.fillRect(x, y, 12, 104);

  // Colchão
  ctx.fillStyle = "#fff0e5";
  ctx.fillRect(x + 12, y + 5, 227, 94);

  // Cobertor
  ctx.fillStyle = "#a78bc5";
  ctx.fillRect(x + 65, y + 5, 174, 94);

  // Dobra do cobertor
  ctx.fillStyle = "#c9b1df";
  ctx.fillRect(x + 65, y + 5, 14, 94);

  // Sombra do cobertor
  ctx.fillStyle = "#8c70ad";
  ctx.fillRect(x + 79, y + 91, 160, 8);

  // Detalhes do tecido
  ctx.fillStyle = "#b79bd3";

  for (let i = 90; i < 230; i += 24) {
    ctx.fillRect(x + i, y + 12, 2, 72);
  }

  // Travesseiros
  for (let i = 0; i < 2; i++) {
    const py = y + 12 + i * 44;

    ctx.fillStyle = "#dfd0ce";
    ctx.fillRect(x + 19, py + 3, 38, 34);

    ctx.fillStyle = "#fffaf5";
    ctx.fillRect(x + 17, py, 38, 32);

    ctx.fillStyle = "#eee0df";
    ctx.fillRect(x + 21, py + 25, 30, 4);
  }

  ctx.restore();
}

function drawLikeilyDesk(x, y) {
  ctx.save();

  // Sombra
  ctx.fillStyle = "#b28b9e";
  ctx.fillRect(x + 5, y + 6, 115, 142);

  // Estrutura da mesa
  ctx.fillStyle = "#835b47";
  ctx.fillRect(x, y, 115, 142);

  // Tampo de madeira
  ctx.fillStyle = "#c99b77";
  ctx.fillRect(x + 4, y + 4, 107, 130);

  // Detalhes da madeira
  ctx.fillStyle = "#b98b68";

  for (let i = 15; i < 130; i += 20) {
    ctx.fillRect(x + 6, y + i, 103, 1);
  }

  // Base do monitor
  ctx.fillStyle = "#34313d";
  ctx.fillRect(x + 17, y + 48, 22, 24);

  // Monitor
  ctx.fillStyle = "#24232d";
  ctx.fillRect(x + 15, y + 24, 24, 70);

  // Tela ligada
  ctx.fillStyle = "#496b91";
  ctx.fillRect(x + 19, y + 28, 15, 62);

  // Reflexo da tela
  ctx.fillStyle = "#81b2d2";
  ctx.fillRect(x + 20, y + 30, 3, 40);

  // Mousepad
  ctx.fillStyle = "#51465d";
  ctx.fillRect(x + 61, y + 15, 42, 95);

  // Teclado
  ctx.fillStyle = "#252530";
  ctx.fillRect(x + 65, y + 48, 32, 55);

  // Teclas
  const colors = [
    "#bb8cff",
    "#ff8eb5",
    "#8bd6ef",
    "#9de8d0"
  ];

  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 5; col++) {
      ctx.fillStyle = colors[row % colors.length];

      ctx.fillRect(
        x + 68 + col * 5,
        y + 51 + row * 5,
        3,
        3
      );
    }
  }

  // Mouse
  ctx.fillStyle = "#24232d";
  ctx.fillRect(x + 74, y + 20, 16, 23);

  ctx.fillStyle = "#494553";
  ctx.fillRect(x + 76, y + 22, 12, 17);

  ctx.fillStyle = "#ff8eb5";
  ctx.fillRect(x + 81, y + 23, 2, 7);

  // Cabo do mouse
  ctx.strokeStyle = "#34313d";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(x + 82, y + 20);
  ctx.lineTo(x + 82, y + 9);
  ctx.lineTo(x + 28, y + 9);
  ctx.lineTo(x + 28, y + 24);
  ctx.stroke();

  // Gabinete
  ctx.fillStyle = "#252530";
  ctx.fillRect(x + 10, y + 104, 35, 28);

  ctx.fillStyle = "#444452";
  ctx.fillRect(x + 13, y + 107, 29, 22);

  // Ventoinhas RGB
  for (let i = 0; i < 2; i++) {
    ctx.fillStyle = "#bb8cff";

    ctx.beginPath();
    ctx.arc(x + 21 + i * 14, y + 118, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#252530";

    ctx.beginPath();
    ctx.arc(x + 21 + i * 14, y + 118, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawLikeilyChair(x, y) {
  ctx.save();

  // Sombra
  ctx.fillStyle = "#b28b9e";

  ctx.beginPath();
  ctx.ellipse(x + 24, y + 30, 28, 25, 0, 0, Math.PI * 2);
  ctx.fill();

  // Base da cadeira
  ctx.fillStyle = "#34313d";
  ctx.fillRect(x + 20, y + 5, 7, 50);
  ctx.fillRect(x + 2, y + 26, 44, 7);

  // Rodinhas
  ctx.fillStyle = "#24232d";
  ctx.fillRect(x + 18, y, 11, 7);
  ctx.fillRect(x + 18, y + 53, 11, 7);
  ctx.fillRect(x, y + 24, 7, 11);

  // Assento
  ctx.fillStyle = "#51415e";
  ctx.fillRect(x + 7, y + 9, 37, 42);

  ctx.fillStyle = "#9277b0";
  ctx.fillRect(x + 10, y + 13, 30, 34);

  // Encosto
  ctx.fillStyle = "#42334f";
  ctx.fillRect(x + 38, y + 4, 12, 52);

  ctx.fillStyle = "#bba7df";
  ctx.fillRect(x + 40, y + 8, 7, 44);

  // Apoios dos braços
  ctx.fillStyle = "#302a39";
  ctx.fillRect(x + 10, y + 3, 25, 6);
  ctx.fillRect(x + 10, y + 51, 25, 6);

  ctx.restore();
}

function drawLikeilyTV(x, y) {
  ctx.save();

  // Sombra
  ctx.fillStyle = "#b28b9e";
  ctx.fillRect(x + 5, y + 6, 124, 66);

  // Rack
  ctx.fillStyle = "#79513d";
  ctx.fillRect(x, y, 124, 66);

  ctx.fillStyle = "#b88865";
  ctx.fillRect(x + 4, y + 4, 116, 56);

  // Base da TV
  ctx.fillStyle = "#34313d";
  ctx.fillRect(x + 43, y + 35, 38, 17);

  // Estrutura da TV
  ctx.fillStyle = "#202029";
  ctx.fillRect(x + 10, y + 8, 104, 38);

  // Tela
  ctx.fillStyle = "#303a4a";
  ctx.fillRect(x + 14, y + 12, 96, 29);

  // Reflexos
  ctx.fillStyle = "#465366";
  ctx.fillRect(x + 17, y + 15, 90, 3);

  // LED de energia
  ctx.fillStyle = "#ff6666";
  ctx.fillRect(x + 106, y + 42, 3, 2);

  // Controle remoto
  ctx.fillStyle = "#292630";
  ctx.fillRect(x + 94, y + 49, 17, 7);

  ctx.fillStyle = "#b8aebd";
  ctx.fillRect(x + 98, y + 51, 2, 2);
  ctx.fillRect(x + 103, y + 51, 2, 2);

  ctx.restore();
}

function drawLikeilyWardrobe(x, y) {
  ctx.save();

  // Sombra
  ctx.fillStyle = "#b28b9e";
  ctx.fillRect(x + 6, y + 7, 138, 150);

  // Estrutura
  ctx.fillStyle = "#79513d";
  ctx.fillRect(x, y, 138, 150);

  // Porta esquerda
  ctx.fillStyle = "#b88865";
  ctx.fillRect(x + 5, y + 5, 62, 138);

  // Porta direita
  ctx.fillStyle = "#c99b77";
  ctx.fillRect(x + 71, y + 5, 62, 138);

  // Molduras das portas
  ctx.strokeStyle = "#a57556";
  ctx.lineWidth = 2;

  ctx.strokeRect(x + 11, y + 12, 50, 124);
  ctx.strokeRect(x + 77, y + 12, 50, 124);

  // Detalhes da madeira
  ctx.fillStyle = "#ad7d5d";

  for (let i = 15; i < 130; i += 15) {
    ctx.fillRect(x + i, y + 16, 1, 115);
  }

  // Puxadores
  ctx.fillStyle = "#75583f";
  ctx.fillRect(x + 57, y + 64, 6, 23);
  ctx.fillRect(x + 75, y + 64, 6, 23);

  ctx.fillStyle = "#e7c79d";
  ctx.fillRect(x + 57, y + 63, 4, 20);
  ctx.fillRect(x + 75, y + 63, 4, 20);

  // Base inferior
  ctx.fillStyle = "#624332";
  ctx.fillRect(x, y + 143, 138, 7);

  ctx.restore();
}

function drawLikeilyRoomFurniture() {

  // Cama - canto superior esquerdo
  drawLikeilyBed(65, 48);

  // TV - canto superior direito
  drawLikeilyTV(465, 65);

  // Mesa com PC - canto inferior esquerdo
  drawLikeilyDesk(48, 196);

  // Cadeira na frente do computador
  drawLikeilyChair(185, 230);

  // Guarda-roupa - canto inferior direito
  drawLikeilyWardrobe(451, 188);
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

  player.x = 150;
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

// Conversar com Jujuba usando Espaço
if (
  event.code === "Space" &&
  gameStarted &&
  currentRoom === "quartoLik" &&
  document.getElementById("world-screen")
    ?.classList.contains("active")
) {
  event.preventDefault();

  if (event.repeat) return;

  if (nearJujuba || jujubaDialogueOpen) {
    jujubaDialogueOpen = !jujubaDialogueOpen;

    if (jujubaDialogueOpen) {
      playJujubaMeow();
    } else {
      stopJujubaMeow();
    }
  }

  return;
}

          // Conversar com José usando Espaço
    if (
      event.code === "Space" &&
      gameStarted &&
      currentRoom === "frente" &&
      document.getElementById("world-screen")
        ?.classList.contains("active")
    ) {
      event.preventDefault();

      // Impede abrir e fechar várias vezes
      // enquanto a tecla estiver pressionada
      if (event.repeat) return;

      if (nearJose || joseDialogueOpen) {
        toggleJoseDialogue();
      }

      return;
    }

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
