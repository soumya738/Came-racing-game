class Player {
  constructor() {
    this.reset();
  }

  reset() {
    this.distance = 0;
    this.speed = GAME_CONFIG.baseSpeed;
    this.vertical = 0;
    this.velocityY = 0;
    this.stamina = GAME_CONFIG.maxStamina;
    this.slowdown = 0;
    this.collisions = 0;
    this.isSprinting = false;
    this.hitFlash = 0;
  }

  jump() {
    if (this.vertical === GAME_CONFIG.camelGround) {
      this.velocityY = GAME_CONFIG.jumpVelocity;
      return true;
    }

    return false;
  }

  updateJump(delta) {
    if (this.hitFlash > 0) {
      this.hitFlash = Math.max(0, this.hitFlash - delta);
    }

    if (this.vertical > GAME_CONFIG.camelGround || this.velocityY > 0) {
      this.vertical += this.velocityY * delta;
      this.velocityY -= GAME_CONFIG.gravity * delta;

      if (this.vertical <= GAME_CONFIG.camelGround) {
        this.vertical = GAME_CONFIG.camelGround;
        this.velocityY = 0;
      }
    }
  }

  getCollisionBox() {
    const xPercent = window.innerWidth <= 720 ? 0.07 : 0.11;
    const x = window.innerWidth * xPercent + 18;
    const groundY = window.innerHeight * 0.76;

    return {
      left: x,
      right: x + 60,
      top: groundY - 58 - this.vertical,
      bottom: groundY - 12 - this.vertical
    };
  }
}
