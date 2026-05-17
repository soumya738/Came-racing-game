class InputSystem {
  constructor(game) {
    this.game = game;
    this.sprinting = false;
    this.boundKeyDown = this.onKeyDown.bind(this);
    this.boundKeyUp = this.onKeyUp.bind(this);
    this.boundPointer = this.onPointer.bind(this);
  }

  attach() {
    window.addEventListener("keydown", this.boundKeyDown);
    window.addEventListener("keyup", this.boundKeyUp);
    window.addEventListener("pointerdown", this.boundPointer);
  }

  onKeyDown(event) {
    if (event.code === "Space") {
      event.preventDefault();
      this.game.tryJump();
      return;
    }

    if (event.code === "ShiftLeft" || event.code === "ShiftRight" || event.code === "ArrowRight") {
      this.sprinting = true;
    }
  }

  onKeyUp(event) {
    if (event.code === "ShiftLeft" || event.code === "ShiftRight" || event.code === "ArrowRight") {
      this.sprinting = false;
    }
  }

  onPointer(event) {
    if (event.target.closest("button")) {
      return;
    }

    this.game.tryJump();
  }
}
