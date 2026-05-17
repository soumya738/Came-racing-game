class Renderer {
  constructor(game) {
    this.game = game;
    this.elements = {};
  }

  mount(root) {
    root.innerHTML = `
      <main class="game-shell">
        <section class="top-bar" aria-label="Race status">
          <div class="stat"><span>Score</span><strong data-ui="score">0</strong></div>
          <div class="stat"><span>Distance to oasis</span><strong data-ui="distance">1600m</strong></div>
          <div class="stat"><span>Timer</span><strong data-ui="timer">55.0s</strong></div>
          <div class="stat"><span>Stamina</span><div class="stamina-track"><div class="stamina-fill" data-ui="stamina"></div></div></div>
        </section>

        <section class="track" data-ui="track">
          <div class="dune-layer"></div>
          <div class="ground"></div>
          <div class="oasis" data-ui="oasis" aria-hidden="true">
            <div class="palm left"></div>
            <div class="palm right"></div>
            <div class="water"></div>
          </div>
          <div class="camel" data-ui="camel" aria-label="Camel">
            <div class="shadow"></div>
            <div class="tail"></div>
            <div class="hump"></div>
            <div class="body"></div>
            <div class="neck"></div>
            <div class="head"></div>
            <div class="leg one"></div>
            <div class="leg two"></div>
            <div class="leg three"></div>
            <div class="leg four"></div>
          </div>
        </section>

        <aside class="toast" data-ui="toast">Ouch! Slowed down</aside>

        <section class="start-panel" data-ui="startPanel">
          <h1>Camel Desert Race</h1>
          <p>Jump over rocks and dunes, sprint when the path is clear, and reach the oasis before the sun wins.</p>
          <div class="hint-row">
            <span class="hint">Space / click: jump</span>
            <span class="hint">Hold Shift or Right Arrow: sprint</span>
          </div>
          <button type="button" data-action="start">Start Game</button>
        </section>

        <section class="result-panel" data-ui="resultPanel" hidden>
          <h2 data-ui="resultTitle">Race Over</h2>
          <p data-ui="resultText"></p>
          <button type="button" data-action="restart">Restart Game</button>
        </section>

        <nav class="controls" aria-label="Game controls">
          <button type="button" data-action="start">Start Game</button>
          <button type="button" class="secondary" data-action="restart">Restart Game</button>
        </nav>
      </main>
    `;

    this.elements = {
      shell: root.querySelector(".game-shell"),
      track: root.querySelector("[data-ui='track']"),
      score: root.querySelector("[data-ui='score']"),
      distance: root.querySelector("[data-ui='distance']"),
      timer: root.querySelector("[data-ui='timer']"),
      stamina: root.querySelector("[data-ui='stamina']"),
      camel: root.querySelector("[data-ui='camel']"),
      oasis: root.querySelector("[data-ui='oasis']"),
      toast: root.querySelector("[data-ui='toast']"),
      startPanel: root.querySelector("[data-ui='startPanel']"),
      resultPanel: root.querySelector("[data-ui='resultPanel']"),
      resultTitle: root.querySelector("[data-ui='resultTitle']"),
      resultText: root.querySelector("[data-ui='resultText']")
    };
  }

  render() {
    const game = this.game;
    const player = game.player;
    const remainingDistance = Math.ceil(GAME_CONFIG.totalDistance - player.distance);
    const score = game.calculateScore();

    this.elements.shell.style.setProperty("--track-shift", `${player.distance * 0.68}px`);
    this.elements.camel.style.setProperty("--camel-y", `${-player.vertical}px`);
    this.elements.camel.classList.toggle("hit", player.hitFlash > 0);
    this.elements.score.textContent = score.toLocaleString();
    this.elements.distance.textContent = `${remainingDistance}m`;
    this.elements.timer.textContent = formatTime(game.timer.remaining);
    this.elements.stamina.style.width = `${player.stamina}%`;
    this.elements.oasis.style.setProperty("--x", `${this.getOasisX()}px`);

    this.renderObstacles();
  }

  renderObstacles() {
    const track = this.elements.track;
    const playerDistance = this.game.player.distance;
    const activeIds = new Set();

    this.game.obstacles.forEach((obstacle, index) => {
      const id = `obstacle-${index}-${Math.round(obstacle.distance)}`;
      activeIds.add(id);
      let element = track.querySelector(`[data-obstacle-id="${id}"]`);

      if (!element) {
        element = document.createElement("div");
        element.className = `obstacle ${obstacle.type}`;
        element.dataset.obstacleId = id;
        track.appendChild(element);
      }

      element.style.setProperty("--x", `${obstacle.getScreenX(playerDistance)}px`);
      element.style.opacity = obstacle.hit ? "0.45" : "1";
    });

    track.querySelectorAll("[data-obstacle-id]").forEach((element) => {
      if (!activeIds.has(element.dataset.obstacleId)) {
        element.remove();
      }
    });
  }

  getOasisX() {
    const camelLeft = window.innerWidth * (window.innerWidth <= 720 ? 0.07 : 0.11);
    const finishOffset = window.innerWidth <= 720 ? 46 : 72;
    return camelLeft + finishOffset + (GAME_CONFIG.totalDistance - this.game.player.distance) * 1.35;
  }

  showReady() {
    this.elements.startPanel.hidden = false;
    this.elements.resultPanel.hidden = true;
  }

  showRunning() {
    this.elements.startPanel.hidden = true;
    this.elements.resultPanel.hidden = true;
  }

  showResult(won) {
    this.elements.startPanel.hidden = true;
    this.elements.resultPanel.hidden = false;
    this.elements.resultTitle.textContent = won ? "You reached the oasis!" : "Time ran out";
    this.elements.resultText.textContent = `Final score: ${this.game.calculateScore().toLocaleString()} | Collisions: ${this.game.player.collisions}`;
  }

  flashToast(message) {
    this.elements.toast.textContent = message;
    this.elements.toast.classList.add("show");
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.elements.toast.classList.remove("show");
    }, 700);
  }
}
