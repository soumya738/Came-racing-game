class Obstacle {
  constructor(distance) {
    this.distance = distance;
    this.type = Math.random() > 0.48 ? "rock" : "dune";
    this.width = this.type === "rock" ? 36 : 54;
    this.height = this.type === "rock" ? 26 : 28;
    this.hit = false;
    this.passed = false;
  }

  getScreenX(playerDistance) {
    return window.innerWidth * 0.62 + (this.distance - playerDistance) * 1.35;
  }

  getCollisionBox(playerDistance) {
    const x = this.getScreenX(playerDistance);
    const groundY = window.innerHeight * 0.76;

    return {
      left: x + 4,
      right: x + this.width - 4,
      top: groundY - this.height + 3,
      bottom: groundY - 4
    };
  }
}
