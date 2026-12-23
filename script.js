//your JS code here. If required.
const sounds = ["applause", "boo", "gasp", "tada", "victory", "wrong"];
const buttonsContainer = document.getElementById("buttons");
const stopBtn = document.querySelector(".stop");

const audioMap = {};
sounds.forEach((name) => {
  const audio = new Audio(`./sounds/${name}.mp3`);
  audioMap[name] = audio;
});

function stopSounds() {
  Object.values(audioMap).forEach((audio) => {
    audio.pause();
    audio.currentTime = 0;
  });
}

buttonsContainer.addEventListener("click", (event) => {
  const target = event.target;

  if (target.classList.contains("stop")) {
    stopSounds();
    return;
  }

  if (target.classList.contains("btn")) {
    const soundName = target.dataset.sound || target.textContent.trim();
    const audio = audioMap[soundName];
    if (!audio) return;

    stopSounds();
    audio.play().catch(() => {});
  }
});