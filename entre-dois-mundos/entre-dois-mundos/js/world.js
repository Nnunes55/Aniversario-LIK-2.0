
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

const MODO_TESTE = true;

const jujubaSprite = new Image();

jujubaSprite.src =
  "assets/characters/sprintes/Jujuba.png";

jujubaSprite.onerror = () => {
  console.error("Erro ao carregar o sprite da Jujuba!");
};

const branquinhaSprite = new Image();
branquinhaSprite.src =
  "assets/characters/sprintes/Branquinha.png";

let branquinhaLoaded = false;

branquinhaSprite.onload = () => {
  branquinhaLoaded = true;
};

branquinhaSprite.onerror = () => {
  console.error("Erro ao carregar a Branquinha!");
};

const gatoLaranjaSprite = new Image();

gatoLaranjaSprite.src =
  "assets/characters/sprintes/Gato laranja.png";

gatoLaranjaSprite.onerror = () => {
  console.error("Erro ao carregar o gato laranja!");
};
const etSprite = new Image();

etSprite.src =
  "assets/characters/sprintes/Et.png";

etSprite.onerror = () => {
  console.error("Erro ao carregar o ET!");
};

const nathanChapeuEtSprite = new Image();

nathanChapeuEtSprite.src =
  "assets/characters/sprintes/NathanChapeuEt.png";

nathanChapeuEtSprite.onerror = () => {
  console.error("Erro ao carregar NathanChapeuEt.png");
};

const et2Sprite = new Image();

et2Sprite.src =
  "assets/characters/sprintes/Et2.png";

et2Sprite.onerror = () => {
  console.error("Erro ao carregar Et2.png!");
};

const et3Sprite = new Image();
et3Sprite.src = "assets/characters/sprintes/Et3.png";

const et4Sprite = new Image();

et4Sprite.src =
  "assets/characters/sprintes/Et4.png";

et4Sprite.onerror = () => {
  console.error("Erro ao carregar Et4.png!");
};

const zeniaSprite = new Image();
zeniaSprite.src = "assets/characters/sprintes/Zenia.png";

// ======================================
// NATHAN COM CHAPÉU DE ET
// ======================================

const nathanChapeuEt = {
  x: 135,
  y: 150,
  size: 110,
  interactionDistance: 85
};

let nathanChapeuEtAtivo = false;
let nathanTeleportando = false;
let nathanTeleporteTempo = 0;

let nearNathanChapeuEt = false;
let nathanChapeuEtDialogueOpen = false;
let nathanDesaparecendo = false;
let nathanDesapareceu = false;

// ======================================
// ET NA LAVANDERIA
// ======================================

let conversouComNathan = false;

const etLavanderia = {
  x: 220,
  y: 180,
  size: 90,
  interactionDistance: 85
};

let nearEtLavanderia = false;
let etLavanderiaDialogueOpen = false;
let etLavanderiaTeleportando = false;
let etLavanderiaTeleporteTempo = 0;
let etLavanderiaDesapareceu = false;

// ======================================
// ET2 NO QUINTAL DO BOB
// ======================================

const et2 = {
  x: 500,
  y: 185,
  size: 90,
  interactionDistance: 85
};

let nearEt2 = false;
let et2DialogueOpen = false;

// Teletransporte do ET2
let et2Teleportando = false;
let et2TeleporteTempo = 0;
let et2Desapareceu = false;
let et2AguardandoRecompensa = false;

// ======================================
// ET3 E ZENIA NA SALA
// ======================================

const et3 = {
  x: 380,
  y: 190,
  size: 120
};

const zenia = {
  x: 310,
  y: 190,
  size: 110
};

let nearEt3Zenia = false;
let et3ZeniaDialogueOpen = false;

// ======================================
// ET4 NA LAVANDERIA
// ======================================

const et4 = {
  x: 320,
  y: 190,
  size: 120,
  interactionDistance: 85
};

let nearEt4 = false;
let et4DialogueOpen = false;

// MISSÃO DO RODO E DO SAPO

let possuiRodo = false;
let mensagemRodoOpen = false;

let sapoFugindo = false;
let sapoChegouFrente = false;

let sapoFugaRoom = "quintalBob";
let sapoRotaIndex = 0;

const rotaFugaSapo = [
  "quintalBob",
  "lavanderia",
  "cozinha",
  "sala",
  "frente"
];

const caminhosSapo = {

  quintalBob: [
    { x: 150, y: 140 },
    { x: 230, y: 280 },
    { x: 320, y: 130 },
    { x: 410, y: 280 },
    { x: 500, y: 145 },
    { x: 575, y: 210 },
    { x: 665, y: 210 }
  ],

  lavanderia: [
    { x: 60, y: 210 },
    { x: 130, y: 120 },
    { x: 220, y: 290 },
    { x: 310, y: 120 },
    { x: 400, y: 290 },
    { x: 490, y: 120 },
    { x: 575, y: 210 },
    { x: 665, y: 210 }
  ],

  cozinha: [
    { x: 60, y: 210 },
    { x: 130, y: 125 },
    { x: 210, y: 175 },
    { x: 300, y: 125 },
    { x: 390, y: 175 },
    { x: 480, y: 125 },
    { x: 575, y: 210 },
    { x: 665, y: 210 }
  ],

  sala: [
    { x: 60, y: 140 },
    { x: 130, y: 110 },
    { x: 220, y: 180 },
    { x: 310, y: 140 },
    { x: 400, y: 180 },
    { x: 490, y: 140 },
    { x: 575, y: 180 },
    { x: 665, y: 220 }
  ],

  frente: [
  { x: 60, y: 220 },
  { x: 130, y: 120 },
  { x: 220, y: 300 },
  { x: 320, y: 300 },
  { x: 410, y: 130 },
  { x: 490, y: 280 },
  { x: 550, y: 150 },
  { x: 600, y: 210 },
  { x: 680, y: 210 }
]

};

let conversaEt3ZeniaTempo = 0;
let conversaEt3ZeniaIndex = 0;

const conversasEt3Zenia = [
  {
    speaker: "ET3",
    message: "Será que ela já encontrou o presente?"
  },
  {
    speaker: "Zenia",
    message: "Acho que sim! Vamos esperar por ela."
  },
  {
    speaker: "ET3",
    message: "Espero que ninguém descubra nosso segredo!"
  },
  {
    speaker: "Zenia",
    message: "Shhh! Ela pode estar chegando!"
  }
];

// ======================================
// GATO Jujuba
// ======================================
const jujuba = {
  x: 220,
  y: 105,
  size: 65,
  interactionDistance: 150
};

const branquinha = {
  x: 455,
  y: 170,
  size: 65,
  interactionDistance: 130
};

let nearBranquinha = false;
let branquinhaDialogueOpen = false;

let nearJujuba = false;
let jujubaDialogueOpen = false;


// ======================================
// PRIMEIRO PRESENTE
// ======================================

let firstGiftUnlocked = false;
let firstGiftCompleted = false;
// Evento especial do gato laranja
let gatoLaranjaAtivo = false;
let gatoLaranjaJaApareceu = false;
let gatoLaranjaEventoLiberado = false;
let gatoLaranjaSalaAnterior = null;

const gatoLaranja = {
  x: -65,
  y: 102,
  size: 65,
  speed: 280,
  frame: 0,
  frameCount: 4,
  frameTimer: 0,
  frameInterval: 80
};
let giftMessageOpen = false;
let giftVideoPlaying = false;

let giftVideoLastTime = 0;
let giftMusicWasPlaying = false;

const giftVideo =
  document.getElementById("gift-video");

const giftVideoOverlay =
  document.getElementById("gift-video-overlay");

  // ======================================
// MISSÃO DA NAVE ESPACIAL
// ======================================

const naveFragmentos = new Set();
const totalFragmentosNave = 4;

let etAtivo = false;
let etJaApareceu = false;
let etTempo = 0;

let mensagemFragmentoOpen = false;

const et = {
  x: 490,
  y: 100,
  size: 65,
  speed: 240,
  frame: 0,
  frameCount: 1,
  frameTimer: 0,
  frameInterval: 90
};

const fragmentoNave1 = {
  id: 1,
  x: 0,
  y: 0,
  size: 30,
  visible: false,
  interactionDistance: 65
};

let nearFragmentoNave = false;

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
    "Olá, humana que me alimenta! Acho que o Nathan está aprontando. Veja se ele está no seu quarto.";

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
  at: 75,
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
      spawn: { x: 75, y: 320 }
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

// ======================================
// OBSTÁCULOS DA SALA
// ======================================

const livingRoomObstacles = [
  // Mesa de costura
  { x: 40, y: 164, width: 155, height: 76 },

  // Mesa pequena
  { x: 50, y: 247, width: 48, height: 54 },

  // Cadeira de balanço
  { x: 276, y: 35, width: 65, height: 70 },

  // Sofá
  { x: 350, y: 207, width: 195, height: 68 },

  // Televisão
  { x: 390, y: 303, width: 140, height: 44 }
];

// ======================================
// OBSTÁCULOS DA COZINHA
// ======================================

const kitchenObstacles = [

  // Balcão
  { x: 35, y: 35, width: 570, height: 40 },

  // Geladeira
  { x: 38, y: 86, width: 52, height: 61 },

  // Fogão
  { x: 534, y: 86, width: 68, height: 65 },

  // Armário esquerdo
  { x: 38, y: 242, width: 53, height: 102 },

  // Armário direito
  { x: 552, y: 242, width: 53, height: 102 },

  // Mesa de jantar
  { x: 198, y: 239, width: 150, height: 75 },

  // Cadeiras superiores
  { x: 220, y: 192, width: 26, height: 30 },
  { x: 280, y: 192, width: 26, height: 30 },

  // Cadeiras inferiores
  { x: 220, y: 316, width: 26, height: 30 },
  { x: 280, y: 316, width: 26, height: 30 },

  // Cadeiras laterais
  { x: 158, y: 260, width: 30, height: 26 },
  { x: 353, y: 260, width: 30, height: 26 }

];
// ======================================
// OBSTÁCULOS DO QUARTO DA MÃE
// ======================================

const motherRoomObstacles = [
  // Armário
  {
    x: 58,
    y: 64,
    width: 94,
    height: 178
  },

  // Cama de casal
  {
    x: 350,
    y: 48,
    width: 210,
    height: 174
  },

  // Penteadeira
  {
    x: 390,
    y: 282,
    width: 185,
    height: 65
  }
];

function canMoveTo(x, y) {
  const box = playerBox(x, y);

  // Distância de segurança durante a fuga do sapo
if (
  possuiRodo &&
  sapoFugindo &&
  !sapoChegouFrente &&
  currentRoom === sapoFugaRoom
) {

  const sapo = chase.sapo;

  const nextPlayerX =
    x + player.width / 2;

  const nextPlayerY =
    y + player.height;

  const distanciaNova = Math.hypot(
    nextPlayerX - sapo.x,
    nextPlayerY - sapo.y
  );

  const distanciaAtual = Math.hypot(
    player.x + player.width / 2 - sapo.x,
    player.y + player.height - sapo.y
  );

  const distanciaSegura = 65;

  // Impede Likeily de avançar sobre o sapo,
  // mas permite que ela se afaste
  if (
    distanciaNova < distanciaSegura &&
    distanciaNova < distanciaAtual
  ) {
    return false;
  }

}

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

  // Colisão com os móveis da sala
if (currentRoom === "sala") {

  const feetHitbox = {
    x: x + player.width / 2 - 12,
    y: y + player.height - 18,
    width: 24,
    height: 18
  };

  for (const obstacle of livingRoomObstacles) {
    if (overlaps(feetHitbox, obstacle)) {
      return false;
    }
  }
}

// Colisão com os móveis dos quartos
if (
  currentRoom === "quartoLik" ||
  currentRoom === "quartoMae"
) {

  const isLikeily =
    window.selectedCharacter === "likeily";

  const furnitureHitbox = isLikeily
    ? {
        x: x + player.width / 2 - 20,
        y: y + player.height - 80,
        width: 40,
        height: 80
      }
    : playerBox(x, y);

  // Seleciona os obstáculos do cômodo atual
  const obstacles =
    currentRoom === "quartoLik"
      ? likeilyRoomObstacles
      : motherRoomObstacles;

  for (const obstacle of obstacles) {
    if (overlaps(furnitureHitbox, obstacle)) {
      return false;
    }
  }
}
// Colisão com os móveis da cozinha
if (currentRoom === "cozinha") {

  const feetHitbox = {
    x: x + player.width / 2 - 12,
    y: y + player.height - 18,
    width: 24,
    height: 18
  };

  for (const obstacle of kitchenObstacles) {
    if (overlaps(feetHitbox, obstacle)) {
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

  // Divide a imagem em dois frames
  const frameWidth = likeilySprite.naturalWidth / 2;
  const frameHeight = likeilySprite.naturalHeight;

  // Alterna os frames durante a caminhada
  const frame = walking ? walkFrame : 0;

  // Tamanho do personagem
  const height = 110;
  const width = height * (frameWidth / frameHeight);

  const drawX =
    player.x + player.width / 2 - width / 2;

  const drawY =
    player.y + player.height - height;

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    likeilySprite,
    frame * frameWidth,
    0,
    frameWidth,
    frameHeight,
    Math.round(drawX),
    Math.round(drawY),
    width,
    height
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

  const isLikeily =
    window.selectedCharacter === "likeily";

  // Centro horizontal da personagem
  const playerCenterX =
    player.x + player.width / 2;

  // Centro visual da personagem
  const playerCenterY = isLikeily
    ? player.y + player.height - 55
    : player.y + player.height / 2;

  // Calcula a distância até Jujuba
  const distance = Math.hypot(
    playerCenterX - jujuba.x,
    playerCenterY - jujuba.y
  );

  nearJujuba =
    distance < jujuba.interactionDistance;

  // Fecha o diálogo ao se afastar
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
    "Miau! Oi, mamãe! Você está procurando o Nathan? Acho que ele está no quarto da sua mãe!";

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

function drawMotherWardrobe() {
  const x = 58;
  const y = 64;
  const w = 94;
  const h = 178;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 5, y + 6, w, h);

  // Estrutura
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Portas
  ctx.fillStyle = "#BA906B";
  ctx.fillRect(x + 5, y + 5, 40, h - 14);
  ctx.fillRect(x + 49, y + 5, 40, h - 14);

  // Molduras
  ctx.strokeStyle = "#9E7454";
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 10, y + 11, 30, h - 26);
  ctx.strokeRect(x + 54, y + 11, 30, h - 26);

  // Puxadores
  ctx.fillStyle = "#E7C89A";
  ctx.fillRect(x + 36, y + 76, 4, 24);
  ctx.fillRect(x + 54, y + 76, 4, 24);

  // Base
  ctx.fillStyle = "#63432F";
  ctx.fillRect(x, y + h - 8, w, 8);
}

function drawMotherBed() {
  const x = 350;
  const y = 48;
  const w = 210;
  const h = 174;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 5, y + 7, w, h);

  // Estrutura de madeira
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Colchão
  ctx.fillStyle = "#FFF1DF";
  ctx.fillRect(x + 7, y + 10, w - 14, h - 17);

  // Cabeceira
  ctx.fillStyle = "#A77B58";
  ctx.fillRect(x, y, w, 10);

  // Travesseiros
  for (let i = 0; i < 2; i++) {
    const px = x + 20 + i * 100;

    ctx.fillStyle = "#DCCFC5";
    ctx.fillRect(px + 2, y + 19, 72, 35);

    ctx.fillStyle = "#FFF9F1";
    ctx.fillRect(px, y + 16, 72, 35);

    ctx.fillStyle = "#E8DED5";
    ctx.fillRect(px + 5, y + 43, 62, 4);
  }

  // Cobertor
  ctx.fillStyle = "#8FA99A";
  ctx.fillRect(x + 7, y + 67, w - 14, h - 74);

  // Dobra do cobertor
  ctx.fillStyle = "#B9CDBE";
  ctx.fillRect(x + 7, y + 67, w - 14, 14);

  // Detalhes do tecido
  ctx.fillStyle = "#A1B9AB";

  for (let i = 20; i < w - 15; i += 24) {
    ctx.fillRect(x + i, y + 90, 2, 68);
  }

  // Acabamento inferior
  ctx.fillStyle = "#718F80";
  ctx.fillRect(x + 7, y + h - 15, w - 14, 8);
}


function drawMotherDressingTable() {
  const x = 390;
  const y = 282;
  const w = 185;
  const h = 65;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 5, y + 5, w, h);

  // Estrutura da mesa
  ctx.fillStyle = "#80583E";
  ctx.fillRect(x, y, w, h);

  // Superfície de madeira
  ctx.fillStyle = "#C69B76";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 12);

  // Detalhes da madeira
  ctx.fillStyle = "#B68A66";
  ctx.fillRect(x + 6, y + 20, w - 12, 1);
  ctx.fillRect(x + 6, y + 40, w - 12, 1);

  // Espelho
  ctx.fillStyle = "#D7B28A";
  ctx.fillRect(x + 62, y + 5, 62, 30);

  ctx.fillStyle = "#ABC4D2";
  ctx.fillRect(x + 66, y + 9, 54, 22);

  // Reflexos do espelho
  ctx.fillStyle = "#E3F0F5";
  ctx.fillRect(x + 71, y + 12, 4, 15);
  ctx.fillRect(x + 78, y + 12, 2, 10);

  // Perfume rosa
  ctx.fillStyle = "#D78EA8";
  ctx.fillRect(x + 14, y + 17, 14, 20);

  ctx.fillStyle = "#F3B9CE";
  ctx.fillRect(x + 17, y + 20, 3, 13);

  ctx.fillStyle = "#D9B66E";
  ctx.fillRect(x + 17, y + 12, 8, 5);

  // Perfume lilás
  ctx.fillStyle = "#A58AC3";
  ctx.fillRect(x + 34, y + 23, 12, 16);

  ctx.fillStyle = "#E5D4A6";
  ctx.fillRect(x + 37, y + 18, 6, 5);

  // Batom
  ctx.fillStyle = "#392D38";
  ctx.fillRect(x + 137, y + 22, 7, 17);

  ctx.fillStyle = "#B84762";
  ctx.fillRect(x + 138, y + 15, 5, 8);

  // Paleta de maquiagem
  ctx.fillStyle = "#49323E";
  ctx.fillRect(x + 65, y + 41, 48, 14);

  const colors = [
    "#E9B5A3",
    "#C98479",
    "#A85D70",
    "#795064"
  ];

  colors.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.fillRect(x + 69 + i * 11, y + 44, 8, 8);
  });

  // Escova de cabelo
  ctx.fillStyle = "#684536";
  ctx.fillRect(x + 155, y + 15, 14, 19);
  ctx.fillRect(x + 160, y + 34, 4, 17);

  ctx.fillStyle = "#392B28";

  for (let i = 0; i < 3; i++) {
    ctx.fillRect(x + 158 + i * 4, y + 18, 2, 13);
  }

  // Gavetas
  ctx.fillStyle = "#9E7150";
  ctx.fillRect(x + 4, y + h - 8, w - 8, 8);

  ctx.fillStyle = "#E4C49A";
  ctx.fillRect(x + 42, y + h - 5, 16, 2);
  ctx.fillRect(x + 127, y + h - 5, 16, 2);
}

