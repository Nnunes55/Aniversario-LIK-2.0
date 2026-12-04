
const RhythmGame = (() => {

  // ==================================
  // CONFIGURAÇÕES
  // ==================================

  const VIDEO_PATH =
  "assets/videos/desafio-musical.mp4";

    const MIN_ACCURACY = 0;

    const HIT_WINDOW = 0.25;
    const PERFECT_WINDOW = 0.10;

    const TRAVEL_TIME = 1.8;

    // Início dos efeitos especiais
    const SOLO_START = 57.52;

  const WIDTH = 1000;
  const HEIGHT = 600;

  const HIT_Y = 510;
  const SPAWN_Y = 35;

  const LANES = [
    {
      key: "ArrowLeft",
      arrow: "←",
      color: "#79E69B"
    },
    {
      key: "ArrowDown",
      arrow: "↓",
      color: "#FF7795"
    },
    {
      key: "ArrowUp",
      arrow: "↑",
      color: "#FFDB75"
    },
    {
      key: "ArrowRight",
      arrow: "→",
      color: "#79B5FF"
    }
  ];

  // ==================================
  // VARIÁVEIS
  // ==================================

  let active = false;
  let playing = false;
  let finished = false;
  let passed = false;

  let notes = [];

  let score = 0;
  let hits = 0;
  let misses = 0;

  let combo = 0;
  let maxCombo = 0;

  let feedback = "";
  let feedbackColor = "#FFFFFF";
  let feedbackUntil = 0;

  let animationFrame = null;

  let completionCallback = null;

  let music = null;
  let musicWasPlaying = false;

  let overlay;
  let video;
  let canvas;
  let ctx;
  let result;

  const pressedKeys = new Set();

  // ==================================
  // CRIAR A INTERFACE
  // ==================================

  function createInterface() {

    if (overlay) return;

    overlay = document.createElement("div");

    overlay.id = "rhythm-overlay";

    overlay.innerHTML = `
      <div id="rhythm-container">

        <video
          id="rhythm-video"
          playsinline
          preload="auto"
          disablepictureinpicture
          disableremoteplayback
        ></video>

        <canvas
          id="rhythm-canvas"
          width="${WIDTH}"
          height="${HEIGHT}"
        ></canvas>

        <div id="rhythm-result"></div>

      </div>
    `;

    document.body.appendChild(overlay);

    video = document.getElementById(
      "rhythm-video"
    );

    canvas = document.getElementById(
      "rhythm-canvas"
    );

    result = document.getElementById(
      "rhythm-result"
    );

    ctx = canvas.getContext("2d");

    video.src = VIDEO_PATH;

    video.addEventListener("ended", () => {
      if (playing) finish();
    });

    video.addEventListener("error", () => {
      if (active) showError();
    });

    video.addEventListener("contextmenu", e => {
      e.preventDefault();
    });

  }

  // ==================================
  // CRIAR AS NOTAS MUSICAIS
  // ==================================

  
function generateNotes(duration) {

  // Ataques sonoros detectados no vídeo
  const musicTimes = [

    // Introdução
    2.63, 3.20, 4.40, 4.89,
    5.50, 6.20, 6.83, 7.14,
    7.58, 7.86, 8.47, 8.75,
    9.65, 9.90, 10.50, 10.83,
    11.32, 11.60,

    // Desenvolvimento
    13.11, 13.39, 13.80, 14.15,
    14.67, 15.18, 15.51, 16.07,
    16.97, 18.75, 20.53, 21.11,
    21.66, 22.33, 22.63, 23.01,
    24.11, 24.99, 25.85, 27.16,
    27.63, 28.15, 29.06, 29.40,
    29.98, 31.17, 31.85, 32.66,
    33.26, 33.94, 35.20, 36.42,

    // Preparação para o final
    38.43, 38.72, 39.23, 39.75,
    40.89, 42.56, 43.11, 43.50,
    43.79, 44.07, 44.41, 44.97,
    45.65, 46.01, 46.27, 46.64,
    47.03, 47.50, 48.73, 51.22,
    51.90, 52.16, 52.72, 53.20,
    53.77, 54.14, 54.39,

    // SOLO FINAL
    57.52, 57.94, 58.62, 58.98,
    59.37, 59.79, 60.25, 60.57,
    61.10, 61.61, 61.86, 62.30,
    62.60, 62.95, 63.22, 63.71,
    64.06, 64.46, 64.79, 65.10,
    65.57, 66.00, 66.30, 66.65,
    66.95, 67.40, 68.15, 68.49,
    68.76, 69.23, 69.70, 70.16,
    70.42, 70.68, 71.09, 71.51,
    71.84, 72.18, 72.48, 72.93,
    73.24, 73.49, 73.83, 74.52,
    74.78, 75.27, 75.62, 76.13,
    76.71

  ];

  const normalPattern = [
    0, 1, 2, 3,
    2, 1, 3, 0,
    1, 2, 0, 3
  ];

  const soloPattern = [
    0, 1, 2, 3,
    3, 2, 1, 0,
    0, 2, 1, 3,
    1, 3, 2, 0
  ];

  const generated = [];

  let normalIndex = 0;
  let soloIndex = 0;

  for (const time of musicTimes) {

    if (time >= duration - 0.3) {
      continue;
    }

    const isSolo = time >= SOLO_START;

    let lane;

    if (isSolo) {

      lane = soloPattern[
        soloIndex % soloPattern.length
      ];

      soloIndex++;

    } else {

      lane = normalPattern[
        normalIndex % normalPattern.length
      ];

      normalIndex++;

    }

    generated.push({

      time: time,
      lane: lane,
      hit: false,
      missed: false,
      solo: isSolo

    });

  }

  return generated;

}


  // ==================================
  // INICIAR O MINIGAME
  // ==================================

  function start(callback) {

    if (active) return;

    createInterface();

    active = true;

    completionCallback = callback;

    music = document.getElementById(
      "background-music"
    );

    musicWasPlaying =
      !!music && !music.paused;

    if (music) {
      music.pause();
    }

    overlay.classList.add("active");

    startRound();

  }

  async function startRound() {

    cancelAnimationFrame(animationFrame);

    playing = false;
    finished = false;
    passed = false;

    score = 0;
    hits = 0;
    misses = 0;
    combo = 0;
    maxCombo = 0;

    feedback = "";
    feedbackUntil = 0;

    pressedKeys.clear();

    notes = [];

    result.style.display = "none";

    video.pause();

    try {

      if (
        !Number.isFinite(video.duration) ||
        video.duration <= 0
      ) {

        await new Promise((resolve, reject) => {

          const cleanup = () => {
            video.removeEventListener(
              "loadedmetadata", loaded
            );

            video.removeEventListener(
              "error", failed
            );

            clearTimeout(timeout);
          };

          const loaded = () => {
            cleanup();
            resolve();
          };

          const failed = () => {
            cleanup();
            reject(new Error("Erro no vídeo"));
          };

          const timeout = setTimeout(
            failed, 10000
          );

          video.addEventListener(
            "loadedmetadata", loaded
          );

          video.addEventListener(
            "error", failed
          );

          video.load();

        });

      }

      video.currentTime = 0;

      notes = generateNotes(video.duration);

      if (!notes.length) {
        throw new Error("Vídeo muito curto");
      }

      video.volume = 1;
      video.playbackRate = 1;

      await video.play();

      playing = true;

      loop();

    } catch (error) {

      console.error(error);

      showError();

    }

  }

  // ==================================
  // POSIÇÃO DAS PISTAS
  // ==================================

  function laneX(index) {
    return 620 + index * 90;
  }

  // ==================================
  // DESENHAR UMA SETA
  // ==================================

  function drawArrow(lane, x, y, size) {

    ctx.save();

    ctx.font = `bold ${size}px monospace`;

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.shadowColor = LANES[lane].color;

if (video.currentTime >= SOLO_START) {

  ctx.shadowBlur = 25;

} else {

  ctx.shadowBlur = 12;

}

    ctx.fillStyle = LANES[lane].color;

    ctx.fillText(
      LANES[lane].arrow,
      x,
      y
    );

    ctx.restore();

  }

  // ==================================
  // ATUALIZAR ERROS
  // ==================================

  function update(time) {

    for (const note of notes) {

      if (note.hit || note.missed) continue;

      if (time > note.time + HIT_WINDOW) {

        note.missed = true;

        misses++;
        combo = 0;

        showFeedback(
          "ERROU!",
          "#FF7795"
        );

      }

    }

  }


function drawLightning(x1, y1, x2, y2, color) {

  ctx.save();

  const points = [];

  const segments = 14;

  points.push({ x: x1, y: y1 });

  for (let i = 1; i < segments; i++) {

    const progress = i / segments;

    points.push({

      x: x1 + (x2 - x1) * progress
        + (Math.random() - 0.5) * 65,

      y: y1 + (y2 - y1) * progress
        + (Math.random() - 0.5) * 35

    });

  }

  points.push({ x: x2, y: y2 });

  function traceLightning() {

    ctx.beginPath();

    ctx.moveTo(points[0].x, points[0].y);

    for (const point of points) {

      ctx.lineTo(point.x, point.y);

    }

  }

  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  // Brilho externo
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 25;
  ctx.lineWidth = 9;
  ctx.globalAlpha = 0.25;

  traceLightning();
  ctx.stroke();

  // Corpo do raio
  ctx.globalAlpha = 0.85;
  ctx.lineWidth = 3;

  traceLightning();
  ctx.stroke();

  // Centro branco
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1;
  ctx.shadowBlur = 5;

  traceLightning();
  ctx.stroke();

  ctx.restore();

}


function drawSoloEffects(time) {

  if (time < SOLO_START) return;

  ctx.save();

  const pulse =
    (Math.sin(time * 5) + 1) / 2;

  // Brilho nas bordas da tela
  ctx.shadowBlur = 20 + pulse * 15;
  ctx.shadowColor = "#A855F7";

  ctx.strokeStyle =
    `rgba(168, 85, 247, ${0.35 + pulse * 0.35})`;

  ctx.lineWidth = 6;

  ctx.strokeRect(
    5, 5,
    WIDTH - 10,
    HEIGHT - 10
  );

  ctx.shadowBlur = 0;

  // Detecta ataques musicais próximos
  const nearbyNote = notes.find(note =>
    note.solo &&
    Math.abs(note.time - time) < 0.07
  );

  if (nearbyNote) {

    // Raio azul no lado esquerdo
    drawLightning(
      15, 0,
      25, HEIGHT,
      "#4FC3FF"
    );

    // Raio roxo no lado direito
    drawLightning(
      WIDTH - 15, 0,
      WIDTH - 25, HEIGHT,
      "#B56CFF"
    );

    // Raio dourado no topo
    drawLightning(
      30, 15,
      WIDTH - 30, 15,
      "#FFD76A"
    );

  }

  // Partículas elétricas
  for (let i = 0; i < 22; i++) {

    const x =
      (i * 137 + time * 80) % WIDTH;

    const y =
      HEIGHT -
      ((i * 67 + time * 110) % HEIGHT);

    const alpha =
      (Math.sin(time * 4 + i) + 1) / 2;

    ctx.fillStyle =
      `rgba(190, 150, 255, ${alpha * 0.6})`;

    ctx.fillRect(x, y, 3, 3);

  }

  // Texto do solo
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.font = "bold 24px monospace";

  ctx.shadowColor = "#A855F7";
  ctx.shadowBlur = 15;

  ctx.fillStyle = "#FFDC85";

  ctx.fillText(
    "SOLO FINAL!",
    285,
    25
  );

  ctx.restore();

}


  // ==================================
  // DESENHAR O MINIGAME
  // ==================================

  function draw(time) {

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    // Área das quatro pistas
    ctx.fillStyle = "#15111F";

    ctx.fillRect(
      575, 20, 410, 560
    );

    for (let i = 0; i < 4; i++) {

      const x = laneX(i);

      // Fundo das pistas
      ctx.fillStyle =
        pressedKeys.has(LANES[i].key)
          ? "#443651"
          : "#21192F";

      ctx.fillRect(
        x - 41, 25, 82, 540
      );

      // Separadores
      ctx.strokeStyle = "#534461";
      ctx.lineWidth = 2;

      ctx.strokeRect(
        x - 41, 25, 82, 540
      );

      // Área de acerto
      ctx.strokeStyle = LANES[i].color;
      ctx.lineWidth = 3;

      ctx.strokeRect(
        x - 34,
        HIT_Y - 34,
        68,
        68
      );

      drawArrow(i, x, HIT_Y, 48);
      // Efeitos especiais durante o solo
drawSoloEffects(time);
    }

    // Setas descendo
    for (const note of notes) {

      if (note.hit || note.missed) continue;

      const remaining = note.time - time;

      if (remaining > TRAVEL_TIME) continue;

      const y =
        HIT_Y -
        (remaining / TRAVEL_TIME) *
        (HIT_Y - SPAWN_Y);

      drawArrow(
        note.lane,
        laneX(note.lane),
        y,
        48
      );

    }

    // Informações do jogo
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";

    ctx.fillStyle = "#FFDC85";
    ctx.font = "bold 23px monospace";

    ctx.fillText(
      "DESAFIO MUSICAL DO ET4",
      25, 465
    );

    ctx.font = "bold 18px monospace";

    ctx.fillStyle = "#FFF2DF";

    ctx.fillText(
      `PONTOS: ${score}`,
      25, 505
    );

    ctx.fillText(
      `ACERTOS: ${hits}`,
      25, 535
    );

    ctx.fillText(
      `ERROS: ${misses}`,
      25, 565
    );

    ctx.fillStyle = "#FFDC85";

    ctx.fillText(
      `COMBO: ${combo}x`,
      290, 505
    );

    const attempts = hits + misses;

    const accuracy = attempts
      ? Math.round(hits / attempts * 100)
      : 100;

    ctx.fillText(
      `PRECISÃO: ${accuracy}%`,
      290, 535
    );

    // Barra de progresso
    const progress = Math.min(
      1,
      time / video.duration
    );

    ctx.fillStyle = "#43364F";
    ctx.fillRect(25, 440, 530, 8);

    ctx.fillStyle = "#FFDC85";
    ctx.fillRect(
      25, 440, 530 * progress, 8
    );

    // Feedback de acerto
    if (performance.now() < feedbackUntil) {

      ctx.save();

      ctx.textAlign = "center";
      ctx.font = "bold 28px monospace";

      ctx.fillStyle = feedbackColor;
      ctx.shadowColor = "#000000";
      ctx.shadowBlur = 6;

      ctx.fillText(
        feedback,
        775,
        430
      );

      ctx.restore();

    }

  }

  // ==================================
  // FEEDBACK
  // ==================================

  function showFeedback(text, color) {

    feedback = text;
    feedbackColor = color;

    feedbackUntil =
      performance.now() + 500;

  }

  // ==================================
  // LOOP DO MINIGAME
  // ==================================

  function loop() {

    if (!active || !playing) return;

    // Sincroniza diretamente com o vídeo
    const time = video.currentTime;

    update(time);
    draw(time);

    animationFrame =
      requestAnimationFrame(loop);

  }

  // ==================================
  // VERIFICAR ACERTOS
  // ==================================

  function hitNote(key) {

    const lane = LANES.findIndex(
      item => item.key === key
    );

    if (lane === -1) return;

    const time = video.currentTime;

    let closest = null;
    let closestDistance = Infinity;

    for (const note of notes) {

      if (
        note.lane !== lane ||
        note.hit ||
        note.missed
      ) continue;

      const distance = Math.abs(
        note.time - time
      );

      if (
        distance <= HIT_WINDOW &&
        distance < closestDistance
      ) {

        closest = note;
        closestDistance = distance;

      }

    }

    if (!closest) {

      misses++;
      combo = 0;

      showFeedback(
        "ERROU!",
        "#FF7795"
      );

      return;
    }

    closest.hit = true;

    hits++;
    combo++;

    maxCombo = Math.max(
      maxCombo,
      combo
    );

    if (closestDistance <= PERFECT_WINDOW) {

      score += 300 + combo * 10;

      showFeedback(
        "PERFEITO!",
        "#FFDC85"
      );

    } else {

      score += 150 + combo * 5;

      showFeedback(
        "ACERTOU!",
        "#79E69B"
      );

    }

  }

  // ==================================
  // FINALIZAR O DESAFIO
  // ==================================

  function finish() {

    if (finished) return;

    playing = false;
    finished = true;

    cancelAnimationFrame(animationFrame);

    for (const note of notes) {

      if (!note.hit && !note.missed) {

        note.missed = true;
        misses++;

      }

    }

    const accuracy = Math.round(
      hits / Math.max(1, hits + misses) * 100
    );

    // Basta assistir ao vídeo até o final
passed = true;

    result.style.display = "flex";

   result.innerHTML = `

  <h1>MISSÃO CONCLUÍDA!</h1>

  <p style="font-size:65px">🎸</p>

  <p>Você arrasou, Likeily!</p>

  <p>Pontuação: ${score}</p>

  <p>Precisão: ${accuracy}%</p>

  <p>Acertos: ${hits} / ${notes.length}</p>

  <p>Maior combo: ${maxCombo}x</p>

  <p>
    Você conquistou o último
    fragmento da nave espacial!
  </p>

  <p style="color:#FFDC85">
    APERTE ESPAÇO PARA CONTINUAR
  </p>

`;

  }

  // ==================================
  // ERRO AO CARREGAR O VÍDEO
  // ==================================

  function showError() {

    playing = false;
    finished = true;
    passed = false;

    cancelAnimationFrame(animationFrame);

    video.pause();

    result.style.display = "flex";

    result.innerHTML = `
      <h1>ERRO AO ABRIR O VÍDEO</h1>

      <p>Confira o arquivo:</p>

      <p>${VIDEO_PATH}</p>

      <p>ESPAÇO para tentar novamente</p>

      <p>ESC para voltar</p>
    `;

  }

  // ==================================
  // FECHAR O MINIGAME
  // ==================================

  function close(success) {

    active = false;
    playing = false;
    finished = false;

    cancelAnimationFrame(animationFrame);

    video.pause();

    overlay.classList.remove("active");

    pressedKeys.clear();

    if (music && musicWasPlaying) {
      music.play().catch(() => {});
    }

    const callback = completionCallback;

    completionCallback = null;

    if (callback) {
      callback(success);
    }

  }

  // ==================================
  // CONTROLES DO TECLADO
  // ==================================

  function handleKeyDown(event) {

    if (!active) return false;

    event.preventDefault();

    if (event.repeat) return true;
    // MODO DE TESTE
if (playing && event.code === "KeyT") {

  video.currentTime = SOLO_START;

  return true;
}

// Finalizar desafio para testar a recompensa
if (playing && event.code === "KeyP") {

  video.pause();

  finish();

  return true;
}

    if (finished) {

      if (event.code === "Space") {

        if (passed) {
          close(true);
        } else {
          startRound();
        }

      } else if (event.code === "Escape") {

        close(passed);

      }

      return true;
    }

    if (playing) {

      const isArrow = LANES.some(
        lane => lane.key === event.code
      );

      if (isArrow) {

        pressedKeys.add(event.code);

        hitNote(event.code);

      }

      // Permite abandonar o desafio
      if (event.code === "Escape") {
        close(false);
      }

    } else if (event.code === "Escape") {

      close(false);

    }

    return true;

  }

  function handleKeyUp(event) {

    pressedKeys.delete(event.code);

  }

  // ==================================
  // FUNÇÕES DISPONÍVEIS NO WORLD.JS
  // ==================================

  return {

    start,

    handleKeyDown,

    handleKeyUp,

    isActive: () => active

  };

})();
