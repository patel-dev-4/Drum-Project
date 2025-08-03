
const drumKeys = ["w", "a", "s", "d", "j", "k", "l"];

function playSound(key) {
  const sound = document.getElementById("clickSound" + key);
  if (sound) {
    sound.currentTime = 0;
    sound.play();
  }

  animateButton(key);
}

function animateButton(key) {
  const btn = document.querySelector("." + key);
  if (btn) {
    btn.classList.add("pressed");
    setTimeout(() => {
      btn.classList.remove("pressed");
    }, 100);
  }
}

drumKeys.forEach(key => {
  const btn = document.querySelector("." + key);
  if (btn) {
    btn.addEventListener("click", function () {
      playSound(key);
    });
  }
});


document.addEventListener("keydown", function (event) {
  const key = event.key.toLowerCase();
  if (drumKeys.includes(key)) {
    playSound(key);
  }
});