function drawMotherBedroomFurniture() {
  drawMotherWardrobe();
  drawMotherBed();
  drawMotherDressingTable();
}

function drawBranquinha() {
  if (currentRoom !== "quartoMae") return;

  if (!branquinhaLoaded) return;

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    branquinhaSprite,
    branquinha.x - branquinha.size / 2,
    branquinha.y - branquinha.size / 2,
    branquinha.size,
    branquinha.size
  );

  ctx.restore();

  drawCharacterName(
    "Branquinha",
    branquinha.x,
    branquinha.y - branquinha.size / 2 - 13
  );
}


function updateBranquinhaProximity() {
  if (currentRoom !== "quartoMae") {
    nearBranquinha = false;
    branquinhaDialogueOpen = false;
    return;
  }

  const isLikeily =
    window.selectedCharacter === "likeily";

  const playerCenterX =
    player.x + player.width / 2;

  const playerCenterY = isLikeily
    ? player.y + player.height - 55
    : player.y + player.height / 2;

  const distance = Math.hypot(
    playerCenterX - branquinha.x,
    playerCenterY - branquinha.y
  );

  nearBranquinha =
    distance < branquinha.interactionDistance;

  if (!nearBranquinha && !firstGiftCompleted) {
  branquinhaDialogueOpen = false;
}
}

function drawBranquinhaPrompt() {
  if (
    currentRoom !== "quartoMae" ||
    !nearBranquinha ||
    branquinhaDialogueOpen
  ) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width = ctx.measureText(text).width + 20;
  const height = 22;

  const x = branquinha.x - width / 2;
  const y = branquinha.y + 58;

  ctx.fillStyle = "rgba(31, 25, 48, 0.90)";
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = "#fff2df";
  ctx.fillText(
    text,
    branquinha.x,
    y + height / 2
  );

  ctx.restore();
}
function drawBranquinhaDialogue() {
  if (
    currentRoom !== "quartoMae" ||
    !branquinhaDialogueOpen
  ) return;

  ctx.save();

  const message = firstGiftCompleted
  ? "Esse menino é maluko, né? Acho que ele foi em direção à cozinha pra esconder alguma coisa."
  : "Nathan passou por aqui há pouco tempo, e ele deixou um presente pra você aqui. Veja isso, mamãe!";

  const width = 280;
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
      width - padding * 2 && line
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
    Math.min(
      canvas.width - width - 8,
      branquinha.x - width / 2
    )
  );

  const y = Math.max(
    32,
    branquinha.y - branquinha.size / 2 - height - 30
  );

  // Sombra
  ctx.fillStyle = "#302638";
  ctx.fillRect(x + 3, y + 3, width, height);

  // Borda
  ctx.fillStyle = "#806486";
  ctx.fillRect(x, y, width, height);

  // Fundo
  ctx.fillStyle = "#fff2df";
  ctx.fillRect(
    x + 3,
    y + 3,
    width - 6,
    height - 6
  );

  // Ponta do balão
  ctx.fillRect(
    branquinha.x - 6,
    y + height - 2,
    12,
    10
  );

  // Texto
  ctx.fillStyle = "#392e40";

  lines.forEach((line, index) => {
    ctx.fillText(
      line,
      x + padding,
      y + padding + index * lineHeight
    );
  });

  ctx.restore();
}

function drawFirstGiftMessage() {
  if (!giftMessageOpen) return;

  ctx.save();

  const W = canvas.width;
  const H = canvas.height;

  // Escurece o cenário
  ctx.fillStyle = "rgba(15, 10, 25, 0.85)";
  ctx.fillRect(0, 0, W, H);

  const boxWidth = 420;
  const boxHeight = 270;

  const x = (W - boxWidth) / 2;
  const y = (H - boxHeight) / 2;

  // Sombra
  ctx.fillStyle = "#100c19";
  ctx.fillRect(
    x + 5,
    y + 5,
    boxWidth,
    boxHeight
  );

  // Borda dourada
  ctx.fillStyle = "#e9c477";
  ctx.fillRect(x, y, boxWidth, boxHeight);

  // Borda interna
  ctx.fillStyle = "#9475b5";
  ctx.fillRect(
    x + 3,
    y + 3,
    boxWidth - 6,
    boxHeight - 6
  );

  // Fundo
  ctx.fillStyle = "#241b36";
  ctx.fillRect(
    x + 6,
    y + 6,
    boxWidth - 12,
    boxHeight - 12
  );

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Título
  ctx.fillStyle = "#f6d78c";
  ctx.font = "bold 17px monospace";

  ctx.fillText(
    "PRESENTE DESBLOQUEADO!",
    W / 2,
    y + 28
  );

  // Animação do presente
  const floating =
    Math.sin(performance.now() / 250) * 4;

  const giftX = W / 2 - 30;
  const giftY = y + 65 + floating;

  // Caixa do presente
  ctx.fillStyle = "#ac6d9e";
  ctx.fillRect(giftX, giftY, 60, 48);

  // Tampa
  ctx.fillStyle = "#d19ac1";
  ctx.fillRect(
    giftX - 5,
    giftY - 8,
    70,
    15
  );

  // Fita vertical
  ctx.fillStyle = "#f6ca77";
  ctx.fillRect(
    giftX + 25,
    giftY - 8,
    10,
    56
  );

  // Laço
  ctx.fillRect(
    giftX + 12,
    giftY - 19,
    15,
    10
  );

  ctx.fillRect(
    giftX + 33,
    giftY - 19,
    15,
    10
  );

  // Mensagem principal
  ctx.fillStyle = "#fff2df";
  ctx.font = "bold 15px monospace";

  ctx.fillText(
    "Você recebeu o primeiro",
    W / 2,
    y + 150
  );

  ctx.fillText(
    "presente do Nathan!",
    W / 2,
    y + 172
  );

  // Mensagem romântica
  ctx.fillStyle = "#e3b4d7";
  ctx.font = "12px monospace";

  ctx.fillText(
    "♥ Um presente especial para você ♥",
    W / 2,
    y + 200
  );

  // Texto piscando
  const blink =
    Math.floor(performance.now() / 500) % 2;

  if (blink === 0) {
    ctx.fillStyle = "#f6d78c";
    ctx.font = "bold 12px monospace";

    ctx.fillText(
      "APERTE ESPAÇO PARA ABRIR",
      W / 2,
      y + 240
    );
  }

  ctx.restore();
}

function playFirstGiftVideo() {
  if (giftVideoPlaying) return;

  giftMessageOpen = false;
  giftVideoPlaying = true;
  giftVideoLastTime = 0;

  // Limpa as teclas pressionadas
  keys.clear();

  // Pausa a música de fundo
  const music =
    document.getElementById("background-music");

  giftMusicWasPlaying = music && !music.paused;

  if (music) {
    music.pause();
  }

  // Exibe o vídeo
  giftVideoOverlay.classList.add("active");

  giftVideo.currentTime = 0;
  giftVideo.playbackRate = 1;
  giftVideo.volume = 1;

  giftVideo.play().catch((error) => {
    console.error("Erro ao reproduzir presente:", error);

    giftVideoPlaying = false;
    giftMessageOpen = true;

    giftVideoOverlay.classList.remove("active");

    if (music && giftMusicWasPlaying) {
      music.play().catch(() => {});
    }
  });
}

// Impede que o vídeo seja pausado
giftVideo.addEventListener("pause", () => {
  if (
    giftVideoPlaying &&
    !giftVideo.ended &&
    !giftVideo.error
  ) {
    giftVideo.play().catch(() => {});
  }
});

// Registra o tempo normal da reprodução
giftVideo.addEventListener("timeupdate", () => {
  if (giftVideoPlaying && !giftVideo.seeking) {
    giftVideoLastTime = giftVideo.currentTime;
  }
});

// Impede que o vídeo seja avançado
giftVideo.addEventListener("seeking", () => {
  if (!giftVideoPlaying) return;

  if (
    Math.abs(
      giftVideo.currentTime - giftVideoLastTime
    ) > 0.5
  ) {
    giftVideo.currentTime = giftVideoLastTime;
  }
});

// Impede alteração da velocidade
giftVideo.addEventListener("ratechange", () => {
  if (giftVideoPlaying) {
    giftVideo.playbackRate = 1;
  }
});

// Bloqueia o menu do botão direito
giftVideoOverlay.addEventListener(
  "contextmenu",
  (event) => {
    event.preventDefault();
  }
);

function finishFirstGiftVideo() {

  giftVideoPlaying = false;
  firstGiftCompleted = true;
  giftMessageOpen = false;

  giftVideo.pause();

  giftVideoOverlay.classList.remove("active");

  keys.clear();

  // Abre automaticamente a nova conversa
  if (currentRoom === "quartoMae") {
    nearBranquinha = true;
    branquinhaDialogueOpen = true;
  }

  // Retoma a música de fundo
  const music =
    document.getElementById("background-music");

  if (music && giftMusicWasPlaying) {
    music.play().catch(() => {});
  }
}

giftVideo.addEventListener(
  "ended",
  finishFirstGiftVideo
);

giftVideo.addEventListener("error", () => {
  if (!giftVideoPlaying) return;

  giftVideoPlaying = false;
  giftMessageOpen = true;

  giftVideoOverlay.classList.remove("active");

  const music =
    document.getElementById("background-music");

  if (music && giftMusicWasPlaying) {
    music.play().catch(() => {});
  }

  console.error("Erro no arquivo presente1.mp4");
});
function updateGatoLaranja(deltaTime) {

  // Libera o evento após sair do quarto da mãe
  if (
  firstGiftCompleted &&
  gatoLaranjaSalaAnterior === "quartoMae" &&
  currentRoom === "sala"
) {
  gatoLaranjaEventoLiberado = true;
}

  gatoLaranjaSalaAnterior = currentRoom;

  // Fora da sala
if (currentRoom !== "sala") {
  gatoLaranjaAtivo = false;
  return;
}

  // Inicia o evento apenas uma vez
  if (
    gatoLaranjaEventoLiberado &&
    !gatoLaranjaJaApareceu &&
    gatoLaranjaSprite.complete &&
    gatoLaranjaSprite.naturalWidth > 0
  ) {
    gatoLaranjaAtivo = true;
    gatoLaranjaJaApareceu = true;

    gatoLaranja.x = -gatoLaranja.size;
    gatoLaranja.frame = 0;
    gatoLaranja.frameTimer = 0;
  }

  if (!gatoLaranjaAtivo) return;

  // Movimentação da esquerda para a direita
  gatoLaranja.x +=
    gatoLaranja.speed * (deltaTime / 1000);

  // Animação dos quatro frames
  gatoLaranja.frameTimer += deltaTime;

  while (
    gatoLaranja.frameTimer >=
    gatoLaranja.frameInterval
  ) {
    gatoLaranja.frameTimer -=
      gatoLaranja.frameInterval;

    gatoLaranja.frame =
      (gatoLaranja.frame + 1) %
      gatoLaranja.frameCount;
  }

  // Desaparece ao sair da tela
  if (gatoLaranja.x > canvas.width) {
    gatoLaranjaAtivo = false;
  }
}


function drawGatoLaranja() {

  if (currentRoom !== "sala") return;
  if (!gatoLaranjaAtivo) return;

  if (
    !gatoLaranjaSprite.complete ||
    !gatoLaranjaSprite.naturalWidth
  ) return;

  const frameWidth =
    gatoLaranjaSprite.naturalWidth / 4;

  const frameHeight =
    gatoLaranjaSprite.naturalHeight;

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  // Desvia dos móveis em direção à saída
const progress = Math.max(
  0,
  Math.min(1, (gatoLaranja.x - 195) / 400)
);

const catY = gatoLaranja.y + progress * 74;

  ctx.drawImage(
    gatoLaranjaSprite,

    gatoLaranja.frame * frameWidth,
    0,
    frameWidth,
    frameHeight,

    Math.round(gatoLaranja.x),
    catY,
    gatoLaranja.size,
    gatoLaranja.size
  );

  ctx.restore();
}
// ======================================
// MÓVEIS DA SALA
// ======================================



// MESA DE COSTURA
function drawSewingTable() {
  const x = 40;
  const y = 164;
  const w = 155;
  const h = 76;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 5, y + 5, w, h);

  // Estrutura de madeira
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Tampo
  ctx.fillStyle = "#BA906B";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 14);

  // Detalhes da madeira
  ctx.fillStyle = "#A77B58";

  for (let i = 12; i < h - 12; i += 14) {
    ctx.fillRect(x + 5, y + i, w - 10, 1);
  }

  // Base da máquina de costura
  ctx.fillStyle = "#514A50";
  ctx.fillRect(x + 17, y + 45, 70, 8);

  // Corpo da máquina
  ctx.fillStyle = "#D8D3C9";
  ctx.fillRect(x + 25, y + 17, 54, 28);

  // Abertura da máquina
  ctx.fillStyle = "#BA906B";
  ctx.fillRect(x + 39, y + 31, 25, 14);

  // Parte superior
  ctx.fillStyle = "#F5F0E6";
  ctx.fillRect(x + 25, y + 17, 54, 8);

  // Agulha
  ctx.fillStyle = "#514A50";
  ctx.fillRect(x + 32, y + 39, 2, 8);

  // Volante lateral
  ctx.fillStyle = "#817D81";
  ctx.fillRect(x + 76, y + 23, 8, 13);

  // Carretéis de linha
  const threadColors = [
    "#AB657E",
    "#E8D19A",
    "#819C9C"
  ];

  threadColors.forEach((color, i) => {
    const tx = x + 104 + i * 12;

    ctx.fillStyle = "#EAD9BF";
    ctx.fillRect(tx, y + 17, 9, 20);

    ctx.fillStyle = color;
    ctx.fillRect(tx + 1, y + 20, 7, 14);
  });

  // Pedaço de tecido
  ctx.fillStyle = "#D6A4B8";
  ctx.fillRect(x + 105, y + 44, 32, 15);

  ctx.fillStyle = "#E9C1D0";
  ctx.fillRect(x + 108, y + 47, 26, 9);
}


// MESA PEQUENA
function drawLivingRoomSmallTable() {
  const x = 50;
  const y = 247;
  const w = 48;
  const h = 54;

  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 5, w, h);

  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = "#BA906B";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 10);

  // Toalhinha
  ctx.fillStyle = "#E6D6BA";
  ctx.fillRect(x + 11, y + 10, 26, 28);

  ctx.fillStyle = "#D0BDA0";
  ctx.fillRect(x + 14, y + 13, 20, 22);

  // Vaso decorativo
  ctx.fillStyle = "#986C80";
  ctx.fillRect(x + 19, y + 20, 10, 13);

  ctx.fillStyle = "#72916A";
  ctx.fillRect(x + 22, y + 12, 4, 10);
}


// CADEIRA DE BALANÇO
function drawRockingChair() {
  const x = 276;
  const y = 35;

  ctx.save();

  // Sombra
  ctx.fillStyle = "#00000020";
  ctx.beginPath();
  ctx.ellipse(
    x + 33, y + 55,
    32, 12,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  // Bases curvas da cadeira
  ctx.strokeStyle = "#79543E";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.moveTo(x, y + 34);
  ctx.quadraticCurveTo(
    x + 30, y + 88,
    x + 65, y + 34
  );
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x + 7, y + 30);
  ctx.quadraticCurveTo(
    x + 30, y + 70,
    x + 58, y + 30
  );
  ctx.stroke();

  // Encosto
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x + 15, y, 35, 29);

  ctx.fillStyle = "#C6A27C";
  ctx.fillRect(x + 19, y + 3, 27, 23);

  // Ripas de madeira
  ctx.fillStyle = "#A77B58";

  for (let i = 0; i < 3; i++) {
    ctx.fillRect(
      x + 23 + i * 8,
      y + 4,
      3,
      21
    );
  }

  // Assento
  ctx.fillStyle = "#A87C55";
  ctx.fillRect(x + 12, y + 28, 42, 25);

  ctx.fillStyle = "#D2B38F";
  ctx.fillRect(x + 17, y + 31, 32, 18);

  // Braços
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x + 9, y + 22, 7, 25);
  ctx.fillRect(x + 50, y + 22, 7, 25);

  ctx.restore();
}


