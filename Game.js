class Game {
  constructor() {
    this.root = document.getElementById("game");
    this.state = new StateManager();
    this.player = new Player();
    this.obstacles = [];
    this.timer = new TimerSystem(this);
    this.input = new InputSystem(this);
    this.movement = new MovementSystem(this);
    this.collision = new CollisionSystem(this);
    this.spawn = new SpawnSystem(this);
    this.renderer = new Renderer(this);
    this.ui = new UI(this);
    this.lastTimestamp = null;
    this.finishedByWin = false;
  }

  start() {
    this.renderer.mount(this.root);
    this.ui.attach(this.root);
    this.input.attach();
    this.renderer.showReady();
    this.renderer.render();
  }

  beginRace() {
    this.reset();
    this.state.set("running");
    this.renderer.showRunning();
  }

  restart() {
    this.beginRace();
  }

  reset() {
    this.player.reset();
    this.obstacles = [];
    this.timer.reset();
    this.spawn.reset();
    this.lastTimestamp = null;
    this.finishedByWin = false;
    this.renderer.render();
  }

  tryJump() {
    if (this.state.is("ready")) {
      this.beginRace();
      return;
    }

    if (!this.state.is("running")) {
      return;
    }

    this.player.jump();
  }

  update(timestamp = 0) {
    if (this.lastTimestamp === null) {
      this.lastTimestamp = timestamp;
      this.renderer.render();
      return;
    }

    const delta = Math.min((timestamp - this.lastTimestamp) / 1000, 0.033);
    this.lastTimestamp = timestamp;

    if (this.state.is("running")) {
      this.timer.update(delta);
      this.movement.update(delta);
      this.spawn.update(delta);
      this.collision.update();
      this.checkEndConditions();
    }

    this.renderer.render();
  }

  registerCollision() {
    this.player.collisions += 1;
    this.player.slowdown = GAME_CONFIG.collisionSlowdown;
    this.player.hitFlash = 0.45;
    this.timer.remaining = Math.max(0, this.timer.remaining - GAME_CONFIG.collisionPenaltyTime);
    this.renderer.flashToast("Obstacle hit! Speed lost");
  }

  checkEndConditions() {
    if (this.player.distance >= GAME_CONFIG.totalDistance) {
      this.endRace(true);
      return;
    }

    if (this.timer.remaining <= 0) {
      this.endRace(false);
    }
  }

  endRace(won) {
    this.finishedByWin = won;
    this.state.set("finished");
    this.renderer.showResult(won);
  }

  calculateScore() {
    const distanceScore = Math.floor(this.player.distance * GAME_CONFIG.scorePerMeter);
    const timeScore = this.finishedByWin ? Math.floor(this.timer.remaining * GAME_CONFIG.timeBonus) : 0;
    const penalty = this.player.collisions * GAME_CONFIG.collisionPenalty;
    return Math.max(0, distanceScore + timeScore - penalty);
  }
}
