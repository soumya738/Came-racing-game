class CollisionSystem {
  constructor(game) {
    this.game = game;
  }

  update() {
    const playerBox = this.game.player.getCollisionBox();

    this.game.obstacles.forEach((obstacle) => {
      if (obstacle.passed || obstacle.hit) {
        return;
      }

      const box = obstacle.getCollisionBox(this.game.player.distance);

      if (box.right < playerBox.left) {
        obstacle.passed = true;
        return;
      }

      if (rectsOverlap(playerBox, box)) {
        obstacle.hit = true;
        this.game.registerCollision();
      }
    });
  }
}