// SOFÁ DA SALA
function drawLivingRoomSofa() {
  const x = 350;
  const y = 207;
  const w = 195;
  const h = 68;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 5, y + 6, w, h);

  // Estrutura
  ctx.fillStyle = "#61556A";
  ctx.fillRect(x, y, w, h);

  // Encosto
  ctx.fillStyle = "#88778E";
  ctx.fillRect(x + 10, y + 5, w - 20, 23);

  // Três almofadas do assento
  for (let i = 0; i < 3; i++) {
    const cushionX = x + 15 + i * 56;

    ctx.fillStyle = "#A28FA7";
    ctx.fillRect(cushionX, y + 31, 53, 30);

    ctx.fillStyle = "#B6A4BA";
    ctx.fillRect(cushionX + 3, y + 34, 47, 4);

    ctx.fillStyle = "#75657D";
    ctx.fillRect(cushionX, y + 58, 53, 3);
  }

  // Braços do sofá
  ctx.fillStyle = "#776580";
  ctx.fillRect(x, y + 23, 14, 45);
  ctx.fillRect(x + w - 14, y + 23, 14, 45);

  // Almofadas decorativas
  ctx.fillStyle = "#D6A4B8";
  ctx.fillRect(x + 20, y + 12, 25, 22);

  ctx.fillStyle = "#E3B9CB";
  ctx.fillRect(x + 23, y + 15, 19, 16);

  ctx.fillStyle = "#D8BD91";
  ctx.fillRect(x + 150, y + 12, 25, 22);

  ctx.fillStyle = "#EAD2AB";
  ctx.fillRect(x + 153, y + 15, 19, 16);
}


// TELEVISÃO E RACK
function drawLivingRoomTV() {
  const x = 390;
  const y = 303;
  const w = 140;
  const h = 44;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Rack de madeira
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  ctx.fillStyle = "#B88B63";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 10);

  // Moldura da televisão
  ctx.fillStyle = "#292832";
  ctx.fillRect(x + 24, y + 1, 92, 31);

  // Tela
  ctx.fillStyle = "#53616D";
  ctx.fillRect(x + 28, y + 5, 84, 23);

  // Reflexo da tela
  ctx.fillStyle = "#74838F";
  ctx.fillRect(x + 33, y + 8, 3, 15);
  ctx.fillRect(x + 39, y + 8, 2, 10);

  // Suporte da televisão
  ctx.fillStyle = "#292832";
  ctx.fillRect(x + 65, y + 32, 10, 5);
  ctx.fillRect(x + 59, y + 37, 22, 3);

  // Controle remoto
  ctx.fillStyle = "#382E38";
  ctx.fillRect(x + 124, y + 18, 6, 14);

  ctx.fillStyle = "#BC6573";
  ctx.fillRect(x + 125, y + 20, 3, 3);
}


// DESENHAR TODOS OS MÓVEIS DA SALA
function drawLivingRoomFurniture() {
  ctx.save();

  ctx.imageSmoothingEnabled = false;

  drawSewingTable();
  drawLivingRoomSmallTable();
  drawRockingChair();
  drawLivingRoomSofa();
  drawLivingRoomTV();

  ctx.restore();
}

// ======================================
// MÓVEIS DA COZINHA
// ======================================

function drawKitchenCounter() {
  const x = 35;
  const y = 35;
  const w = 570;
  const h = 40;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Estrutura de madeira
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Tampo de pedra
  ctx.fillStyle = "#D5C8B5";
  ctx.fillRect(x + 3, y + 3, w - 6, 28);

  ctx.fillStyle = "#E8DFD0";
  ctx.fillRect(x + 3, y + 3, w - 6, 3);

  // Portas do balcão
  for (let i = 0; i < 8; i++) {
    const doorX = x + 3 + i * 70;

    ctx.fillStyle = "#B38B65";
    ctx.fillRect(doorX, y + 32, 67, 6);

    ctx.fillStyle = "#E8C9A0";
    ctx.fillRect(doorX + 26, y + 33, 15, 2);
  }

  // Pia
  const sinkX = 200;
  const sinkY = 39;

  ctx.fillStyle = "#7B9296";
  ctx.fillRect(sinkX, sinkY, 64, 25);

  ctx.fillStyle = "#A9C0C2";
  ctx.fillRect(sinkX + 4, sinkY + 3, 56, 19);

  ctx.fillStyle = "#C6D7D8";
  ctx.fillRect(sinkX + 4, sinkY + 3, 56, 3);

  // Ralo
  ctx.fillStyle = "#657A7F";
  ctx.fillRect(sinkX + 29, sinkY + 13, 6, 6);

  // Torneira
  ctx.save();

  ctx.strokeStyle = "#E5E9E6";
  ctx.lineWidth = 4;

  ctx.beginPath();
  ctx.moveTo(sinkX + 32, sinkY + 10);
  ctx.lineTo(sinkX + 32, sinkY - 4);
  ctx.quadraticCurveTo(
    sinkX + 32, sinkY - 9,
    sinkX + 38, sinkY - 9
  );
  ctx.lineTo(sinkX + 43, sinkY - 9);
  ctx.lineTo(sinkX + 43, sinkY - 1);
  ctx.stroke();

  ctx.restore();

  // Detergente
  ctx.fillStyle = "#D9B16E";
  ctx.fillRect(275, 46, 12, 16);

  ctx.fillStyle = "#F2E5D1";
  ctx.fillRect(278, 42, 6, 5);

  // Esponja
  ctx.fillStyle = "#E4C957";
  ctx.fillRect(292, 53, 14, 8);

  ctx.fillStyle = "#76916A";
  ctx.fillRect(292, 59, 14, 2);

  // Tábua de cortar
  ctx.fillStyle = "#B48A62";
  ctx.fillRect(430, 42, 36, 19);

  ctx.fillStyle = "#D4AD82";
  ctx.fillRect(435, 45, 26, 13);

  // Faca sobre a tábua
  ctx.fillStyle = "#DDE2E0";
  ctx.fillRect(438, 50, 15, 4);

  ctx.fillStyle = "#514039";
  ctx.fillRect(453, 50, 8, 4);
}

function drawKitchenFridge() {
  const x = 38;
  const y = 86;
  const w = 52;
  const h = 61;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Estrutura
  ctx.fillStyle = "#788B89";
  ctx.fillRect(x, y, w, h);

  // Porta do congelador
  ctx.fillStyle = "#E1E7E2";
  ctx.fillRect(x + 3, y + 3, w - 6, 19);

  // Porta principal
  ctx.fillStyle = "#D2DCD6";
  ctx.fillRect(x + 3, y + 25, w - 6, 32);

  // Reflexos
  ctx.fillStyle = "#F3F6F2";
  ctx.fillRect(x + 6, y + 5, 3, 14);
  ctx.fillRect(x + 6, y + 28, 3, 25);

  // Puxadores
  ctx.fillStyle = "#8B9A99";
  ctx.fillRect(x + 41, y + 8, 4, 11);
  ctx.fillRect(x + 41, y + 29, 4, 16);

  // Ímãs decorativos
  ctx.fillStyle = "#D78B91";
  ctx.fillRect(x + 14, y + 30, 6, 6);

  ctx.fillStyle = "#E5C777";
  ctx.fillRect(x + 25, y + 34, 6, 6);

  // Bilhetinho
  ctx.fillStyle = "#FFF2DF";
  ctx.fillRect(x + 14, y + 40, 15, 12);

  ctx.fillStyle = "#AFA69A";
  ctx.fillRect(x + 17, y + 44, 9, 1);
  ctx.fillRect(x + 17, y + 47, 7, 1);
}

function drawKitchenStove() {
  const x = 534;
  const y = 86;
  const w = 68;
  const h = 65;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Estrutura
  ctx.fillStyle = "#6C7273";
  ctx.fillRect(x, y, w, h);

  // Superfície metálica
  ctx.fillStyle = "#C4CBCA";
  ctx.fillRect(x + 3, y + 3, w - 6, 44);

  const burners = [
    { x: 17, y: 15 },
    { x: 50, y: 15 },
    { x: 17, y: 35 },
    { x: 50, y: 35 }
  ];

  burners.forEach((burner) => {
    const bx = x + burner.x;
    const by = y + burner.y;

    // Boca do fogão
    ctx.fillStyle = "#42464A";

    ctx.beginPath();
    ctx.arc(bx, by, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#72787B";

    ctx.beginPath();
    ctx.arc(bx, by, 5, 0, Math.PI * 2);
    ctx.fill();

    // Grades
    ctx.fillStyle = "#292D30";
    ctx.fillRect(bx - 10, by - 1, 20, 2);
    ctx.fillRect(bx - 1, by - 10, 2, 20);
  });

  // Painel de controle
  ctx.fillStyle = "#353A40";
  ctx.fillRect(x + 5, y + 50, 58, 12);

  // Botões
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = "#AEB7B7";

    ctx.beginPath();
    ctx.arc(
      x + 13 + i * 14,
      y + 55,
      3,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}

function drawKitchenCabinet(x, y) {
  const w = 53;
  const h = 102;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Estrutura de madeira
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Portas
  ctx.fillStyle = "#BC946F";
  ctx.fillRect(x + 4, y + 4, 45, 45);
  ctx.fillRect(x + 4, y + 53, 45, 45);

  // Molduras das portas
  ctx.strokeStyle = "#A67B56";
  ctx.lineWidth = 2;

  ctx.strokeRect(x + 8, y + 8, 37, 37);
  ctx.strokeRect(x + 8, y + 57, 37, 37);

  // Puxadores
  ctx.fillStyle = "#E6C79C";
  ctx.fillRect(x + 23, y + 38, 9, 3);
  ctx.fillRect(x + 23, y + 61, 9, 3);

  // Detalhes da madeira
  ctx.fillStyle = "#B08761";

  for (let i = 0; i < 3; i++) {
    ctx.fillRect(x + 14 + i * 10, y + 12, 1, 20);
    ctx.fillRect(x + 14 + i * 10, y + 72, 1, 20);
  }
}

function drawKitchenChair(x, y, rotation = 0) {
  ctx.save();

  ctx.translate(x + 13, y + 15);
  ctx.rotate(rotation);

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(-10, -12, 26, 30);

  // Estrutura
  ctx.fillStyle = "#79543E";
  ctx.fillRect(-13, -15, 26, 30);

  // Encosto
  ctx.fillStyle = "#A97C57";
  ctx.fillRect(-10, -12, 20, 7);

  // Assento
  ctx.fillStyle = "#C9A47D";
  ctx.fillRect(-10, -3, 20, 15);

  // Detalhes
  ctx.fillStyle = "#D9B995";
  ctx.fillRect(-8, -1, 16, 3);

  // Pés
  ctx.fillStyle = "#63432F";
  ctx.fillRect(-11, 12, 4, 3);
  ctx.fillRect(7, 12, 4, 3);

  ctx.restore();
}

function drawKitchenDiningTable() {
  const x = 198;
  const y = 239;
  const w = 150;
  const h = 75;

  // Sombra
  ctx.fillStyle = "#00000025";
  ctx.fillRect(x + 4, y + 4, w, h);

  // Estrutura
  ctx.fillStyle = "#79543E";
  ctx.fillRect(x, y, w, h);

  // Tampo de madeira
  ctx.fillStyle = "#BD956D";
  ctx.fillRect(x + 4, y + 4, w - 8, h - 8);

  // Detalhes da madeira
  ctx.fillStyle = "#AC815B";

  for (let i = 0; i < 4; i++) {
    ctx.fillRect(x + 5, y + 12 + i * 16, w - 10, 1);
  }

  // Toalha central
  ctx.fillStyle = "#E5DCC3";
  ctx.fillRect(x + 52, y + 4, 46, h - 8);

  ctx.fillStyle = "#D6B7A1";
  ctx.fillRect(x + 57, y + 4, 36, h - 8);

  // Fruteira
  ctx.fillStyle = "#F2E8D4";

  ctx.beginPath();
  ctx.ellipse(
    x + 75,
    y + 38,
    17,
    12,
    0,
    0,
    Math.PI * 2
  );
  ctx.fill();

  // Frutas
  const fruits = [
    { x: 69, y: 36, color: "#C96C4C" },
    { x: 81, y: 40, color: "#DCA54C" },
    { x: 80, y: 31, color: "#8CA76C" },
    { x: 72, y: 43, color: "#E5C65D" }
  ];

  fruits.forEach((fruit) => {
    ctx.fillStyle = fruit.color;

    ctx.beginPath();
    ctx.arc(
      x + fruit.x,
      y + fruit.y,
      6,
      0,
      Math.PI * 2
    );
    ctx.fill();
  });
}
function drawKitchenFurniture() {
  ctx.save();

  ctx.imageSmoothingEnabled = false;

  drawKitchenCounter();
  drawKitchenFridge();
  drawKitchenStove();

  // Armário esquerdo
  drawKitchenCabinet(38, 242);

  // Armário direito
  drawKitchenCabinet(552, 242);

  // Cadeiras superiores
  drawKitchenChair(220, 192, 0);
  drawKitchenChair(280, 192, 0);

  // Cadeiras inferiores
  drawKitchenChair(220, 316, Math.PI);
  drawKitchenChair(280, 316, Math.PI);

  // Cadeira esquerda
  drawKitchenChair(160, 258, -Math.PI / 2);

  // Cadeira direita
  drawKitchenChair(355, 258, Math.PI / 2);

  // Mesa de jantar
  drawKitchenDiningTable();

  ctx.restore();
}

function updateFragmentoNaveProximity() {

  nearFragmentoNave = false;

  if (currentRoom !== "cozinha") return;
  if (!fragmentoNave1.visible) return;

  const playerX =
    player.x + player.width / 2;

  const playerY =
    player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - fragmentoNave1.x,
    playerY - fragmentoNave1.y
  );

  nearFragmentoNave =
    distance < fragmentoNave1.interactionDistance;
}


function drawFragmentoNavePrompt() {

  if (!nearFragmentoNave) return;
  if (!fragmentoNave1.visible) return;
  if (mensagemFragmentoOpen) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA COLETAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const x = fragmentoNave1.x + 12;
  const y = fragmentoNave1.y + 20;

  ctx.fillStyle = "#302638";
  ctx.fillRect(x - width / 2, y, width, 22);

  ctx.fillStyle = "#FFF2DF";
  ctx.fillText(text, x, y + 11);

  ctx.restore();
}


function coletarFragmentoNave() {

  if (!nearFragmentoNave) return;
  if (!fragmentoNave1.visible) return;

  naveFragmentos.add(fragmentoNave1.id);

  fragmentoNave1.visible = false;
  nearFragmentoNave = false;

  mensagemFragmentoOpen = true;

  keys.clear();
}

function updateET(deltaTime) {

  if (currentRoom !== "cozinha") {

  if (
    etAtivo &&
    !fragmentoNave1.visible &&
    !naveFragmentos.has(1)
  ) {
    fragmentoNave1.x = 400;
    fragmentoNave1.y = 155;
    fragmentoNave1.visible = true;
  }

  etAtivo = false;

  return;
}

  // Aparece somente depois do primeiro vídeo
  if (
    firstGiftCompleted &&
    !etJaApareceu &&
    etSprite.complete &&
    etSprite.naturalWidth > 0
  ) {
    etAtivo = true;
    etJaApareceu = true;

    et.x = 490;
    et.y = 100;
    etTempo = 0;
    et.frame = 0;
    et.frameTimer = 0;
  }

  if (!etAtivo) return;

  etTempo += deltaTime;

  // Fica parado por 800ms antes de fugir
  if (etTempo < 800) return;

  // Corre para a esquerda
  et.x -= et.speed * (deltaTime / 1000);

  // Desce em direção à porta da lavanderia
  const progress = Math.max(
    0,
    Math.min(1, (490 - et.x) / 440)
  );

  et.y = 100 + progress * 76;

  // Animação
  et.frameTimer += deltaTime;

  while (et.frameTimer >= et.frameInterval) {
    et.frameTimer -= et.frameInterval;

    et.frame =
      (et.frame + 1) % et.frameCount;
  }

  // Deixa cair o fragmento durante a fuga
  if (
    et.x <= 365 &&
    !fragmentoNave1.visible &&
    !naveFragmentos.has(1)
  ) {
    fragmentoNave1.x = et.x + 35;
    fragmentoNave1.y = et.y + 45;

    fragmentoNave1.visible = true;
  }

  // Desaparece pela lavanderia
  if (et.x < -et.size) {
    etAtivo = false;
  }
}
function drawET() {

  if (currentRoom !== "cozinha") return;
  if (!etAtivo) return;

  if (
    !etSprite.complete ||
    !etSprite.naturalWidth
  ) return;

  const frameWidth =
    etSprite.naturalWidth / et.frameCount;

  const frameHeight =
    etSprite.naturalHeight;

  const width =
    et.size * (frameWidth / frameHeight);

  const running = etTempo >= 800;

  const bounce = running
    ? Math.abs(Math.sin(etTempo / 65)) * 5
    : 0;

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    etSprite,

    et.frame * frameWidth,
    0,
    frameWidth,
    frameHeight,

    Math.round(et.x),
    Math.round(et.y - bounce),
    width,
    et.size
  );

  ctx.restore();

  drawCharacterName(
    "???",
    et.x + width / 2,
    et.y - 15
  );
}
function drawFragmentoNave1() {

  if (currentRoom !== "cozinha") return;
  if (!fragmentoNave1.visible) return;

  const x = fragmentoNave1.x;
  const y = fragmentoNave1.y;

  const floating =
    Math.sin(performance.now() / 250) * 3;

  ctx.save();

  ctx.translate(x, y + floating);

  // Brilho dourado
  const glow =
    0.18 + Math.sin(performance.now() / 300) * 0.08;

  ctx.fillStyle = `rgba(255, 220, 100, ${glow})`;

  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.fill();

  // Um quarto da nave espacial
  ctx.fillStyle = "#A8BFCD";

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -18);
  ctx.quadraticCurveTo(24, -18, 28, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#526778";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Base metálica
  ctx.fillStyle = "#607E8D";
  ctx.fillRect(0, -6, 25, 6);

  // Luzes da nave
  ctx.fillStyle = "#8DF3D1";
  ctx.fillRect(6, -5, 5, 3);
  ctx.fillRect(17, -5, 5, 3);

  // Estrelas brilhantes
  ctx.fillStyle = "#FFF0A8";

  ctx.fillRect(31, -22, 2, 10);
  ctx.fillRect(27, -18, 10, 2);

  ctx.fillRect(-10, 4, 2, 8);
  ctx.fillRect(-13, 7, 8, 2);

  ctx.restore();

  drawCharacterName(
    "Fragmento da nave",
    x + 12,
    y - 32
  );
}
function drawMensagemFragmento() {

  if (!mensagemFragmentoOpen) return;

  ctx.save();

  const W = canvas.width;
  const H = canvas.height;

  ctx.fillStyle = "rgba(15, 10, 25, 0.85)";
  ctx.fillRect(0, 0, W, H);

  const boxWidth = 420;
  const boxHeight = 270;

  const x = (W - boxWidth) / 2;
  const y = (H - boxHeight) / 2;

  // Moldura
  ctx.fillStyle = "#E9C477";
  ctx.fillRect(x, y, boxWidth, boxHeight);

  ctx.fillStyle = "#9475B5";
  ctx.fillRect(
    x + 3, y + 3,
    boxWidth - 6, boxHeight - 6
  );

  ctx.fillStyle = "#241B36";
  ctx.fillRect(
    x + 6, y + 6,
    boxWidth - 12, boxHeight - 12
  );

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Título
  ctx.fillStyle = "#F6D78C";
  ctx.font = "bold 17px monospace";

  ctx.fillText(
    "ITEM ENCONTRADO!",
    W / 2,
    y + 28
  );

  // Fragmento
  ctx.save();

  ctx.translate(W / 2 - 22, y + 100);

  ctx.fillStyle = "#A8BFCD";

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -30);
  ctx.quadraticCurveTo(40, -30, 45, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#526778";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = "#607E8D";
  ctx.fillRect(0, -10, 42, 10);

  ctx.fillStyle = "#8DF3D1";
  ctx.fillRect(10, -8, 7, 5);
  ctx.fillRect(28, -8, 7, 5);

  ctx.restore();

  // Nome do item
  ctx.fillStyle = "#FFF2DF";
  ctx.font = "bold 15px monospace";

  ctx.fillText(
    "Fragmento da nave espacial",
    W / 2,
    y + 128
  );

  ctx.fillStyle = "#D5B9E7";
  ctx.font = "11px monospace";

  ctx.fillText(
    naveFragmentos.has(2)
  ? "Você recebeu mais um fragmento da nave!"
  : "Será que aquele ET deixou isso cair?",
    W / 2,
    y + 151
  );

  // Quatro espaços dos fragmentos
  for (let i = 0; i < 4; i++) {

    const slotX = W / 2 - 76 + i * 40;
    const slotY = y + 170;

    ctx.fillStyle = "#9475B5";
    ctx.fillRect(slotX, slotY, 32, 32);

    ctx.fillStyle = naveFragmentos.has(i + 1)
      ? "#607E8D"
      : "#392E49";

    ctx.fillRect(
      slotX + 2,
      slotY + 2,
      28,
      28
    );

    ctx.fillStyle = naveFragmentos.has(i + 1)
      ? "#8DF3D1"
      : "#9475B5";

    ctx.font = "bold 13px monospace";

    ctx.fillText(
      naveFragmentos.has(i + 1) ? "✓" : "?",
      slotX + 16,
      slotY + 16
    );
  }

  // Contador
  ctx.fillStyle = "#F6D78C";
  ctx.font = "bold 16px monospace";

  ctx.fillText(
    `${naveFragmentos.size} / ${totalFragmentosNave}`,
    W / 2,
    y + 219
  );

  // Mensagem piscando
  if (Math.floor(performance.now() / 500) % 2 === 0) {

    ctx.fillStyle = "#FFF2DF";
    ctx.font = "bold 11px monospace";

    ctx.fillText(
      "APERTE ESPAÇO PARA CONTINUAR",
      W / 2,
      y + 247
    );
  }

  ctx.restore();
}

