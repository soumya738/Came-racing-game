class TimerSystem {
  constructor(game) {
    this.game = game;
    this.remaining = GAME_CONFIG.raceTime;
  }

  reset() {
    this.remaining = GAME_CONFIG.raceTime;
  }

  update(delta) {
    this.remaining = clamp(this.remaining - delta, 0, GAME_CONFIG.raceTime);
  }
}
