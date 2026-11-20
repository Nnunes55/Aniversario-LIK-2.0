const screens = {
  intro: document.getElementById("intro-screen"),
  story: document.getElementById("story-screen"),
  ending: document.getElementById("ending-screen")
};
const $ = (id) => document.getElementById(id);
let currentChapter = 0;
let hearts = 0;
let answered = new Set();
let musicOn = false;

function showScreen(name) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function updateHud() { $("heart-count").textContent = `♥ ${hearts}`; }
function renderChapter(index) {
  currentChapter = index;
  const chapter = chapters[index];
  $("chapter-kicker").textContent = chapter.kicker;
  $("chapter-title").textContent = chapter.title;
  $("chapter-subtitle").textContent = chapter.subtitle;
  $("scene-art").innerHTML = `<span>${chapter.icon}</span>`;
  $("story-text").textContent = chapter.text;
  $("memory-extra").textContent = chapter.extra || "";
  $("progress-fill").style.width = `${((index + 1) / chapters.length) * 100}%`;
  $("progress-label").textContent = `${index + 1} / ${chapters.length}`;
  $("back-button").disabled = index === 0;
  $("next-button").textContent = index === chapters.length - 1 ? "VER MINHA SURPRESA ♥" : "CONTINUAR ▶";
  renderInteraction(chapter);
  showScreen("story");
}
function renderInteraction(chapter) {
  const host = $("chapter-interaction");
  host.innerHTML = "";
  if (!chapter.quiz) return;
  const quiz = chapter.quiz;
  const title = document.createElement("p");
  title.innerHTML = `<strong>✦ DESAFIO DA MEMÓRIA</strong><br>${quiz.question}`;
  host.appendChild(title);
  const list = document.createElement("div");
  list.className = "choice-list";
  const feedback = document.createElement("div");
  feedback.className = "feedback";
  feedback.setAttribute("aria-live", "polite");
  quiz.options.forEach((option, i) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.type = "button";
    button.textContent = `${String.fromCharCode(65 + i)}. ${option}`;
    button.addEventListener("click", () => {
      if (answered.has(currentChapter)) {
        feedback.textContent = quiz.success;
        return;
      }
      if (i === quiz.answer) {
        answered.add(currentChapter);
        hearts++;
        updateHud();
        button.classList.add("selected");
        feedback.textContent = quiz.success;
      } else {
        feedback.textContent = "Quase! Tente mais uma vez, Bombom. 💗";
      }
    });
    list.appendChild(button);
  });
  host.append(title, list, feedback);
  if (answered.has(currentChapter)) feedback.textContent = quiz.success;
}
$("start-button").addEventListener("click", () => {
  showCharacterSelection();
});
$("next-button").addEventListener("click", () => {
  if (currentChapter < chapters.length - 1) renderChapter(currentChapter + 1);
  else showScreen("ending");
});
$("back-button").addEventListener("click", () => {
  if (currentChapter > 0) renderChapter(currentChapter - 1);
});
$("replay-button").addEventListener("click", () => {
  currentChapter = 0; hearts = 0; answered.clear(); updateHud(); showScreen("intro");
});
$("music-toggle").addEventListener("click", async () => {
  const audio = $("background-music");
  if (!musicOn) {
    try {
      await audio.play();
      musicOn = true;
      $("music-toggle").textContent = "♫ Música: on";
      $("music-toggle").setAttribute("aria-pressed", "true");
    } catch {
      $("music-toggle").textContent = "♫ Adicione sua música";
    }
  } else {
    audio.pause(); musicOn = false;
    $("music-toggle").textContent = "♫ Música: off";
    $("music-toggle").setAttribute("aria-pressed", "false");
  }
});
updateHud();


let selectedCharacter = null;

function showCharacterSelection() {
  document.getElementById("intro-screen").classList.remove("active");
  document.getElementById("story-screen").classList.remove("active");
  document.getElementById("ending-screen").classList.remove("active");
  document.getElementById("world-screen").classList.remove("active");

  document.getElementById("character-screen").classList.add("active");

  selectedCharacter = null;
  window.selectedCharacter = null;

  document.querySelectorAll(".character-card").forEach(card => {
    card.classList.remove("selected");
  });

  document.getElementById("confirm-character").disabled = true;
}

document.querySelectorAll(".character-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".character-card").forEach(item => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    selectedCharacter = card.dataset.character;
    window.selectedCharacter = selectedCharacter;

    document.getElementById("confirm-character").disabled = false;
  });
});


document.getElementById("confirm-character").addEventListener("click", () => {
  if (!selectedCharacter) return;

  // Envia o personagem escolhido para o world.js
  window.selectedCharacter = selectedCharacter;

  // Inicia o aeroporto
  window.startWorld();
});