function updateNathanChapeuEt(deltaTime) {

  // Nathan já desapareceu definitivamente
if (nathanDesapareceu) {
  nearNathanChapeuEt = false;
  nathanChapeuEtDialogueOpen = false;
  return;
}

// Atualiza o teletransporte de saída
if (nathanDesaparecendo) {

  nathanTeleporteTempo += deltaTime;

  nearNathanChapeuEt = false;
  nathanChapeuEtDialogueOpen = false;

  if (nathanTeleporteTempo >= 2200) {

    nathanDesaparecendo = false;
    nathanDesapareceu = true;
    nathanTeleportando = false;
    nathanChapeuEtAtivo = false;

  }

  return;
}

  if (currentRoom !== "cozinha") {
    nearNathanChapeuEt = false;
    nathanChapeuEtDialogueOpen = false;
    return;
  }

  // Aparece depois que o fragmento for coletado
  // e a mensagem de recompensa for fechada
  if (
    naveFragmentos.has(1) &&
    !mensagemFragmentoOpen &&
    !nathanChapeuEtAtivo &&
    nathanChapeuEtSprite.complete &&
    nathanChapeuEtSprite.naturalWidth > 0
  ) {
    nathanChapeuEtAtivo = true;
    nathanTeleportando = true;
    nathanTeleporteTempo = 0;
  }

  if (!nathanChapeuEtAtivo) return;

  // Duração do teletransporte
  if (nathanTeleportando) {

    nathanTeleporteTempo += deltaTime;

    if (nathanTeleporteTempo >= 2200) {
      nathanTeleportando = false;
    }
  }

  // Verifica a distância da Likeily
  const playerX = player.x + player.width / 2;
  const playerY = player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - nathanChapeuEt.x,
    playerY - nathanChapeuEt.y
  );

  nearNathanChapeuEt =
    !nathanTeleportando &&
    distance < nathanChapeuEt.interactionDistance;

  if (!nearNathanChapeuEt) {
    nathanChapeuEtDialogueOpen = false;
  }
}

function drawNathanChapeuEt() {

  if (currentRoom !== "cozinha") return;
  if (!nathanChapeuEtAtivo) return;

  if (
    !nathanChapeuEtSprite.complete ||
    !nathanChapeuEtSprite.naturalWidth
  ) return;

  const height = nathanChapeuEt.size;

  const width = height * (
  nathanChapeuEtSprite.naturalWidth /
  nathanChapeuEtSprite.naturalHeight
) * 1.25;

  ctx.save();

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Nathan surge gradualmente no meio da luz
  if (nathanTeleportando) {
    if (nathanDesapareceu) return;
  const fade = Math.max(
    0,
    Math.min(
      1,
      (nathanTeleporteTempo - 600) / 500
    )
  );

  // Desaparece ou aparece gradualmente
  ctx.globalAlpha = nathanDesaparecendo
    ? 1 - fade
    : fade;
}

  ctx.drawImage(
    nathanChapeuEtSprite,
    nathanChapeuEt.x - width / 2,
    nathanChapeuEt.y - height,
    width,
    height
  );

  ctx.restore();

  if (!nathanTeleportando) {

    drawCharacterName(
      "Nathan",
      nathanChapeuEt.x,
      nathanChapeuEt.y - height + 1
    );
  }
}

function drawNathanTeleportEffect() {

  if (currentRoom !== "cozinha") return;
  if (!nathanTeleportando) return;

  const x = nathanChapeuEt.x;
  const y = nathanChapeuEt.y - 40;

  const time = nathanTeleporteTempo;
  const progress = time / 2200;

  ctx.save();

  // Intensidade da luz
  const intensity = Math.max(
    0,
    Math.sin(progress * Math.PI)
  );

  // Aura branca e dourada
  const glow = ctx.createRadialGradient(
    x, y, 0,
    x, y, 110
  );

  glow.addColorStop(
    0,
    `rgba(255, 255, 255, ${intensity})`
  );

  glow.addColorStop(
    0.35,
    `rgba(255, 240, 160, ${intensity * 0.9})`
  );

  glow.addColorStop(
    1,
    "rgba(255, 220, 100, 0)"
  );

  ctx.fillStyle = glow;

  ctx.beginPath();
  ctx.arc(x, y, 110, 0, Math.PI * 2);
  ctx.fill();

  // Anel mágico no chão
  ctx.strokeStyle =
    `rgba(255, 230, 150, ${1 - progress})`;

  ctx.lineWidth = 3;

  ctx.beginPath();

  ctx.ellipse(
    x,
    nathanChapeuEt.y,
    15 + progress * 65,
    8 + progress * 25,
    0,
    0,
    Math.PI * 2
  );

  ctx.stroke();

  // Partículas mágicas
  for (let i = 0; i < 40; i++) {

    const angle =
      i * 2.399 + time / 350;

    const radius =
      10 + progress * 90 + (i % 5) * 5;

    const px =
      x + Math.cos(angle) * radius;

    const py =
      y + Math.sin(angle) * radius;

    const size = 2 + (i % 4);

    ctx.globalAlpha = 1 - progress;

    ctx.fillStyle = i % 2 === 0
      ? "#FFFFFF"
      : "#FFD76B";

    ctx.fillRect(px, py, size, size);
  }

  ctx.restore();

  // Flash branco na tela inteira
  const flash = Math.max(
    0,
    1 - Math.abs(time - 700) / 250
  );

  if (flash > 0) {

    ctx.save();

    ctx.fillStyle =
      `rgba(255, 255, 255, ${flash * 0.85})`;

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.restore();
  }
}

function drawNathanChapeuEtPrompt() {
  if (nathanDesaparecendo) return;
if (nathanDesapareceu) return;
  if (currentRoom !== "cozinha") return;
  if (!nathanChapeuEtAtivo) return;
  if (!nearNathanChapeuEt) return;
  if (nathanTeleportando) return;
  if (nathanChapeuEtDialogueOpen) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const x = nathanChapeuEt.x;
  const y = nathanChapeuEt.y + 15;

  ctx.fillStyle = "#302638";
  ctx.fillRect(x - width / 2, y, width, 22);

  ctx.fillStyle = "#FFF2DF";
  ctx.fillText(text, x, y + 11);

  ctx.restore();
}


function drawNathanChapeuEtDialogue() {
if (nathanDesaparecendo) return;
if (nathanDesapareceu) return;
  if (currentRoom !== "cozinha") return;
  if (!nathanChapeuEtDialogueOpen) return;

  ctx.save();

  const message =
    "VOCÊ VIU ISSO!! AS HISTÓRIAS ERAM REAIS, ELES REALMENTE ESTAVAM TIRANDO FOTOS DA GENTE! ACHO QUE TEM ALGUMA RELAÇÃO COM SEU ANIVERSÁRIO!!! Veja pra onde esse bicho foi";

  const width = 280;
  const padding = 12;
  const lineHeight = 17;

  ctx.font = "bold 11px monospace";

  // Quebra automática da frase
  const lines = wrapText(
    message,
    width - padding * 2
  );

  // Altura automática do balão
  const height =
    lines.length * lineHeight + padding * 2;

  // Impede que o balão saia da tela
  const x = Math.max(
    8,
    Math.min(
      nathanChapeuEt.x - width / 2,
      canvas.width - width - 8
    )
  );

  const y = Math.max(
    32,
    nathanChapeuEt.y -
    nathanChapeuEt.size - height - 20
  );

  // Sombra
  ctx.fillStyle = "#302638";
  ctx.fillRect(x + 4, y + 4, width, height);

  // Moldura
  ctx.fillStyle = "#806486";
  ctx.fillRect(x, y, width, height);

  // Interior do balão
  ctx.fillStyle = "#FFF2DF";
  ctx.fillRect(
    x + 3,
    y + 3,
    width - 6,
    height - 6
  );

  // Ponta do balão
  ctx.fillRect(
    nathanChapeuEt.x - 6,
    y + height - 2,
    12,
    10
  );

  // Configuração do texto
  ctx.fillStyle = "#392E40";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  // Desenha cada linha separadamente
  lines.forEach((line, index) => {

    ctx.fillText(
      line,
      x + padding,
      y + padding + index * lineHeight
    );

  });

  ctx.restore();
}



function drawEtLavanderia() {

  if (currentRoom !== "lavanderia") return;
  if (!conversouComNathan) return;
  if (etLavanderiaDesapareceu) return;

  if (
    !etSprite.complete ||
    !etSprite.naturalWidth
  ) return;

  const height = etLavanderia.size;

  const width = height * (
    etSprite.naturalWidth /
    etSprite.naturalHeight
  );

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  // ET desaparece gradualmente
  if (etLavanderiaTeleportando) {

    ctx.globalAlpha = 1 - Math.max(
      0,
      Math.min(
        1,
        (etLavanderiaTeleporteTempo - 600) / 500
      )
    );

  }

  ctx.drawImage(
    etSprite,
    Math.round(etLavanderia.x - width / 2),
    Math.round(etLavanderia.y - height),
    width,
    height
  );

  ctx.restore();

  // Esconde o nome durante o teletransporte
  if (!etLavanderiaTeleportando) {

    drawCharacterName(
      "ET",
      etLavanderia.x,
      etLavanderia.y - height - 13
    );

  }
}


function updateEtLavanderiaProximity() {

  if (
  currentRoom !== "lavanderia" ||
  !conversouComNathan ||
  etLavanderiaTeleportando ||
  etLavanderiaDesapareceu
) {
    nearEtLavanderia = false;
    etLavanderiaDialogueOpen = false;
    return;
  }

  const playerX =
    player.x + player.width / 2;

  const playerY =
    player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - etLavanderia.x,
    playerY - etLavanderia.y
  );

  nearEtLavanderia =
    distance < etLavanderia.interactionDistance;

  // Fecha o diálogo ao se afastar
  if (!nearEtLavanderia) {
    etLavanderiaDialogueOpen = false;
  }
}


function drawEtLavanderiaPrompt() {

  if (currentRoom !== "lavanderia") return;
  if (!conversouComNathan) return;
  if (!nearEtLavanderia) return;
  if (etLavanderiaDialogueOpen) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const height = 22;

  const x = etLavanderia.x - width / 2;
  const y = etLavanderia.y + 15;

  // Fundo
  ctx.fillStyle = "#302638";
  ctx.fillRect(x, y, width, height);

  // Texto
  ctx.fillStyle = "#FFF2DF";

  ctx.fillText(
    text,
    etLavanderia.x,
    y + height / 2
  );

  ctx.restore();
}


function drawEtLavanderiaDialogue() {

  if (currentRoom !== "lavanderia") return;
  if (!conversouComNathan) return;
  if (!etLavanderiaDialogueOpen) return;

  ctx.save();

  // ======================================
  // FRASE DO ET - ALTERE AQUI
  // ======================================

  const message =
    "Salve quebrada! noiz que voa? Sou Et zaldo de Guaianazes parça! é o seguinte truta, preciso de tu para procurar meus outros parceiros, eles estão em algum lugar da casa. Se voce me ajudar com isso, eu deixo vc dar uma volta na minha nave. Cada um dos meus irmãos tem uma peça da nave, achando eles voce acha as peças.";

  const width = 280;
  const padding = 12;
  const lineHeight = 17;

  ctx.font = "bold 11px monospace";

  // Quebra automática do texto
  const lines = wrapText(
    message,
    width - padding * 2
  );

  // Altura automática do balão
  const height =
    lines.length * lineHeight + padding * 2;

  // Posição horizontal
  const x = Math.max(
    8,
    Math.min(
      etLavanderia.x - width / 2,
      canvas.width - width - 8
    )
  );

  // Posição vertical
  const y = Math.max(
    32,
    etLavanderia.y -
    etLavanderia.size - height - 20
  );

  // Sombra
  ctx.fillStyle = "#302638";
  ctx.fillRect(
    x + 4,
    y + 4,
    width,
    height
  );

  // Moldura
  ctx.fillStyle = "#806486";
  ctx.fillRect(x, y, width, height);

  // Interior
  ctx.fillStyle = "#FFF2DF";

  ctx.fillRect(
    x + 3,
    y + 3,
    width - 6,
    height - 6
  );

  // Ponta do balão
  ctx.fillRect(
    etLavanderia.x - 6,
    y + height - 2,
    12,
    10
  );

  // Configuração do texto
  ctx.fillStyle = "#392E40";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  // Desenha todas as linhas
  lines.forEach((line, index) => {

    ctx.fillText(
      line,
      x + padding,
      y + padding + index * lineHeight
    );

  });

  ctx.restore();
}

function updateEtLavanderiaTeleport(deltaTime) {

  if (!etLavanderiaTeleportando) return;

  etLavanderiaTeleporteTempo += deltaTime;

  // Finaliza após 2,2 segundos
  if (etLavanderiaTeleporteTempo >= 2200) {

    etLavanderiaTeleportando = false;
    etLavanderiaDesapareceu = true;

    nearEtLavanderia = false;
    etLavanderiaDialogueOpen = false;

  }
}


