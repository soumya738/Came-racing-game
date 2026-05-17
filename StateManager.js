class StateManager {
  constructor() {
    this.state = "ready";
  }

  set(nextState) {
    this.state = nextState;
  }

  is(state) {
    return this.state === state;
  }
}
