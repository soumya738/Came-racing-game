class SpawnSystem {
  constructor(game) {
    this.game = game;
    this.nextSpawnDistance = 180;
  }

  reset() {
    this.nextSpawnDistance = 180;
  }

  update() {
    const distance = this.game.player.distance;

    while (distance + 760 > this.nextSpawnDistance && this.nextSpawnDistance < GAME_CONFIG.totalDistance - 170) {
      this.game.obstacles.push(new Obstacle(this.nextSpawnDistance));
      this.nextSpawnDistance += rand(150, 275);
    }

    this.game.obstacles = this.game.obstacles.filter((obstacle) => {
      const screenX = obstacle.getScreenX(this.game.player.distance);
      return screenX > -160 && !obstacle.passed;
    });
  }
}
