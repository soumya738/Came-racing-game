class UI {
  constructor(game) {
    this.game = game;
  }

  attach(root) {
    root.addEventListener("click", (event) => {
      const button = event.target.closest("[data-action]");
      if (!button) {
        return;
      }

      const action = button.dataset.action;
      if (action === "start") {
        this.game.beginRace();
      }

      if (action === "restart") {
        this.game.restart();
      }
    });
  }
}