function drawEtLavanderiaTeleportEffect() {

  const isEt1 =
    currentRoom === "lavanderia" &&
    etLavanderiaTeleportando;

  const isEt2 =
    currentRoom === "quartoLik" &&
    et2Teleportando;

  if (!isEt1 && !isEt2) return;

  const personagem = isEt1
    ? etLavanderia
    : et2;

  const x = personagem.x;
  const y = personagem.y - 40;

  const time = isEt1
    ? etLavanderiaTeleporteTempo
    : et2TeleporteTempo;
  const progress = Math.min(1, time / 2200);

  ctx.save();

  // Intensidade da luz
  const intensity = Math.max(
    0,
    Math.sin(progress * Math.PI)
  );

  // Aura branca e dourada
  const glow = ctx.createRadialGradient(
    x, y, 0,
    x, y, 110
  );

  glow.addColorStop(
    0,
    `rgba(255, 255, 255, ${intensity})`
  );

  glow.addColorStop(
    0.35,
    `rgba(255, 240, 160, ${intensity * 0.9})`
  );

  glow.addColorStop(
    1,
    "rgba(255, 220, 100, 0)"
  );

  ctx.fillStyle = glow;

  ctx.beginPath();
  ctx.arc(x, y, 110, 0, Math.PI * 2);
  ctx.fill();

  // Anel mágico no chão
  ctx.strokeStyle =
    `rgba(255, 230, 150, ${1 - progress})`;

  ctx.lineWidth = 3;

  ctx.beginPath();

  ctx.ellipse(
    x,
    personagem.y,
    15 + progress * 65,
    8 + progress * 25,
    0,
    0,
    Math.PI * 2
  );

  ctx.stroke();

  // Partículas mágicas
  for (let i = 0; i < 40; i++) {

    const angle =
      i * 2.399 + time / 350;

    const radius =
      10 + progress * 90 + (i % 5) * 5;

    const px =
      x + Math.cos(angle) * radius;

    const py =
      y + Math.sin(angle) * radius;

    const size = 2 + (i % 4);

    ctx.globalAlpha = 1 - progress;

    ctx.fillStyle = i % 2 === 0
      ? "#FFFFFF"
      : "#FFD76B";

    ctx.fillRect(px, py, size, size);

  }

  ctx.restore();

  // Flash branco na tela inteira
  const flash = Math.max(
    0,
    1 - Math.abs(time - 700) / 250
  );

  if (flash > 0) {

    ctx.save();

    ctx.fillStyle =
      `rgba(255, 255, 255, ${flash * 0.85})`;

    ctx.fillRect(
      0,
      0,
      canvas.width,
      canvas.height
    );

    ctx.restore();

  }
}


function drawEt2() {

  if (currentRoom !== "quartoLik") return;
  if (!etLavanderiaDesapareceu) return;
  if (et2Desapareceu) return;

  if (
    !et2Sprite.complete ||
    !et2Sprite.naturalWidth
  ) return;

  const height = et2.size;

  const width = height * (
    et2Sprite.naturalWidth /
    et2Sprite.naturalHeight
  );

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  // Desaparecimento gradual
  if (et2Teleportando) {

    ctx.globalAlpha = 1 - Math.max(
      0,
      Math.min(
        1,
        (et2TeleporteTempo - 600) / 500
      )
    );

  }

  ctx.drawImage(
    et2Sprite,
    Math.round(et2.x - width / 2),
    Math.round(et2.y - height),
    width,
    height
  );

  ctx.restore();

  if (!et2Teleportando) {

    drawCharacterName(
      "ET2",
      et2.x,
      et2.y - height - 13
    );

  }
}


function updateEt2Proximity() {

  if (
  currentRoom !== "quartoLik" ||
  !etLavanderiaDesapareceu ||
  et2Teleportando ||
  et2Desapareceu
) {

  nearEt2 = false;
  et2DialogueOpen = false;

  return;
}

  if (
    currentRoom !== "quartoLik" ||
    !etLavanderiaDesapareceu
  ) {

    nearEt2 = false;
    et2DialogueOpen = false;

    return;
  }

  const playerX =
    player.x + player.width / 2;

  const playerY =
    player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - et2.x,
    playerY - et2.y
  );

  nearEt2 =
    distance < et2.interactionDistance;

  if (!nearEt2) {
    et2DialogueOpen = false;
  }
}

function drawEt2Prompt() {
  if (et2AguardandoRecompensa) return;
  if (currentRoom !== "quartoLik") return;
  if (!etLavanderiaDesapareceu) return;
  if (!nearEt2) return;
  if (et2DialogueOpen) return;
  if (et2Teleportando || et2Desapareceu) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const height = 22;

  const x = Math.max(
    8,
    Math.min(
      et2.x - width / 2,
      canvas.width - width - 8
    )
  );

  const y = et2.y + 15;

  ctx.fillStyle = "#302638";
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = "#FFF2DF";

  ctx.fillText(
    text,
    x + width / 2,
    y + height / 2
  );

  ctx.restore();
  
}

function drawEt2Dialogue() {

  if (currentRoom !== "quartoLik") return;
  if (!etLavanderiaDesapareceu) return;
  if (!et2DialogueOpen) return;
  if (et2Teleportando || et2Desapareceu) return;

  ctx.save();

  // ======================================
  // FRASE DO ET2 - ALTERE AQUI
  // ======================================

  const message =
    "Eita, nao to sentindo minha lingua desde que esse bob me ensinou a morder sapo kkkkkk. Nathan pediu pra deixar um presente na sua gaveta ai na vida real. OLHE A PRIMEIRA GAVETA DA SUA MESA DO LADO ESQUERDO PRA ACHAR O SEGUNDO PRESENTE! NA VIDA REAL";

  const width = 280;
  const padding = 12;
  const lineHeight = 17;

  ctx.font = "bold 11px monospace";

  // Quebra automática das linhas
  const lines = wrapText(
    message,
    width - padding * 2
  );

  // Altura automática do balão
  const height =
    lines.length * lineHeight + padding * 2;

  // Impede que o balão saia pela lateral
  const x = Math.max(
    8,
    Math.min(
      et2.x - width / 2,
      canvas.width - width - 8
    )
  );

  // Tenta posicionar acima do personagem
  let y = et2.y - et2.size - height - 20;

  // Caso não tenha espaço, coloca abaixo
  const below = y < 32;

  if (below) {
    y = et2.y + 20;
  }

  y = Math.max(
    32,
    Math.min(y, canvas.height - height - 8)
  );

  // Sombra
  ctx.fillStyle = "#302638";
  ctx.fillRect(x + 4, y + 4, width, height);

  // Moldura
  ctx.fillStyle = "#806486";
  ctx.fillRect(x, y, width, height);

  // Interior
  ctx.fillStyle = "#FFF2DF";

  ctx.fillRect(
    x + 3,
    y + 3,
    width - 6,
    height - 6
  );

  // Ponta do balão
  ctx.beginPath();

  if (below) {

    ctx.moveTo(et2.x - 6, y + 3);
    ctx.lineTo(et2.x + 6, y + 3);
    ctx.lineTo(et2.x, y - 10);

  } else {

    ctx.moveTo(et2.x - 6, y + height - 3);
    ctx.lineTo(et2.x + 6, y + height - 3);
    ctx.lineTo(et2.x, y + height + 10);

  }

  ctx.closePath();
  ctx.fill();

  // Texto
  ctx.fillStyle = "#392E40";
  ctx.font = "bold 11px monospace";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  lines.forEach((line, index) => {

    ctx.fillText(
      line,
      x + padding,
      y + padding + index * lineHeight
    );

  });

  ctx.restore();
}

function updateEt2Teleport(deltaTime) {

  if (!et2Teleportando) return;

  et2TeleporteTempo += deltaTime;

  if (et2TeleporteTempo >= 2200) {

    et2Teleportando = false;
    et2Desapareceu = true;

    nearEt2 = false;
    et2DialogueOpen = false;

  }
}


function drawEt3Zenia() {

  if (currentRoom !== "sala") return;
  if (!et2Desapareceu) return;
  if (naveFragmentos.has(3)) return;

  if (
    !et3Sprite.complete ||
    !et3Sprite.naturalWidth
  ) return;

  const height = et3.size;

  const width = height * (
    et3Sprite.naturalWidth /
    et3Sprite.naturalHeight
  );

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    et3Sprite,
    Math.round(et3.x - width / 2),
    Math.round(et3.y - height),
    width,
    height
  );

  ctx.restore();

  drawCharacterName(
    "ET3",
    et3.x,
    et3.y - height - 13
  );
}

function updateEt3Zenia(deltaTime) {

  if (
    currentRoom !== "sala" ||
    !et2Desapareceu ||
    naveFragmentos.has(3)
  ) {

    nearEt3Zenia = false;
    et3ZeniaDialogueOpen = false;

    return;
  }

  const playerX =
    player.x + player.width / 2;

  const playerY =
    player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - et3.x,
    playerY - et3.y
  );

  nearEt3Zenia = distance < 85;

  if (!nearEt3Zenia) {
    et3ZeniaDialogueOpen = false;
  }
}


function drawEt3ZeniaBubble(message, personagem) {

  ctx.save();

  const width = 280;
  const padding = 12;
  const lineHeight = 17;

  ctx.font = "bold 11px monospace";

  const lines = wrapText(
    message,
    width - padding * 2
  );

  const height =
    lines.length * lineHeight + padding * 2;

  const x = Math.max(
    8,
    Math.min(
      personagem.x - width / 2,
      canvas.width - width - 8
    )
  );

  let y =
    personagem.y -
    personagem.size -
    height - 25;

  const below = y < 32;

  if (below) {
    y = personagem.y + 40;
  }

  y = Math.max(
    32,
    Math.min(
      y,
      canvas.height - height - 8
    )
  );

  // Sombra
  ctx.fillStyle = "#302638";
  ctx.fillRect(
    x + 4, y + 4, width, height
  );

  // Moldura
  ctx.fillStyle = "#806486";
  ctx.fillRect(x, y, width, height);

  // Interior
  ctx.fillStyle = "#FFF2DF";

  ctx.fillRect(
    x + 3,
    y + 3,
    width - 6,
    height - 6
  );

  // Ponta do balão
  ctx.beginPath();

  if (below) {

    ctx.moveTo(personagem.x - 6, y + 3);
    ctx.lineTo(personagem.x + 6, y + 3);
    ctx.lineTo(personagem.x, y - 10);

  } else {

    ctx.moveTo(
      personagem.x - 6,
      y + height - 3
    );

    ctx.lineTo(
      personagem.x + 6,
      y + height - 3
    );

    ctx.lineTo(
      personagem.x,
      y + height + 10
    );

  }

  ctx.closePath();
  ctx.fill();

  // Texto
  ctx.fillStyle = "#392E40";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";

  lines.forEach((line, index) => {

    ctx.fillText(
      line,
      x + padding,
      y + padding + index * lineHeight
    );

  });

  ctx.restore();
}



function drawEt3ZeniaDialogue() {

  if (currentRoom !== "sala") return;
  if (!et2Desapareceu) return;
  if (!et3ZeniaDialogueOpen) return;
  if (naveFragmentos.has(3)) return;

  let message;

  if (naveFragmentos.has(3)) {

    message =
      "Muito obrigado pela ajuda, Likeily! Agora falta apenas um pedaço da nossa nave!";

  } else if (sapoChegouFrente) {

    message =
      "Você conseguiu expulsar o sapo! Muito obrigado! Como prometido, aqui está o terceiro pedaço da nossa nave.";

  } else if (possuiRodo) {

    message =
      "O sapo está no quintal do Bob! Vá atrás dele!";

  } else {

    message =
      "Oi, Likeily! Eu preciso de sua ajuda! Enquanto aquele sapo estiver aqui meu irmão vai ficar mordendo ele com Bob. Pegue esse rodo e expulse o sapo da casa. Depois que fizer isso volte aqui que darei o terceiro pedaço da nave pra você.";

  }

  drawEt3ZeniaBubble(message, et3);
}



function drawEt3ZeniaPrompt() {

  if (currentRoom !== "sala") return;
  if (!et2Desapareceu) return;
  if (!nearEt3Zenia) return;
  if (et3ZeniaDialogueOpen) return;
  if (naveFragmentos.has(3)) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const height = 22;

 const centerX = et3.x;

const x = centerX - width / 2;
const y = et3.y + 15;

  ctx.fillStyle = "#302638";
  ctx.fillRect(x, y, width, height);

  ctx.fillStyle = "#FFF2DF";

  ctx.fillText(
    text,
    centerX,
    y + height / 2
  );

  ctx.restore();
}

function drawRodo(x, y, scale = 1) {

  ctx.save();

  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(-0.25);

  ctx.imageSmoothingEnabled = false;

  // Contorno do cabo
  ctx.fillStyle = "#61452E";
  ctx.fillRect(-3, -45, 6, 85);

  // Cabo de madeira
  ctx.fillStyle = "#C49A65";
  ctx.fillRect(-2, -44, 4, 83);

  // Brilho do cabo
  ctx.fillStyle = "#E7C99B";
  ctx.fillRect(-1, -43, 1, 80);

  // Encaixe
  ctx.fillStyle = "#757D82";
  ctx.fillRect(-5, 32, 10, 9);

  // Base do rodo
  ctx.fillStyle = "#344A50";
  ctx.fillRect(-24, 39, 48, 10);

  ctx.fillStyle = "#64B9A8";
  ctx.fillRect(-22, 40, 44, 5);

  // Borracha
  ctx.fillStyle = "#24252B";
  ctx.fillRect(-24, 47, 48, 5);

  ctx.restore();
}

function drawMensagemRodo() {

  if (!mensagemRodoOpen) return;

  ctx.save();

  // Escurece o cenário
  ctx.fillStyle = "rgba(15, 10, 25, 0.80)";
  ctx.fillRect(0, 0, W, H);

  const width = 420;
  const height = 280;

  const x = (W - width) / 2;
  const y = (H - height) / 2;

  // Sombra
  ctx.fillStyle = "#17121F";
  ctx.fillRect(x + 6, y + 6, width, height);

  // Fundo
  ctx.fillStyle = "#302638";
  ctx.fillRect(x, y, width, height);

  // Borda dourada
  ctx.strokeStyle = "#E6C477";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, width, height);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Título
  ctx.font = "bold 20px monospace";
  ctx.fillStyle = "#FFDC85";

  ctx.fillText(
    "ITEM RECEBIDO!",
    W / 2,
    y + 30
  );

  // Animação flutuante
  const floating =
    Math.sin(performance.now() / 350) * 5;

  // Brilho atrás do rodo
  const glow = ctx.createRadialGradient(
    W / 2, y + 110, 5,
    W / 2, y + 110, 65
  );

  glow.addColorStop(0, "rgba(255,220,133,0.35)");
  glow.addColorStop(1, "rgba(255,220,133,0)");

  ctx.fillStyle = glow;

  ctx.fillRect(
    W / 2 - 70,
    y + 40,
    140,
    140
  );

  drawRodo(
    W / 2,
    y + 105 + floating,
    1.1
  );

  ctx.font = "bold 18px monospace";
  ctx.fillStyle = "#FFF2DF";

  ctx.fillText(
    "Rodo",
    W / 2,
    y + 185
  );

  ctx.font = "bold 11px monospace";

  ctx.fillText(
    "Use o rodo para expulsar o sapo da casa!",
    W / 2,
    y + 215
  );

  if (Math.floor(performance.now() / 500) % 2 === 0) {

    ctx.fillStyle = "#FFDC85";

    ctx.fillText(
      "APERTE ESPAÇO PARA CONTINUAR",
      W / 2,
      y + 255
    );
  }

  ctx.restore();
}


function updateSapoFuga(deltaTime) {

  if (!possuiRodo) return;
  if (mensagemRodoOpen) return;
  if (sapoChegouFrente) return;

  const sapo = chase.sapo;

  // Inicia a perseguição no quintal do Bob
  if (
    currentRoom === "quintalBob" &&
    !sapoFugindo
  ) {

    sapoFugindo = true;
    sapoFugaRoom = "quintalBob";
    sapoRotaIndex = 0;

  }

  if (!sapoFugindo) return;

  // Espera Likeily entrar no próximo cômodo
  if (currentRoom !== sapoFugaRoom) return;

  const caminho = caminhosSapo[sapoFugaRoom];

  if (!caminho) return;

  const destino = caminho[sapoRotaIndex];

  if (!destino) return;

  const dx = destino.x - sapo.x;
  const dy = destino.y - sapo.y;

  const distance = Math.hypot(dx, dy);

// Posição dos pés da Likeily
const playerX =
  player.x + player.width / 2;

const playerY =
  player.y + player.height;

// Distância entre Likeily e o sapo
const distanciaLikeily = Math.hypot(
  sapo.x - playerX,
  sapo.y - playerY
);

// Velocidades da fuga
const velocidadeMinima = 120;
const velocidadeMaxima = 380;
const raioAlerta = 180;

// Quanto mais perto, mais rápido
const perigo = Math.max(
  0,
  Math.min(
    1,
    1 - distanciaLikeily / raioAlerta
  )
);

const velocidade =
  velocidadeMinima +
  (velocidadeMaxima - velocidadeMinima) * perigo;

const step =
  velocidade * Math.min(deltaTime, 50) / 1000;

  // Fuga emergencial quando Likeily estiver perto
if (distanciaLikeily < 75) {

  const fugaX = sapo.x - playerX;
  const fugaY = sapo.y - playerY;

  const distanciaFuga = Math.hypot(
    fugaX,
    fugaY
  );

  if (distanciaFuga > 0) {

    sapo.x += fugaX / distanciaFuga * step;
    sapo.y += fugaY / distanciaFuga * step;

    // Mantém o sapo dentro do cenário
    sapo.x = Math.max(
      45,
      Math.min(W - 45, sapo.x)
    );

    sapo.y = Math.max(
      85,
      Math.min(H - 45, sapo.y)
    );

    // Se estiver próximo de terminar o percurso,
    // permite continuar em direção à saída
    if (sapo.x < W - 60) {

      sapo.timer += deltaTime;

      if (sapo.timer >= 80) {

        sapo.frame =
          (sapo.frame + 1) % sapo.frames;

        sapo.timer = 0;

      }

      return;
    }
  }
}

  // Movimentação até o próximo ponto
  if (distance > step) {

    sapo.x += dx / distance * step;
    sapo.y += dy / distance * step;

  } else {

    sapo.x = destino.x;
    sapo.y = destino.y;

    sapoRotaIndex++;

  }

  // Animação dos dois frames do sapo
  sapo.timer += deltaTime;

  while (sapo.timer >= sapo.frameDuration) {

    sapo.frame =
      (sapo.frame + 1) % sapo.frames;

    sapo.timer -= sapo.frameDuration;

  }

  // Terminou o caminho do cômodo
  if (sapoRotaIndex >= caminho.length) {

    const roomIndex =
      rotaFugaSapo.indexOf(sapoFugaRoom);

    // Chegou ao quintal da frente
    if (sapoFugaRoom === "frente") {

      sapoChegouFrente = true;
      iniciarNaveFoto();
      sapoFugindo = false;
      sapo.frame = 0;

      return;
    }

    // Passa para o próximo cômodo
    sapoFugaRoom =
      rotaFugaSapo[roomIndex + 1];

    sapoRotaIndex = 0;

    const entrada =
      caminhosSapo[sapoFugaRoom][0];

    sapo.x = entrada.x;
    sapo.y = entrada.y;

  }
}

