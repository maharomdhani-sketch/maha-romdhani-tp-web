document.addEventListener("DOMContentLoaded", () => {
  const options = ["pierre", "feuille", "ciseaux"];
  let playerScore = 0;
  let cpuScore = 0;
  let round = 0;
  const TARGET = 5;

  const pScoreEl = document.getElementById("score-player");
  const cScoreEl = document.getElementById("score-cpu");
  const detailEl = document.getElementById("round-detail");
  const resultEl = document.getElementById("round-result");
  const historyEl = document.getElementById("history-list");
  const choiceBtns = document.querySelectorAll(".choice-btn");
  const resetBtn = document.getElementById("reset-btn");

  function play(playerChoice) {
    if (playerScore >= TARGET || cpuScore >= TARGET) return;
    const cpuChoice = options[Math.floor(Math.random() * options.length)];
    round++;

    let outcome = "";
    let cls = "";
    if (playerChoice === cpuChoice) {
      outcome = "Égalité !";
      cls = "draw";
    } else if (
      (playerChoice === "pierre" && cpuChoice === "ciseaux") ||
      (playerChoice === "feuille" && cpuChoice === "pierre") ||
      (playerChoice === "ciseaux" && cpuChoice === "feuille")
    ) {
      playerScore++;
      outcome = "Manche gagnée !";
      cls = "win";
    } else {
      cpuScore++;
      outcome = "Manche perdue.";
      cls = "lose";
    }

    pScoreEl.textContent = playerScore;
    cScoreEl.textContent = cpuScore;
    detailEl.textContent = `Vous : ${playerChoice} — Ordinateur : ${cpuChoice}`;
    resultEl.textContent = outcome;
    resultEl.className = `result-text ${cls}`;

    const li = document.createElement("li");
    li.textContent = `Manche ${round} : ${playerChoice} vs ${cpuChoice} → ${outcome}`;
    historyEl.prepend(li);

    if (playerScore === TARGET || cpuScore === TARGET) {
      resultEl.textContent = playerScore === TARGET
        ? "Bravo ! Vous avez remporté la partie (5 points)."
        : "Partie terminée : l’ordinateur a atteint 5 points.";
      choiceBtns.forEach((b) => (b.disabled = true));
    }
  }

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => play(btn.dataset.choice));
  });

  resetBtn.addEventListener("click", () => {
    playerScore = 0; cpuScore = 0; round = 0;
    pScoreEl.textContent = "0";
    cScoreEl.textContent = "0";
    detailEl.textContent = "Faites votre choix pour commencer.";
    resultEl.textContent = "";
    resultEl.className = "result-text";
    historyEl.innerHTML = "";
    choiceBtns.forEach((b) => (b.disabled = false));
  });
});
