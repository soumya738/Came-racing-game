class MovementSystem {
  constructor(game) {
    this.game = game;
  }

  update(delta) {
    const player = this.game.player;
    const wantsSprint = this.game.input.sprinting && player.stamina > 2;
    const targetSpeed = wantsSprint ? GAME_CONFIG.sprintSpeed : GAME_CONFIG.baseSpeed;

    player.isSprinting = wantsSprint;
    player.speed = Math.max(targetSpeed - player.slowdown, 65);
    player.slowdown = Math.max(0, player.slowdown - 125 * delta);

    if (wantsSprint) {
      player.stamina = clamp(player.stamina - GAME_CONFIG.staminaDrain * delta, 0, GAME_CONFIG.maxStamina);
    } else {
      player.stamina = clamp(player.stamina + GAME_CONFIG.staminaRecover * delta, 0, GAME_CONFIG.maxStamina);
    }

    player.distance = clamp(player.distance + player.speed * delta, 0, GAME_CONFIG.totalDistance);
    player.updateJump(delta);
  }
}