function drawSapoFuga() {

  if (!possuiRodo) return;

  // Não desenha o sapo após concluir a fuga
  if (sapoChegouFrente) return;

  if (!sapoFugindo) return;

  if (currentRoom !== sapoFugaRoom) return;

  const sapo = chase.sapo;

  drawChaseSprite(
    sapoSprite,
    sapo
  );

  drawCharacterName(
    "Sapo",
    sapo.x,
    sapo.y - sapo.size - 13
  );

}
function drawRodoLikeily() {

  if (!possuiRodo) return;

  if (sapoChegouFrente) return;

  const x =
    player.x + player.width / 2 + 22;

  const y =
    player.y + player.height - 30;

  const movement = walking
    ? Math.sin(performance.now() / 100) * 3
    : 0;

  drawRodo(
    x,
    y + movement,
    0.65
  );

}


function drawEt4() {

    if (cenaNaveIniciada) return;

  if (currentRoom !== "lavanderia") return;
  
  // Só aparece após receber o terceiro fragmento
  if (!naveFragmentos.has(3)) return;

  if (
    !et4Sprite.complete ||
    !et4Sprite.naturalWidth
  ) return;

  const height = et4.size;

  const width = height * (
    et4Sprite.naturalWidth /
    et4Sprite.naturalHeight
  );

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    et4Sprite,
    Math.round(et4.x - width / 2),
    Math.round(et4.y - height),
    width,
    height
  );

  ctx.restore();

  drawCharacterName(
    "ET4",
    et4.x,
    et4.y - height - 13
  );
}

function updateEt4Proximity() {
  if (cenaNaveIniciada) {

  nearEt4 = false;
  et4DialogueOpen = false;

  return;

}

  if (
    currentRoom !== "lavanderia" ||
    !naveFragmentos.has(3)
  ) {

    nearEt4 = false;
    et4DialogueOpen = false;

    return;
  }

  const playerX =
    player.x + player.width / 2;

  const playerY =
    player.y + player.height - 10;

  const distance = Math.hypot(
    playerX - et4.x,
    playerY - et4.y
  );

  nearEt4 =
    distance < et4.interactionDistance;

  if (!nearEt4) {
    et4DialogueOpen = false;
  }
}


function drawEt4Prompt() {

  if (currentRoom !== "lavanderia") return;
  if (cenaNaveIniciada) return;
  if (!naveFragmentos.has(3)) return;
  if (!nearEt4) return;
  if (et4DialogueOpen) return;

  ctx.save();

  const text = "APERTE ESPAÇO PARA FALAR";

  ctx.font = "bold 10px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const width =
    ctx.measureText(text).width + 20;

  const height = 22;

  const x = et4.x - width / 2;
  const y = et4.y + 15;

  ctx.fillStyle = "#302638";

  ctx.fillRect(
    x,
    y,
    width,
    height
  );

  ctx.fillStyle = "#FFF2DF";

  ctx.fillText(
    text,
    et4.x,
    y + height / 2
  );

  ctx.restore();
}

function drawEt4Dialogue() {

  if (currentRoom !== "lavanderia") return;
    if (cenaNaveIniciada) return;
  if (!naveFragmentos.has(3)) return;
  if (!et4DialogueOpen) return;

  const message = naveFragmentos.has(4)

    ? "Parabéns! Você conseguiu reunir todos os pedaços da nossa nave!"

    : "Então você quer o último pedaço da nossa nave? Para conseguir, você precisa provar que realmente entende de música! Vamos ver se consegue acompanhar o ritmo!";

  drawEt3ZeniaBubble(message, et4);

}

// =====================================
// CENA FINAL DA NAVE ESPACIAL
// =====================================

let cenaNaveIniciada = false;
let montagemNaveOpen = false;
let montagemNaveTempo = 0;

let et1FinalAtivo = false;
let et1FinalDialogueOpen = false;
let et1FinalTempo = 0;

let et1Pilotando = false;
let et1FinalConcluido = false;

const et1Final = {
  x: 320,
  y: 210,
  size: 100
};

const motoFinal = {
  x: 390,
  y: 250,
  speed: 260
};

function drawMotoCB100(x, y, scale = 1) {

  ctx.save();

  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.imageSmoothingEnabled = false;

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function line(x1, y1, x2, y2, color, width) {

    ctx.strokeStyle = color;
    ctx.lineWidth = width;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

  }

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.20)";

  ctx.beginPath();
  ctx.ellipse(0, 3, 65, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Rodas
  for (const wheelX of [-45, 45]) {

    ctx.fillStyle = "#18191E";

    ctx.beginPath();
    ctx.arc(wheelX, -16, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#858C95";

    ctx.beginPath();
    ctx.arc(wheelX, -16, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#30343B";

    ctx.beginPath();
    ctx.arc(wheelX, -16, 8, 0, Math.PI * 2);
    ctx.fill();

    for (let a = 0; a < 6; a++) {

      const angle = a * Math.PI / 3;

      line(
        wheelX,
        -16,
        wheelX + Math.cos(angle) * 10,
        -16 + Math.sin(angle) * 10,
        "#C5CBD0",
        2
      );

    }

  }

  // Chassi
  line(-45, -16, -15, -43, "#777E87", 6);
  line(-15, -43, 22, -43, "#777E87", 6);
  line(22, -43, 0, -15, "#777E87", 6);
  line(0, -15, -45, -16, "#777E87", 5);

  // Suspensão dianteira
  line(29, -54, 45, -16, "#C5CBD0", 6);
  line(29, -54, 45, -16, "#737B84", 2);

  // Motor
  rect(-12, -33, 31, 23, "#444A52");
  rect(-9, -30, 25, 17, "#A0A7AF");

  for (let i = 0; i < 4; i++) {

    rect(
      -9,
      -29 + i * 4,
      25,
      2,
      "#D0D4D9"
    );

  }

  // Escapamento
  rect(-43, -9, 53, 6, "#AAB0B8");
  rect(-43, -9, 53, 2, "#E1E5E8");

  // Banco
  rect(-51, -49, 44, 10, "#15161B");
  rect(-48, -49, 38, 3, "#41434A");

  // Carenagem traseira
  rect(-53, -39, 34, 7, "#B82C3D");

  // Tanque vermelho
  rect(-10, -53, 35, 18, "#751C29");
  rect(-6, -57, 26, 22, "#C52E42");
  rect(-2, -54, 19, 4, "#F36D77");
  rect(20, -50, 8, 12, "#C52E42");

  // Nome da moto
  ctx.font = "bold 6px monospace";
  ctx.textAlign = "center";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillText("CB 100", 8, -41);

  // Guidão
  line(29, -54, 24, -68, "#AAB0B8", 3);
  line(24, -68, 36, -70, "#AAB0B8", 3);

  rect(33, -73, 10, 5, "#24252B");

  // Farol
  rect(32, -54, 12, 12, "#343840");
  rect(40, -52, 5, 8, "#FFF0AD");

  // Lanterna traseira
  rect(-56, -43, 6, 6, "#FF4545");

  // Para-lamas
  rect(33, -35, 25, 5, "#C52E42");
  rect(-58, -35, 25, 5, "#C52E42");

  ctx.restore();

}


function iniciarMontagemNave() {

  if (cenaNaveIniciada) return;

  cenaNaveIniciada = true;

  montagemNaveOpen = true;
  montagemNaveTempo = 0;

  keys.clear();

}


function updateMontagemNave(deltaTime) {

  if (!montagemNaveOpen) return;

  montagemNaveTempo += Math.min(deltaTime, 50);

}


function drawPedacoMontagem(x, y, rotation) {

  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(rotation);

  ctx.shadowColor = "#FFDC85";
  ctx.shadowBlur = 15;

  ctx.fillStyle = "#AABFCE";
  ctx.strokeStyle = "#526C80";
  ctx.lineWidth = 3;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(0, -35);
  ctx.quadraticCurveTo(35, -35, 35, 0);
  ctx.closePath();

  ctx.fill();
  ctx.stroke();

  ctx.shadowBlur = 0;

  ctx.fillStyle = "#7CA8BF";
  ctx.fillRect(5, -17, 17, 10);

  ctx.fillStyle = "#FFDC85";
  ctx.fillRect(7, -6, 7, 4);

  ctx.restore();

}


function drawMontagemNave() {

  if (!montagemNaveOpen) return;

  const time = montagemNaveTempo;

  const centerX = W / 2;
  const centerY = H / 2;

  ctx.save();

  // Escurece o cenário
  ctx.fillStyle = "rgba(12,8,22,0.96)";
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Título
  ctx.font = "bold 20px monospace";
  ctx.fillStyle = "#FFDC85";

  ctx.fillText(
    time < 4000
      ? "MONTANDO A NAVE..."
      : "MAS ESPERA... ISSO É UMA MOTO?!",
    centerX,
    45
  );

  // Brilho central
  const glow = ctx.createRadialGradient(
    centerX, centerY, 5,
    centerX, centerY, 125
  );

  glow.addColorStop(0, "rgba(255,220,133,0.30)");
  glow.addColorStop(1, "rgba(255,220,133,0)");

  ctx.fillStyle = glow;

  ctx.fillRect(
    centerX - 130,
    centerY - 130,
    260,
    260
  );

  // Fragmentos girando
  if (time < 3500) {

    const progress = Math.min(1, time / 3500);

    const radius = 115 * (1 - progress);

    const rotation =
      time / 500 + progress * 4;

    for (let i = 0; i < 4; i++) {

      const angle =
        rotation + i * Math.PI / 2;

      const x =
        centerX + Math.cos(angle) * radius;

      const y =
        centerY + Math.sin(angle) * radius;

      drawPedacoMontagem(
        x,
        y,
        angle + Math.PI / 2
      );

    }

  }

  // Revelação da motocicleta
  if (time >= 3500) {

    const progress = Math.min(
      1,
      (time - 3500) / 800
    );

    ctx.globalAlpha = progress;

    drawMotoCB100(
      centerX,
      centerY + 55,
      2.1
    );

    ctx.globalAlpha = 1;

  }

  // Clarão suave da transformação
  if (time >= 3200 && time < 4200) {

    const flash = Math.sin(
      (time - 3200) / 1000 * Math.PI
    ) * 0.65;

    ctx.fillStyle =
      `rgba(255,240,190,${flash})`;

    ctx.fillRect(0, 0, W, H);

  }

  // Partículas douradas
  for (let i = 0; i < 25; i++) {

    const angle = i * 2.399 + time / 1800;

    const radius =
      65 + Math.sin(time / 700 + i) * 40;

    const x =
      centerX + Math.cos(angle) * radius;

    const y =
      centerY + Math.sin(angle) * radius;

    ctx.fillStyle = "#FFDC85";
    ctx.fillRect(x, y, 3, 3);

  }

  if (time >= 4300) {

    ctx.fillStyle = "#FFF2DF";
    ctx.font = "bold 19px monospace";

    ctx.fillText(
      "CB 100",
      centerX,
      H - 95
    );

  }

  if (time >= 6000) {

    ctx.fillStyle = "#FFDC85";
    ctx.font = "bold 12px monospace";

    ctx.fillText(
      "APERTE ESPAÇO PARA CONTINUAR",
      centerX,
      H - 40
    );

  }

  ctx.restore();

}


function iniciarEt1Final() {

  montagemNaveOpen = false;

  et1FinalAtivo = true;
  et1FinalDialogueOpen = false;
  et1FinalTempo = 0;

  et1Pilotando = false;

  et1Final.x = 320;
  et1Final.y = 210;

  motoFinal.x = 390;
  motoFinal.y = 250;

  keys.clear();

}


function updateEt1Final(deltaTime) {

  if (!et1FinalAtivo) return;
  if (et1FinalConcluido) return;

  et1FinalTempo += Math.min(deltaTime, 50);

  // Abre o diálogo após o teletransporte
  if (!et1Pilotando) {

    if (et1FinalTempo >= 1200) {

      et1FinalDialogueOpen = true;

    }

    return;

  }

  // Moto segue em direção à sala
  motoFinal.x +=
    motoFinal.speed *
    Math.min(deltaTime, 50) / 1000;

  // Aproxima a moto da porta direita
  motoFinal.y +=
    (195 - motoFinal.y) *
    Math.min(1, deltaTime / 500);

  // Desaparece ao sair do cenário
  if (motoFinal.x > W + 90) {

    et1FinalAtivo = false;
    et1Pilotando = false;
    et1FinalConcluido = true;
    iniciarFinalAniversario();

    keys.clear();

  }

}


function drawEt1FinalSprite(x, y, height) {

  if (!etSprite.complete) return;
  if (!etSprite.naturalWidth) return;

  const width = height * (
    etSprite.naturalWidth /
    etSprite.naturalHeight
  );

  ctx.save();

  ctx.imageSmoothingEnabled = false;

  ctx.drawImage(
    etSprite,
    Math.round(x - width / 2),
    Math.round(y - height),
    width,
    height
  );

  ctx.restore();

}


function drawEt1Final() {

  if (currentRoom !== "lavanderia") return;
  if (!et1FinalAtivo) return;

  if (et1Pilotando) {

    const vibration =
      Math.sin(performance.now() / 35) * 1.5;

    // Fumaça do escapamento
    for (let i = 0; i < 7; i++) {

      const x =
        motoFinal.x - 60 - i * 8;

      const y =
        motoFinal.y - 8 +
        Math.sin(et1FinalTempo / 100 + i) * 5;

      ctx.fillStyle =
        `rgba(190,190,200,${0.4 - i * 0.05})`;

      ctx.fillRect(x, y, 5 + i, 5 + i);

    }

    // Moto
    drawMotoCB100(
      motoFinal.x,
      motoFinal.y + vibration,
      0.9
    );

    // ET em cima da moto
    drawEt1FinalSprite(
      motoFinal.x - 15,
      motoFinal.y - 36 + vibration,
      68
    );

    return;

  }

  // Moto estacionada
  drawMotoCB100(
    motoFinal.x,
    motoFinal.y,
    0.9
  );

  // ET1 ao lado da moto
  ctx.save();

  ctx.globalAlpha = Math.min(
    1,
    et1FinalTempo / 700
  );

  drawEt1FinalSprite(
    et1Final.x,
    et1Final.y,
    et1Final.size
  );

  ctx.restore();

  // Efeito de teletransporte
  if (et1FinalTempo < 1200) {

    const alpha =
      1 - et1FinalTempo / 1200;

    const glow = ctx.createRadialGradient(
      et1Final.x, et1Final.y - 45, 0,
      et1Final.x, et1Final.y - 45, 65
    );

    glow.addColorStop(
      0,
      `rgba(255,245,190,${alpha * 0.85})`
    );

    glow.addColorStop(
      1,
      "rgba(255,220,100,0)"
    );

    ctx.fillStyle = glow;

    ctx.fillRect(
      et1Final.x - 70,
      et1Final.y - 115,
      140,
      140
    );

    for (let i = 0; i < 25; i++) {

      const angle =
        i * 2.399 + et1FinalTempo / 180;

      const radius = 25 + i % 5 * 6;

      const x =
        et1Final.x + Math.cos(angle) * radius;

      const y =
        et1Final.y - 45 +
        Math.sin(angle) * radius;

      ctx.fillStyle =
        `rgba(255,220,120,${alpha})`;

      ctx.fillRect(x, y, 4, 4);

    }

  } else {

    drawCharacterName(
      "ET1",
      et1Final.x,
      et1Final.y - et1Final.size - 13
    );

  }

}


function drawEt1FinalDialogue() {

  if (currentRoom !== "lavanderia") return;
  if (!et1FinalAtivo) return;
  if (!et1FinalDialogueOpen) return;

  const message =
    "Essa era a minha nave! Muito obrigado por encontrar todos os pedaços, Likeily! Prometo que um dia vou te levar para passear nela!";

  drawEt3ZeniaBubble(
    message,
    et1Final
  );

}

let festaAtiva = false;
let festaEtapa = "espera";
let festaTempo = 0;
let festaAnimacao = 0;

const musicaAniversario = new Audio(
  "assets/music/parabens.mp3"
);

musicaAniversario.volume = 0.85;
musicaAniversario.loop = false;

const coresFesta = [
  "#FF80AB",
  "#FFD166",
  "#A78BFA",
  "#70D6FF",
  "#95E1A3"
];

const confetesFesta = Array.from(
  { length: 150 },
  (_, i) => ({
    x: Math.random() * 640,
    y: Math.random() * 384,
    speed: 25 + Math.random() * 65,
    color: coresFesta[i % coresFesta.length]
  })
);
function iniciarFinalAniversario() {
  if (festaAtiva) return;

  festaAtiva = true;
  festaEtapa = "espera";
  festaTempo = 0;
  festaAnimacao = 0;

  keys.clear();
}

function updateFinalAniversario(deltaTime) {
  if (!festaAtiva) return;

  festaTempo += deltaTime;
  festaAnimacao += deltaTime;

  if (
    festaEtapa === "espera" &&
    festaTempo >= 2000
  ) {
    festaEtapa = "escurecendo";
    festaTempo = 0;
  }

  else if (
    festaEtapa === "escurecendo" &&
    festaTempo >= 3500
  ) {
    festaEtapa = "mensagem";
    festaTempo = 0;

    const music = document.getElementById(
      "background-music"
    );

    if (music) music.pause();
  }

  else if (
    festaEtapa === "mensagem" &&
    festaTempo >= 6000
  ) {
    festaEtapa = "festa";
    festaTempo = 0;

    musicaAniversario.currentTime = 0;
    musicaAniversario.play().catch(console.warn);
  }

  if (festaEtapa === "festa") {
    for (const c of confetesFesta) {
      c.y += c.speed * deltaTime / 1000;

      if (c.y > H) {
        c.y = -10;
        c.x = Math.random() * W;
      }
    }
  }
}

function drawTransicaoAniversario() {
  if (!festaAtiva) return;

  ctx.save();

  if (festaEtapa === "escurecendo") {
    const alpha = Math.min(festaTempo / 3500, 1);

    ctx.fillStyle = `rgba(0,0,0,${alpha})`;
    ctx.fillRect(0, 0, W, H);
  }

  if (festaEtapa === "mensagem") {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = Math.max(0, Math.min(
      festaTempo / 1500,
      (6000 - festaTempo) / 1000,
      1
    ));

    ctx.textAlign = "center";

    ctx.font = "bold 24px monospace";
    ctx.fillStyle = "#FFF2DF";

    ctx.fillText(
      "Que dia produtivo!",
      W / 2,
      H / 2 - 20
    );

    ctx.font = "bold 19px monospace";
    ctx.fillStyle = "#D6B8FF";

    ctx.fillText(
      "Mas o melhor vem agora...",
      W / 2,
      H / 2 + 20
    );

    ctx.fillStyle = "#FF80AB";

    ctx.fillText("♥", W / 2, H / 2 + 60);
  }

  ctx.restore();
}
function drawBalaoFesta(x, y, color, offset) {
  y += Math.sin(festaAnimacao / 600 + offset) * 5;

  ctx.save();

  // Barbante
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1;

  ctx.beginPath();
  ctx.moveTo(x, y + 18);
  ctx.quadraticCurveTo(x - 8, y + 40, x, y + 55);
  ctx.stroke();

  // Balão
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.ellipse(x, y, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();

  // Reflexo
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.fillRect(x - 8, y - 10, 5, 8);

  // Nó
  ctx.fillStyle = color;
  ctx.fillRect(x - 3, y + 18, 6, 4);

  ctx.restore();
}
function drawBoloAniversario(x, y) {
  ctx.save();

  // Mesa
  ctx.fillStyle = "#79516D";
  ctx.fillRect(x - 85, y, 12, 55);
  ctx.fillRect(x + 73, y, 12, 55);

  // Toalha
  ctx.fillStyle = "#F4D5E7";
  ctx.fillRect(x - 105, y, 210, 22);

  ctx.fillStyle = "#D992BA";
  ctx.fillRect(x - 105, y + 17, 210, 5);

  // Prato
  ctx.fillStyle = "#FFF1DA";
  ctx.fillRect(x - 84, y - 5, 168, 8);

  const andares = [
    { width: 150, height: 29, color: "#E99AB9" },
    { width: 115, height: 25, color: "#F4BBD3" },
    { width: 78, height: 23, color: "#E99AB9" }
  ];

  let altura = y - 5;

  for (const andar of andares) {
    altura -= andar.height;

    const esquerda = x - andar.width / 2;

    ctx.fillStyle = andar.color;

    ctx.fillRect(
      esquerda,
      altura,
      andar.width,
      andar.height
    );

    // Cobertura
    ctx.fillStyle = "#FFF1DF";
    ctx.fillRect(esquerda, altura, andar.width, 7);

    for (let i = 5; i < andar.width - 5; i += 12) {
      ctx.fillRect(esquerda + i, altura + 5, 6, 9);
    }

    // Chocolate
    ctx.fillStyle = "#92536D";

    ctx.fillRect(
      esquerda,
      altura + andar.height - 5,
      andar.width,
      5
    );

    // Corações
    ctx.fillStyle = "#C84F80";
    ctx.font = "12px monospace";
    ctx.textAlign = "center";

    for (let i = 16; i < andar.width - 8; i += 24) {
      ctx.fillText("♥", esquerda + i, altura + 19);
    }
  }

  // Velas animadas
  for (let i = 0; i < 5; i++) {
    const velaX = x - 28 + i * 14;

    ctx.fillStyle = coresFesta[i];
    ctx.fillRect(velaX, altura - 17, 5, 17);

    const chama = Math.sin(festaAnimacao / 100 + i);

    ctx.shadowColor = "#FFCF63";
    ctx.shadowBlur = 15;

    ctx.fillStyle = "#FFAA42";

    ctx.beginPath();

    ctx.ellipse(
      velaX + 2.5,
      altura - 23,
      3,
      6 + chama,
      0, 0, Math.PI * 2
    );

    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = "#FFF4A0";
    ctx.fillRect(velaX + 1, altura - 25, 3, 5);
  }

  ctx.restore();
}
const convidadosFesta = [

  // Primeira fileira
  ["Likenia.png", "Likenia", 65, 170, 95, 1],
  ["Likaele.png", "Likaele", 150, 170, 95, 1],
  ["Lano.png", "Lano", 235, 170, 95, 1],
  ["likeily.png", "Likeily", 320, 170, 95, 1],
  ["Gerson.png", "Gerson", 405, 170, 95, 1],
  ["Eduardo.png", "Eduardo", 490, 170, 95, 1],
  ["Zenia.png", "Zenia", 575, 170, 95, 1],

  // Segunda fileira
  ["Et.png", "ET1", 45, 280, 85, 1],
  ["Et2.png", "ET2", 115, 280, 85, 1],
  ["NathanChapeuEt.png", "Nathan", 185, 280, 100, 1],

  ["Edicleuma.png", "Edicleuma", 455, 280, 100, 2],
  ["Et3.png", "ET3", 525, 280, 85, 1],
  ["Et4.png", "ET4", 595, 280, 95, 1],

  // Animais na frente
  ["Bob.png", "Bob", 75, 360, 55, 4],
  ["Jose.png", "José", 175, 360, 45, 1],
  ["Jujuba.png", "Jujuba", 265, 360, 50, 1],
  ["Branquinha.png", "Branquinha", 375, 360, 50, 1],
  ["Gato laranja.png", "", 475, 360, 50, 4],
  ["Sapo.png", "Sapo", 565, 360, 40, 2]

].map(([arquivo, nome, x, y, altura, frames]) => {

  const sprite = new Image();

  sprite.src = "assets/characters/sprintes/" + arquivo;

  return {
    sprite,
    nome,
    x,
    y,
    altura,
    frames
  };

});

function drawConvidadosAniversario() {
  convidadosFesta.forEach((c, i) => {
    if (!c.sprite.complete || !c.sprite.naturalWidth) {
      return;
    }

    const frameWidth =
      c.sprite.naturalWidth / c.frames;

    const frameHeight = c.sprite.naturalHeight;

    const width =
      c.altura * frameWidth / frameHeight;

    const pulo = musicaAniversario.paused
      ? 0
      : Math.abs(
          Math.sin(festaAnimacao / 200 + i)
        ) * 5;

    const frame = musicaAniversario.paused
      ? 0
      : Math.floor(festaAnimacao / 220) % c.frames;

    ctx.save();

    ctx.imageSmoothingEnabled = false;

    ctx.drawImage(
      c.sprite,
      frame * frameWidth,
      0,
      frameWidth,
      frameHeight,
      Math.round(c.x - width / 2),
      Math.round(c.y - c.altura - pulo),
      width,
      c.altura
    );

    ctx.restore();

    if (c.nome) {
      drawCharacterName(
        c.nome,
        c.x,
        c.y - c.altura - 10 - pulo
      );
    }
  });
}
let faixaAniversarioTempo = 0;

function drawFaixaAniversario() {
  const duracao = musicaAniversario.duration;
  const atual = musicaAniversario.currentTime;

  const mostrar =
    musicaAniversario.ended ||
    (
      Number.isFinite(duracao) &&
      atual > 0 &&
      duracao - atual <= 8
    );

  if (!mostrar) return;

  if (!faixaAniversarioTempo) {
    faixaAniversarioTempo = festaAnimacao;
  }

  const progresso = Math.min(
    (festaAnimacao - faixaAniversarioTempo) / 1600,
    1
  );

  const ease = 1 - Math.pow(1 - progresso, 3);

  const y = -110 + ease * 125;

  const width = 500;
  const height = 78;
  const x = W / 2 - width / 2;

  ctx.save();

  // Pontas da faixa
  ctx.fillStyle = "#914267";

  ctx.beginPath();
  ctx.moveTo(x - 25, y + 15);
  ctx.lineTo(x + 40, y + 15);
  ctx.lineTo(x + 40, y + 90);
  ctx.lineTo(x - 25, y + 90);
  ctx.lineTo(x - 10, y + 52);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x + width + 25, y + 15);
  ctx.lineTo(x + width - 40, y + 15);
  ctx.lineTo(x + width - 40, y + 90);
  ctx.lineTo(x + width + 25, y + 90);
  ctx.lineTo(x + width + 10, y + 52);
  ctx.closePath();
  ctx.fill();

  // Sombra
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  ctx.fillRect(x + 5, y + 6, width, height);

  // Faixa rosa
  ctx.fillStyle = "#B85C91";
  ctx.fillRect(x, y, width, height);

  // Borda dourada
  ctx.strokeStyle = "#FFE0A3";
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, width, height);

  ctx.lineWidth = 1;
  ctx.strokeRect(x + 6, y + 6, width - 12, height - 12);

  // Texto
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#FFF2DF";
  ctx.font = "bold 26px monospace";

  ctx.fillText(
    "FELIZ ANIVERSÁRIO!",
    W / 2,
    y + 29
  );

  ctx.fillStyle = "#FFE0A3";
  ctx.font = "bold 16px monospace";


  ctx.restore();
}
function drawCenarioAniversario() {
  ctx.save();

  // Parede
  ctx.fillStyle = "#604365";
  ctx.fillRect(0, 0, W, H);

  // Piso quadriculado
  for (let y = 64; y < H; y += 32) {
    for (let x = 0; x < W; x += 32) {
      ctx.fillStyle =
        (x / 32 + y / 32) % 2 === 0
          ? "#EBC9DA"
          : "#DDB5CD";

      ctx.fillRect(x, y, 32, 32);
    }
  }

  // Rodapé
  ctx.fillStyle = "#986D91";
  ctx.fillRect(0, 60, W, 8);

  // Cordão de bandeirinhas
  ctx.strokeStyle = "#FFE2A3";
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.quadraticCurveTo(W / 2, 85, W, 15);
  ctx.stroke();

  for (let i = 0; i < 18; i++) {
    const x = 18 + i * 36;
    const p = x / W;
    const y = 15 + 140 * p * (1 - p);

    ctx.fillStyle = coresFesta[i % coresFesta.length];

    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(x + 10, y);
    ctx.lineTo(x, y + 20);
    ctx.closePath();
    ctx.fill();
  }

  // Balões dos dois lados
  for (let i = 0; i < 5; i++) {
    drawBalaoFesta(
      20 + i * 15,
      65 + Math.sin(i * 2) * 20,
      coresFesta[i],
      i
    );

    drawBalaoFesta(
      W - 20 - i * 15,
      65 + Math.sin(i * 2) * 20,
      coresFesta[4 - i],
      i + 5
    );
  }

  // Presentes
  for (let i = 0; i < 6; i++) {
    const x = i < 3
      ? 25 + i * 32
      : W - 55 - (i - 3) * 32;

    const y = 300 - (i % 2) * 15;

    ctx.fillStyle = coresFesta[i % 5];
    ctx.fillRect(x, y, 28, 28);

    ctx.fillStyle = "#FFE0A3";
    ctx.fillRect(x + 11, y, 6, 28);
    ctx.fillRect(x, y + 10, 28, 6);

    ctx.fillStyle = "#FFF2DF";
    ctx.fillRect(x - 2, y - 3, 32, 5);
  }

  // Personagens
  drawConvidadosAniversario();

  // Bolo
  drawBoloAniversario(W / 2, 280);

  // Confetes
  for (const c of confetesFesta) {
    ctx.save();

    ctx.translate(c.x, c.y);
    ctx.rotate(festaAnimacao / 500 + c.x);

    ctx.fillStyle = c.color;
    ctx.fillRect(0, 0, 3, 6);

    ctx.restore();
  }

  // Faixa final
  drawFaixaAniversario();

  // Caso o navegador bloqueie a música
  if (
    musicaAniversario.paused &&
    !musicaAniversario.ended
  ) {
    ctx.fillStyle = "#382B43";
    ctx.fillRect(W / 2 - 160, H - 27, 320, 23);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 11px monospace";
    ctx.textAlign = "center";

    ctx.fillText(
      "APERTE ESPAÇO PARA INICIAR A MÚSICA",
      W / 2,
      H - 12
    );
  }

  // Entrada suave do cenário
  if (festaTempo < 1800) {
    ctx.fillStyle =
      `rgba(0,0,0,${1 - festaTempo / 1800})`;

    ctx.fillRect(0, 0, W, H);
  }

  ctx.restore();
}

// ======================================
// NAVE ESPACIAL NO QUINTAL DA FRENTE
// ======================================

let naveFotoAtiva = false;
let naveFotoJaApareceu = false;
let naveFotoTempo = 0;
let naveFotoFlash = 0;
let naveFotoQuantidade = 0;

const naveFoto = {
  x: -100,
  y: 95,
  width: 110,
  height: 65
};

function iniciarNaveFoto() {

  if (naveFotoJaApareceu) return;

  naveFotoAtiva = true;
  naveFotoJaApareceu = true;

  naveFotoTempo = 0;
  naveFotoFlash = 0;
  naveFotoQuantidade = 0;

  naveFoto.x = -100;
  naveFoto.y = 95;

}
function updateNaveFoto(deltaTime) {

  if (!naveFotoAtiva) return;
  if (currentRoom !== "frente") return;

  naveFotoTempo += deltaTime;

  naveFotoFlash = Math.max(
    0,
    naveFotoFlash - deltaTime
  );

  // Entrada da nave
  if (naveFotoTempo < 2000) {

    const progresso = naveFotoTempo / 2000;

    naveFoto.x =
      -100 + (W / 2 + 100) * progresso;

  }

  // Nave parada tirando fotos
  else if (naveFotoTempo < 5000) {

    naveFoto.x = W / 2;

    const tempoFoto = naveFotoTempo - 2000;

    const quantidade = Math.min(
      3,
      Math.floor(tempoFoto / 850) + 1
    );

    if (quantidade > naveFotoQuantidade) {

      naveFotoQuantidade = quantidade;

      // Flash da câmera
      naveFotoFlash = 180;

    }

  }

  // Nave acelera e vai embora
  else {

    const tempoSaida =
      (naveFotoTempo - 5000) / 1000;

    naveFoto.x =
      W / 2 + tempoSaida * 180 +
      tempoSaida * tempoSaida * 100;

    naveFoto.y = Math.max(
      -100,
      95 - tempoSaida * 30
    );

    if (naveFoto.x > W + 120) {

      naveFotoAtiva = false;

    }

  }

}
function drawNaveFoto() {

  if (!naveFotoAtiva) return;
  if (currentRoom !== "frente") return;

  const x = naveFoto.x;

  const y = naveFoto.y +
    Math.sin(naveFotoTempo / 180) * 4;

  ctx.save();

  // Sombra no chão
  ctx.fillStyle = "rgba(0,0,0,0.18)";

  ctx.beginPath();
  ctx.ellipse(
    x, y + 75,
    45, 12,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  // Luz inferior
  const luz = ctx.createLinearGradient(
    x, y + 15,
    x, y + 100
  );

  luz.addColorStop(0, "rgba(100,255,200,0.5)");
  luz.addColorStop(1, "rgba(100,255,200,0)");

  ctx.fillStyle = luz;

  ctx.beginPath();
  ctx.moveTo(x - 15, y + 15);
  ctx.lineTo(x + 15, y + 15);
  ctx.lineTo(x + 60, y + 100);
  ctx.lineTo(x - 60, y + 100);
  ctx.closePath();
  ctx.fill();

  // Cúpula verde
  ctx.fillStyle = "#82D9B0";

  ctx.beginPath();
  ctx.ellipse(
    x, y - 12,
    25, 26,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  ctx.strokeStyle = "#345D59";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Reflexo da cúpula
  ctx.fillStyle = "#D9FFF0";
  ctx.fillRect(x - 14, y - 29, 6, 13);

  // Parte inferior da nave
  ctx.fillStyle = "#45576E";

  ctx.beginPath();
  ctx.ellipse(
    x, y + 12,
    48, 15,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  // Disco metálico
  ctx.fillStyle = "#AABBC9";

  ctx.beginPath();
  ctx.ellipse(
    x, y,
    55, 17,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  ctx.strokeStyle = "#39485B";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Reflexo metálico
  ctx.fillStyle = "#DCE7ED";

  ctx.beginPath();
  ctx.ellipse(
    x, y - 5,
    42, 7,
    0, 0, Math.PI * 2
  );
  ctx.fill();

  // Luzes piscando
  const cores = [
    "#FFD166",
    "#70FFD6",
    "#C38AFF"
  ];

  for (let i = 0; i < 7; i++) {

    const luzX = x - 42 + i * 14;

    const luzY =
      y + 7 + Math.sin(i * Math.PI / 6) * 5;

    const corIndex =
      (i + Math.floor(naveFotoTempo / 150)) % 3;

    ctx.fillStyle = cores[corIndex];

    ctx.shadowColor = cores[corIndex];
    ctx.shadowBlur = 8;

    ctx.fillRect(luzX, luzY, 7, 4);

  }

  ctx.shadowBlur = 0;

  // Câmera fotográfica inferior
  ctx.fillStyle = "#292D38";
  ctx.fillRect(x - 8, y + 20, 16, 10);

  ctx.fillStyle = naveFotoFlash > 0
    ? "#FFFFFF"
    : "#8AB9D6";

  ctx.fillRect(x - 4, y + 22, 8, 6);

  ctx.restore();

}
function drawNaveFotoFlash() {

  if (!naveFotoAtiva) return;
  if (currentRoom !== "frente") return;
  if (naveFotoFlash <= 0) return;

  ctx.save();

  const intensidade =
    (naveFotoFlash / 180) * 0.75;

  ctx.fillStyle =
    `rgba(255,255,255,${intensidade})`;

  ctx.fillRect(0, 0, W, H);

  ctx.restore();

}

// ======================================
// LOOP PRINCIPAL
// ======================================


function gameLoop(timestamp = 0) {
  if (!gameStarted) return;

  const deltaTime = lastFrameTime
  ? Math.max(0, Math.min(timestamp - lastFrameTime, 50))
  : 16.67;

  lastFrameTime = timestamp;

  updateFinalAniversario(deltaTime);

if (festaAtiva && festaEtapa === "festa") {

  drawCenarioAniversario();

  animationId = requestAnimationFrame(gameLoop);

  return;
}


  // Atualiza o jogador
if (
  !giftMessageOpen &&
  !giftVideoPlaying &&
  !mensagemFragmentoOpen &&
  !mensagemRodoOpen &&
  !RhythmGame.isActive() &&
  !montagemNaveOpen &&
  !et1FinalAtivo
  && !festaAtiva
) {

  updatePlayer(deltaTime);

}
updateJujubaProximity();
updateBranquinhaProximity();
updateGatoLaranja(deltaTime);
updateET(deltaTime);
updateFragmentoNaveProximity();
updateNathanChapeuEt(deltaTime);
updateEtLavanderiaTeleport(deltaTime);
updateEtLavanderiaProximity();

updateEt2Teleport(deltaTime);
updateEt2Proximity();

updateEt3Zenia(deltaTime);
updateEt4Proximity();
updateMontagemNave(deltaTime);
updateEt1Final(deltaTime);
updateSapoFuga(deltaTime);
updateNaveFoto(deltaTime);
  // Desenha o cômodo atual
 
drawRoom();

// Móveis da sala
if (currentRoom === "sala") {
  drawLivingRoomFurniture();
}

// Móveis da cozinha
if (currentRoom === "cozinha") {

  drawKitchenFurniture();

  drawFragmentoNave1();

  drawET();

  drawNathanChapeuEt();
}
// Quintal da Frente
if (currentRoom === "frente") {
  updateJoseProximity();

  drawJoseTable();

}

// Quintal do Bob
if (currentRoom === "quintalBob") {

  if (!possuiRodo) {

    // Perseguição original
    updateChase(deltaTime);
    drawChase();

    drawCharacterName(
      "Sapo",
      chase.sapo.x,
      chase.sapo.y - chase.sapo.size - 13
    );

  } else {

    // Bob permanece no quintal
    drawChaseSprite(
      bobSprite,
      chase.bob
    );

  }

  updateBobBark(deltaTime);

  drawCharacterName(
    "Bob",
    chase.bob.x,
    chase.bob.y - chase.bob.size - 13
  );

} else {

  stopBobBark();

}

// Móveis e Jujuba no quarto da Likeily
if (currentRoom === "quartoLik") {
  drawLikeilyRoomFurniture();
  drawJujuba();
}

// Móveis do quarto da mãe
if (currentRoom === "quartoMae") {
  drawMotherBedroomFurniture();
  drawBranquinha();
}

// Gato laranja correndo
drawGatoLaranja();

// ET na lavanderia
drawEtLavanderia();
drawEt2();
drawEt3Zenia();
drawEt4();
drawEt1Final();

// Sapo fugindo pela casa
drawSapoFuga();

// Personagem controlado
drawPlayer();
drawNaveFoto();

// Rodo equipado
drawRodoLikeily();

// Diálogo sempre por cima dos personagens
if (currentRoom === "frente" && joseDialogueOpen) {
  drawJoseDialogue();
}
// Desenha o nome do personagem escolhido
const isLikeily =
  window.selectedCharacter === "likeily";

const playerName = isLikeily ? "Likeily" : "Nathan";

drawCharacterName(
  playerName,
  player.x + player.width / 2,
  isLikeily ? player.y - 85 : player.y - 14
);
// Interação com José
if (currentRoom === "frente") {
  drawJoseInteractionPrompt();
}

// Interação com Jujuba
drawJujubaPrompt();
drawJujubaDialogue();
drawBranquinhaPrompt();
drawBranquinhaDialogue();

// Próximo frame
drawFragmentoNavePrompt();

drawNathanChapeuEtPrompt();
drawNathanChapeuEtDialogue();

// Interações com o ET na lavanderia
drawEtLavanderiaPrompt();
drawEtLavanderiaDialogue();
drawEt2Prompt();
drawEt2Dialogue();

drawEt3ZeniaDialogue();
drawEt3ZeniaPrompt();
drawEt4Prompt();
drawEt4Dialogue();
drawEt1FinalDialogue();

drawNathanTeleportEffect();
drawEtLavanderiaTeleportEffect();

drawFirstGiftMessage();

drawMensagemFragmento();

drawMensagemRodo();
drawMontagemNave();
drawTransicaoAniversario();

drawNaveFotoFlash();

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
  festaAtiva = false;
festaEtapa = "espera";
festaTempo = 0;
festaAnimacao = 0;
faixaAniversarioTempo = 0;
naveFotoAtiva = false;
naveFotoJaApareceu = false;
naveFotoTempo = 0;
naveFotoFlash = 0;
naveFotoQuantidade = 0;

musicaAniversario.pause();
musicaAniversario.currentTime = 0;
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
  gatoLaranjaAtivo = false;
gatoLaranjaJaApareceu = false;
gatoLaranjaEventoLiberado = false;
gatoLaranjaSalaAnterior = null;
naveFragmentos.clear();

etAtivo = false;
etJaApareceu = false;
etTempo = 0;

nathanChapeuEtAtivo = false;
nathanTeleportando = false;
nathanTeleporteTempo = 0;
nathanDesaparecendo = false;
nathanDesapareceu = false;

nearNathanChapeuEt = false;
nathanChapeuEtDialogueOpen = false;
conversouComNathan = false;
nearEtLavanderia = false;
etLavanderiaDialogueOpen = false;

etLavanderiaTeleportando = false;
etLavanderiaTeleporteTempo = 0;
etLavanderiaDesapareceu = false;
nearEt2 = false;
et2DialogueOpen = false;

et2Teleportando = false;
et2TeleporteTempo = 0;
et2Desapareceu = false;
et2AguardandoRecompensa = false;

nearEt3Zenia = false;
et3ZeniaDialogueOpen = false;

nearEt4 = false;
et4DialogueOpen = false;

possuiRodo = false;
mensagemRodoOpen = false;

sapoFugindo = false;
sapoChegouFrente = false;

sapoFugaRoom = "quintalBob";
sapoRotaIndex = 0;

// Reinicia a posição do sapo
chase.sapo.x = 320;
chase.sapo.y = 180;
chase.sapo.frame = 0;
chase.sapo.timer = 0;

// Reinicia a posição do Bob
chase.bob.x = 170;
chase.bob.y = 220;
chase.bob.frame = 0;
chase.bob.timer = 0;

conversaEt3ZeniaTempo = 0;
conversaEt3ZeniaIndex = 0;

fragmentoNave1.visible = false;
nearFragmentoNave = false;

mensagemFragmentoOpen = false;

firstGiftCompleted = false;
firstGiftUnlocked = false;

giftMessageOpen = false;
giftVideoPlaying = false;

branquinhaDialogueOpen = false;
nearBranquinha = false;

jujubaDialogueOpen = false;
nearJujuba = false;

joseDialogueOpen = false;
nearJose = false;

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

    cenaNaveIniciada = false;

montagemNaveOpen = false;
montagemNaveTempo = 0;

et1FinalAtivo = false;
et1FinalDialogueOpen = false;
et1FinalTempo = 0;

et1Pilotando = false;
et1FinalConcluido = false;

et1Final.x = 320;
et1Final.y = 210;

motoFinal.x = 390;
motoFinal.y = 250;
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

document.addEventListener("keydown", event => {
  // Atalho temporário para testar a festa
if (event.code === "F8") {
  event.preventDefault();

  iniciarFinalAniversario();

  return;
}

// Bloquear movimentação durante a festa
if (festaAtiva) {
  event.preventDefault();

  keys.clear();

  if (
    festaEtapa === "festa" &&
    event.code === "Space" &&
    musicaAniversario.paused &&
    !musicaAniversario.ended
  ) {
    musicaAniversario.play().catch(console.warn);
  }

  return;
}


  if (RhythmGame.handleKeyDown(event)) {
  return;
}

// Controlar a animação da montagem
if (montagemNaveOpen) {

  event.preventDefault();

  if (
    event.code === "Space" &&
    !event.repeat &&
    montagemNaveTempo >= 6000
  ) {

    iniciarEt1Final();

  }

  return;

}


// Controlar a cena final do ET1
if (et1FinalAtivo) {

  event.preventDefault();

  if (
    event.code === "Space" &&
    !event.repeat &&
    et1FinalDialogueOpen &&
    !et1Pilotando
  ) {

    et1FinalDialogueOpen = false;

    et1Pilotando = true;
    et1FinalTempo = 0;

    keys.clear();

  }

  return;

}



  const key = event.key.startsWith("Arrow")
    ? event.key
    : event.key.toLowerCase();

  // Verifica se o jogo está ativo
  if (
    !gameStarted ||
    !document.getElementById("world-screen")
      ?.classList.contains("active")
  ) {
    return;
  }

  // ======================================
  // BLOQUEIA COMANDOS DURANTE O VÍDEO
  // ======================================

if (giftVideoPlaying) {

  event.preventDefault();

  // Pular vídeo durante os testes
  if (
    MODO_TESTE &&
    event.code === "KeyP" &&
    !event.repeat
  ) {
    finishFirstGiftVideo();
  }

  return;
}

  // ======================================
  // PRIMEIRO PRESENTE
  // ======================================

  if (giftMessageOpen) {

    event.preventDefault();

    if (event.code === "Space" && !event.repeat) {
      playFirstGiftVideo();
    }

    return;
  }

  // ======================================
  // RECOMPENSA DO FRAGMENTO DA NAVE
  // ======================================
if (mensagemRodoOpen) {

  event.preventDefault();

  if (
    event.code === "Space" &&
    !event.repeat
  ) {

    mensagemRodoOpen = false;

    keys.clear();

  }

  return;
}
  
if (mensagemFragmentoOpen) {

  event.preventDefault();

  if (event.code === "Space" && !event.repeat) {

    mensagemFragmentoOpen = false;

    keys.clear();
    // Montar a nave após coletar os quatro fragmentos
if (
  naveFragmentos.size === 4 &&
  !cenaNaveIniciada
) {

  iniciarMontagemNave();

  return;

}

    // ET2 desaparece após entregar o fragmento
    if (et2AguardandoRecompensa) {

      et2AguardandoRecompensa = false;

      et2Teleportando = true;
      et2TeleporteTempo = 0;

      nearEt2 = false;
      et2DialogueOpen = false;

    }
  }

  return;
}


  // ======================================
  // INTERAÇÕES COM ESPAÇO
  // ======================================

  if (event.code === "Space") {

    event.preventDefault();

    if (event.repeat) return;


// Conversar com ET4 na lavanderia
if (
  currentRoom === "lavanderia" &&
  naveFragmentos.has(3) &&
  (nearEt4 || et4DialogueOpen)
) {

  if (et4DialogueOpen) {

    et4DialogueOpen = false;

    if (!naveFragmentos.has(4)) {

      keys.clear();

      RhythmGame.start(() => {

  keys.clear();

  nearEt4 = false;
  et4DialogueOpen = false;

  if (!naveFragmentos.has(4)) {

    naveFragmentos.add(4);

    mensagemFragmentoOpen = true;

  }

});

    }

  } else {

    et4DialogueOpen = true;

  }

  return;
}


 // Conversar com ET3 na sala
if (
  currentRoom === "sala" &&
  et2Desapareceu &&
  (nearEt3Zenia || et3ZeniaDialogueOpen)
) {

  if (et3ZeniaDialogueOpen) {

    // Fecha o balão de fala
    et3ZeniaDialogueOpen = false;

    // Entrega o terceiro fragmento após expulsar o sapo
    if (
      sapoChegouFrente &&
      !naveFragmentos.has(3)
    ) {

      naveFragmentos.add(3);

      // Abre a tela de recompensa
      mensagemFragmentoOpen = true;

      keys.clear();

      return;
    }

    // Entrega o rodo apenas uma vez
    if (!possuiRodo) {

      possuiRodo = true;
      mensagemRodoOpen = true;

      keys.clear();

    }

  } else {

    // Abre o balão de fala
    et3ZeniaDialogueOpen = true;

  }

  return;
}


// Conversar com ET2 no quarto da Likeily

if (
  currentRoom === "quartoLik" &&
  etLavanderiaDesapareceu &&
  !et2Desapareceu &&
  !et2Teleportando &&
  !et2AguardandoRecompensa &&
  (nearEt2 || et2DialogueOpen)
) {

  if (et2DialogueOpen) {

    // Fecha o diálogo
    et2DialogueOpen = false;

    // Entrega o segundo fragmento da nave
    if (!naveFragmentos.has(2)) {

      naveFragmentos.add(2);

      // Abre a tela de recompensa
      mensagemFragmentoOpen = true;

      // Aguarda o fechamento da recompensa
      et2AguardandoRecompensa = true;

      nearEt2 = false;

      keys.clear();

    } else {

      et2Teleportando = true;
      et2TeleporteTempo = 0;

    }

  } else {

    // Abre o diálogo
    et2DialogueOpen = true;

  }

  return;
}


    // Conversar com o ET na lavanderia
if (
  currentRoom === "lavanderia" &&
  conversouComNathan &&
  !etLavanderiaDesapareceu &&
  !etLavanderiaTeleportando &&
  (nearEtLavanderia || etLavanderiaDialogueOpen)
) {

  if (etLavanderiaDialogueOpen) {

    // Fecha o diálogo
    etLavanderiaDialogueOpen = false;

    // Inicia o teletransporte
    etLavanderiaTeleportando = true;
    etLavanderiaTeleporteTempo = 0;

    nearEtLavanderia = false;

  } else {

    // Abre o diálogo
    etLavanderiaDialogueOpen = true;

  }

  return;
}


 // Conversar com Nathan
if (
  currentRoom === "cozinha" &&
  nathanChapeuEtAtivo &&
  !nathanTeleportando &&
  !nathanDesaparecendo &&
  !nathanDesapareceu &&
  (nearNathanChapeuEt ||
   nathanChapeuEtDialogueOpen)
) {

  if (nathanChapeuEtDialogueOpen) {

    // Fecha o diálogo
    nathanChapeuEtDialogueOpen = false;

    // Libera o ET na lavanderia
    conversouComNathan = true;

    // Inicia o teletransporte de saída
    nathanDesaparecendo = true;
    nathanTeleportando = true;
    nathanTeleporteTempo = 0;

    nearNathanChapeuEt = false;

  } else {

    // Abre o diálogo
    nathanChapeuEtDialogueOpen = true;

  }

  return;
}


    // Coletar fragmento da nave
    if (
      currentRoom === "cozinha" &&
      nearFragmentoNave &&
      fragmentoNave1.visible
    ) {
      coletarFragmentoNave();
      return;
    }

    // Conversar com Jujuba
    if (currentRoom === "quartoLik") {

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

    // Conversar com Branquinha
    if (currentRoom === "quartoMae") {

      if (branquinhaDialogueOpen) {

        branquinhaDialogueOpen = false;

        // Desbloqueia o primeiro presente
        if (!firstGiftUnlocked) {

          firstGiftUnlocked = true;
          giftMessageOpen = true;

          keys.clear();
        }

        return;
      }

      if (nearBranquinha) {
        branquinhaDialogueOpen = true;
      }

      return;
    }

    // Conversar com José
    if (currentRoom === "frente") {

      if (nearJose || joseDialogueOpen) {
        toggleJoseDialogue();
      }

      return;
    }

    return;
  }

  // ======================================
  // MOVIMENTAÇÃO DO PERSONAGEM
  // ======================================

  if (!movementKeys.has(key)) return;

  event.preventDefault();

  keys.add(key);
});

// Solta a tecla de movimentação
document.addEventListener("keyup", event => {

  RhythmGame.handleKeyUp(event);

  const key = event.key.startsWith("Arrow")
    ? event.key
    : event.key.toLowerCase();

  keys.delete(key);

});

// Limpa as teclas ao sair da janela
window.addEventListener("blur", () => {
  keys.clear();
});

// Permite iniciar pelo game.js
window.startWorld = startWorld;
